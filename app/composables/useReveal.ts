import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Options {
  onTrigger?: (name: string) => void;
}

export function useReveal(opts: Options = {}) {
  onMounted(() => {
    const setScale = () => {
      const sc = Math.max(0.5, Math.min(1, (window.innerHeight - 250) / 580));
      document.documentElement.style.setProperty("--comp-scale", String(sc));
    };
    setScale();
    window.addEventListener("resize", setScale);

    const reveal = (el: HTMLElement) => {
      el.style.opacity = "1";
      el.style.transform = el.dataset.final ?? "translateY(0)";
      if (el.dataset.trigger) opts.onTrigger?.(el.dataset.trigger);
    };

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-io]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(reveal);
    } else {
      gsap.registerPlugin(ScrollTrigger);
      els.forEach((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => reveal(el),
        }),
      );
    }

    onBeforeUnmount(() => {
      window.removeEventListener("resize", setScale);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    });
  });
}
