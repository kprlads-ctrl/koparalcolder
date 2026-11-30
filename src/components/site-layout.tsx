import type { Metadata } from "next";
import type { ReactNode } from "react";
import { media } from "@/data/media";
import { type Locale } from "@/data/site";
import { Header } from "./header";
import { Brand } from "./media";
import { Experience, Preloader } from "./experience";
import { Footer } from "./footer";

export const siteMetadata: Metadata = { metadataBase: new URL("https://colder.com.tr"), icons: media.logo.src };

export function SiteLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const tr = locale === "tr";
  return <html lang={locale}><body id="site-top">
    <a className="skip" href="#main">{tr ? "İçeriğe geç" : "Skip to content"}</a>
    <Preloader><Brand locale={locale} /></Preloader>
    <Header locale={locale} />
    {children}
    <Footer locale={locale} />
    <Experience />
  </body></html>;
}


