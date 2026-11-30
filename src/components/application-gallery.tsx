"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Expand, X } from "lucide-react";
import type { MediaAsset } from "@/data/media";
import type { Locale } from "@/data/site";
import { Media } from "./media";

export function ApplicationGallery({ images, locale }: { images: MediaAsset[]; locale: Locale }) {
  const tr = locale === "tr";
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  return <figure className="v4-gallery">
    <div className="v4-gallery-stage">
      <AnimatePresence initial={false}>
        <motion.div key={active} className="v4-gallery-layer" initial={reduced ? false : { opacity: 0, x: 24, clipPath: "inset(0 0 0 15%)" }}
          animate={{ opacity: 1, x: 0, clipPath: "inset(0)" }} exit={{ opacity: 0, x: -24 }} transition={{ duration: reduced ? 0 : .35 }}>
          <Media asset={images[active]} locale={locale} className="v4-gallery-image" sizes="(max-width: 800px) 90vw, 65vw" />
        </motion.div>
      </AnimatePresence>
      <button className="gallery-expand" type="button" aria-label={tr ? "Görseli büyüt" : "Enlarge image"} onClick={() => dialog.current?.showModal()}><Expand size={18} /></button>
    </div>
    <div className="v4-thumbnails" role="group" aria-label={tr ? "Araç görselleri" : "Vehicle images"}>
      {images.map((image, index) => <button type="button" key={image.src} aria-label={image.alt[locale]} aria-pressed={index === active} onClick={() => setActive(index)}>
        <Media asset={image} locale={locale} className="v4-thumb" inline sizes="120px" />
      </button>)}
    </div>
    <figcaption>{tr ? "Temsili araç görselleri" : "Illustrative vehicle imagery"}</figcaption>
    <dialog ref={dialog} className="document-dialog" aria-labelledby={title} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className="document-dialog-content"><header><h2 id={title}>{images[active].alt[locale]}</h2><button type="button" aria-label={tr ? "Kapat" : "Close"} onClick={() => dialog.current?.close()}><X /></button></header>
      <Media asset={images[active]} locale={locale} className="document-lightbox-image" sizes="720px" /></div>
    </dialog>
  </figure>;
}

type ProjectTab = { title: string; description: string; request: string; images?: MediaAsset[]; requestLabel: string };
export function ProjectTabs({ tabs, locale }: { tabs: ProjectTab[]; locale: Locale }) {
  const [active, setActive] = useState(0);
  const tr = locale === "tr";
  useEffect(() => {
    const sync = () => {
      const index = Number(location.hash.match(/^#proje-(\d+)$/)?.[1]) - 1;
      if (Number.isInteger(index) && index >= 0 && index < tabs.length) setActive(index);
    };
    sync(); window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [tabs.length]);
  return <div className="v4-project-tabs">
    <div className="v4-choice" role="group" aria-label={tr ? "Proje türü" : "Project type"}>
      {tabs.map((tab, index) => <button type="button" key={tab.title} aria-pressed={index === active} onClick={() => { setActive(index); history.replaceState(null, "", "#proje-" + (index + 1)); }}>{tab.title}</button>)}
    </div>
    {tabs.map((tab, index) => <section key={tab.title} hidden={active !== index} id={"proje-" + (index + 1)} className={`v4-project-panel ${tab.images?.length ? "" : "project-panel-copy"}`}>
      {active === index && <>{!!tab.images?.length && <div className="v4-project-media"><ApplicationGallery images={tab.images} locale={locale} /></div>}<div><h2>{tab.title}</h2><p>{tab.description}</p><a className="animated-button button-primary" href={tab.request}>{tab.requestLabel} ↗</a></div></>}
    </section>)}
  </div>;
}
