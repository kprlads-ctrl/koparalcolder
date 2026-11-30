"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Expand, X } from "lucide-react";
import type { MediaAsset } from "@/data/media";
import type { Locale } from "@/data/site";
import { Media } from "./media";

export function DefenseGallery({ images, locale }: { images: MediaAsset[]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const tr = locale === "tr";
  const other = (active + 1) % images.length;

  return <figure className="defense-gallery">
    <div className="defense-gallery-composition">
      <div className="defense-gallery-main">
        <AnimatePresence initial={false}>
          <motion.div key={active} className="defense-gallery-layer" initial={reduce ? false : { opacity: 0, x: 17, clipPath: "inset(0 0 0 12%)" }}
            animate={{ opacity: 1, x: 0, clipPath: "inset(0)" }} exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: reduce ? 0 : .42 }}>
            <Media asset={images[active]} locale={locale} className="defense-gallery-image" sizes="(max-width: 720px) 92vw, 58vw" priority={active === 0} />
          </motion.div>
        </AnimatePresence>
        <button type="button" className="defense-expand" aria-label={tr ? "Görseli büyüt" : "Enlarge image"} onClick={() => dialog.current?.showModal()}><Expand size={18} aria-hidden="true" /></button>
      </div>
      <button type="button" className="defense-gallery-support" onClick={() => setActive(other)} aria-label={images[other].alt[locale]}>
        <Media asset={images[other]} locale={locale} className="defense-gallery-image" inline sizes="(max-width: 720px) 40vw, 28vw" />
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </div>
    <div className="defense-gallery-bar">
      <span className="defense-gallery-number">{String(active + 1).padStart(2,"0")} / {String(images.length).padStart(2,"0")}</span>
      <div className="defense-gallery-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / images.length})` }} /></div>
      <div className="defense-gallery-thumbs" role="group" aria-label={tr ? "Görsel seçimi" : "Select image"}>
        {images.map((image,index) => <button type="button" key={image.src} aria-label={image.alt[locale]} aria-pressed={active === index} onClick={() => setActive(index)}>
          <Media asset={image} locale={locale} inline className="defense-thumb" sizes="105px" />
        </button>)}
      </div>
    </div>

    <dialog ref={dialog} className="document-dialog" aria-labelledby={id} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className="document-dialog-content"><header><h2 id={id}>{images[active].alt[locale]}</h2><button type="button" aria-label={tr ? "Kapat" : "Close"} onClick={() => dialog.current?.close()}><X /></button></header>
      <Media asset={images[active]} locale={locale} className="document-lightbox-image" sizes="720px" /></div>
    </dialog>
    <figcaption>{tr ? "Temsili araç görselleri" : "Illustrative vehicle imagery"}</figcaption>
  </figure>;
}

