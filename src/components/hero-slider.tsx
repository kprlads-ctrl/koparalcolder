"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { MediaAsset } from "@/data/media";
import { href, paths, t, type Locale } from "@/data/site";
import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { Media } from "./media";
import { AnimatedButton } from "./animated-button";

const duration = 4500;
const titles = [
  { lead: t("Her yolculukta,", "Every journey,"), accent: t("ideal iklim.", "the ideal climate."), copy: t("Ticari araçlar için geliştirilen profesyonel iklimlendirme sistemleri.", "Professional climate control systems developed for commercial vehicles.") },
  { lead: t("Mühendislikle şekillenen", "Engineered for"), accent: t("konfor.", "comfort."), copy: t("Farklı araç tiplerine ve kullanım ihtiyaçlarına özel iklimlendirme çözümleri.", "Climate control solutions tailored to different vehicles and applications.") },
  { lead: t("Her koşula uygun", "Climate control for"), accent: t("iklimlendirme.", "every condition."), copy: t("Yolcu taşımacılığından özel araç uygulamalarına uzanan ürün ailesi.", "A product range spanning passenger transport and special-purpose vehicles.") },
];
const imageSizes = "(max-width: 850px) 100vw, 80vw";
const movement: Variants = {
  enter: (direction: number) => ({ x: direction * 36, clipPath: direction > 0 ? "inset(0 0 0 32%)" : "inset(0 32% 0 0)", opacity: 0 }),
  center: { x: 0, clipPath: "inset(0 0 0 0)", opacity: 1 },
  exit: (direction: number) => ({ x: direction * -30, opacity: 0, transition: { duration: 1, ease: [0.65, 0, 0.35, 1], opacity: { duration: 0.42, delay: 0.58 } } }),
};

export function HeroSlider({ slides, locale }: { slides: MediaAsset[]; locale: Locale }) {
  const tr = locale === "tr";
  const root = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const gesture = useRef<number | null>(null);
  const elapsed = useRef(0);
  const reduce = useReducedMotion();
  const [scene, setScene] = useState({ index: 0, direction: 1, serial: 0 });
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const step = useCallback((direction: number) => {
    elapsed.current = 0;
    if (progress.current) progress.current.style.transform = "scaleX(0)";
    setScene((old) => ({ index: (old.index + direction + slides.length) % slides.length, direction, serial: old.serial + 1 }));
  }, [slides.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || focused || reduce || !visible) return;
    let tick = 0;
    let previous = performance.now();
    function update(now: number) {
      if (!document.hidden) elapsed.current += Math.min(50, now - previous);
      previous = now;
      if (elapsed.current >= duration) step(1);
      if (progress.current) progress.current.style.transform = `scaleX(${elapsed.current / duration})`;
      tick = requestAnimationFrame(update);
    }
    tick = requestAnimationFrame(update);
    return () => cancelAnimationFrame(tick);
  }, [paused, focused, reduce, visible, step]);

  for (const asset of slides.slice(1)) {
    const { props } = getImageProps({ src: asset.src, alt: "", fill: true, sizes: imageSizes });
    preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: props.sizes });
  }
  const text = titles[scene.index];
  return <section ref={root} className="home-slider home-slider-editorial" aria-label={tr ? "COLDER araç sahneleri" : "COLDER vehicle scenes"}
    onKeyDown={(event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault(); step(event.key === "ArrowRight" ? 1 : -1);
    }} onFocus={() => setFocused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="v5-hero-composition">
    <div className="slider-visual" onDragStart={(event) => event.preventDefault()} onPointerDown={(event) => {
      if (event.button !== 0 || !event.isPrimary) return;
      gesture.current = event.clientX;
      event.currentTarget.setPointerCapture(event.pointerId);
    }} onPointerUp={(event) => {
      if (gesture.current === null) return;
      const distance = event.clientX - gesture.current;
      gesture.current = null;
      if (Math.abs(distance) >= 38) step(distance < 0 ? 1 : -1);
    }} onPointerCancel={() => { gesture.current = null; }}>
      <AnimatePresence initial={false} custom={scene.direction}>
        <motion.div key={scene.serial} className={`slide-layer slide-${scene.index}`} data-active="true" custom={scene.direction} variants={movement}
          initial={reduce ? false : "enter"} animate="center" exit={reduce ? undefined : "exit"}
          transition={{ duration: reduce ? 0 : 1, ease: [0.65, 0, 0.35, 1] }}>
          <div className="scene-photo"><span className="slider-edge" aria-hidden="true" style={{ "--scene-source": `url("${slides[scene.index].src}")` } as React.CSSProperties} />
          <Media asset={slides[scene.index]} locale={locale} priority={scene.serial === 0} sizes={imageSizes} className="slider-image" /></div>
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="shell v5-hero-content"><div className="slider-copy-motion" key={scene.serial}><div className="slider-copy">
      <p className="v3-kicker">{tr ? "Ticari araç iklimlendirme" : "Commercial vehicle climate control"}</p>
      <h1><span className="scene-title-line"><span>{text.lead[locale]}</span></span>{" "}
        <span className="scene-title-line"><em>{text.accent[locale]}</em></span></h1>
      <span className="scene-title-rule" aria-hidden="true" />
      <p>{text.copy[locale]}</p>
      <div className="story-actions">
        <AnimatedButton variant="primary" href="#urun-yakin-plan">{tr ? "Ürünleri keşfet" : "Explore products"}</AnimatedButton>
        <AnimatedButton href={href(locale, paths.catalog)}>{tr ? "Kataloğu incele" : "View catalog"}</AnimatedButton>
      </div>
    </div></div></div>
    <div className="shell v5-hero-rail"><div className="slider-controls" aria-label={tr ? "Sahne kontrolleri" : "Scene controls"} role="group">
      <span className="mono slider-count"><span key={scene.serial}>{String(scene.index + 1).padStart(2, "0")}</span> / {String(slides.length).padStart(2, "0")}</span>
      <AnimatedButton variant="icon" onClick={() => step(-1)} label={tr ? "Önceki sahne" : "Previous scene"}><ChevronLeft size={19} /></AnimatedButton>
      <AnimatedButton variant="icon" onClick={() => step(1)} label={tr ? "Sonraki sahne" : "Next scene"}><ChevronRight size={19} /></AnimatedButton>
      <AnimatedButton variant="icon" className="slider-play" onClick={() => setPaused((value) => !value)} label={paused ? (tr ? "Otomatik geçişi başlat" : "Start autoplay") : (tr ? "Otomatik geçişi durdur" : "Pause autoplay")}>{paused ? <Play size={16} /> : <Pause size={16} />}</AnimatedButton>
      <span className="slider-progress" aria-hidden="true"><span ref={progress} /></span>
    </div></div>
    </div>
  </section>;
}





