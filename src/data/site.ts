export type Locale = "tr" | "en";
export type Translation = Record<Locale, string>;

export const t = (tr: string, en: string): Translation => ({ tr, en });

export const paths = {
  home: "/", company: "/kurumsal", products: "/urunler", defense: "/savunma-sanayi",
  projects: "/ozel-projeler", certificates: "/sertifikalar", catalog: "/e-katalog", dealers: "/bayi-ve-servislerimiz", contact: "/iletisim",
};

export const navigation = [
  { path: paths.home, label: t("Ana Sayfa", "Home") },
  { path: paths.company, label: t("Kurumsal", "Company") },
  { path: paths.products, label: t("Ürünler", "Products") },
  { path: paths.defense, label: t("Savunma Sanayi", "Defense Industry") },
  { path: paths.projects, label: t("Özel Projeler", "Special Projects") },
  { path: paths.certificates, label: t("Sertifikalar", "Certificates") },
  { path: paths.catalog, label: t("E-Katalog", "E-Catalog") },
  { path: paths.dealers, label: t("Bayi ve Servis", "Dealers & Service") },
  { path: paths.contact, label: t("İletişim", "Contact") },
];

const englishPaths: Record<string, string> = {
  "/": "/", "/kurumsal": "/company", "/urunler": "/products", "/savunma-sanayi": "/defense",
  "/ozel-projeler": "/special-projects", "/sertifikalar": "/certificates", "/e-katalog": "/catalog",
  "/iletisim": "/contact", "/bayi-ve-servislerimiz": "/dealers-and-service",
};

export function href(locale: Locale, path = "/") {
  if (locale === "tr") return path;
  const match = Object.keys(englishPaths).find((key) => path === key || path.startsWith(key + "/") || path.startsWith(key + "#"));
  const translated = match ? englishPaths[match] + path.slice(match.length) : path;
  return translated === "/" ? "/en" : "/en" + translated;
}

export const contact = {
  email: "info@colder.com.tr", phone: "+90 (322) 432 15 60", dial: "+903224321560",
  address: "Zeytinli Mah. Turhan Cemal Beriker Bulv. No:691 Seyhan/Adana/Türkiye",
};

