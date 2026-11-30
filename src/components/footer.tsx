import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { categories } from "@/data/products";
import { media } from "@/data/media";
import { href, navigation, paths, type Locale } from "@/data/site";
import { AnimatedButton } from "./animated-button";
import { ContactDetails } from "./site-page";
import { Brand } from "./media";

export function Footer({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  return <footer className="footer creative-footer">
    <svg className="footer-air" viewBox="0 0 1200 380" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-70 260C180 60 250 340 515 190S840 15 1280 170" />
      <path d="M-70 290C180 90 250 370 515 220S840 45 1280 200" />
      <path d="M-70 320C180 120 250 400 515 250S840 75 1280 230" />
    </svg>
    <div className="shell">
      <div className="footer-cta" data-footer-reveal>
        <h2>{tr ? "Projeniz için birlikte çözüm üretelim." : "Let’s work on a solution for your project."}</h2>
        <AnimatedButton href={href(locale, paths.contact)} variant="secondary">{tr ? "İletişime geçin" : "Get in touch"}</AnimatedButton>
      </div>
      <div className="footer-columns" data-footer-reveal>
        <div><Link className="brand-link footer-brand" href={href(locale)}><Brand locale={locale} /></Link></div>
        <nav aria-label={tr ? "Kurumsal bağlantılar" : "Company links"}>{navigation.filter(({path}) => path !== paths.products).map(({path, label}) => <Link key={path} href={href(locale, path)}>{label[locale]}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}</nav>
        <nav aria-label={tr ? "Ürün kategorileri" : "Product categories"}>{categories.map((entry) => <Link key={entry.id} href={href(locale, paths.products + "#" + entry.id)}>{entry.title[locale]}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}</nav>
        <div><ContactDetails />{media.social.map(({label,url}) => <a key={url} href={url}>{label}</a>)}</div>
      </div>
      <div className="footer-end mono"><span>© COLDER</span><span>Design &amp; Development by <a className="footer-credit" href="https://www.instagram.com/koparalmedya/" target="_blank" rel="noopener noreferrer">koparalmedya</a></span>
        <AnimatedButton variant="icon" href="#site-top" label={tr ? "Yukarı çık" : "Back to top"}><ArrowUp size={18} /></AnimatedButton>
      </div>
    </div>
  </footer>;
}
