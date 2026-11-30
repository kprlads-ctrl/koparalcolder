"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const pathname = usePathname();

  useEffect(() => {
    const scenes = gsap.matchMedia();
    scenes.add("(prefers-reduced-motion: no-preference)", () => {
      const sections = gsap.utils.toArray<HTMLElement>("[data-process]");
      sections.forEach((section) => {
        const line = section.querySelector("[data-process-line]");
        const steps = [...section.querySelectorAll<HTMLElement>("[data-process-step]")];
        if (!line || !steps.length) return;
        gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: {
          trigger: section, start: "top 80%", end: "bottom 65%", scrub: true,
          onUpdate: ({ progress }) => {
            const selected = Math.min(steps.length - 1, Math.floor(progress * steps.length));
            steps.forEach((step, index) => step.toggleAttribute("data-current", index === selected));
          },
        } });
      });
      return () => sections.forEach((section) => section.querySelectorAll("[data-current]").forEach((step) => step.removeAttribute("data-current")));
    });
    scenes.add("(min-width: 851px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-company-section]").forEach((section) => {
        const photo = section.querySelector("[data-company-photo]");
        const image = photo?.querySelector("img");
        const copy = section.querySelector("[data-company-copy]");
        const enter = { trigger: section, start: "top 87%", once: true };
        if (copy) gsap.from(copy.children, { autoAlpha: .55, x: section.classList.contains("company-panel-2") ? -18 : 18, y: 12, stagger: .09, duration: .62, ease: "power2.out", scrollTrigger: enter, clearProps: "opacity,visibility,transform" });
        if (photo) gsap.fromTo(photo, { clipPath: section.classList.contains("company-panel-2") ? "inset(0 0 0 21%)" : "inset(0 23% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: .75, ease: "power2.out", scrollTrigger: enter });
        if (image) gsap.fromTo(image, { scale: 1.1, yPercent: -3 }, { scale: 1.1, yPercent: 3, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    scenes.add("(prefers-reduced-motion: no-preference)", () => {
      for (const name of ["company", "defense"]) {
        const track = document.querySelector(`[data-${name}-progress]`);
        const line = track?.querySelector(`[data-${name}-line]`);
        if (track && line) gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: track, start: "top 85%", end: "bottom 75%", scrub: true } });
      }
      if (matchMedia("(min-width: 768px)").matches) {
        const bento = document.querySelector("[data-bento-reveal]");
        if (bento) gsap.from(bento.children, { y: 17, opacity: .5, duration: .55, stagger: .07, clearProps: "transform,opacity", scrollTrigger: { trigger: bento, start: "top 84%", once: true } });
      }
      for (const heading of gsap.utils.toArray<HTMLElement>("[data-heading-reveal]")) {
        const words = heading.querySelectorAll("[data-heading-word]");
        const rule = heading.querySelector("[data-heading-rule]");
        const timeline = gsap.timeline({ scrollTrigger: { trigger: heading, start: "top 93%", once: true } });
        timeline.from(words, { yPercent: 112, opacity: .2, ease: "power3.out", duration: .64, stagger: .075, immediateRender: false, clearProps: "transform,opacity" });
        if (rule) timeline.from(rule, { scaleX: 0, duration: .65, ease: "power2.out", immediateRender: false }, .14);
      }
      for (const lines of gsap.utils.toArray<SVGSVGElement>("[data-surface-lines]")) {
        const surface = lines.closest("[data-surface]");
        if (!surface) continue;
        gsap.fromTo(lines, { y: -10 }, { y: 10, ease: "none", scrollTrigger: {
          trigger: surface, start: "top bottom", end: "bottom top", scrub: true,
        } });
      }
      for (const fill of gsap.utils.toArray<HTMLElement>("[data-scroll-line]")) {
        const trigger = fill.closest("[data-line-section]");
        if (!trigger) continue;
        const axis = fill.dataset.scrollLine === "vertical" ? "scaleY" : "scaleX";
        gsap.fromTo(fill, { [axis]: 0 }, { [axis]: 1, ease: "none", scrollTrigger: { trigger, start: "top 88%", end: "bottom 63%", scrub: true } });
      }
      for (const step of gsap.utils.toArray<HTMLElement>("[data-quality-step]")) {
        gsap.from(step, { y: 12, opacity: .58, duration: .48, clearProps: "transform,opacity",
          scrollTrigger: { trigger: step, start: "top 92%", once: true } });
      }
      const page = document.querySelector("[data-page]");
      if (page) gsap.fromTo(page, { autoAlpha: .75 }, { autoAlpha: 1, duration: .3, clearProps: "opacity,visibility" });
      gsap.utils.toArray<HTMLElement>("[data-image-reveal]").forEach((image) => {
        gsap.fromTo(image, { clipPath: "inset(0 0 9% 0)" }, { clipPath: "inset(0 0 0 0)", duration: .8, clearProps: "clipPath", scrollTrigger: { trigger: image, start: "top 94%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-footer-reveal]").forEach((row) => {
        gsap.from(row.children, { y: 16, opacity: .5, stagger: .09, duration: .55, clearProps: "transform,opacity", scrollTrigger: { trigger: row, start: "top 96%", once: true } });
      });
    });
    scenes.add("(min-width: 1050px) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ autoRaf: true, anchors: { offset: -92 }, prevent: () => document.body.classList.contains("menu-open") });
      lenis.on("scroll", ScrollTrigger.update);
      const cursor = document.querySelector<HTMLElement>(".scroll-cursor");
      const move = (event: PointerEvent) => {
        if (!cursor || event.pointerType !== "mouse") return;
        cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
        cursor.classList.toggle("is-visible", Boolean((event.target as Element).closest(".slider-visual, .gallery-frame")));
      };
      const leave = () => cursor?.classList.remove("is-visible");
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("pointerleave", leave);
      return () => {
        lenis.destroy();
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerleave", leave);
        leave();
      };
    });
    const progress = document.querySelector<HTMLElement>(".page-progress");
    const track = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      scenes.revert();
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, [pathname]);

  return <><span className="page-progress" aria-hidden="true" /><span className="scroll-cursor" aria-hidden="true" /></>;
}

export function Preloader({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = panel.current;
    if (!node || document.readyState === "complete" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.classList.add("loading");
    const done = () => node.classList.add("loaded");
    window.addEventListener("load", done, { once: true });
    return () => window.removeEventListener("load", done);
  }, []);
  return <div ref={panel} className="preloader" aria-hidden="true">{children}<div /></div>;
}











