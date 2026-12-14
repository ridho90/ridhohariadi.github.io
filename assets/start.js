// Let the first frame paint before parsing the animation libraries.
const portrait = document.querySelector(".portrait img");
portrait.decode().catch(() => {}).then(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const script = document.createElement("script");
    script.src = new URL("edition.js", document.querySelector("script[data-motion]").src);
    document.head.append(script);
  }));
});
