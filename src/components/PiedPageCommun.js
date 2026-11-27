// Composant commun présent sur toutes les pages : numéros d'urgence + retour rapide via Google Forms
import { identiteClub } from "@/data/DonneesClub";

export default function PiedPageCommun({ urgences = [], urlFormulaire }) {
  const lienValide =
    typeof urlFormulaire === "string" && urlFormulaire.trim().length > 0;

  return (
    <footer
      className="mt-10 border-t border-yellow-600/50 px-4 py-6 text-slate-950 shadow-inner"
      style={{ backgroundColor: identiteClub.couleurs.jauneBandeaux }}
    >
      <div className="mx-auto max-w-md space-y-5">
        {/* Rappel permanent des numéros d'urgence */}
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wide text-red-800">
            Numéros d&apos;urgence
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {Array.isArray(urgences) &&
              urgences.map((urgence) => (
                <a
                  key={urgence.id}
                  href={`tel:${urgence.appel}`}
                  className="flex items-center justify-between rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-950 shadow-xs transition hover:bg-red-100"
                >
                  <span>{urgence.label}</span>
                  <span
                    className="rounded px-2 py-0.5 text-white"
                    style={{ backgroundColor: identiteClub.couleurs.accent }}
                  >
                    {urgence.telephone}
                  </span>
                </a>
              ))}
          </div>
        </div>

        {/* Accès rapide au formulaire Google Forms depuis n'importe quelle page */}
        <div className="flex items-center justify-between gap-3 border-t border-yellow-700/25 pt-4">
          <div>
            <div className="text-xs font-bold text-slate-950">
              Une remarque ou précision ?
            </div>
            <div className="text-[11px] font-medium text-slate-800">
              Répondre via le formulaire en ligne
            </div>
          </div>

          {lienValide ? (
            <a
              href={urlFormulaire}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: identiteClub.couleurs.primaire }}
              className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
            >
              Ouvrir le formulaire →
            </a>
          ) : (
            <span className="shrink-0 rounded-lg bg-white/75 px-3 py-2 text-xs font-medium text-slate-700">
              Formulaire bientôt dispo
            </span>
          )}
        </div>
      </div>
    </footer>
  );
}