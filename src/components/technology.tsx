"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { media } from "@/data/media";
import { t, type Locale } from "@/data/site";
import { Media } from "./media";

const layers = [
  { title: t("Kabin iklimlendirme", "Cabin climate control"), detail: t("Sürücü ve yolcu alanları için araç iklimlendirme çözümleri.", "Climate control solutions for driver and passenger areas.") },
  { title: t("Yük alanı soğutma", "Cargo refrigeration"), detail: t("Sıcaklık kontrollü taşımaya yönelik frigorik soğutucular.", "Transport refrigeration units for temperature-controlled cargo.") },
  { title: t("Elektrikli sistemler", "Electric systems"), detail: t("Elektrikli monoblok klima ve frigorik soğutucu ürün grupları.", "Electric monoblock air conditioning and transport refrigeration ranges.") },
];

export function Technology({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  return <div className="technology-grid">
    <figure className="tech-figure">
      <div className="tech-scene technical-grid">
        {media.vehicle && <Media asset={media.vehicle} locale={locale} className="tech-vehicle" />}
        {media.technologyProduct && <Media asset={media.technologyProduct} locale={locale} className="tech-product" />}
        <svg className={`airflow airflow-${active}`} viewBox="0 0 600 340" aria-hidden="true">
          <circle cx="300" cy="170" r="102" /><circle cx="300" cy="170" r="128" />
          <path d="M30 125 C170 125 158 247 300 220 S453 104 570 126" />
          <path d="M30 170 C170 170 176 84 300 139 S455 235 570 170" />
          <path d="M30 215 C164 215 205 131 300 173 S433 185 570 215" />
        </svg>
      </div>
      <figcaption>{locale === "tr" ? "Temsili hava akışı görselleştirmesi" : "Illustrative airflow visualization"}</figcaption>
    </figure>
    <div className="tech-options">
      {layers.map((layer, index) => <div key={layer.title.en}>
        <button type="button" aria-expanded={active === index} aria-controls={`technology-panel-${index}`} onClick={() => setActive(index)}>
          <span className="mono">{String(index + 1).padStart(2, "0")}</span><strong>{layer.title[locale]}</strong><span aria-hidden="true">{active === index ? "−" : "+"}</span>
        </button>
        <div id={`technology-panel-${index}`}>
          <AnimatePresence initial={false}>
            {active === index && <motion.p initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : .2 }}>{layer.detail[locale]}</motion.p>}
          </AnimatePresence>
        </div>
      </div>)}
    </div>
  </div>;
}
