"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Download, Expand, X } from "lucide-react";
import { categories } from "@/data/products";
import { media } from "@/data/media";
import type { Locale } from "@/data/site";
import { AnimatedHeading } from "./animated-heading";
import { AnimatedButton } from "./animated-button";
import { Documents } from "./documents";
import { Media } from "./media";

export function CertificateCenter({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const [filter, setFilter] = useState(0);
  const tabs = tr ? ["Tümü", "Sertifikalar", "ATP tip test raporları"] : ["All", "Certificates", "ATP type test reports"];
  const documents = filter === 1 ? media.certificates.slice(0, 5) : filter === 2 ? media.certificates.slice(5) : media.certificates;
  return <section className="shell v4-document-center">
    <div className="v4-editorial-intro"><AnimatedHeading text={tr ? "Kalite politikamız" : "Our quality policy"} />
      <p>{tr ? "Kalite yönetim sistemimizin belgelendirilmesi ve sürekli iyileştirme, COLDER kalite politikasının parçasıdır. Yayımlanmış sertifikaları ve ATP tip test raporlarını aşağıda inceleyebilirsiniz." : "Certification of our quality management system and continuous improvement are part of COLDER’s quality policy. Browse our published certificates and ATP type test reports below."}</p></div>
    <div className="v4-choice" role="group" aria-label={tr ? "Belge türü" : "Document type"}>{tabs.map((tab, index) => <button key={tab} type="button" aria-pressed={index === filter} onClick={() => setFilter(index)}>{tab}</button>)}</div>
    <div className="v4-fade" key={filter}><Documents documents={documents} locale={locale} /></div>
  </section>;
}

export function CatalogCenter({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const catalog = media.catalog[0];
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const node = event.currentTarget, bounds = node.getBoundingClientRect();
    node.style.setProperty("--book-y", ((event.clientX - bounds.left) / bounds.width - .5) * 10 + "deg");
    node.style.setProperty("--book-x", ((event.clientY - bounds.top) / bounds.height - .5) * -8 + "deg");
  };
  return <section className="shell v4-catalog">
    <div className="book-stage" onPointerMove={tilt} onPointerLeave={(event) => {
      event.currentTarget.style.removeProperty("--book-x"); event.currentTarget.style.removeProperty("--book-y");
    }}><div className="catalog-book"><Media asset={catalog.preview} locale={locale} className="book-cover" sizes="320px" /></div></div>
    <div><p className="v3-kicker">PDF · {catalog.pages} {tr ? "sayfa" : "pages"}</p><AnimatedHeading text={catalog.title[locale]} />
      <ul className="catalog-families">{categories.map((entry) => <li key={entry.id}>{entry.title[locale]}</li>)}</ul>
      <div className="story-actions">
        <AnimatedButton variant="primary" onClick={() => { setOpen(true); dialog.current?.showModal(); }}>{tr ? "PDF’yi ön izle" : "Preview PDF"}</AnimatedButton>
        <AnimatedButton href={catalog.src} target="_blank" icon={<Expand size={16} />}>{tr ? "Tam ekran incele" : "Open full screen"}</AnimatedButton>
        <AnimatedButton href={catalog.src} download variant="text" icon={<Download size={16} />}>{tr ? "İndir" : "Download"}</AnimatedButton>
      </div>
    </div>
    <dialog ref={dialog} className="document-dialog v4-pdf-dialog" aria-label={catalog.title[locale]} onClose={() => setOpen(false)}>
      <div className="document-dialog-content"><header><h2>{tr ? "Katalog ön izlemesi" : "Catalog preview"}</h2><button type="button" aria-label={tr ? "Kapat" : "Close"} onClick={() => dialog.current?.close()}><X /></button></header>
      {open && <iframe title={catalog.title[locale]} src={catalog.src} />}
      <footer><AnimatedButton variant="text" href={catalog.src} target="_blank">{tr ? "PDF’yi yeni sekmede aç" : "Open PDF in a new tab"}</AnimatedButton></footer></div>
    </dialog>
  </section>;
}

