import { t, type Translation } from "./site";

export type MediaAsset = { src: string; alt: Translation };
export type DocumentAsset = { src: string; title: Translation; preview?: MediaAsset; page?: number; pages?: number; archive?: boolean; kind?: "image" };

type VehiclePhoto = { src: string; width: number; height: number; x: number; y: number };
export type VehicleScene = {
  id: string; photo: VehiclePhoto; mobilePhoto?: VehiclePhoto; title: Translation; detail: Translation;
};

export const media = {
  logo: { src: "/logo/colder-logo.png", alt: t("COLDER", "COLDER") },
  hero: [
    { src: "/hero/mercedes-road.png", alt: t("Sahil yolunda tavan klimalı beyaz minibüs", "White minibus with rooftop air conditioning on a coastal road") },
    { src: "/vehicles/mercedes-studio.webp", alt: t("COLDER tavan klimalı minibüsün yan görünümü", "Side view of a minibus with COLDER rooftop air conditioning") },
    { src: "/vehicles/school-bus.webp", alt: t("COLDER tavan klimalı minibüsün arka görünümü", "Rear view of a minibus with COLDER rooftop air conditioning") },
  ] satisfies MediaAsset[],
  vehicleScenes: [
    {
      id: "side",
      photo: { src: "/vehicles/mercedes-studio.webp", width: 1536, height: 1024, x: 71, y: 15 },
      title: t("Yan görünüm", "Side view"),
      detail: t("Tavan ünitesinin araç profiline göre konumunu yan açıdan inceleyin.", "See where the rooftop unit sits in relation to the vehicle’s side profile."),
    },
    {
      id: "rear",
      photo: { src: "/vehicles/school-bus.webp", width: 1536, height: 1024, x: 62, y: 14 },
      title: t("Arka görünüm", "Rear view"),
      detail: t("Arka açı, ünitenin tavandaki yerleşimini ve gövdeye göre yüksekliğini gösterir.", "The rear angle shows the unit’s position on the roof and its height relative to the body."),
    },
    {
      id: "roof",
      photo: { src: "/hero/mercedes-exterior.webp", width: 1536, height: 1024, x: 27, y: 15 },
      title: t("Tavan detayı", "Roof detail"),
      detail: t("COLDER ünitesinin dış gövdesini ve tavanla temas hattını yakından inceleyin.", "Take a closer look at the COLDER unit’s housing and where it meets the roof."),
    },
  ] satisfies VehicleScene[],

  factory: { src: "/factory/production.png", alt: t("Temsili klima üretim hattı", "Illustrative air conditioning production line") },
  mission: { src: "/factory/mission.png", alt: t("Temsili klima montajı", "Illustrative air conditioning assembly") },
  vision: { src: "/factory/vision.png", alt: t("Temsili ürün geliştirme çalışması", "Illustrative product development") },
  defense: [
    { src: "/defense/defense-truck.webp", alt: t("Temsili savunma aracı", "Illustrative defense vehicle") },
    { src: "/defense/defense-van.webp", alt: t("Temsili savunma minibüsü", "Illustrative defense van") },
  ],
  vehicle: null as MediaAsset | null,
  technologyProduct: null as MediaAsset | null,
  projects: [
    { src: "/projects/ambulance-front.webp", alt: t("Temsili ambulans, ön görünüm", "Illustrative ambulance, front view") },
    { src: "/projects/ambulance-rear.webp", alt: t("Temsili ambulans, arka görünüm", "Illustrative ambulance, rear view") },
  ],
  categories: {} as Partial<Record<string, MediaAsset>>,
  productFiles: {
    "hrp6-isuzu-dashboard": ["hrp6-isuzu", "hrp6-isuzu-2"],
    "apollon": ["apollon"],
    "artemis": ["artemis"],
    "kronos": ["kronos"],
    "zeus": ["zeus", "zeus-2"],
    "hrp13-split": ["hrp13-split", "hrp13-split-2"],
    "hrp16-split": ["hrp16-split", "hrp16-split-2"],
    "hrp13-monoblok": ["hrp13-monoblok", "hrp13-monoblok-2"],
    "hrp16-monoblok": ["hrp16-monoblok"],
    "hrp20-monoblok": ["hrp20-monoblok"],
    "cr220": ["cr220", "cr220-2"],
    "cr220d": ["cr220d", "cr220d-2"],
    "cr250": ["cr250", "cr250-2"],
    "cr250d": ["cr250d", "cr250d-2"],
    "cr280": ["cr280", "cr280-2"],
    "cr350": ["cr350", "cr350-2"],
    "cr550": ["cr550", "cr550-2"],
    "cr280e": ["cr280e", "cr280e-2"],
    "cr350e": ["cr350e", "cr350e-2"],
    "cr550e": ["cr550e", "cr550e-2"],
  } as Partial<Record<string, string[]>>,
  catalog: [{
    src: "/catalog/colder-catalog.pdf",
    title: t("Ticari Araç Soğutucu ve Klima Ürün Kataloğu", "Commercial Vehicle Coolers and A/C Products Catalog"),
    pages: 33,
    preview: { src: "/catalog/colder-catalog-cover.webp", alt: t("COLDER ürün kataloğu kapağı", "COLDER product catalog cover") },
  }] as DocumentAsset[],

  certificates: Array.from({ length: 12 }, (_, index): DocumentAsset => {
    const number = String(index + 1).padStart(2, "0");
    const src = `/certificates/certificate-${number}.png`;
    const title = index < 5 ? t(`Sertifika ${number}`, `Certificate ${number}`) : t(`TSE ATP tip test raporu ${number}`, `TSE ATP type test report ${number}`);
    return { src, title, kind: "image", preview: { src, alt: title } };
  }),
  social: [] as { label: string; url: string }[],
};





