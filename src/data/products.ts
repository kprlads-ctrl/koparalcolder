import { catalogSpecifications, type Technical } from "./catalog-specifications";
import { media, type MediaAsset } from "./media";
import { t, type Translation } from "./site";

export const categories = [
  { id: "kabin-klimasi", title: t("KABİN KLİMASI", "CAB AIR CONDITIONING") },
  { id: "ilave-split-klimalar", title: t("İLAVE SPLİT KLİMALAR", "AUXILIARY SPLIT AC") },
  { id: "ilave-tavan-klimasi", title: t("İLAVE TAVAN KLİMASI", "AUXILIARY ROOFTOP AC") },
  { id: "split-klimalar", title: t("SPLİT KLİMALAR", "SPLIT AIR CONDITIONING") },
  { id: "monoblok-klimalar", title: t("MONOBLOK KLİMALAR", "MONOBLOCK AC") },
  { id: "elektrikli-monoblok-klimalar", title: t("ELEKTRİKLİ MONOBLOK KLİMALAR", "ELECTRIC MONOBLOCK AC") },
  { id: "frigorik-sogutucular", title: t("FRİGORİK SOĞUTUCULAR", "TRANSPORT REFRIGERATION") },
  { id: "elektrikli-frigorik-sogutucular", title: t("ELEKTRİKLİ FRİGORİK SOĞUTUCULAR", "ELECTRIC TRANSPORT REFRIGERATION") },
] as const;

type Category = (typeof categories)[number]["id"];
type Product = {
  slug: string;
  category: Category;
  title: Translation;
  description: Translation;
  images: MediaAsset[];
  technical: Technical;
  catalogPage?: number;
};

function product(category: Category, slug: string, tr: string, en = tr): Product {
  const name = categories.find((entry) => entry.id === category)!.title;
  const catalog = catalogSpecifications[slug];
  return {
    slug, category, title: t(tr, en),
    description: t(`COLDER ${name.tr.toLocaleLowerCase("tr")} ürün grubunda yer alan model.`, `A model in the COLDER ${name.en.toLowerCase()} range.`),
    images: (media.productFiles[slug] ?? []).map((file, index) => ({
      src: `/products/${file}.png`,
      alt: index === 0 ? t(tr, en) : t(`${tr} — ek görünüm`, `${en} — additional view`),
    })),
    technical: catalog?.technical ?? {},
    catalogPage: catalog?.page,
  };
}

export const products = [
  product("kabin-klimasi", "hrp6-isuzu-dashboard", "HRP6 ISUZU Dashboard Klima", "HRP6 ISUZU Dashboard AC"),
  product("ilave-split-klimalar", "apollon", "APOLLON İlave Klima", "APOLLON Auxiliary AC"),
  product("ilave-split-klimalar", "artemis", "ARTEMİS İlave Klima", "ARTEMIS Auxiliary AC"),
  product("ilave-split-klimalar", "kronos", "KRONOS İlave Klima", "KRONOS Auxiliary AC"),
  product("ilave-tavan-klimasi", "zeus", "ZEUS İlave Klima", "ZEUS Auxiliary AC"),
  product("split-klimalar", "hrp13-split", "HRP13 SPLIT Klima", "HRP13 SPLIT AC"),
  product("split-klimalar", "hrp16-split", "HRP16 SPLIT Klima", "HRP16 SPLIT AC"),
  product("monoblok-klimalar", "hrp13-monoblok", "HRP13 Monoblok Klima", "HRP13 Monoblock AC"),
  product("monoblok-klimalar", "hrp16-monoblok", "HRP16 Monoblok Klima", "HRP16 Monoblock AC"),
  product("monoblok-klimalar", "hrp20-monoblok", "HRP20 Monoblok Klima", "HRP20 Monoblock AC"),
  product("elektrikli-monoblok-klimalar", "hrp3e-monoblok", "HRP3/E Elektrikli Kabin Kliması", "HRP3/E Electric Cab AC"),
  product("elektrikli-monoblok-klimalar", "hrp13e-monoblok", "HRP13E Monoblok Klima", "HRP13E Monoblock AC"),
  product("elektrikli-monoblok-klimalar", "hrp16e-monoblok", "HRP16E Monoblok Klima", "HRP16E Monoblock AC"),
  product("frigorik-sogutucular", "cr220", "CR220 12V-24V ATP"),
  product("frigorik-sogutucular", "cr220d", "CR220D 12V-24V ATP"),
  product("frigorik-sogutucular", "cr250", "CR250 12V-24V ATP"),
  product("frigorik-sogutucular", "cr250d", "CR250D 12V-24V ATP"),
  product("frigorik-sogutucular", "cr280", "CR280 12V ATP"),
  product("frigorik-sogutucular", "cr350", "CR350 12V-24V ATP"),
  product("frigorik-sogutucular", "cr550", "CR550 12V-24V ATP"),
  product("elektrikli-frigorik-sogutucular", "cr220e", "CR220E 12V ATP"),
  product("elektrikli-frigorik-sogutucular", "cr280e", "CR280E 12V ATP"),
  product("elektrikli-frigorik-sogutucular", "cr350e", "CR350E 12V-24V ATP"),
  product("elektrikli-frigorik-sogutucular", "cr550e", "CR550E 12V-24V ATP"),
];
