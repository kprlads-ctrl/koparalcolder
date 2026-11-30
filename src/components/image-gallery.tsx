"use client";

import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { MediaAsset } from "@/data/media";
import type { Locale } from "@/data/site";
import { AnimatedButton } from "./animated-button";
import { Media } from "./media";

export function ImageGallery({ images, locale, product = false }: { images: MediaAsset[]; locale: Locale; product?: boolean }) {
  const tr = locale === "tr";
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const [active, setActive] = useState(0);
  const label = tr ? "Görseli büyüt" : "Enlarge image";
  const step = (offset: number) => setActive((index) => (index + offset + images.length) % images.length);
  if (!images.length) return <div className="gallery-empty">{tr ? "Ürün görseli hazırlanıyor." : "Product image coming soon."}</div>;
  return <div className={`image-gallery ${product ? "product-image-gallery" : "story-image-gallery"}`}>
    <div className="gallery-frames">{images.map((image, index) => <button type="button" className="gallery-frame" key={image.src} aria-haspopup="dialog" aria-label={label + " — " + image.alt[locale]} onClick={() => { setActive(index); dialog.current?.showModal(); }}>
      <Media asset={image} locale={locale} className="gallery-image" cover={!product} inline sizes="(max-width: 767px) 88vw, 44vw" />
      <span className="gallery-expand"><Expand size={17} aria-hidden="true" /></span>
    </button>)}</div>
    <dialog ref={dialog} className="document-dialog image-lightbox" aria-labelledby={heading} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }} onKeyDown={(event) => {
      if (images.length < 2) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); step(event.key === "ArrowLeft" ? -1 : 1); }
    }}>
      <div className="document-dialog-content">
        <header><h2 id={heading}>{images[active].alt[locale]}</h2><AnimatedButton variant="icon" label={tr ? "Kapat" : "Close"} onClick={() => dialog.current?.close()}><X size={20} /></AnimatedButton></header>
        <Media asset={images[active]} locale={locale} className="document-lightbox-image" />
        {images.length > 1 && <footer>
          <AnimatedButton variant="icon" label={tr ? "Önceki görsel" : "Previous image"} onClick={() => step(-1)}><ChevronLeft /></AnimatedButton>
          <span className="mono">{active + 1} / {images.length}</span>
          <AnimatedButton variant="icon" label={tr ? "Sonraki görsel" : "Next image"} onClick={() => step(1)}><ChevronRight /></AnimatedButton>
        </footer>}
      </div>
    </dialog>
  </div>;
}
