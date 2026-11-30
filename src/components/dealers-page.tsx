import { dealers, dealerRegion } from "@/data/dealers";
import { href, paths, type Locale } from "@/data/site";
import { AnimatedButton } from "./animated-button";
import { PageHero } from "./page-hero";
import { DealerExplorer } from "./dealer-explorer";

export function DealersPage({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  return <main id="main" data-page>
    <PageHero tone="night" locale={locale} title={tr ? "Gücümüz üretimde, ".trim() : "Built with expertise, ".trim()} accent={tr ? "desteğimiz her yerde." : "supported locally."} description={tr ? "Türkiye ve uluslararası bayi ve servis kayıtlarını harita üzerinden inceleyin." : "Browse published dealer and service listings in Türkiye and internationally."} />
    <DealerExplorer locale={locale} />
  </main>;
}

export function DealerTeaser({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const cities = new Set(dealers.filter((dealer) => dealer.country === "TUR").map(dealerRegion)).size;
  const international = new Set(dealers.filter((dealer) => dealer.country !== "TUR").map(dealerRegion)).size;
  return <section className="shell v4-network-teaser">
    <div><h2>{tr ? <>Desteğimiz <em>her yerde.</em></> : <>A network of <em>local support.</em></>}</h2><p>{tr ? `${cities} il, ${international} uluslararası ülke ve bölge, ${dealers.length} yayımlanmış kayıt.` : `${cities} provinces, ${international} international countries and regions, ${dealers.length} published listings.`}</p></div>
    <AnimatedButton variant="secondary" href={href(locale, paths.dealers)}>{tr ? "Bayi ve servisleri keşfet" : "Explore dealers and service"}</AnimatedButton>
  </section>;
}

