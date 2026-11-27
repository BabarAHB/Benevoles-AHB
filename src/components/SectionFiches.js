"use client";

// Composant interactif côté navigateur (gestion du clic sur les catégories et de la recherche)
import { useState } from "react";
import { identiteClub } from "@/data/DonneesClub";

// Fonction utilitaire : met un texte en minuscules et retire les accents
// Exemple : "Électricité & Sécurité" -> "electricite & securite"
function normaliserTexte(texte) {
  return (texte || "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Reçoit la liste "fiches" passée par page.js
export default function SectionFiches({ fiches }) {
  // Catégorie actuellement sélectionnée ("Toutes" au départ)
  const [categorieActive, setCategorieActive] = useState("Toutes");

  // Mot-clé saisi dans la barre de recherche
  const [recherche, setRecherche] = useState("");

  // Liste unique des catégories disponibles (sans doublons grâce à Set)
  const categories = ["Toutes", ...new Set(fiches.map((fiche) => fiche.categorie))];

  // Normalise la recherche une seule fois pour optimiser le filtrage
  const rechercheNormalisee = normaliserTexte(recherche);

  // Filtre les fiches selon la catégorie choisie ET le mot-clé saisi
  const fichesFiltrees = fiches.filter((fiche) => {
    const correspondCategorie =
      categorieActive === "Toutes" || fiche.categorie === categorieActive;

    if (!correspondCategorie) return false;
    if (!rechercheNormalisee) return true;

    const contenuCherchable = normaliserTexte(
      `${fiche.titre} ${fiche.categorie} ${fiche.resume}`
    );

    return contenuCherchable.includes(rechercheNormalisee);
  });

  return (
    <section>
      <h1 className="text-2xl font-bold">Fiches mémo bénévoles</h1>
      <p className="mt-1 text-sm text-slate-400">
        Recherche un mot-clé ou filtre par poste, puis appuie pour ouvrir le PDF.
      </p>

      {/* Barre de recherche par mot-clé */}
      <div className="mt-4 relative">
        <label htmlFor="recherche-fiches" className="sr-only">
          Rechercher une fiche mémo
        </label>
        <input
          id="recherche-fiches"
          type="search"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher (ex. : buvette, e-Marque, équipes...)"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 pr-16 text-sm text-black placeholder:text-slate-400 shadow-sm focus:border-blue-500 focus:outline-none"
        />

        {/* Bouton pour effacer rapidement la recherche si du texte est saisi */}
        {recherche && (
          <button
            type="button"
            onClick={() => setRecherche("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"
          >
            Effacer
          </button>
        )}
      </div>

      {/* Boutons de filtre par catégorie */}
      <div className="mt-3 flex flex-wrap gap-2">
        {categories.map((categorie) => {
          const estActif = categorie === categorieActive;
          return (
            <button
              key={categorie}
              type="button"
              onClick={() => setCategorieActive(categorie)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                estActif
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-800 hover:border-blue-400"
              }`}
            >
              {categorie}
            </button>
          );
        })}
      </div>

      {/* Liste des fiches filtrées (ou message si aucun résultat) */}
      {fichesFiltrees.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {fichesFiltrees.map((fiche) => (
            <li key={fiche.id}>
              <a
                href={fiche.fichier}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-500"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-black">{fiche.titre}</span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-800">
                    {fiche.categorie}
                  </span>
                </div>
                <div className="mt-1 text-sm text-slate-700">{fiche.resume}</div>
                <div className="mt-2 text-xs font-medium text-blue-600">
                  Ouvrir la fiche PDF →
                </div>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm">
          <p className="text-sm font-medium text-black">
            Aucune fiche ne correspond à ta recherche.
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Essaie un autre mot-clé ou réinitialise les filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setRecherche("");
              setCategorieActive("Toutes");
            }}
            className="mt-3 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
          >
            Tout afficher
          </button>
        </div>
      )}
    </section>
  );
}