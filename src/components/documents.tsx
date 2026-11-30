"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Download, FileText, X } from "lucide-react";
import type { DocumentAsset } from "@/data/media";
import type { Locale } from "@/data/site";
import { AnimatedButton } from "./animated-button";
import { Media } from "./media";

export function Documents({ documents, locale }: { documents: DocumentAsset[]; locale: Locale }) {
  const tr = locale === "tr";
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<DocumentAsset | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  if (!documents.length) return <p>{tr ? "İndirilebilir belge henüz eklenmedi." : "Downloadable documents will appear here once available."}</p>;

  return <>
    <ul className="document-library">
      {documents.map((doc) => (
        <li key={doc.preview?.src ?? doc.src + (doc.page ?? "")}>
          <button type="button" className="document-tile" aria-haspopup="dialog" onClick={(event) => {
            trigger.current = event.currentTarget;
            setSelected(doc);

          }}>
            <Media asset={doc.preview} locale={locale} className="document-preview" inline sizes="(max-width: 767px) 47vw, 30vw">
              <span className="document-sheet"><FileText size={34} strokeWidth={1} aria-hidden="true" /><span className="mono">COLDER</span></span>
            </Media>
            <span className="document-caption">
              <span><span className="mono document-meta">{doc.archive ? (tr ? "ARŞİV" : "ARCHIVE") : doc.kind === "image" ? (tr ? "BELGE" : "DOCUMENT") : "PDF"}{doc.pages ? ` / ${doc.pages} ${tr ? "SAYFA" : "PAGES"}` : doc.page ? ` / ${tr ? "SAYFA" : "PAGE"} ${doc.page}` : ""}</span><strong>{doc.title[locale]}</strong></span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </span>
          </button>
        </li>
      ))}
    </ul>
    <dialog className="document-dialog" ref={dialog} aria-labelledby={titleId} onClose={() => {
      setSelected(null);
      trigger.current?.focus();
    }} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      {selected && <div className="document-dialog-content">
        <header><h2 id={titleId}>{selected.title[locale]}</h2>
          <button type="button" aria-label={tr ? "Kapat" : "Close"} onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
        </header>
        {selected.kind === "image" && selected.preview
          ? <Media asset={selected.preview} locale={locale} className="document-lightbox-image" />
          : <iframe title={selected.title[locale]} src={selected.src + (selected.page ? "#page=" + selected.page : "")} />}
        <footer><AnimatedButton href={selected.src + (selected.page ? "#page=" + selected.page : "")} target="_blank" variant="text">{selected.kind === "image" ? (tr ? "Orijinal görseli aç" : "Open original image") : (tr ? "PDF’yi aç" : "Open PDF")}</AnimatedButton>
          <AnimatedButton href={selected.src} download variant="text" icon={<Download size={16} />}>{selected.kind === "image" ? (tr ? "Görseli indir" : "Download image") : (tr ? "PDF’yi indir" : "Download PDF")}</AnimatedButton>
        </footer>
      </div>}
    </dialog>
  </>;
}



