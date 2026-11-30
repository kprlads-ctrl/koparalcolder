"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { MediaAsset } from "@/data/media";
import type { Locale } from "@/data/site";
import { AnimatedHeading } from "./animated-heading";
import { Media } from "./media";

gsap.registerPlugin(ScrollTrigger);

type Stage = { title: string; detail: string; image: MediaAsset };

export function SectionProgress({ stages, locale, title }: { stages: Stage[]; locale: Locale; title: string }) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const articles = [...section.querySelectorAll<HTMLElement>("[data-editorial-step]")];
    // Selection follows scroll even when animations are reduced.
    const triggers = articles.map((article, index) => ScrollTrigger.create({
      trigger: article, start: "top 57%", end: "bottom 57%",
      onEnter: () => setActive(index), onEnterBack: () => setActive(index),
    }));
    const match = gsap.matchMedia();
    match.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(section.querySelector(".engineering-track > span"), {
        scaleY: 1, ease: "none", scrollTrigger: { trigger: section.querySelector(".engineering-steps"), start: "top 78%", end: "bottom 51%", scrub: true },
      });
    });
    return () => { triggers.forEach((trigger) => trigger.kill()); match.revert(); };
  }, []);
  const tr = locale === "tr";
  return <section ref={root} className="engineering-story" data-line-section>
    <AnimatedHeading text={title} />
    <div className="engineering-grid">
      <figure className="engineering-sticky technical-frame">
        <div className="engineering-frame">
          <AnimatePresence initial={false}>
            <motion.div key={active} className="engineering-layer" initial={reduced ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.42 }}>
              <Media asset={stages[active].image} locale={locale} className="engineering-product" sizes="(max-width: 720px) 88vw, 41vw" />
            </motion.div>
          </AnimatePresence>
        </div>
        <figcaption><strong>{String(active + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}</strong><span>{tr ? "Temsili üretim ve mühendislik görseli" : "Illustrative production and engineering image"}</span></figcaption>
        <span className="engineering-meter" aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / stages.length})` }} /></span>
      </figure>
      <div className="engineering-steps">
        <span className="engineering-track" aria-hidden="true"><span /></span>
        {stages.map((stage, index) => <article key={stage.title} data-editorial-step data-active={index === active || undefined}>
          <span className="editorial-number">{String(index + 1).padStart(2, "0")}</span>
          <AnimatedHeading as="h3" text={stage.title} underline={false} />
          <p>{stage.detail}</p>
        </article>)}
      </div>
    </div>
  </section>;
}

