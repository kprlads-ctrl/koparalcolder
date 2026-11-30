import { media } from "@/data/media";
import { href, paths, t, type Locale } from "@/data/site";
import { applicationCopy, Applications, DefenseFeature, ProjectFeature } from "./applications";
import { AnimatedButton } from "./animated-button";
import { Documents } from "./documents";
import { AnimatedHeading, AnimatedLine } from "./animated-heading";
import { HeroSlider } from "./hero-slider";
import { Media } from "./media";
import { ProcessTimeline } from "./process-timeline";
import { ProductShowcase } from "./product-showcase";
import { DealerTeaser } from "./dealers-page";
import { productImages } from "@/data/product-images";
import { CorporatePhilosophyExperience } from "./corporate-philosophy-experience";

export const copy = {
  tagline: t("Ticari araç soğutma ve iklimlendirme teknolojileri.", "Commercial vehicle refrigeration and climate control technology."),
  company: t("Adana’da ticari araçlar için soğutma ve iklimlendirme sistemleri üretiyoruz.", "We manufacture commercial vehicle refrigeration and climate control systems in Adana, Türkiye."),
  ...applicationCopy,
  catalog: t("COLDER ürün gruplarına ilişkin kataloglar.", "Catalogs covering the COLDER product ranges."),
  certificates: t("Kurumsal sertifikalar ve uygunluk belgeleri.", "Corporate certificates and conformity documents."),
};

export function Action({ to, children, primary = false }: { to: string; children: React.ReactNode; primary?: boolean }) {
  return <AnimatedButton href={to} variant={primary ? "primary" : "outline"}>{children}</AnimatedButton>;
}

export function Home({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const catalog = media.catalog[0];
  const images = productImages();
  return <div className="home-story v3-home surface-home">
    <HeroSlider slides={media.hero} locale={locale} />
    <section className="home-company-editorial surface-company-intro" data-line-section>
      <div className="shell">
        <div className="home-company-grid">
          <div className="home-company-copy">
            <p className="v3-kicker">COLDER · {tr ? "Kurumsal" : "Company"}</p>
            <AnimatedHeading text={tr ? "İklimlendirmede" : "Climate control,"} accent={tr ? "mühendisliğin gücü." : "powered by engineering."} />
            <p>{copy.company[locale]}</p>
            <AnimatedButton href={href(locale, paths.company)}>{tr ? "COLDER hakkında" : "About COLDER"}</AnimatedButton>
          </div>
          <figure className="home-factory-shot" data-image-reveal>
            <Media asset={media.factory} locale={locale} className="home-company-photo" sizes="(max-width: 720px) 92vw, 51vw" />
            <figcaption>{tr ? "Temsili üretim görseli" : "Illustrative production image"}</figcaption>
          </figure>
          <AnimatedLine />
        </div>
      </div>
    </section>
    <section id="urun-yakin-plan" className="v3-families v3-space surface-product-families"><div className="shell" id="urun-dunyasi">
      <AnimatedHeading className="v3-heading" text={tr ? "Ürün" : "Product"} accent={tr ? "aileleri" : "families"} />
      <ProductShowcase locale={locale} images={images} />
    </div></section>

    <ProcessTimeline locale={locale} />
    <Applications locale={locale} />
    <DefenseFeature locale={locale} />
    <ProjectFeature locale={locale} />

    <div className="shell home-directions"><CorporatePhilosophyExperience locale={locale} />
      <div className="direction-links">
        <AnimatedButton variant="text" href={href(locale, paths.company + "#temel-degerler")}>{tr ? "Temel değerlerimiz" : "Our core values"}</AnimatedButton>
        <AnimatedButton variant="text" href={href(locale, paths.company + "#kalite-politikasi")}>{tr ? "Kalite politikamız" : "Our quality policy"}</AnimatedButton>
      </div>
    </div>

    <section className="shell v3-space v3-quality">
      <div><p className="v3-kicker">{tr ? "Kalite" : "Quality"}</p><AnimatedHeading text={tr ? "Sertifikalar ve test raporları" : "Certificates and test reports"} />
        <AnimatedButton variant="text" href={href(locale, paths.certificates)}>{tr ? "Tüm belgeleri incele" : "View all documents"}</AnimatedButton></div>
      <Documents documents={media.certificates.slice(0, 3)} locale={locale} />
    </section>

    <DealerTeaser locale={locale} />
    <section className="shell v3-partner">
      <article className="partner-contact partner-contact-photo">
        <Media asset={media.vision} locale={locale} className="partner-photo" cover sizes="(max-width: 850px) 92vw, 50vw" />
        <svg className="partner-air" viewBox="0 0 650 210" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-30 188C123 155 218 215 355 133S520 62 680 56" />
          <path d="M-30 203C123 170 218 230 355 148S520 77 680 71" />
          <path d="M-30 218C123 185 218 245 355 163S520 92 680 86" />
        </svg>
        <div><AnimatedHeading text={tr ? "Geleceğin çözümlerini birlikte üretelim." : "Let’s build tomorrow’s solutions together."} />
          <AnimatedButton variant="secondary" href={href(locale, paths.contact)}>{tr ? "İletişime geçin" : "Get in touch"}</AnimatedButton></div>
      </article>
      <article className="partner-catalog" data-image-reveal>
        <div><AnimatedHeading text={tr ? "Tüm teknolojilerimiz tek bir katalogda." : "All our technologies in one catalog."} />
          <AnimatedButton variant="primary" href={catalog.src} download>{tr ? "Kataloğu indir" : "Download the catalog"}</AnimatedButton></div>
        <Media asset={catalog.preview} locale={locale} className="partner-cover" sizes="180px" />
      </article>
    </section>
  </div>;
}




