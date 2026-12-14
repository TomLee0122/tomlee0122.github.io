// Entries remain visible without scripts or animation support.
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

  const observer = new IntersectionObserver(entries => {
    let delay = 0;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (reduced.matches || target.matches(":focus-within")) continue;
      target.animate([
        { opacity: 0, translate: "0 10px" },
        { opacity: 1, translate: "0 0" }
      ], { duration: 360, delay, easing: "ease-out", fill: "backwards" });
      delay = Math.min(delay + 80, 240);
    }
  });

  document.querySelectorAll(".timeline__card").forEach(card => observer.observe(card));
})();
