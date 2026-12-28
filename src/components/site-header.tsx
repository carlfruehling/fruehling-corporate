"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { Site, sites } from "@/lib/navigation";

export function SiteHeader({
  site,
  config,
}: {
  site: Site;
  config: Pick<(typeof sites)[Site], "brand" | "nav">;
}) {
  const english = site === "india";
  const openLabel = english ? "Open menu" : "Menü öffnen";
  const closeLabel = english ? "Close menu" : "Menü schließen";
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <header
      id="start"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className={"wrap bar" + (open ? " open" : "")}>
        <Link
          prefetch={false}
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label={
            "Fruehling " + config.brand + (english ? " – Home" : " – Start")
          }
        >
          <Image
            className="brand-icon"
            src="/favicon.svg"
            unoptimized
            width={41}
            height={41}
            alt=""
          />
          <span>
            Fruehling <small>{config.brand}</small>
          </span>
        </Link>
        <button
          ref={trigger}
          className="menu"
          data-open={openLabel}
          data-close={closeLabel}
          aria-label={open ? closeLabel : openLabel}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="nav"
          aria-label={english ? "Main navigation" : "Hauptnavigation"}
        >
          {config.nav.map(([label, href]) => (
            <Link
              prefetch={false}
              key={href}
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          prefetch={false}
          className="contact"
          href="/contact"
          onClick={() => setOpen(false)}
        >
          <span>
            {english
              ? "Get in touch"
              : site === "corporate"
                ? "Gespräch vereinbaren"
                : site === "advisory"
                  ? "Projekt besprechen"
                  : "Kontakt"}
          </span>
          <span className="compact">{english ? "Contact" : "Kontakt"}</span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
