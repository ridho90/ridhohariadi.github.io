// Let the first frame paint before parsing the animation libraries.
const portrait = document.querySelector(".portrait img");
portrait.decode().catch(() => {}).then(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const script = document.createElement("script");
    script.src = new URL("edition.js", document.querySelector("script[data-motion]").src);
    document.head.append(script);
  }));
});

const copy = document.querySelector(".copy");
const statusLine = document.querySelector(".copy-status");
const address = document.querySelector(".big-mail").href.slice("mailto:".length);
const indonesian = document.documentElement.lang === "id";
let clearStatus;
copy.hidden = false;
copy.addEventListener("click", async () => {
  clearTimeout(clearStatus);
  try {
    await navigator.clipboard.writeText(address);
    statusLine.textContent = indonesian ? "Alamat email disalin." : "Email address copied.";
    clearStatus = setTimeout(() => { statusLine.textContent = ""; }, 3000);
  } catch {
    statusLine.textContent = (indonesian ? "Salin secara manual: " : "Copy manually: ") + address;
  }
});
