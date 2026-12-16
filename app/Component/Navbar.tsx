"use client";

import { useState } from "react";
import Brand from "./Brand";
import { FORMATIONS } from "@/app/data/formations";

export default function Navbar({ lang }: { lang: string }) {
  const [open, setOpen] = useState(false);

  const links = [
    ...FORMATIONS.map((f) => ({ href: `/${lang}/${f.slug}`, label: f.name })),
    { href: `/${lang}/entreprise`, label: "Entreprise" },
    { href: `/${lang}#nous-contacter`, label: "Contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3">
        <Brand lang={lang} />

        <nav aria-label="Menu principal" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 hover:text-[#1A4A7A] lg:px-4"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`/${lang}#formations`}
            className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            Essai gratuit
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-600 md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d={open ? "M6 18 18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}
              />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Menu mobile" className="border-t border-gray-100 bg-white px-5 py-3 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
