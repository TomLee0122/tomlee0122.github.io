(() => {
  "use strict";
  const card = document.querySelector(".home-visitors");
  const homes = ["/", "/index.html", "/home_CN", "/home_CN/", "/home_CN/index.html"];
  if (!card || !homes.includes(location.pathname)) return;

  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const useLocalD1 = local && new URLSearchParams(location.search).get("local_d1") === "1";
  if (local && card.dataset.endpoint) return; // A production build copied to localhost stays offline.
  if (!local && (!card.dataset.endpoint || location.origin !== card.dataset.origin)) return;

  const zh = card.lang === "zh";
  const locale = zh ? "zh-CN" : "en-US";
  const numbers = new Intl.NumberFormat(locale);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const get = selector => card.querySelector(selector);
  const label = get(".home-visitors__total small");
  const number = get("strong");
  const plot = get(".home-visitors__plot");
  const svg = get(".home-visitors__chart");
  const axis = get(".home-visitors__axis");
  const tooltip = get("output");
  const buttons = card.querySelectorAll("button[data-days]");
  let data, points, range = "all";
  let displayedTotal, frame;

  const ago = (today, offset) => new Date(Date.parse(today) - offset * 86400000).toISOString().slice(0, 10);
  const dateLabel = (date, options) => new Date(date).toLocaleDateString(locale, { timeZone: "UTC", ...options });

  // Jekyll alone needs no server or credentials. Keep this browser's own visit dates only.
  function preview() {
    const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/Chicago" }).format();
    const key = "home-visitors-preview";
    const stored = JSON.parse(localStorage.getItem(key) || "null");
    const since = stored?.since || today;
    const dates = (stored?.dates || []).filter(day => day >= ago(today, 59) && day < today);
    dates.push(today);
    localStorage.setItem(key, JSON.stringify({ since, dates }));
    const period = n => ({
      total: 1,
      previous: Number(dates.some(day => day >= ago(today, 2 * n - 1) && day < ago(today, n - 1)))
    });
    return {
      today, since, periods: { 7: period(7), 30: period(30) },
      days: dates.map(day => ({ day, total: 1 })),
      months: [{ month: since.slice(0, 7), total: 1 }]
    };
  }

  // Only the development template includes this control. Samples are never stored or sent.
  function enablePreviewControls() {
    const note = get(".home-visitors__preview");
    if (!local || !note) return;
    note.hidden = false;
    const status = note.querySelector("span");
    if (useLocalD1) {
      status.textContent = zh ? "本地预览 · D1" : "Local preview · D1";
      return;
    }
    const original = data;
    const toggle = note.querySelector("button");
    toggle.hidden = false;
    function updateNote() {
      const sample = data !== original;
      status.textContent = sample ? (zh ? "本地预览 · 示例数据" : "Local preview · Sample data")
        : (zh ? "本地预览 · 仅当前浏览器" : "Local preview · This browser only");
      toggle.textContent = sample ? (zh ? "返回本地统计" : "Back to local stats") : (zh ? "查看示例" : "Show sample");
    }
    toggle.onclick = () => {
      if (data === original) {
        const today = data.today;
        const first = new Date(today.slice(0, 7) + "-01");
        const months = [54, 82, 73, 140, 69, 122, 96, 125, 163, 140, 205, 124].map((total, i) => {
          const date = new Date(first);
          date.setUTCMonth(date.getUTCMonth() + i - 11);
          return { month: date.toISOString().slice(0, 7), total };
        });
        const daily = [11, 14, 8, 10, 13, 15, 19, 11, 9, 7, 12, 13, 8, 10, 18, 25, 21, 13, 15, 9, 12, 14, 20, 17, 14, 18, 24, 19, 22, 28];
        data = {
          today, since: months[0].month + "-01", months,
          days: daily.map((total, i) => ({ day: ago(today, 29 - i), total })),
          periods: { 7: { total: 118, previous: 86 }, 30: { total: 319, previous: 282 } }
        };
      } else data = original;
      updateNote();
      render();
    };
    updateNote();
  }

  function browserId() {
    try {
      const key = "home-visitor-id";
      let id = localStorage.getItem(key);
      if (!id) {
        id = crypto.randomUUID();
        localStorage.setItem(key, id);
      }
      return id;
    } catch {
      return null; // Disabled storage means read-only, avoiding a new ID on each reload.
    }
  }

  async function load() {
    if (local && !useLocalD1) return preview();
    const endpoint = useLocalD1 ? "http://127.0.0.1:8787/" : new URL(card.dataset.endpoint);
    if (!local && endpoint.protocol !== "https:") throw new Error("Expected HTTPS");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(endpoint, {
        method: "POST", credentials: "omit", redirect: "error", referrerPolicy: "no-referrer",
        headers: { "Content-Type": "application/json" }, signal: controller.signal,
        body: JSON.stringify({ path: location.pathname, visitor: browserId() })
      });
      if (!response.ok) throw new Error("Visitor service unavailable");
      return await response.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  // All-time is cumulative by first visit. Daily points never get summed for a unique total.
  function series() {
    if (range === "all") {
      const months = new Map(data.months.map(row => [row.month, row.total]));
      const result = [];
      const date = new Date((data.since || data.today).slice(0, 7) + "-01");
      let count = 0;
      while (date.toISOString().slice(0, 10) <= data.today) {
        count += months.get(date.toISOString().slice(0, 7)) || 0;
        result.push({ date: date.toISOString(), count });
        date.setUTCMonth(date.getUTCMonth() + 1);
      }
      return result;
    }
    const days = new Map(data.days.map(row => [row.day, row.total]));
    return Array.from({ length: Number(range) }, (_, i) => {
      const date = ago(data.today, range - 1 - i);
      return { date, count: days.get(date) || 0 };
    }).filter(point => !data.since || point.date >= data.since);
  }

  function caption() {
    if (!data.since) return zh ? "暂无记录" : "No visits yet";
    let first = data.since;
    if (range !== "all") {
      const { total, previous } = data.periods[range];
      if (previous && data.since <= ago(data.today, range * 2 - 1)) {
        const change = ((total - previous) / previous).toLocaleString(locale, {
          style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero"
        });
        return zh ? `较前 ${range} 天 ${change}` : `${change} vs prior ${range} days`;
      }
      const startOfRange = ago(data.today, range - 1);
      if (first < startOfRange) first = startOfRange;
    }
    const start = dateLabel(first, { year: "numeric", month: "short", day: "numeric" });
    return zh ? `自 ${start} 起` : `Since ${start}`;
  }

  function pointLabel(point) {
    return dateLabel(point.date, range === "all" ? { month: "short", year: "numeric" } : { month: "short", day: "numeric" });
  }

  function draw() {
    if (!points || plot.hidden) return;
    const width = svg.clientWidth;
    if (!width) return;
    const max = Math.max(1, ...points.map(p => p.count));
    const step = (width - 18) / (points.length - 1);
    const coords = points.map((p, i) => ({
      x: 9 + i * step, y: 64 - 52 * p.count / max
    }));
    let d = `M${coords[0].x} ${coords[0].y}`;
    for (let i = 1; i < coords.length; i++) {
      const a = coords[i - 1], b = coords[i], mid = (a.x + b.x) / 2;
      d += ` C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`;
    }
    const last = coords[coords.length - 1];
    const trend = range === "all" ? (zh ? "累计访客" : "Cumulative visitors") : (zh ? "每日访客" : "Daily visitors");
    axis.firstElementChild.textContent = pointLabel(points[0]);
    axis.lastElementChild.textContent = pointLabel(points[points.length - 1]);
    plot.setAttribute("aria-label", trend);
    tooltip.hidden = true;
    // The SVG is generated only from numeric coordinates. No fabricated history before day one.
    svg.innerHTML = `
      <defs><linearGradient id="visitors-fill" x2="0" y2="1">
        <stop stop-color="currentColor" stop-opacity=".2"/>
        <stop offset="1" stop-color="currentColor" stop-opacity=".01"/>
      </linearGradient></defs>
      <path stroke="var(--site-border)" stroke-dasharray="3 5" d="M0 12H${width} M0 38H${width}"/>
      <path fill="url(#visitors-fill)" d="${d} V70 H9 Z"/>
      <path class="home-visitors__line" d="${d}" pathLength="1" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <g fill="currentColor" transform="translate(${last.x} ${last.y})">
        <circle r="8" opacity=".15"/><circle r="4"/>
      </g>`;
    const marker = svg.querySelector("g");
    function select(i) {
      const { x, y } = coords[i];
      marker.setAttribute("transform", `translate(${x} ${y})`);
      tooltip.textContent = pointLabel(points[i]) + " · " + numbers.format(points[i].count);
      tooltip.hidden = false;
      const half = tooltip.offsetWidth / 2;
      tooltip.style.left = Math.max(half, Math.min(width - half, x)) + "px";
    }
    let index = points.length - 1;
    svg.onpointerdown = svg.onpointermove = event => {
      const nearest = Math.round((event.clientX - svg.getBoundingClientRect().left - 9) / step);
      index = Math.max(0, Math.min(points.length - 1, nearest));
      select(index);
    };
    const reset = () => {
      tooltip.hidden = true;
      index = points.length - 1;
      marker.setAttribute("transform", `translate(${last.x} ${last.y})`);
    };
    plot.onblur = plot.onpointerleave = reset;
    plot.onkeydown = event => {
      if (event.key === "Escape") return reset();
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      index = Math.max(0, Math.min(points.length - 1, index + (event.key === "ArrowRight" ? 1 : -1)));
      select(index);
    };
    plot.onfocus = () => select(index);
  }

  function updateTotal(total) {
    cancelAnimationFrame(frame);
    // Start from the number on screen, even if a previous transition was interrupted.
    const from = displayedTotal ?? total;
    const start = performance.now();
    function animate(now) {
      const t = motion.matches ? 1 : Math.min(1, Math.max(0, now - start) / 420);
      const value = Math.round(total + (from - total) * (1 - t) ** 3);
      if (value !== displayedTotal) {
        displayedTotal = value;
        number.textContent = numbers.format(value);
      }
      if (value !== total) frame = requestAnimationFrame(animate);
    }
    animate(start);
  }

  function render() {
    buttons.forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.days === range)));
    points = series();
    const total = range === "all" ? points[points.length - 1].count : data.periods[range].total;
    label.textContent = caption();
    get(".visually-hidden").textContent = zh ? `${total} 位独立访客` : `${numbers.format(total)} unique visitor${total === 1 ? "" : "s"}`;
    updateTotal(total);
    plot.hidden = points.length < 2;
    card.classList.toggle("is-compact", plot.hidden);
    plot.tabIndex = 0;
    plot.setAttribute("role", "group");
    draw();
  }

  async function init() {
    card.hidden = false;
    buttons.forEach(btn => { btn.disabled = true; });
    try {
      data = await load();
      const show = () => {
        enablePreviewControls();
        render();
        buttons.forEach(btn => {
          btn.disabled = false;
          btn.onclick = () => {
            if (range === btn.dataset.days) return;
            range = btn.dataset.days;
            render();
          };
        });
        let width = plot.clientWidth;
        if ("ResizeObserver" in window) new ResizeObserver(() => {
          if (width !== plot.clientWidth) { width = plot.clientWidth; draw(); }
        }).observe(plot);
      };
      if ("IntersectionObserver" in window && !motion.matches) {
        const observer = new IntersectionObserver(entries => {
          if (entries[0].isIntersecting) { observer.disconnect(); show(); }
        });
        observer.observe(card);
      } else show();
    } catch {
      label.textContent = zh ? "访客统计暂不可用" : "Visitor stats unavailable";
    }
  }

  if (document.prerendering) document.addEventListener("prerenderingchange", init, { once: true });
  else init();
})();
