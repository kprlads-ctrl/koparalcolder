import { SurfaceLines } from "./surface-lines";
﻿import { AnimatedHeading } from "./animated-heading";
import { t, type Locale } from "@/data/site";
import { media } from "@/data/media";
import { Media } from "./media";

export function ProcessTimeline({ locale }: { locale: Locale }) {
  const tr = locale === "tr";
  const stages = [
    { title: t("Tasarım", "Design"), detail: t("Araç tipi ve kullanım ihtiyacı, çözüm seçiminde başlangıç noktasıdır.", "Vehicle type and intended use are the starting points for selecting a solution."), image: media.vision },
    { title: t("Üretim", "Manufacturing"), detail: t("COLDER, ticari araç soğutma ve iklimlendirme cihazlarını Adana’da üretir.", "COLDER manufactures commercial vehicle refrigeration and climate control systems in Adana."), image: media.factory },
    { title: t("Kalite kontrol", "Quality control"), detail: t("Kalite politikası, ISO 9001 standardına uygun belgelendirme ve sürekli iyileştirmeyi esas alır.", "The quality policy prioritizes certification to ISO 9001 and continuous improvement."), image: media.mission },
    { title: t("Uygulama", "Application"), detail: t("Ürün seçimi kabin, yük alanı ve özel araç ihtiyaçlarına göre şekillenir.", "Product selection depends on cabin, cargo and special-purpose vehicle needs."), image: media.hero[2] },
  ];
  return <section className="v3-process surface-process" data-process data-surface>
    <SurfaceLines />
    <div className="shell">
      <AnimatedHeading text={tr ? "Mühendislikten uygulamaya" : "From engineering to application"} />
      <p>{tr ? "COLDER ürünlerine tasarım, üretim, kalite ve kullanım açısından bir bakış." : "COLDER products through the lens of design, manufacturing, quality and use."}</p>
      <div className="process-track" aria-hidden="true"><span data-process-line /></div>
      <ol className="process-cards">
        {stages.map((stage, index) => <li key={stage.title.en} data-process-step>
          <span className="process-dot">{String(index + 1).padStart(2, "0")}</span>
          <Media asset={stage.image} locale={locale} className="process-image" cover sizes="(max-width: 680px) 46vw, 25vw" />
          <h3>{stage.title[locale]}</h3><p>{stage.detail[locale]}</p>
        </li>)}
      </ol>
      <small>{tr ? "Üretim ve geliştirme görselleri temsilidir." : "Manufacturing and development imagery is illustrative."}</small>
    </div>
  </section>;
}

