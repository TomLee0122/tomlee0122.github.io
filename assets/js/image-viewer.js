/* Native image dialog. Image links remain usable when JavaScript is unavailable. */
(() => {
  "use strict";
  const dialog = document.getElementById("image-viewer");
  // One link per diagram keeps keyboard order and the image count stable.
  const variants = [...document.querySelectorAll("a[data-photo-dark]")].map(link => ({
    link, image: link.querySelector("img"), light: link.getAttribute("href"), dark: link.dataset.photoDark
  }));
  function syncVariants() {
    const dark = document.body.classList.contains("dark-mode");
    for (const item of variants) {
      const source = dark ? item.dark : item.light;
      if (item.link.getAttribute("href") === source) continue;
      item.link.setAttribute("href", source);
      item.image.setAttribute("src", source);
      if (dialog?.open && items[index] === item.link) showImage(index);
    }
  }
  let items = [], index = 0;
  if (variants.length) {
    syncVariants();
    new MutationObserver(syncVariants).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }
  if (!dialog || typeof dialog.showModal !== "function") return;

  const stage = dialog.querySelector(".image-viewer__stage");
  const viewport = dialog.querySelector("[data-viewer-viewport]");
  const slot = dialog.querySelector("[data-viewer-image]");
  const caption = dialog.querySelector("#image-viewer-caption");
  const counter = dialog.querySelector("[data-viewer-counter]");
  const status = dialog.querySelector("[data-viewer-status]");
  const previous = dialog.querySelector("[data-viewer-previous]");
  const next = dialog.querySelector("[data-viewer-next]");
  const zoom = dialog.querySelector("[data-viewer-zoom]");
  const original = dialog.querySelector("[data-viewer-original]");
  const closeButton = dialog.querySelector("[data-viewer-close]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let request = 0, opener, closingTimer, touchStart;
  let savedOverflow = "", savedPadding = "";

  function sizeToViewport() {
    dialog.style.setProperty("--viewer-viewport-width", `${window.visualViewport?.width || window.innerWidth}px`);
    dialog.style.setProperty("--viewer-viewport-height", `${window.visualViewport?.height || window.innerHeight}px`);
  }

  function eligible(link) {
    if (!link.querySelector("img") || link.hasAttribute("download") || link.closest("[data-no-image-viewer]")) return false;
    try {
      const url = new URL(link.href, location.href);
      return /^https?:$/.test(url.protocol) && (link.hasAttribute("data-image-viewer") || /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(url.pathname));
    } catch (_) { return false; }
  }

  document.querySelectorAll("#main a[href]").forEach(link => {
    if (eligible(link)) link.setAttribute("data-image-viewer", "");
  });

  function resetZoom() {
    stage.classList.remove("is-zoomed");
    zoom.setAttribute("aria-pressed", "false");
    zoom.setAttribute("aria-label", "Zoom in");
    zoom.title = "Zoom in";
    const image = slot.querySelector("img");
    if (image) image.style.width = "";
    viewport.scrollTo(0, 0);
  }

  function captionText(link) {
    const figure = link.closest("figure");
    const note = figure?.querySelector("figcaption") || link.closest(".photo-gallery")?.querySelector(":scope > figcaption");
    if (!note) return "";
    // Inline tiles carry part of the explanation. Preserve their names in the text-only viewer.
    const copy = note.cloneNode(true);
    copy.querySelectorAll("img").forEach(tile => tile.replaceWith(tile.alt));
    return copy.textContent.trim();
  }

  function showImage(position) {
    index = (position + items.length) % items.length;
    const link = items[index];
    const thumbnail = link.querySelector("img");
    const text = link.getAttribute("title")?.trim() || captionText(link) || thumbnail.alt?.trim() || document.querySelector(".page__title")?.textContent.trim() || "Image";
    const token = ++request;
    resetZoom();
    zoom.disabled = true;
    slot.replaceChildren();
    stage.dataset.viewerState = "loading";
    status.textContent = "Loading image…";
    caption.textContent = text;
    counter.textContent = `${index + 1} / ${items.length}`;
    original.href = link.href;
    previous.hidden = next.hidden = items.length < 2;

    const image = new Image();
    if (link.closest(".photo-gallery--diagram")) image.className = "image-viewer__diagram";
    if (link.closest(".photo-gallery--tiles")) image.className = "image-viewer__tiles";
    image.alt = text;
    image.decoding = "async";
    image.draggable = false;
    image.onload = () => {
      if (token !== request || !dialog.open) return;
      slot.replaceChildren(image);
      stage.dataset.viewerState = "ready";
      zoom.disabled = false;
      if (items.length > 1) {
        const preload = new Image();
        preload.src = items[(index + 1) % items.length].href;
      }
    };
    image.onerror = () => {
      if (token !== request || !dialog.open) return;
      stage.dataset.viewerState = "error";
      status.textContent = "This image could not be loaded. Try opening the original.";
    };
    image.src = link.href;
  }

  function open(link) {
    const scope = link.closest("[data-image-gallery], .page__content, .archive, #main") || document;
    items = [...scope.querySelectorAll("a[href]")].filter(candidate => eligible(candidate) && candidate.getClientRects().length && candidate.querySelector("img").getClientRects().length && getComputedStyle(candidate).visibility !== "hidden" && getComputedStyle(candidate).pointerEvents !== "none");
    if (!items.includes(link)) items = [link];
    opener = link;
    clearTimeout(closingTimer);
    if (!dialog.open) {
      savedOverflow = document.body.style.overflow;
      savedPadding = document.body.style.paddingRight;
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbar) document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbar}px`;
      document.body.style.overflow = "hidden";
      sizeToViewport();
      dialog.showModal();
    }
    showImage(items.indexOf(link));
    requestAnimationFrame(() => { if (dialog.open) dialog.classList.add("is-visible"); });
    closeButton.focus({ preventScroll: true });
  }

  function close() {
    if (!dialog.open || !dialog.classList.contains("is-visible")) return;
    ++request;
    dialog.classList.remove("is-visible");
    closingTimer = setTimeout(() => dialog.close(), reducedMotion.matches ? 0 : 200);
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("#main a[href]");
    if (!link || !eligible(link)) return;
    event.preventDefault();
    open(link);
  });

  previous.addEventListener("click", () => showImage(index - 1));
  next.addEventListener("click", () => showImage(index + 1));
  closeButton.addEventListener("click", close);
  dialog.addEventListener("cancel", event => { event.preventDefault(); close(); });
  dialog.addEventListener("close", () => {
    ++request;
    dialog.classList.remove("is-visible");
    document.body.style.overflow = savedOverflow;
    document.body.style.paddingRight = savedPadding;
    slot.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener("click", event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) close();
  });
  dialog.addEventListener("keydown", event => {
    if (!dialog.classList.contains("is-visible") || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Tab") {
      const controls = [...dialog.querySelectorAll("button:not([disabled]), a[href]")].filter(control => control.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (items.length > 1) showImage(index + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  zoom.addEventListener("click", () => {
    const image = slot.querySelector("img");
    if (!image) return;
    if (stage.classList.contains("is-zoomed")) { resetZoom(); return; }
    const fittedWidth = image.getBoundingClientRect().width;
    stage.classList.add("is-zoomed");
    image.style.width = `${fittedWidth * 2}px`;
    zoom.setAttribute("aria-pressed", "true");
    zoom.setAttribute("aria-label", "Fit image to window");
    zoom.title = "Fit image to window";
    viewport.scrollTo((viewport.scrollWidth - viewport.clientWidth) / 2, (viewport.scrollHeight - viewport.clientHeight) / 2);
  });
  viewport.addEventListener("pointerdown", event => {
    touchStart = event.pointerType === "touch" && !stage.classList.contains("is-zoomed") ? { x: event.clientX, y: event.clientY } : null;
  });
  viewport.addEventListener("pointerup", event => {
    if (!touchStart) return;
    const dx = event.clientX - touchStart.x, dy = event.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && items.length > 1) showImage(index + (dx < 0 ? 1 : -1));
  });
  viewport.addEventListener("pointercancel", () => { touchStart = null; });
  window.addEventListener("resize", () => { if (dialog.open) { sizeToViewport(); resetZoom(); } });
  window.visualViewport?.addEventListener("resize", () => { if (dialog.open) sizeToViewport(); });
})();
