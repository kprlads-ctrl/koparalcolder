import Image from "next/image";
import type { ReactNode } from "react";
import { media, type MediaAsset } from "@/data/media";
import type { Locale } from "@/data/site";

export function Brand({ locale }: { locale: Locale }) {
  return <Image src={media.logo.src} alt={media.logo.alt[locale]} width={1967} height={800} className="brand-image" />;
}

export function Media({ asset, locale, children, className = "", cover = false, priority = false, inline = false, sizes = "(max-width: 768px) 100vw, 60vw" }: {
  asset?: MediaAsset | null; locale: Locale; children?: ReactNode; className?: string; cover?: boolean; priority?: boolean; inline?: boolean; sizes?: string;
}) {
  const Frame = inline ? "span" : "div";
  return <Frame className={`media ${className}`}>
    {asset ? <Image src={asset.src} alt={asset.alt[locale]} fill preload={priority} sizes={sizes} style={{ objectFit: cover ? "cover" : "contain" }} /> : children}
  </Frame>;
}

export function Crosshair({ className = "" }: { className?: string }) {
  return <span className={`crosshair ${className}`} aria-hidden="true" />;
}



