import records from "./dealers.json";
import type { Locale } from "./site";

export const dealerSource = "https://colder.com.tr/tr/bayi-ve-servislerimiz/";
export const dealers = records;
export type Dealer = (typeof dealers)[number];

export function searchKey(value: string) {
  return value.toLowerCase().replaceAll("ı", "i").normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]/g, "");
}

const countries: Record<string, string> = { TUR: "TR", AZE: "AZ", EGY: "EG", GRC: "GR", ISR: "IL", MAR: "MA", NLD: "NL", ROU: "RO", SAU: "SA" };
export function countryName(code: string, locale: Locale) {
  if (code === "CYN") return locale === "tr" ? "Kuzey Kıbrıs" : "Northern Cyprus";
  return countries[code] ? new Intl.DisplayNames([locale], { type: "region" }).of(countries[code]) ?? code : code;
}

export function dealerRegion(record: Dealer) {
  return record.country === "TUR" ? searchKey(record.city) : record.country;
}

const dialingPrefixes: Record<string, string> = { TUR: "90", CYN: "90", AZE: "994", EGY: "20", GRC: "30", ISR: "972", MAR: "212", NLD: "31", ROU: "40", SAU: "966" };

export function dealerPhone(dealer: Dealer) {
  const raw = dealer.phone ?? "";
  const digits = raw.replace(/\D/g, "");
  if (dealer.country === "ROU" && /^400\d{9}$/.test(digits)) return "+40" + digits.slice(3);
  if (raw.startsWith("+") && digits.length >= 8 && digits.length <= 15) return "+" + digits;
  if ((dealer.country === "TUR" || dealer.country === "CYN") && /^0\d{10}/.test(digits)) return "+90" + digits.slice(1, 11);
  if (dealer.country === "NLD" && /^0\d{9}/.test(digits)) return "+31" + digits.slice(1, 10);
  if (dealer.country === "SAU" && /^0\d{9}$/.test(digits)) return "+966" + digits.slice(1);
  const prefix = dialingPrefixes[dealer.country];
  if (prefix && digits.startsWith(prefix) && digits.length >= 10 && digits.length <= 15) return "+" + digits;
  return null;
}

export function directions(address: string) {
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address);
}

export function dealerWebsite(website: string | null) {
  const value = website?.match(/(?:https?:\/\/|www\.)[^\s;,]+/i)?.[0];
  if (!value) return null;
  return value.startsWith("www.") ? "https://" + value : value;
}

export function dealerEmail(email: string | null) {
  if (email?.includes(".comyunusdogar@")) return email.split("yunusdogar@")[0];
  return email?.match(/[a-z\d._%+-]+@[a-z\d.-]+\.[a-z]{2,}/i)?.[0] ?? null;
}

