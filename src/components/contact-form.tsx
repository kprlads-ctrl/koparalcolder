"use client";

import { useEffect, useState, type FormEvent } from "react";
import { enquiryTopics, parseEnquiry } from "@/data/enquiry";
import type { Locale } from "@/data/site";

type Status = "idle" | "sending" | "sent" | "invalid" | "unavailable" | "delivery_error";

export function ContactForm({ locale, privacyUrl }: { locale: Locale; privacyUrl?: string }) {
  const tr = locale === "tr";
  const [status, setStatus] = useState<Status>("idle");
  const [topic, setTopic] = useState("");
  useEffect(() => {
    const read = () => {
      const value = new URLSearchParams(location.search).get("konu");
      if (enquiryTopics.some((entry) => entry.id === value)) setTopic(value ?? "");
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = parseEnquiry(Object.fromEntries(new FormData(form)));
    if (!input) { setStatus("invalid"); return; }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(input) });
      const payload = await response.json();
      if (response.ok && payload.status === "sent") {
        form.reset(); setTopic(""); setStatus("sent"); return;
      }
      setStatus(payload.status === "unavailable" ? "unavailable" : payload.status === "invalid" ? "invalid" : "delivery_error");
    } catch { setStatus("delivery_error"); }
  };
  const messages = {
    sent: tr ? "Talebiniz iletildi." : "Your request was sent.",
    invalid: tr ? "Lütfen zorunlu alanları ve iletişim bilgilerinizi kontrol edin." : "Check the required fields and your contact details.",
    unavailable: tr ? "Form gönderimi şu anda etkin değil. Telefon veya e-posta ile bize ulaşabilirsiniz." : "Online submissions are currently unavailable. You can reach us by phone or email.",
    delivery_error: tr ? "Talebiniz iletilemedi. Yeniden deneyin veya e-posta ile ulaşın." : "Your request could not be sent. Try again or contact us by email.",
  };

  return <form id="talep" className="v4-contact-form" onSubmit={submit}>
    <h2>{tr ? "Proje ve teklif talebi" : "Project and quote request"}</h2>
    <div className="contact-fields">
      <label>{tr ? "Ad soyad" : "Full name"}<input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
      <label>{tr ? "Firma adı" : "Company"}<input name="company" maxLength={120} autoComplete="organization" /></label>
      <label>{tr ? "Telefon" : "Phone"}<input name="phone" type="tel" required maxLength={30} autoComplete="tel" /></label>
      <label>{tr ? "E-posta" : "Email"}<input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
      <label>{tr ? "İlgilenilen ürün veya hizmet" : "Product or service of interest"}<select name="topic" required value={topic} onChange={(event) => setTopic(event.target.value)}><option value="">{tr ? "Seçin" : "Choose an option"}</option>{enquiryTopics.map((entry) => <option key={entry.id} value={entry.id}>{entry.label[locale]}</option>)}</select></label>
      <label>{tr ? "Mesaj" : "Message"}<textarea name="message" required minLength={10} maxLength={3000} rows={5} /></label>
    </div>
    <a href={privacyUrl ?? "#kvkk"} className="v4-text-link" target={privacyUrl ? "_blank" : undefined} rel={privacyUrl ? "noreferrer" : undefined}>{tr ? "KVKK aydınlatma bilgileri" : "Personal data notice"}</a>
    <button type="submit" className="animated-button button-primary" disabled={status === "sending"}>{status === "sending" ? (tr ? "Gönderiliyor…" : "Sending…") : (tr ? "Talebi gönder" : "Send request")}</button>
    {status !== "idle" && status !== "sending" && <p role="status" className="form-feedback">{messages[status]}</p>}
  </form>;
}
