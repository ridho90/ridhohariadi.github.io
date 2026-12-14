import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { animate } from "motion/mini";
import { spring } from "motion";

const clock = document.querySelector(".folio time");
const local = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta"
});
function tick() {
  clock.textContent = local.format(new Date()) + " WIB";
}
tick();
setInterval(tick, 60000);

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);
const media = gsap.matchMedia();
media.add("(prefers-reduced-motion: no-preference)", () => {
  // Keep the photograph visible even while the line work is being drawn.
  gsap.timeline({defaults:{ease:"power3.out"}})
    .from("h1 b", {yPercent:105, duration:.75, stagger:.09})
    .from(".orbit ellipse", {drawSVG:"0%", stagger:.035, duration:1.15}, .08);
  gsap.to(".orbit g", {
    rotation:17, transformOrigin:"50% 50%", yPercent:-12, ease:"none",
    scrollTrigger:{trigger:".cover", start:"top 10%", end:"bottom top", scrub:true}
  });
  for (const trigger of document.querySelectorAll(".stage")) {
    gsap.from(trigger, {
      clipPath:"inset(0 0 15% 0)", duration:.8, ease:"power3.out",
      scrollTrigger:{trigger, start:"top 92%", once:true}
    });
    gsap.fromTo(trigger.querySelector(".phone"), {yPercent:10}, {
      yPercent:-7, ease:"none",
      scrollTrigger:{trigger, start:"top bottom", end:"bottom top", scrub:true}
    });
  }
});

media.add("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)", () => {
  const events = new AbortController();
  const controls = new Map();
  for (const link of document.querySelectorAll(".story")) {
    const image = link.querySelector(".wide");
    function update() {
      controls.get(image)?.stop();
      controls.set(image, animate(image, {
        transform: link.matches(":hover,:focus-visible") ? "scale(1.055)" : "scale(1)"
      }, {type:spring, stiffness:180, damping:20}));
    }
    for (const event of ["mouseenter","mouseleave","focus","blur"]) {
      link.addEventListener(event, update, {signal:events.signal});
    }
  }
  return () => {
    events.abort();
    for (const [image, control] of controls) {
      control.cancel();
      image.style.removeProperty("transform");
    }
  };
});
