"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { href, paths, t, type Locale } from "@/data/site";
import { AnimatedButton } from "./animated-button";
import { Media } from "./media";

const points = [
  { x: 27, y: 15, category: "ilave-tavan-klimasi", title: t("Tavan ünitesi bölgesi", "Rooftop unit area"), detail: t("Araç tavanı, tavan tipi iklimlendirme uygulamaları için değerlendirilen yerleşim bölgelerinden biridir.", "The roof is one of the installation areas considered for rooftop climate control.") },
  { x: 71, y: 43, category: "kabin-klimasi", title: t("Ön kabin bölgesi", "Front cabin area"), detail: t("Kabin iklimlendirmesinde yerleşim, ön konsolun ve yolcu alanının yapısına göre değerlendirilir.", "Cabin climate control placement depends on the dashboard and passenger-area layout.") },
];

export function VehicleSystems({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const id = useId();
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const active = points[index];
  return <div className="systems-layout">
    <figure className="systems-vehicle">
      <div className="systems-frame">
        <Media asset={{ src: "/hero/mercedes-exterior.webp", alt: t("Minibüsün dış görünümü ve tavan klima ünitesi", "Exterior of a minibus with a rooftop air conditioning unit") }} locale={locale} className="systems-image" sizes="(max-width: 768px) 92vw, 56vw" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="systems-lines" aria-hidden="true"><path d={`M ${active.x} ${active.y} L ${active.x + 9} ${active.y} L 96 52`} /></svg>
        {points.map((point, number) => <button key={point.category} type="button" className="systems-point" style={{ left: point.x + "%", top: point.y + "%" }} aria-label={point.title[locale]} aria-pressed={index === number} aria-controls={id} onClick={() => setIndex(number)}><Plus size={17} aria-hidden="true" /></button>)}
      </div>
      <figcaption>{tr ? "Temsili yerleşim bölgeleri" : "Illustrative installation areas"}</figcaption>
    </figure>
    <div className="systems-info" id={id}>
      <motion.div key={active.category} initial={reduce ? false : { opacity: .4, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .25 }}>
        <h3>{active.title[locale]}</h3>
        <p>{active.detail[locale]}</p>
        <AnimatedButton variant="text" href={href(locale, paths.products + "#" + active.category)}>{tr ? "İlgili ürün ailesi" : "Related product family"}</AnimatedButton>
      </motion.div>
    </div>
  </div>;
}

