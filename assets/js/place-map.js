// A closed preview makes no requests to the map provider. Keep an opened
// iframe mounted so a reader's zoom and pan survive collapsing it.
(() => {
  const narrow = window.matchMedia("(max-width: 850px)");
  const maps = [...document.querySelectorAll(".place-map")];

  function mount(canvas) {
    const template = canvas.querySelector("template");
    if (template) template.replaceWith(template.content.cloneNode(true));
  }

  const observer = "IntersectionObserver" in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.target.hidden) continue;
      observer.unobserve(entry.target);
      mount(entry.target);
    }
  }, { rootMargin: "400px 0px" });

  maps.forEach((map, index) => {
    const button = map.querySelector("button");
    const canvas = map.querySelector(".place-map__canvas");
    canvas.id = "place-map-panel-" + index;
    button.setAttribute("aria-controls", canvas.id);
    const name = map.querySelector("strong");
    name.id = "place-map-name-" + index;
    button.setAttribute("aria-describedby", name.id);
    button.hidden = false;

    function expand(open) {
      button.setAttribute("aria-expanded", String(open));
      canvas.hidden = !open;
      if (observer) observer.unobserve(canvas);
      if (!open || !canvas.querySelector("template")) return;
      if (observer && !canvas.hasAttribute("data-manual")) observer.observe(canvas);
      else mount(canvas);
    }

    function adapt() {
      if (!canvas.hasAttribute("data-manual")) {
        expand(!narrow.matches && !map.hasAttribute("data-collapsed"));
      }
    }

    button.addEventListener("click", () => {
      canvas.setAttribute("data-manual", "");
      expand(canvas.hidden);
    });
    adapt();
    narrow.addEventListener?.("change", adapt);
  });
})();
