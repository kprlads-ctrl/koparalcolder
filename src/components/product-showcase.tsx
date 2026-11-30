"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ProductImages } from "@/data/product-images";
import { categories, products } from "@/data/products";
import { categoryDescriptions } from "@/data/category-descriptions";
import { href, paths, type Locale } from "@/data/site";
import { AnimatedButton } from "./animated-button";
import { Media } from "./media";

export function ProductShowcase({ locale, images }: { locale: Locale; images: ProductImages }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const reduce = useReducedMotion();
  const tr = locale === "tr";
  const category = categories[active];
  const models = products.filter((product) => product.category === category.id);
  const model = models.find((entry) => images[entry.slug]?.length);
  return <div className="family-explorer">
    <div className="family-options" role="group" aria-label={tr ? "Ürün aileleri" : "Product families"}>
      {categories.map((entry, index) => <button key={entry.id} type="button" aria-pressed={index === active} aria-controls={id}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}
        onFocus={() => setActive(index)} onClick={() => setActive(index)}>
        <span>{entry.title[locale]}</span>{index === active && <motion.i className="family-indicator" layoutId={reduce ? undefined : "family-indicator"} aria-hidden="true" />}<ArrowUpRight size={18} aria-hidden="true" />
      </button>)}
    </div>
    <div id={id} className="family-panel">
      <motion.div className="family-scene" key={category.id} initial={reduce ? false : { opacity: .45, x: 17 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduce ? 0 : .3 }}>
        <div className="family-photo">
          {model ? images[model.slug].map((image) => <Media key={image.src} asset={image} locale={locale} className="family-product" sizes="(max-width: 768px) 44vw, 37vw" />) :
            <p>{tr ? "Ürün görselleri hazırlanıyor." : "Product imagery coming soon."}</p>}
        </div>
        <div className="family-copy">
          <div><p className="v3-kicker">{models.length} {tr || models.length === 1 ? "model" : "models"}</p><h3>{category.title[locale]}</h3><p>{categoryDescriptions[category.id][locale]}</p></div>
          <AnimatedButton variant="primary" href={href(locale, paths.products + "#" + category.id)}>{tr ? "Modelleri keşfet" : "Explore models"}</AnimatedButton>
        </div>
      </motion.div>
    </div>
  </div>;
}

