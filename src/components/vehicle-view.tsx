"use client";

import { useId, useState, type CSSProperties } from "react";
import { getImageProps } from "next/image";
import { Plus } from "lucide-react";
import type { VehicleScene } from "@/data/media";
import type { Locale } from "@/data/site";

export function VehicleView({ scene, locale }: { scene: VehicleScene; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const tr = locale === "tr";
  const title = scene.title[locale];
  const mobile = scene.mobilePhoto ?? scene.photo;
  const options = { alt: title + (tr ? " — COLDER klimalı minibüs" : " — Minibus with COLDER air conditioning"), sizes: scene.id === "roof" ? "(max-width: 767px) 90vw, 46vw" : "90vw" };
  const desktopImage = getImageProps({ ...options, src: scene.photo.src, width: scene.photo.width, height: scene.photo.height }).props;
  const mobileImage = scene.mobilePhoto && getImageProps({ ...options, src: mobile.src, width: mobile.width, height: mobile.height }).props;
  const frame = {
    "--unit-x": scene.photo.x + "%",
    "--unit-y": scene.photo.y + "%",
    "--mobile-x": mobile.x + "%",
    "--mobile-y": mobile.y + "%",
    "--photo-ratio": scene.photo.width + " / " + scene.photo.height,
    "--mobile-ratio": mobile.width + " / " + mobile.height,
  } as CSSProperties;
  const toggle = () => setOpen((current) => !current);

  return <figure className={`vehicle-view vehicle-view-${scene.id}`} data-vehicle-scene onKeyDown={(event) => {
    if (event.key === "Escape") setOpen(false);
  }}>
    <div className="vehicle-frame" style={frame}>
      <picture className="vehicle-photo" data-vehicle-photo>
        {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage.srcSet} sizes={mobileImage.sizes} />}
        <img {...desktopImage} alt={options.alt} />
      </picture>
      <button type="button" className="vehicle-point" aria-expanded={open} aria-controls={detailId}
        aria-label={tr ? `${title}: klima ünitesi bilgisi` : `${title}: air conditioning unit information`} onClick={toggle}>
        <Plus size={17} aria-hidden="true" />
      </button>
      <p id={detailId} className="vehicle-info" hidden={!open}>{scene.detail[locale]}</p>
    </div>
    <figcaption className="vehicle-caption"><h3>{title}</h3></figcaption>
  </figure>;
}

