"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ProductImages } from "@/data/product-images";
import { categories, products } from "@/data/products";
import { categoryDescriptions } from "@/data/category-descriptions";
import { href, paths, type Locale } from "@/data/site";
import { Media } from "./media";

export function ProductGrid({ locale, images }: { locale: Locale; images: ProductImages }) {
  const tr = locale === "tr";
  const [filter, setFilter] = useState("");
  const reduce = useReducedMotion();
  useEffect(() => {
    const sync = () => {
      const id = location.hash.slice(1);
      setFilter(categories.some((category) => category.id === id) ? id : "");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return <div className="catalog-grid product-catalog">
    <nav className="catalog-filters" aria-label={tr ? "Ürün kategorileri" : "Product categories"}>
      <button type="button" aria-pressed={!filter} onClick={() => setFilter("")}>{tr ? "Tüm ürünler" : "All products"}</button>
      {categories.map((category) => <button key={category.id} type="button" aria-pressed={filter === category.id} onClick={() => setFilter(category.id)}>{category.title[locale]}</button>)}
    </nav>
    <motion.div key={filter} initial={reduce ? false : { opacity: .35, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : .25 }}>
      {categories.map((category) => <section key={category.id} id={category.id} className="catalog-category" hidden={Boolean(filter && category.id !== filter)}>
        <h2>{category.title[locale]}</h2><p>{categoryDescriptions[category.id][locale]}</p>
        <ul className="catalog-cards">{products.filter((entry) => entry.category === category.id).map((entry, index) => {
          const image = images[entry.slug]?.[0];
          const { coolingCapacity, boxVolume, voltage } = entry.technical;
          const spec = coolingCapacity ?? boxVolume ?? voltage;
          const specLabel = coolingCapacity ? (tr ? "Soğutma kapasitesi" : "Cooling capacity")
            : boxVolume ? (tr ? "Kasa hacmi" : "Box volume") : (tr ? "Gerilim" : "Voltage");
          return <motion.li key={entry.slug}
            initial={reduce ? false : { opacity: .72, y: 7 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .18 }} transition={{ duration: reduce ? 0 : .3, delay: reduce ? 0 : (index % 4) * .04 }}>
            <Link className="catalog-card" href={href(locale, paths.products + "/" + entry.slug)}>
              <div className="catalog-card-frame">
                {image ? <Media asset={image} locale={locale} className="catalog-card-image" sizes="(max-width: 600px) 88vw, (max-width: 1024px) 42vw, 23vw" />
                  : <span>{tr ? "Ürün görseli mevcut değil" : "Product image unavailable"}</span>}
              </div>
              <div className="catalog-card-caption">
                <span className="catalog-card-category">{category.title[locale]}</span>
                <h3>{entry.title[locale]}</h3>
                {spec && <p className="catalog-card-spec">{specLabel}<strong>{spec}</strong></p>}
                <span className="catalog-card-action">{tr ? "Ürünü incele" : "View product"}<ArrowUpRight size={18} aria-hidden="true" /></span>
              </div>
            </Link>
          </motion.li>;
        })}</ul>
      </section>)}
    </motion.div>
  </div>;
}

