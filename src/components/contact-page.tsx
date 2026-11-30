import { Mail, MapPin, Phone } from "lucide-react";
import { contact, href, paths, t, type Locale } from "@/data/site";
import { directions } from "@/data/dealers";
import { AnimatedHeading } from "./animated-heading";
import { AnimatedButton } from "./animated-button";
import { ContactForm } from "./contact-form";
import { PageHero } from "./page-hero";

const faq = [
  { q: t("Teklif talebine hangi bilgileri eklemeliyim?", "What should I include in a quote request?"), a: t("Varsa aracın marka ve modelini, kullanım amacını ve iklimlendirmek istediğiniz alanı belirtin.", "Include the vehicle make and model, its intended use and the area you want to climate-control, if known.") },
  { q: t("Yakınımdaki bayi veya servisi nasıl bulurum?", "How can I find nearby support?"), a: t("Bayi ve Servislerimiz sayfasından şehir veya ülke seçerek yayımlanan kayıtları inceleyebilirsiniz.", "Select a city or country on the Dealers and Service page to see the published listings.") },
  { q: t("Ürün kataloğuna nereden ulaşabilirim?", "Where can I find the product catalog?"), a: t("E-Katalog sayfasındaki PDF’yi görüntüleyebilir veya indirebilirsiniz.", "View or download the PDF from the E-Catalog page.") },
];

export function ContactPage({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const privacy = process.env.CONTACT_PRIVACY_URL;
  const privacyUrl = privacy?.startsWith("https://") ? privacy : undefined;
  const channels = [
    { icon: Phone, title: tr ? "Telefon" : "Phone", label: contact.phone, url: "tel:" + contact.dial },
    { icon: Mail, title: tr ? "E-posta" : "Email", label: contact.email, url: "mailto:" + contact.email },
    { icon: MapPin, title: tr ? "Adres" : "Address", label: contact.address, url: directions(contact.address) },
  ];
  return <main id="main" data-page>
    <PageHero locale={locale} tone="sand" title={tr ? "Birlikte ".trim() : "Let’s find a ".trim()} accent={tr ? "çözüm üretelim." : "solution together."} description={tr ? "Ürün, proje ve servis ihtiyaçlarınız için COLDER ekibiyle iletişime geçin." : "Contact the COLDER team about product, project and service needs."} />
    <div className="shell v4-contact">
      <div className="contact-channel-grid">{channels.map(({icon: Icon, title, label, url}) => <a key={title} href={url}><Icon size={20} /><h2>{title}</h2><span>{label}</span></a>)}</div>
      <div className="contact-columns">
        <ContactForm locale={locale} privacyUrl={privacyUrl} />
        <div className="contact-map"><iframe title={tr ? "COLDER Adana iletişim adresi" : "COLDER Adana contact address"} src={"https://maps.google.com/maps?q=" + encodeURIComponent(contact.address) + "&output=embed"} loading="lazy" referrerPolicy="no-referrer" />
          <AnimatedButton href={directions(contact.address)} target="_blank" variant="text">{tr ? "Yol tarifi" : "Directions"}</AnimatedButton></div>
      </div>
      {!privacyUrl && <section id="kvkk" className="v4-privacy"><h2>{tr ? "KVKK aydınlatma bilgileri" : "Personal data notice"}</h2><p>{tr ? "Aydınlatma metninin onaylı bağlantısı bu forma henüz eklenmedi. Bilgi için info@colder.com.tr adresine yazabilirsiniz." : "The approved notice has not yet been linked to this form. For information, contact info@colder.com.tr."}</p></section>}
      <section className="contact-faq"><AnimatedHeading text={tr ? "Sık sorulan sorular" : "Frequently asked questions"} />
        {faq.map(({q,a}) => <details key={q.en}><summary>{q[locale]}</summary><p>{a[locale]}</p></details>)}
        <div className="story-actions"><AnimatedButton href={href(locale, paths.dealers)}>{tr ? "Bayi ve servis ağını keşfet" : "Explore the service network"}</AnimatedButton><AnimatedButton href={href(locale, paths.catalog)} variant="text">{tr ? "E-Katalog" : "E-Catalog"}</AnimatedButton></div>
      </section>
    </div>
  </main>;
}


