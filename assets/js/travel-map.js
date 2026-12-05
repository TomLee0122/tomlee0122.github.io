/* Progressive travel atlas. MapLibre loads only near the map; the local Natural
   Earth overview and journal list remain available without a basemap service.
   Engine/data attribution and maintenance: assets/maps/NOTICE.txt. */
(() => {
  "use strict";
  const SVG = "http://www.w3.org/2000/svg";
  const styleCache = new Map(), cssCache = new Map();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const animation = duration => ({ duration: reducedMotion.matches ? 0 : duration });
  const theme = () => document.body.classList.contains("dark-mode") ? "dark" : "positron";

  async function readJSON(url) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, { signal: controller.signal, credentials: "omit" });
      if (!response.ok) throw new Error(`Map resource: ${response.status}`);
      return await response.json();
    } finally { window.clearTimeout(timer); }
  }

  function loadCSS(url) {
    if (!cssCache.has(url)) cssCache.set(url, new Promise((resolve, reject) => {
      const link = document.createElement("link");
      const timer = window.setTimeout(() => link.onerror(), 12000);
      link.rel = "stylesheet"; link.href = url;
      link.onload = () => { window.clearTimeout(timer); resolve(); };
      link.onerror = () => { window.clearTimeout(timer); link.remove(); cssCache.delete(url); reject(new Error("Map CSS unavailable")); };
      document.head.append(link);
    }));
    return cssCache.get(url);
  }

  async function mapStyle(name) {
    if (!styleCache.has(name)) styleCache.set(name,
      readJSON(`https://tiles.openfreemap.org/styles/${name}`).catch(error => { styleCache.delete(name); throw error; }));
    const style = JSON.parse(JSON.stringify(await styleCache.get(name)));
    const dark = name === "dark";
    // Preserve upstream streets, multilingual labels, capitals and collision rules.
    style.layers.forEach(layer => {
      if (layer.type === "background") layer.paint["background-color"] = dark ? "#1b2923" : "#f2f4f1";
      if (layer.id === "water") layer.paint["fill-color"] = dark ? "#111c18" : "#dce7e2";
      if (layer.id === "waterway") layer.paint["line-color"] = dark ? "#233d32" : "#cadcd3";
      if (layer.id === "landuse_residential") layer.paint["fill-color"] = dark ? "#223027" : "#e9eeea";
      if (layer.id === "park" || layer.id === "landuse_park") layer.paint["fill-color"] = dark ? "#25382b" : "#e0e9df";
      if (layer.type === "symbol" && layer["source-layer"] === "place") layer.paint = { ...layer.paint,
        "text-color": dark ? "#c4d2c9" : "#58695f", "text-halo-color": dark ? "#1b2923" : "#f2f4f1", "text-halo-width": 1.2 };
    });
    // Dark's upstream style groups capitals with other cities. Give national
    // capitals the same explicit treatment as Positron at regional zoom levels.
    if (dark && style.sources.openmaptiles) style.layers.push({
      id: "travel-basemap-capitals", type: "symbol", source: "openmaptiles", "source-layer": "place", minzoom: 3, maxzoom: 12,
      filter: ["all", ["==", ["get", "class"], "city"], ["==", ["get", "capital"], 2]],
      layout: { "text-field": ["coalesce", ["get", "name:en"], ["get", "name_en"], ["get", "name:latin"], ["get", "name"]],
        "text-font": ["Noto Sans Bold"], "text-size": ["interpolate", ["linear"], ["zoom"], 3, 11, 8, 15],
        "text-anchor": "bottom", "text-offset": [0, -0.4] },
      paint: { "text-color": "#d7e2db", "text-halo-color": "#1b2923", "text-halo-width": 1.2 }
    });
    return style;
  }

  // Same Natural Earth I projection as the offline geography generator.
  function overviewPoint(lon, lat) {
    const lambda = lon * Math.PI / 180, phi = lat * Math.PI / 180;
    const p2 = phi * phi, p4 = p2 * p2;
    return { x: 500 + 174 * lambda * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
      y: 260 - 174 * phi * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4))) };
  }

  document.querySelectorAll("[data-travel-map]").forEach(root => {
    if (root.dataset.initialized) return;
    root.dataset.initialized = "true";
    const canvas = root.querySelector(".travel-map__canvas"), mount = root.querySelector("[data-travel-interactive]");
    const overview = root.querySelector(".travel-map__world"), pins = root.querySelector("[data-travel-pins]");
    const filters = [...root.querySelectorAll("[data-travel-filter]")], groups = [...root.querySelectorAll("[data-country-group]")];
    const buttons = [...root.querySelectorAll("[data-travel-city]")];
    const countryNames = new Map(groups.map(group => [group.dataset.countryGroup, group.dataset.countryName]));
    const stories = new Map([...root.querySelectorAll(".travel-map__journals [data-travel-story]")].map(story => [story.dataset.travelStory, story]));
    const cities = buttons.map(button => ({ id: button.dataset.travelCity, name: button.textContent.trim(), country: button.dataset.country,
      trip: button.dataset.trip, coordinates: [Number(button.dataset.lon), Number(button.dataset.lat)] }));
    const places = root.querySelector(".travel-map__places"), title = root.querySelector("[data-travel-selection-name]");
    const subtitle = root.querySelector("[data-travel-selection-country]"), storyPanel = root.querySelector("[data-travel-selected-stories]");
    const status = root.querySelector("[data-travel-status]"), retry = root.querySelector("[data-travel-retry]");
    const controls = root.querySelector(".travel-map__controls");
    const zoomIn = root.querySelector('[data-travel-zoom="in"]'), zoomOut = root.querySelector('[data-travel-zoom="out"]');
    let country = "all", selected = null, map = null, ready = false;
    let starting = false, generation = 0, startupTimer, themeGeneration = 0, selectionRevision = 0;
    let countries, currentTheme, styleReady = false;
    const visibleCities = () => cities.filter(city => country === "all" || city.country === country);
    const cityData = () => ({ type: "FeatureCollection", features: visibleCities().map(city => ({ type: "Feature", id: city.id,
      properties: { id: city.id, name: city.name, country: city.country }, geometry: { type: "Point", coordinates: city.coordinates } })) });
    const palette = () => {
      const css = getComputedStyle(root);
      return { accent: css.getPropertyValue("--site-accent").trim(), surface: css.getPropertyValue("--site-surface").trim(),
        ink: css.getPropertyValue("--site-ink").trim(), water: css.getPropertyValue("--travel-water").trim() };
    };

    function renderOverview() {
      pins.replaceChildren();
      const unit = 1000 / (overview.getBoundingClientRect().width || 800), clusters = [];
      visibleCities().forEach(city => {
        const point = overviewPoint(...city.coordinates);
        const group = clusters.find(item => item.country === city.country && Math.hypot(item.x - point.x, item.y - point.y) < 28 * unit);
        if (group) group.items.push(city);
        else clusters.push({ ...point, country: city.country, items: [city] });
      });
      clusters.forEach(cluster => {
        const group = document.createElementNS(SVG, "g");
        group.setAttribute("class", "travel-map__pin"); group.setAttribute("transform", `translate(${cluster.x} ${cluster.y})`);
        const dot = document.createElementNS(SVG, "circle"); dot.setAttribute("r", (cluster.items.length > 1 ? 12 : 5) * unit); group.append(dot);
        if (cluster.items.length > 1) {
          const text = document.createElementNS(SVG, "text"); text.setAttribute("font-size", 11 * unit); text.textContent = cluster.items.length; group.append(text);
        }
        pins.append(group);
      });
      overview.querySelectorAll("[data-country-code]").forEach(path => path.classList.toggle("is-current", path.dataset.countryCode === country));
    }

    function renderSelection() {
      selectionRevision++;
      const city = cities.find(item => item.id === selected);
      filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.travelFilter === country)));
      buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.travelCity === selected)));
      groups.forEach(group => { group.hidden = country !== "all" && group.dataset.countryGroup !== country; });
      subtitle.textContent = city ? countryNames.get(city.country) : (country === "all" ? "Explore the map" : "Travel journals");
      title.textContent = city ? city.name : (countryNames.get(country) || "Choose a country or a city");
      const tripIds = city ? [city.trip] : [...new Set(visibleCities().map(item => item.trip))];
      storyPanel.replaceChildren();
      if (country === "all") {
        const help = document.createElement("p"); help.textContent = "Find the travel journal behind each place."; storyPanel.append(help);
      } else tripIds.forEach(id => { if (stories.has(id)) storyPanel.append(stories.get(id).cloneNode(true)); });
      renderOverview();
      if (styleReady && map?.getSource("travel-places")) {
        map.getSource("travel-places").setData(cityData());
        map.setPaintProperty("travel-points", "circle-radius", ["case", ["==", ["get", "id"], selected || ""], 8, 5.5]);
        map.setFilter("travel-selected-label", ["==", ["get", "id"], selected || ""]);
        map.setPaintProperty("travel-country-fill", "fill-color", ["case", ["==", ["get", "code"], country], palette().accent,
          document.body.classList.contains("dark-mode") ? "#82ad98" : "#6c9c86"]);
      }
    }

    function moveToSelection(duration = 650) {
      if (!ready || !map) return;
      const city = cities.find(item => item.id === selected);
      if (city) { map.easeTo({ center: city.coordinates, zoom: 12.5, ...animation(duration) }); return; }
      const points = visibleCities().map(item => item.coordinates);
      const bounds = country === "all" ? [[-174, -56], [180, 78]] : [
        [Math.min(...points.map(p => p[0])), Math.min(...points.map(p => p[1]))],
        [Math.max(...points.map(p => p[0])), Math.max(...points.map(p => p[1]))] ];
      map.fitBounds(bounds, { padding: { top: 76, bottom: 56, left: 36, right: 36 }, maxZoom: country === "all" ? 1.6 : 8.5, ...animation(duration) });
    }
    function selectCountry(code) { country = code; selected = null; renderSelection(); moveToSelection(); }
    function selectCity(id) {
      const city = cities.find(item => item.id === id); if (!city) return;
      country = city.country; selected = id; renderSelection(); moveToSelection();
    }
    function updateZoom() {
      if (!map) return;
      zoomIn.disabled = map.getZoom() >= map.getMaxZoom() - 0.01;
      zoomOut.disabled = map.getZoom() <= map.getMinZoom() + 0.01;
    }

    function addTravelLayers() {
      if (!map || map.getSource("travel-places")) return;
      const p = palette(), firstLabel = map.getStyle().layers.find(layer => layer.type === "symbol")?.id;
      map.addSource("travel-countries", { type: "geojson", data: countries });
      map.addLayer({ id: "travel-country-fill", type: "fill", source: "travel-countries", maxzoom: 6,
        paint: { "fill-color": "#6c9c86", "fill-opacity": ["interpolate", ["linear"], ["zoom"], 0, 0.32, 4, 0.16, 6, 0] } }, firstLabel);
      map.addLayer({ id: "travel-country-outline", type: "line", source: "travel-countries", maxzoom: 6,
        paint: { "line-color": p.accent, "line-width": 1, "line-opacity": ["interpolate", ["linear"], ["zoom"], 0, 0.6, 4, 0.35, 6, 0] } }, firstLabel);
      map.addSource("travel-places", { type: "geojson", data: cityData(), cluster: true, clusterRadius: 34, clusterMaxZoom: 11 });
      map.addLayer({ id: "travel-clusters", type: "circle", source: "travel-places", filter: ["has", "point_count"],
        paint: { "circle-color": p.accent, "circle-radius": 16, "circle-stroke-color": p.surface, "circle-stroke-width": 2 } });
      map.addLayer({ id: "travel-counts", type: "symbol", source: "travel-places", filter: ["has", "point_count"],
        layout: { "text-field": ["get", "point_count_abbreviated"], "text-font": ["Noto Sans Bold"], "text-size": 12, "text-allow-overlap": true }, paint: { "text-color": p.surface } });
      map.addLayer({ id: "travel-points", type: "circle", source: "travel-places", filter: ["!", ["has", "point_count"]],
        paint: { "circle-color": p.accent, "circle-radius": 5.5, "circle-stroke-color": p.surface, "circle-stroke-width": 2 } });
      map.addLayer({ id: "travel-point-hit", type: "circle", source: "travel-places", filter: ["!", ["has", "point_count"]],
        paint: { "circle-color": p.accent, "circle-radius": 20, "circle-opacity": 0 } });
      const labels = { "text-field": ["get", "name"], "text-font": ["Noto Sans Regular"], "text-size": 12, "text-anchor": "top", "text-offset": [0, 1.1], "text-optional": true };
      const labelPaint = { "text-color": p.ink, "text-halo-color": p.water, "text-halo-width": 2 };
      map.addLayer({ id: "travel-place-labels", type: "symbol", source: "travel-places", minzoom: 5,
        filter: ["!", ["has", "point_count"]], layout: labels, paint: labelPaint });
      map.addLayer({ id: "travel-selected-label", type: "symbol", source: "travel-places", filter: ["==", ["get", "id"], selected || ""],
        layout: { ...labels, "text-allow-overlap": true, "text-font": ["Noto Sans Bold"] }, paint: labelPaint });
      styleReady = true; renderSelection();
    }

    function featureAt(point) {
      if (!styleReady || !map) return null;
      const layers = ["travel-clusters", "travel-point-hit", "travel-country-fill"].filter(id => map.getLayer(id));
      const features = map.queryRenderedFeatures(point, { layers });
      return features.find(f => f.layer.id === "travel-clusters") || features.find(f => f.layer.id === "travel-point-hit") || features[0];
    }
    function fallBack() {
      generation++; themeGeneration++; window.clearTimeout(startupTimer);
      ready = false; starting = false; styleReady = false;
      if (map) { map.remove(); map = null; }
      mount.replaceChildren(); mount.hidden = true; controls.hidden = true;
      canvas.setAttribute("aria-busy", "false"); root.classList.remove("is-loading", "is-interactive"); overview.removeAttribute("hidden");
      status.textContent = "Detailed map unavailable. The local overview and travel journals are still here.";
      retry.hidden = false; renderOverview();
    }

    async function start() {
      if (starting || ready) return;
      starting = true; const attempt = ++generation;
      retry.hidden = true; canvas.setAttribute("aria-busy", "true"); root.classList.add("is-loading");
      status.textContent = "Loading the detailed map…";
      startupTimer = window.setTimeout(() => { if (generation === attempt) fallBack(); }, 22000);
      try {
        currentTheme = theme();
        const [engine, , initialStyle, countryData] = await Promise.all([
          import(root.dataset.mapLibrary), loadCSS(root.dataset.mapCss), mapStyle(currentTheme), readJSON(root.dataset.mapCountries) ]);
        if (generation !== attempt) return;
        countries = countryData; engine.setWorkerUrl(root.dataset.mapWorker); mount.hidden = false;
        map = new engine.Map({ container: mount, style: initialStyle, center: [4, 20], zoom: 0.6, minZoom: -1, maxZoom: 16,
          renderWorldCopies: false, attributionControl: false,
          dragPan: true, dragRotate: false, pitchWithRotate: false, touchPitch: false, keyboard: true,
          cooperativeGestures: true, canvasContextAttributes: { antialias: true } });
        map.touchZoomRotate.disableRotation();
        map.addControl(new engine.AttributionControl({ compact: true }), "bottom-right");
        map.getCanvas().setAttribute("aria-label", "Travel map. Arrow keys pan; plus and minus zoom. Travel destinations are also in the place list below.");
        map.on("style.load", addTravelLayers);
        map.on("load", () => {
          if (generation !== attempt) return;
          window.clearTimeout(startupTimer); addTravelLayers(); ready = true; starting = false;
          root.classList.remove("is-loading"); root.classList.add("is-interactive"); canvas.setAttribute("aria-busy", "false");
          // SVGElement has no reflected HTMLElement.hidden property.
          overview.setAttribute("hidden", ""); controls.hidden = false;
          status.textContent = "Drag to explore · + / − to zoom · Ctrl / ⌘ + scroll, or use two fingers on touchscreens.";
          moveToSelection(0); updateZoom(); if (theme() !== currentTheme) changeTheme();
        });
        map.on("error", event => {
          // Individual tile/font errors may recover. Failed basemap metadata
          // would leave an empty canvas even if the engine later emits "load".
          const source = event.sourceId && map?.getStyle()?.sources[event.sourceId];
          const failedURL = event.error?.url;
          const sameResource = (a, b) => {
            try {
              const first = new URL(a, document.baseURI), second = new URL(b, document.baseURI);
              return first.origin === second.origin && first.pathname === second.pathname;
            } catch (_) { return false; }
          };
          if ((!event.sourceId && !ready && !styleReady) ||
            (source?.type === "vector" && source.url && failedURL && sameResource(source.url, failedURL))) fallBack();
        });
        map.on("webglcontextlost", event => { event.originalEvent?.preventDefault(); fallBack(); });
        map.on("zoom", updateZoom);
        map.on("click", async event => {
          const feature = featureAt(event.point); if (!feature) return;
          if (feature.layer.id === "travel-clusters") {
            const activeMap = map, revision = selectionRevision;
            try {
              const zoom = await activeMap.getSource("travel-places").getClusterExpansionZoom(Number(feature.properties.cluster_id));
              if (map === activeMap && ready && revision === selectionRevision) map.easeTo({ center: feature.geometry.coordinates, zoom, ...animation(500) });
            } catch (_) { /* Country/theme changes may replace this source. */ }
          } else if (feature.layer.id === "travel-point-hit") selectCity(feature.properties.id);
          else if (countryNames.has(feature.properties.code)) selectCountry(feature.properties.code);
        });
        map.on("mousemove", event => { map.getCanvas().style.cursor = featureAt(event.point) ? "pointer" : ""; });
      } catch (_) { if (generation === attempt) fallBack(); }
    }

    async function changeTheme() {
      if (!ready || !map || theme() === currentTheme) return;
      const change = ++themeGeneration, next = theme(), activeMap = map;
      try {
        const nextStyle = await mapStyle(next);
        if (change !== themeGeneration || map !== activeMap || theme() !== next) return;
        currentTheme = next; styleReady = false;
        // setStyle preserves the camera; style.load restores our sources/layers.
        map.setStyle(nextStyle, { diff: false });
      } catch (_) {
        if (change !== themeGeneration || map !== activeMap || theme() !== next) return;
        status.textContent = "The alternate map theme is unavailable. You can keep exploring or retry."; retry.hidden = false;
      }
    }

    filters.forEach(button => { button.disabled = false; button.addEventListener("click", () => selectCountry(button.dataset.travelFilter)); });
    buttons.forEach(button => { button.disabled = false; button.addEventListener("click", () => selectCity(button.dataset.travelCity)); });
    zoomIn.addEventListener("click", () => { if (ready) map.zoomIn(animation(400)); });
    zoomOut.addEventListener("click", () => { if (ready) map.zoomOut(animation(400)); });
    root.querySelector("[data-travel-reset]").addEventListener("click", () => { selectCountry("all"); places.open = false; });
    retry.addEventListener("click", () => { if (map) fallBack(); start(); });
    new MutationObserver(changeTheme).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    if ("ResizeObserver" in window) new ResizeObserver(() => { if (map) map.resize(); else renderOverview(); }).observe(canvas);
    else window.addEventListener("resize", () => { if (map) map.resize(); else renderOverview(); });
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); start(); }
      }, { rootMargin: "300px" }); observer.observe(canvas);
    } else start();
    renderSelection();
  });
})();
