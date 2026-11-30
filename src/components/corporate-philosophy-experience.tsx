"use client";

import { useEffect, useId, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { company } from "@/data/company";
import { media } from "@/data/media";
import { t, type Locale } from "@/data/site";
import { AnimatedHeading } from "./animated-heading";
import { Media } from "./media";

gsap.registerPlugin(ScrollTrigger);

const panels = [
  { anchor: "misyon", title: t("Misyonumuz", "Our mission"), copy: company.mission, image: media.mission },
  { anchor: "vizyon", title: t("Vizyonumuz", "Our vision"), copy: company.vision, image: media.vision },
];

export function CorporatePhilosophyExperience({ locale }: { locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const manual = useRef(false);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const id = useId();
  const tr = locale === "tr";
  const panel = panels[active];

  useEffect(() => {
    const section = root.current;
    const bar = progress.current;
    if (!section || !bar) return;
    function followHash() {
      const index = panels.findIndex(({ anchor }) => location.hash === "#" + anchor);
      if (index >= 0) {
        manual.current = true;
        setActive(index);
      }
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    const match = gsap.matchMedia();
    match.add("(min-width: 851px) and (prefers-reduced-motion: no-preference)", () => {
      let phase = -1;
      function resetManual() {
        manual.current = false;
        bar?.style.removeProperty("--selection");
      }
      const trigger = ScrollTrigger.create({
        trigger: section, start: "top 87%", end: "bottom 29%",
        onUpdate(self) {
          bar.style.setProperty("--scroll-progress", String(self.progress));
          const next = Number(self.progress >= 0.53);
          if (phase === next) return;
          phase = next;
          if (!manual.current) setActive(next);
        },
        onLeave: resetManual,
        onLeaveBack: resetManual,
      });
      return () => { trigger.kill(); bar.style.removeProperty("--scroll-progress"); };
    });
    return () => { match.revert(); window.removeEventListener("hashchange", followHash); };
  }, []);

  function select(index: number) {
    manual.current = true;
    progress.current?.style.setProperty("--selection", String((index + 1) / panels.length));
    setActive(index);
  }

  return <section ref={root} className="corporate-philosophy" data-stage={active + 1} aria-labelledby={id + "-heading"}>
    <div id={id + "-heading"}><AnimatedHeading text={tr ? "Bugünün ihtiyaçları," : "Today’s needs,"} accent={tr ? "yarının teknolojileri." : "tomorrow’s technology."} /></div>
    <div className="philosophy-layout">
      <div className="philosophy-content">
        <div className="philosophy-tabs" role="tablist" aria-label={tr ? "Misyon ve vizyon" : "Mission and vision"}>
          {panels.map(({ anchor, title }, index) => <button key={anchor} id={anchor} type="button" role="tab"
            ref={(element) => { tabs.current[index] = element; }}
            aria-selected={active === index} aria-controls={id + "-panel"} tabIndex={active === index ? 0 : -1}
            onClick={() => select(index)} onKeyDown={(event) => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              const next = event.key === "Home" ? 0 : event.key === "End" ? panels.length - 1 : 1 - index;
              select(next);
              tabs.current[next]?.focus();
            }}><span className="mono philosophy-tab-number">0{index + 1}</span>{title[locale]}</button>)}
          <span className="philosophy-tab-indicator" style={{ transform: `translateX(${active * 100}%)` }} aria-hidden="true" />
        </div>
        <div role="tabpanel" id={id + "-panel"} aria-labelledby={panel.anchor} tabIndex={0}>
          <div key={active} className="philosophy-description"><h3>{panel.title[locale]}</h3><p>{panel.copy[locale]}</p></div>
        </div>
      </div>
      <figure className="philosophy-figure technical-frame">
        <div className="philosophy-image-frame">
          <AnimatePresence initial={false}>
            <motion.div className="philosophy-layer" key={active}
              initial={reduce ? false : { opacity: 0, x: active ? "8%" : "-8%", clipPath: active ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" }}
              animate={{ opacity: 1, x: 0, clipPath: "inset(0)" }} exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.10 } }}
              transition={{ duration: reduce ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}>
              <Media asset={panel.image} locale={locale} className="philosophy-image" sizes="(max-width: 720px) 92vw, 52vw" />
            </motion.div>
          </AnimatePresence>
        </div>
        <figcaption>{tr ? "Temsili görsel" : "Illustrative image"}</figcaption>
      </figure>
    </div>
    <div className="philosophy-navigation">
      <span className="mono">0{active + 1} / 0{panels.length}</span>
      <span className="philosophy-progress" aria-hidden="true"><span ref={progress} style={{ transform: `scaleX(var(--selection, var(--scroll-progress, ${(active + 1) / panels.length})))` }} /></span>
      <button type="button" className="philosophy-arrow" onClick={() => select(0)} disabled={active === 0} aria-label={tr ? "Misyona dön" : "Show mission"}><ChevronLeft size={18} /></button>
      <button type="button" className="philosophy-arrow" onClick={() => select(1)} disabled={active === 1} aria-label={tr ? "Vizyona geç" : "Show vision"}><ChevronRight size={18} /></button>
    </div>
  </section>;
}
