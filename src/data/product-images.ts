import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { products } from "./products";
import type { MediaAsset } from "./media";
import { t } from "./site";

export type ProductImages = Record<string, MediaAsset[]>;

const formats = ["jpeg", "jpg", "png", "avif", "webp"];
// These files show a different model or component than their name indicates.
const rejected = new Set([
  "products/cr220d.png",
  "products/cr250.png",
  "products/cr250d.png",
  "products/cr350e.png",
  "products/cr550e.png",
  "products-hd/cr220-2.png",
  "products-hd/cr250.png",
  "products-hd/cr250d.png",
  "products-hd/cr350-2.png",
  "products-hd/cr350e.png",
  "products-hd/cr550.png",
  "products-hd/cr550e.png",
]);
const componentDescriptions = {
  "products-hd/cr220d.png": t("evaporatör", "evaporator"),
};

export function productImages(): ProductImages {
  const files = ["products", "products-hd"].flatMap((directory) => {
    const folder = join(process.cwd(), "public", directory);
    if (!existsSync(folder)) return [];
    return readdirSync(folder).flatMap((name) => {
      const match = name.match(/^([a-z0-9-]+).(webp|avif|png|jpe?g)$/i);
      const key = directory + "/" + name;
      return match && !rejected.has(key.toLowerCase())
        ? [{ name, directory, key, stem: match[1].toLowerCase(), format: match[2].toLowerCase() }] : [];
    }).sort((a, b) => formats.indexOf(a.format) - formats.indexOf(b.format));
  });

  return Object.fromEntries(products.map((product) => {
    const base = product.images[0]?.src.split("/").at(-1)?.replace(/.[^.]+$/, "");
    const aliases = new Set([product.slug, base]);
    const slots = new Map<number, MediaAsset>();
    for (const file of files) {
      const suffix = file.stem.match(/-(\d+)$/);
      const stem = suffix ? file.stem.slice(0, -suffix[0].length) : file.stem;
      if (!aliases.has(stem)) continue;
      const component = componentDescriptions[file.key as keyof typeof componentDescriptions];
      const slot = component ? 2 : suffix ? Number(suffix[1]) : 1;
      slots.set(slot, {
        src: "/" + file.directory + "/" + encodeURIComponent(file.name),
        alt: component ? t(product.title.tr + " — " + component.tr, product.title.en + " — " + component.en)
          : slot === 1 ? product.title : t(product.title.tr + " — ek görünüm", product.title.en + " — additional view"),
      });
    }
    return [product.slug, [...slots].sort(([a], [b]) => a - b).map(([, image]) => image)];
  }));
}
