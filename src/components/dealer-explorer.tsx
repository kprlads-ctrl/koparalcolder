"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Minus, Phone, Plus, RotateCcw } from "lucide-react";
import { countryName, dealerEmail, dealerPhone, dealerRegion, dealerSource, dealerWebsite, dealers, directions, searchKey, type Dealer } from "@/data/dealers";
import shapes from "@/data/dealer-maps.json";
import centers from "@/data/dealer-markers.json";
import { AnimatedHeading } from "./animated-heading";
import type { Locale } from "@/data/site";

function DealerCard({ dealer, locale }: { dealer: Dealer; locale: Locale }) {
  const tr = locale === "tr";
  const phone = dealerPhone(dealer), email = dealerEmail(dealer.email), website = dealerWebsite(dealer.website);
  const city = locale === "en" ? dealer.cityEn : dealer.city;
  return <article className="dealer-card">
    <p className="v3-kicker">{city} · {countryName(dealer.country, locale)}</p>
    <h3>{dealer.name}</h3>
    {dealer.address && <address>{dealer.address}</address>}
    {dealer.phone && <p>{dealer.phone}</p>}
    {email && <p className="dealer-email">{email}</p>}
    <div className="dealer-actions">
      {phone && <a href={"tel:" + phone}><Phone size={15} />{tr ? "Ara" : "Call"}</a>}
      {email && <a href={"mailto:" + email}><Mail size={15} />{tr ? "E-posta" : "Email"}</a>}
      {website && <a href={website} target="_blank" rel="noreferrer"><ArrowUpRight size={15} />{tr ? "Web sitesi" : "Website"}</a>}
      {dealer.address && <a href={directions([dealer.address, city, countryName(dealer.country, locale)].join(", "))} target="_blank" rel="noreferrer"><MapPin size={15} />{tr ? "Yol tarifi" : "Directions"}</a>}
    </div>
  </article>;
}

export function DealerExplorer({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const [scope, setScope] = useState<"turkey" | "world">("turkey");
  const [selected, setSelected] = useState("");
  const [hover, setHover] = useState("");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [zoom, setZoom] = useState(1);
  const current = shapes[scope];
  const points: Record<string, number[]> = centers[scope];
  const directory = useMemo(() => dealers.filter((dealer) => scope === "turkey" ? dealer.country === "TUR" : dealer.country !== "TUR"), [scope]);
  const counts = useMemo(() => {
    const result = new Map<string, number>();
    directory.forEach((dealer) => { const key = dealerRegion(dealer); result.set(key, (result.get(key) ?? 0) + 1); });
    return result;
  }, [directory]);
  const regionName = (key: string, name: string) => scope === "world" && counts.has(key) ? countryName(key, locale) : name;
  const regions = current.filter((shape) => counts.has(shape.key)).sort((a, b) => regionName(a.key, a.name).localeCompare(regionName(b.key, b.name), locale));
  const inspected = current.find((shape) => shape.key === (hover || selected));
  const chosen = current.find((shape) => shape.key === selected);
  const changeScope = (next: "turkey" | "world") => { setScope(next); setSelected(""); setHover(""); setQuery(""); setZoom(1); setShowAll(false); };
  const matches = directory.filter((record) => (!selected || dealerRegion(record) === selected) &&
    searchKey([record.name, record.city, record.cityEn, countryName(record.country, locale)].join(" ")).includes(searchKey(query)));
  const select = (key: string) => { setSelected(key === selected ? "" : key); setQuery(""); setShowAll(false); };
  const showingResults = Boolean(selected || query.trim() || showAll);
  const mapHeight = scope === "turkey" ? 390 : 420;
  const [centerX, centerY] = points[selected] ?? [450, mapHeight / 2];
  const w = 900 / zoom, h = mapHeight / zoom;
  const clamp = (n: number, max: number) => Math.max(0, Math.min(max,n));
  const viewBox = [clamp(centerX-w/2,900-w), clamp(centerY-h/2,mapHeight-h), w, h].join(" ");
  const [localX,localY] = centers.turkey.adana;
  const [baseX,baseY] = scope === "turkey" ? [localX,localY] : [(localX/45+25.4+180)*2.5,(85-(42.4-localY/56))*2.4];
  const mapLabel = scope === "turkey" ? (tr ? "Türkiye illeri" : "Provinces of Türkiye") : (tr ? "Dünya haritası" : "World map");

  return <section className="shell v4-directory v5-directory">
    <div className="v4-choice" role="group" aria-label={tr ? "Bayi ağı bölgesi" : "Network region"}>
      <button type="button" aria-pressed={scope === "turkey"} onClick={() => changeScope("turkey")}>Türkiye</button>
      <button type="button" aria-pressed={scope === "world"} onClick={() => changeScope("world")}>{tr ? "Uluslararası" : "International"}</button>
    </div>
    <div className="directory-map-layout">
      <div className="directory-map-column">
        <div className="network-map v5-map">
          <header className="network-map-header">
            <div><strong>{mapLabel}</strong><p className="map-tooltip" role="status">{inspected ? regionName(inspected.key, inspected.name) + " · " + (counts.get(inspected.key) ?? 0) + (tr ? " kayıt" : " listings") : (tr ? "Haritadan bir bölge seçin" : "Select a region on the map")}</p></div>
            <div className="map-zoom" role="group" aria-label={tr ? "Harita yakınlaştırma" : "Map zoom"}>
              <button type="button" aria-label={tr ? "Yakınlaştır" : "Zoom in"} disabled={zoom >= 2.5} onClick={() => setZoom((z) => Math.min(2.5,z+.5))}><Plus size={17} /></button>
              <button type="button" aria-label={tr ? "Uzaklaştır" : "Zoom out"} disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1,z-.5))}><Minus size={17} /></button>
              <button type="button" aria-label={tr ? "Haritayı sıfırla" : "Reset map"} onClick={() => setZoom(1)}><RotateCcw size={15} /></button>
            </div>
          </header>
          <svg key={scope} className="dealer-map-svg" viewBox={viewBox} role="group" aria-label={mapLabel}>
            {current.map(({key,name,d}) => {
              const count = counts.get(key) ?? 0;
              const title = regionName(key, name) + " · " + count;
              return <path key={key} d={d} fillRule="evenodd" className={count ? "map-active" : "map-inactive"} data-selected={selected === key || undefined}
                role={count ? "button" : undefined} tabIndex={count ? 0 : undefined} aria-label={count ? title : undefined} aria-pressed={count ? selected === key : undefined}
                onMouseEnter={() => setHover(key)} onMouseLeave={() => setHover("")} onFocus={() => setHover(key)} onBlur={() => setHover("")}
                onClick={count ? () => select(key) : undefined} onKeyDown={count ? (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); select(key); } } : undefined}><title>{title}</title></path>;
            })}
            <g className="map-connections" aria-hidden="true">
              {Object.entries(points).filter(([key]) => key !== "adana").map(([key,[x,y]]) => <path key={key} data-selected={selected===key || undefined} d={`M ${baseX} ${baseY} Q ${(baseX+x)/2} ${Math.min(baseY,y)-Math.min(38,Math.abs(x-baseX)*.14)} ${x} ${y}`} />)}
            </g>
            <g className="map-markers" aria-hidden="true">
              {Object.entries(points).map(([key,[x,y]]) => <g key={key} className="map-marker" data-selected={selected===key || undefined} data-center={key==="adana" || undefined} transform={`translate(${x} ${y})`}>
                <circle className="marker-pulse" r={scope==="world"?3.2:4} />
                <circle className="marker-core" r={scope==="world"?2.2:2.8} onClick={() => select(key)} onMouseEnter={() => setHover(key)} onMouseLeave={() => setHover("")} />
              </g>)}
            </g>
          </svg>
          <p className="map-caption">{tr ? "Noktalar bölge merkezlerini gösterir. Çizgiler bayi ağını temsil eder." : "Points mark regional centers. Lines illustrate the dealer network."}</p>
        </div>
        <p className="network-source"><a href={dealerSource} target="_blank" rel="noreferrer">{tr ? "COLDER resmî bayi listesi" : "Official COLDER directory"}</a> · <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noreferrer">Natural Earth</a></p>
      </div>
      <div className="directory-results">
        <AnimatedHeading text={chosen ? regionName(chosen.key,chosen.name) : (tr ? "Bayi ve servis kayıtları" : "Dealer and service listings")} underline={false} />
        <div className="network-controls">
          <label>{scope === "turkey" ? (tr ? "Şehir" : "City") : (tr ? "Ülke veya bölge" : "Country or region")}<select value={selected} onChange={(event) => {setSelected(event.target.value);setQuery("");setShowAll(!event.target.value);}}><option value="">{tr ? "Bölge seçin" : "Select a region"}</option>{regions.map(({key,name}) => <option key={key} value={key}>{regionName(key, name)} ({counts.get(key)})</option>)}</select></label>
          <label>{tr ? "Şehir veya firma ara" : "Search city or company"}<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        </div>
        {showingResults ? <><p className="network-count" role="status">{matches.length} {tr ? "kayıt" : "listings"}</p>
          {matches.length ? <div className="dealer-grid" key={scope + selected}>{matches.map((dealer) => <DealerCard key={[dealer.name, dealer.address, dealer.country].join("|")} dealer={dealer} locale={locale} />)}</div> : <p>{tr ? "Aramanızla eşleşen kayıt bulunamadı." : "No listings match your search."}</p>}</>
          : <div className="directory-prompt"><MapPin aria-hidden="true" size={25} /><p>{tr ? "Firma kayıtlarını görmek için haritadan bir bölge seçin veya arama yapın." : "Select a region on the map or search to view its listings."}</p><button type="button" className="animated-button button-outline" onClick={() => setShowAll(true)}>{tr ? `Tüm ${directory.length} kaydı göster` : `Show all ${directory.length} listings`}</button></div>}
      </div>
    </div>
  </section>;
}
