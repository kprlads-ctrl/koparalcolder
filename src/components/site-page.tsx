import { technicalKeys } from "@/data/catalog-specifications";
import { media } from "@/data/media";
import { AnimatedHeading } from "./animated-heading";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { productImages } from "@/data/product-images";
import { VehicleSystems } from "./vehicle-systems";
import { categories, products } from "@/data/products";
import { contact, href, navigation, paths, t, type Locale } from "@/data/site";
import { Action, copy, Home } from "./home";
import { CatalogCenter, CertificateCenter } from "./document-centers";
import { ContactPage } from "./contact-page";
import { DealersPage } from "./dealers-page";
import { PageHero } from "./page-hero";
import { ImageGallery } from "./image-gallery";
import { ProductGrid } from "./product-grid";
import { DefensePage, ProjectsPage } from "./applications";
import { CompanyPage } from "./company-page";

const sectionCopy: Record<string, ReturnType<typeof t>> = {
  [paths.company]: copy.company, [paths.defense]: copy.defense, [paths.projects]: copy.projects,
  [paths.catalog]: copy.catalog, [paths.certificates]: copy.certificates,
};

const specs = {
  voltage: t("Gerilim", "Voltage"), coolingCapacity: t("Soğutma kapasitesi", "Cooling capacity"),
  dimensions: t("Boyutlar", "Dimensions"), weight: t("Ağırlık", "Weight"),
  boxVolume: t("Kasa hacmi (38 °C ortamda)", "Box volume (at 38 °C ambient)"), refrigerant: t("Soğutucu akışkan", "Refrigerant"),
  evaporatorDimensions: t("Evaporatör boyutları", "Evaporator dimensions"), condenserDimensions: t("Kondenser boyutları", "Condenser dimensions"),
  evaporatorWeight: t("Evaporatör ağırlığı", "Evaporator weight"), condenserWeight: t("Kondenser ağırlığı", "Condenser weight"),
  standby: t("Elektrikli motor (stand-by)", "Electric motor (standby)"),
};

const allPaths = [...navigation.map((entry) => entry.path), ...products.map((product) => paths.products + "/" + product.slug)];

export function staticPaths(locale: Locale) {
  return allPaths.map((path) => ({ path: href(locale, path).replace(locale === "en" ? /^\/en\/?/ : /^\//, "").split("/").filter(Boolean) }));
}

function resolve(locale: Locale, segments?: string[]) {
  const url = (locale === "en" ? "/en" : "") + (segments?.length ? "/" + segments.join("/") : locale === "tr" ? "/" : "");
  const path = allPaths.find((item) => href(locale, item) === url);
  if (!path) notFound();
  const product = products.find((item) => paths.products + "/" + item.slug === path);
  const title = product?.title[locale] ?? navigation.find((item) => item.path === path)!.label[locale];
  return { path, product, title, description: product?.description[locale] ?? (sectionCopy[path] || copy.tagline)[locale] };
}

export function pageMetadata(locale: Locale, segments?: string[]): Metadata {
  const { path, title, description } = resolve(locale, segments);
  const name = path === "/" ? `COLDER | ${locale === "tr" ? "Ticari Araç İklimlendirme" : "Commercial Vehicle Climate Control"}` : `${title} | COLDER`;
  return {
    title: name, description,
    alternates: { canonical: href(locale, path), languages: { tr: href("tr", path), en: href("en", path) } },
    openGraph: { title: name, description, locale: locale === "tr" ? "tr_TR" : "en_US", url: href(locale, path), type: "website", siteName: "COLDER" },
  };
}

export function ContactDetails() {
  return <address><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`tel:${contact.dial}`}>{contact.phone}</a><span>{contact.address}</span></address>;
}

export function SitePage({ locale, segments }: { locale: Locale; segments?: string[] }) {
  const { path, product, title, description } = resolve(locale, segments);
  const tr = locale === "tr";
  if (path === "/") return <main id="main" data-page><Home locale={locale} /></main>;

  if (path === paths.dealers) return <DealersPage locale={locale} />;
  if (path === paths.contact) return <ContactPage locale={locale} />;
  if (path === paths.company) return <CompanyPage locale={locale} />;
  if (path === paths.projects) return <ProjectsPage locale={locale} />;
  if (path === paths.defense) return <DefensePage locale={locale} />;

  const category = categories.find((entry) => entry.id === product?.category);
  if (path === paths.certificates || path === paths.catalog) {
    return <main id="main" data-page>
      <PageHero locale={locale} title={path === paths.certificates ? (tr ? "Kalite ve" : "Quality and") : "COLDER"} accent={path === paths.certificates ? (tr ? "belge merkezi." : "document center.") : (tr ? "dijital katalog." : "digital catalog.")} description={description} tone={path === paths.catalog ? "blue" : "ice"} />
      {path === paths.catalog ? <CatalogCenter locale={locale} /> : <CertificateCenter locale={locale} />}
    </main>;
  }
  return <main id="main" data-page>
    <PageHero locale={locale} title={title} description={description} tone={product ? "ice" : "blue"} parent={category ? {label: category.title[locale], href: href(locale, paths.products + "#" + category.id)} : undefined} />
     <div className="shell inner-body">
      {product && <>
        <div className="product-detail">
          <ImageGallery images={productImages()[product.slug]} locale={locale} product />
          <div><AnimatedHeading text={tr ? "Teknik özellikler" : "Specifications"} />
            {product.catalogPage ? <>
              <table className="spec-table"><tbody>{technicalKeys.map((key) => {
                const value = product.technical[key];
                return value && <tr key={key}><th scope="row">{specs[key][locale]}</th><td>{value}</td></tr>;
              })}</tbody></table>
              <p><a href={media.catalog[0].src + "#page=" + product.catalogPage}>{tr ? "Katalogdaki teknik tabloyu aç" : "Open the catalog specifications"} ↗</a></p>
            </> : <p>{tr ? "Bu model için yayımlanmış teknik tablo bulunmuyor." : "A published specification sheet is unavailable for this model."}</p>}
            <Action to={href(locale, paths.contact)}>{tr ? "Ürün hakkında bilgi alın" : "Ask about this product"}</Action>
          </div>
        </div>
      </>}
      {path === paths.products && <><ProductGrid locale={locale} images={productImages()} /><details className="placement-guide"><summary>{tr ? "Araç üzerinde olası yerleşim bölgeleri" : "Possible installation areas on a vehicle"}</summary><VehicleSystems locale={locale} /></details></>}
    </div>
  </main>;
}












