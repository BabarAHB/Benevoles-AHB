"use client";

import { useState } from "react";
import Link from "next/link";
import { identiteClub } from "@/data/DonneesClub";

export default function SectionInfosGymnase({ gymnases = [] }) {
  const [gymnaseActifId, setGymnaseActifId] = useState(gymnases[0]?.id || "");

  const gymnaseSelectionne =
    gymnases.find((g) => g.id === gymnaseActifId) || gymnases[0];

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white">Infos gymnases</h1>
        <p className="mt-1 text-sm text-blue-100">
          Choisis ton gymnase pour ouvrir sa fiche dédiée avec tous les repères
          terrain.
        </p>
      </div>

      {/* Liste des 3 gymnases avec accès direct à la vue dédiée */}
      {Array.isArray(gymnases) && gymnases.length > 0 ? (
        <div className="space-y-3">
          {gymnases.map((gymnase) => {
            const estSelectionne = gymnase.id === gymnaseSelectionne?.id;
            const hrefGymnase = `/gymnase/${gymnase.slug || gymnase.id}`;

            return (
              <div
                key={gymnase.id}
                onClick={() => setGymnaseActifId(gymnase.id)}
                className={`cursor-pointer rounded-2xl border bg-white p-4 text-slate-900 shadow-sm transition ${
                  estSelectionne
                    ? "border-yellow-400 ring-2 ring-yellow-300"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-base font-extrabold text-black">
                      {gymnase.nom}
                    </div>
                    {gymnase.adresse && (
                      <p className="mt-0.5 text-xs text-slate-700">
                        📍 {gymnase.adresse}
                      </p>
                    )}
                  </div>

                  <Link
                    href={hrefGymnase}
                    onClick={(e) => e.stopPropagation()}
                    style={{ backgroundColor: identiteClub.couleurs.primaire }}
                    className="shrink-0 rounded-xl px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                  >
                    Ouvrir →
                  </Link>
                </div>

                {gymnase.repereAcces && (
                  <p className="mt-2.5 border-t border-slate-100 pt-2 text-xs text-slate-700">
                    <span className="font-bold text-slate-900">Accès : </span>
                    {gymnase.repereAcces}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700">
          Aucun gymnase configuré pour le moment.
        </div>
      )}
    </section>
  );
}