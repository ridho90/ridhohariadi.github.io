// Hero "lamp": a lens that follows the pointer and reveals the back-of-house line.
// The revealed text is decorative (aria-hidden); the same words are printed below the headline.
(() => {
  const lamp = document.querySelector("[data-lamp]");
  if (!lamp || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let frame = 0;
  const place = (x, y) => {
    lamp.style.setProperty("--x", x);
    lamp.style.setProperty("--y", y);
  };

  lamp.classList.add("is-live");

  // One short peek on load so touch and keyboard visitors see the idea too.
  setTimeout(() => lamp.classList.add("is-peek"), 600);
  setTimeout(() => lamp.classList.remove("is-peek"), 2600);

  lamp.addEventListener("pointermove", (event) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = lamp.getBoundingClientRect();
      place(`${((event.clientX - box.left) / box.width) * 100}%`, `${((event.clientY - box.top) / box.height) * 100}%`);
      lamp.classList.add("is-hover");
    });
  });
  lamp.addEventListener("pointerleave", () => {
    cancelAnimationFrame(frame);
    lamp.classList.remove("is-hover");
  });
})();
