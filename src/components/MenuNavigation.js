"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { identiteClub } from "@/data/DonneesClub";

const LIENS_NAV = [
  { href: "/", label: "Vie du club" },
  { href: "/fiches", label: "Fiches" },
  { href: "/gymnase", label: "Gymnase" },
  { href: "/contacts", label: "Contacts" },
  { href: "/suggestions", label: "Retours" },
];

export default function MenuNavigation() {
  const pathname = usePathname();
  const [logoCharge, setLogoCharge] = useState(true);

  return (
    <header
      className="border-b border-yellow-600/40 text-slate-950 shadow-sm"
      style={{ backgroundColor: identiteClub.couleurs.jauneBandeaux }}
    >
      {/* Bandeau d'identité Ancenis Handball */}
      <div className="mx-auto flex max-w-md items-center justify-between px-4 pt-2.5 pb-1.5">
        <Link href="/" className="flex items-center gap-2.5">
          {identiteClub.logoUrl && logoCharge ? (
            <img
              src={identiteClub.logoUrl}
              alt={`Logo ${identiteClub.nom}`}
              onError={() => setLogoCharge(false)}
              className="h-8 w-8 rounded-lg border border-yellow-700/30 bg-white object-contain p-0.5"
            />
          ) : (
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-extrabold text-white"
              style={{ backgroundColor: identiteClub.couleurs.primaire }}
            >
              AHB
            </span>
          )}
          <div>
            <div className="text-sm font-extrabold leading-tight tracking-tight text-slate-950">
              {identiteClub.nom}
            </div>
            <div className="text-[11px] font-semibold text-slate-800">
              {identiteClub.sousTitre}
            </div>
          </div>
        </Link>

        <span
          className="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white"
          style={{ backgroundColor: identiteClub.couleurs.accent }}
        >
          Bénévoles
        </span>
      </div>

      {/* Barre de navigation entre les pages */}
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-md flex-wrap items-center gap-1.5 px-4 py-2 text-xs font-semibold"
      >
        {LIENS_NAV.map((lien) => {
          const estActif =
            lien.href === "/"
              ? pathname === "/" || pathname.startsWith("/vie-du-club")
              : pathname.startsWith(lien.href);

          return (
            <Link
              key={lien.href}
              href={lien.href}
              style={
                estActif
                  ? { backgroundColor: identiteClub.couleurs.primaire }
                  : undefined
              }
              className={`rounded-lg px-2.5 py-1.5 transition ${
                estActif
                  ? "text-white shadow-xs"
                  : "text-slate-950 hover:bg-yellow-400/70"
              }`}
            >
              {lien.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}