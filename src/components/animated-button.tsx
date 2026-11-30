"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "text" | "icon";
  label?: string;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
  download?: boolean;
  target?: "_blank";
};

export function AnimatedButton({ children, href, variant = "outline", label, icon, className = "", onClick, download, target }: Props) {
  const move = (event: MouseEvent<HTMLElement>) => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mag-x", (event.clientX - rect.left - rect.width / 2) * .055 + "px");
    event.currentTarget.style.setProperty("--mag-y", (event.clientY - rect.top - rect.height / 2) * .1 + "px");
  };
  const reset = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.removeProperty("--mag-x");
    event.currentTarget.style.removeProperty("--mag-y");
  };
  const props = { className: `animated-button button-${variant} ${className}`, "aria-label": label, onMouseMove: move, onMouseLeave: reset, onClick };
  const content = <><span className="button-label"><span>{children}</span>{typeof children === "string" && <span aria-hidden="true">{children}</span>}</span>{(icon || variant !== "icon") && <span className="button-arrow" aria-hidden="true">{icon ?? <ArrowUpRight size={17} />}</span>}</>;
  return href ? <Link href={href} {...props} download={download} target={target} rel={target ? "noreferrer" : undefined}>{content}</Link> : <button type="button" {...props}>{content}</button>;
}

