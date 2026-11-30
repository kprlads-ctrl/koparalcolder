import { t } from "./site";

export const enquiryTopics = [
  { id: "products", label: t("Ürün ve teknik bilgi", "Product and technical information") },
  { id: "ambulance", label: t("Ambulans", "Ambulance") },
  { id: "funeral", label: t("Cenaze aracı", "Funeral vehicle") },
  { id: "special", label: t("Özel amaçlı araç", "Special-purpose vehicle") },
  { id: "defense", label: t("Savunma sanayi", "Defense industry") },
  { id: "service", label: t("Bayi ve servis", "Dealer and service") },
  { id: "other", label: t("Diğer", "Other") },
];

export type Enquiry = { name: string; company: string; phone: string; email: string; topic: string; message: string };

export function parseEnquiry(value: unknown): Enquiry | null {
  if (!value || typeof value !== "object") return null;
  const input = value as Record<string, unknown>;
  const field = (key: string) => typeof input[key] === "string" ? input[key].trim() : "";
  const result = { name: field("name"), company: field("company"), phone: field("phone"), email: field("email"), topic: field("topic"), message: field("message") };
  const digits = result.phone.replace(/\D/g, "");
  if (result.name.length < 2 || result.name.length > 100 || result.company.length > 120 ||
      !/^[+\d() .-]+$/.test(result.phone) || digits.length < 7 || digits.length > 15 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result.email) || result.email.length > 254 ||
      !enquiryTopics.some((topic) => topic.id === result.topic) ||
      result.message.length < 10 || result.message.length > 3000) return null;
  return result;
}
