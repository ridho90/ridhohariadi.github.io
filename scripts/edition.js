import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();
media.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.to(".orbit g", {
    rotation:17, transformOrigin:"50% 50%", yPercent:-12, ease:"none",
    scrollTrigger:{trigger:".cover", start:"top 10%", end:"bottom top", scrub:true}
  });
  for (const story of document.querySelectorAll(".story")) {
    ScrollTrigger.create({
      trigger:story, start:"top center", end:"bottom center", toggleClass:"current"
    });
  }
  for (const trigger of document.querySelectorAll(".flow")) {
    if (trigger.getBoundingClientRect().top < innerHeight) continue;
    trigger.classList.add("waiting");
    ScrollTrigger.create({
      trigger, start:"top 90%", once:true,
      onEnter:() => trigger.classList.replace("waiting","play")
    });
  }
  for (const title of document.querySelectorAll(".caption h3 b, .room h3 b")) {
    // Keep headings readable when arriving via a deep link or keyboard.
    if (title.getBoundingClientRect().top < innerHeight) continue;
    gsap.from(title, {
      yPercent:110, duration:20/30, ease:"expo.out",
      scrollTrigger:{trigger:title.parentElement, start:"top 96%", once:true}
    });
  }
  return () => document.querySelectorAll(".waiting,.play,.current").forEach(
    el => el.classList.remove("waiting","play","current")
  );
});

media.add({
  motion:"(prefers-reduced-motion:no-preference)",
  narrow:"(max-width:740px)"
}, ({conditions}) => {
  if (!conditions.motion) return;
  const shift = conditions.narrow ? 3 : 6;
  for (const trigger of document.querySelectorAll(".stage")) {
    const timeline = gsap.timeline({
      scrollTrigger:{trigger, start:"top bottom", end:"bottom top", scrub:true},
      defaults:{ease:"none"}
    });
    timeline.fromTo(trigger.querySelector(".phone"), {yPercent:shift}, {yPercent:-shift}, 0)
      .fromTo(trigger.querySelector(".wide"), {"--drift":shift/2+"%"}, {"--drift":-shift/2+"%"}, 0);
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
        transform: link.matches(":hover,:focus-visible") ? "scale(1.035)" : "scale(1)"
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
