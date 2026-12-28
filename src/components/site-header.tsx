"use client";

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
          aria-label={"Fruehling " + config.brand + " – Start"}
        >
          <svg
            width="41"
            height="47"
            viewBox="0 0 42 48"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
          >
            <path d="M21 1 40 10v17Q40 38 21 47 2 38 2 27V10Z" />
            <path
              d="M11 13h20v5l-2-3H17v8h7l1-2v6l-1-2h-7v9l3 1h-9l2-2V15Z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
          <span>
            Fruehling <small>{config.brand}</small>
          </span>
        </Link>
        <button
          ref={trigger}
          className="menu"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Hauptnavigation">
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
            {site === "corporate"
              ? "Gespräch vereinbaren"
              : site === "advisory"
                ? "Projekt besprechen"
                : "Kontakt"}
          </span>
          <span className="compact">Kontakt</span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
