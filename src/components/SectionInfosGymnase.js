// Directive Next.js : indique que ce composant s'exécute côté client (gestion de l'état au clic)
"use client";

import { useState } from "react";
import Link from "next/link";
import { identiteClub } from "@/data/DonneesClub";

// Reçoit la liste des gymnases ("gymnases") et affiche les cartes permettant d'ouvrir chaque fiche dédiée
export default function SectionInfosGymnase({ gymnases = [] }) {
  // Stocke l'identifiant du gymnase actuellement sélectionné (le premier par défaut)
  const [gymnaseActifId, setGymnaseActifId] = useState(gymnases[0]?.id || "");

  // Récupère l'objet gymnase correspondant à la sélection active
  const gymnaseSelectionne =
    gymnases.find((g) => g.id === gymnaseActifId) || gymnases[0];

  return (
    <section className="space-y-4">
      {/* Titre et consigne affichés en haut de la page /gymnase */}
      <div>
        <h1 className="text-2xl font-bold text-white">Infos gymnases</h1>
        <p className="mt-1 text-sm text-blue-100">
          Choisis ton gymnase pour ouvrir sa fiche dédiée avec tous les repères
          terrain.
        </p>
      </div>

      {/* Liste des gymnases si le tableau n'est pas vide, sinon message de repli */}
      {Array.isArray(gymnases) && gymnases.length > 0 ? (
        <div className="space-y-3">
          {gymnases.map((gymnase) => {
            // Vérifie si cette carte est celle mise en surbrillance
            const estSelectionne = gymnase.id === gymnaseSelectionne?.id;
            // Construit l'URL de la page dédiée à ce gymnase
            const hrefGymnase = `/gymnase/${gymnase.slug || gymnase.id}`;

            return (
              <div
                key={gymnase.id}
                // Sélectionne visuellement la carte lorsqu'on clique dessus
                onClick={() => setGymnaseActifId(gymnase.id)}
                className={`cursor-pointer rounded-2xl border bg-white p-4 text-slate-900 shadow-sm transition ${
                  estSelectionne
                    ? "border-yellow-400 ring-2 ring-yellow-300"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Ligne supérieure : nom, adresse et bouton d'accès à la page dédiée */}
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

                  {/* Lien vers la fiche complète du gymnase ; e.stopPropagation() évite de relancer le clic parent */}
                  <Link
                    href={hrefGymnase}
                    onClick={(e) => e.stopPropagation()}
                    style={{ backgroundColor: identiteClub.couleurs.primaire }}
                    className="shrink-0 rounded-xl px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                  >
                    Ouvrir →
                  </Link>
                </div>

                {/* Aperçu rapide du repère d'accès directement sur la carte */}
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