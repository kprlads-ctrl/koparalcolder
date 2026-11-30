"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { categories, products } from "@/data/products";
import { href, navigation, paths, type Locale } from "@/data/site";
import { Brand, Media } from "./media";

function NavLabel({ label }: { label: string }) {
  return <span className="nav-roll"><span>{label}</span><span aria-hidden="true">{label}</span></span>;
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const isHome = pathname === href(locale);
  const [mobile, setMobile] = useState(false);
  const [mega, setMega] = useState(false);
  const [compact, setCompact] = useState(false);
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const productsButton = useRef<HTMLButtonElement>(null);
  const alternate = locale === "tr" ? "en" : "tr";
  const current = [...navigation].reverse().find(({ path }) => pathname === href(locale, path) || pathname.startsWith(href(locale, path) + "/"));
  const currentPath = current ? current.path + pathname.slice(href(locale, current.path).length) : "/";
  const close = () => { setMobile(false); setMega(false); };
  const menuLabel = locale === "tr" ? "Menüyü aç" : "Open menu";
  const closeLabel = locale === "tr" ? "Menüyü kapat" : "Close menu";

  useEffect(() => {
    let previous = window.scrollY;
    const update = () => {
      const current = window.scrollY;
      if (Math.abs(current - previous) < 5 && current > 0) return;
      setCompact(current > 32);
      previous = current;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) { setMega(false); setMobile(false); }
    };
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useEffect(() => {
    const breakpoint = matchMedia("(min-width: 1150px)");
    const reset = () => { setMobile(false); setMega(false); };
    breakpoint.addEventListener("change", reset);
    return () => breakpoint.removeEventListener("change", reset);
  }, []);

  useEffect(() => {
    if (!mobile && !mega) return;
    document.body.classList.add("menu-open");

    return () => document.body.classList.remove("menu-open");
  }, [mobile, mega]);
  useEffect(() => {
    if (mobile) root.current?.querySelector<HTMLAnchorElement>("#site-nav > a")?.focus({ preventScroll: true });
  }, [mobile]);

  return (
    <>{mega && !mobile && <div className="header-veil" aria-hidden="true" />}<header ref={root} className={`header floating-header ${compact ? "header-compact" : ""} ${compact || mega || mobile ? "header-solid" : ""} ${isHome && !compact && !mega && !mobile ? "header-on-hero" : ""} ${mobile ? "header-mobile" : ""}`} onKeyDown={(event) => {
      if (event.key === "Tab" && mobile) {
        const items = [...event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((item) => item.getClientRects().length);
        const first = items[0], last = items.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
      if (event.key !== "Escape" || (!mega && !mobile)) return;
      event.preventDefault();
      if (mega) { setMega(false); productsButton.current?.focus(); }
      else { setMobile(false); menuButton.current?.focus(); }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="header-inner">
        <Link href={href(locale)} onClick={close} className="brand-link" aria-label="COLDER"><Brand locale={locale} /></Link>
        <nav id="site-nav" className={`nav ${mobile ? "nav-open" : ""}`} aria-label={locale === "tr" ? "Ana navigasyon" : "Main navigation"} data-lenis-prevent>
          {navigation.map(({ path, label }) => (
            path === paths.products ? <div className="product-nav" key={path}>
              <button ref={productsButton} type="button" className="nav-link" aria-current={current?.path === paths.products ? "page" : undefined} aria-expanded={mega} aria-controls={mega ? "product-menu" : undefined} onClick={() => setMega(!mega)}>
                <NavLabel label={label[locale]} /> <ChevronDown size={14} />{current?.path === path && <motion.span className="nav-active" layoutId={reduce ? undefined : "nav-active"} />}
              </button>
              <AnimatePresence initial={false}>
                {mega && <motion.div id="product-menu" className="mega" initial={reduce ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: .2 }} data-lenis-prevent>
                  <Link className="mega-all" href={href(locale, paths.products)} onClick={close}>{locale === "tr" ? "Tüm ürünleri keşfet" : "Explore all products"}</Link>
                  <div className="mega-grid">
                    {categories.map((category, index) => <motion.div key={category.id} className="mega-group" initial={reduce ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : index * .035 }}>
                      <Link href={href(locale, paths.products + "#" + category.id)} onClick={close}><span>{String(index + 1).padStart(2, "0")}</span> {category.title[locale]}</Link>
                      <Media asset={products.find((product) => product.category === category.id && product.images.length)?.images[0]} locale={locale} className="mega-image" sizes="150px" />
                      {products.filter((product) => product.category === category.id).map((product) => (
                        <Link key={product.slug} href={href(locale, paths.products + "/" + product.slug)} onClick={close}>{product.title[locale]}</Link>
                      ))}
                    </motion.div>)}
                  </div>
                </motion.div>}
              </AnimatePresence>
            </div> : <Link className={`nav-link ${path === paths.contact ? "nav-contact" : ""}`} key={path} href={href(locale, path)} onClick={close} aria-current={pathname === href(locale, path) ? "page" : undefined}><NavLabel label={label[locale]} />{pathname === href(locale, path) && <motion.span className="nav-active" layoutId={reduce ? undefined : "nav-active"} />}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language"><span aria-current="true">{locale.toUpperCase()}</span><span aria-hidden="true">/</span><Link href={href(alternate, currentPath)} hrefLang={alternate} lang={alternate} onClick={close} aria-label={alternate === "tr" ? "Türkçe" : "English"}>{alternate.toUpperCase()}</Link></div>
          <button ref={menuButton} className="mobile-toggle" type="button" aria-label={mobile ? closeLabel : menuLabel} aria-expanded={mobile} aria-controls="site-nav" onClick={() => { setMobile(!mobile); setMega(false); }}>{mobile ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header></>
  );
}




