// Composant d'affichage : présente la fiche complète d'un gymnase sélectionné
import Link from "next/link";
import { identiteClub } from "@/data/DonneesClub";

// Reçoit un objet "gymnase" depuis la page dédiée (ex. : /gymnase/[slug])
export default function FicheGymnaseDetail({ gymnase }) {
  // Cas de sécurité : si aucun gymnase ne correspond (URL invalide ou donnée absente),
  // on affiche un message clair et un bouton de retour vers la liste des gymnases
  if (!gymnase) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm">
        <p className="text-sm font-bold text-black">Gymnase introuvable</p>
        <p className="mt-1 text-xs text-slate-700">
          Ce gymnase n&apos;existe pas ou n&apos;est plus listé.
        </p>
        {/* Bouton coloré avec la couleur principale du club */}
        <Link
          href="/gymnase"
          style={{ backgroundColor: identiteClub.couleurs.primaire }}
          className="mt-4 inline-flex rounded-xl px-4 py-2 text-xs font-semibold text-white"
        >
          ← Retour aux gymnases
        </Link>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      {/* En-tête de la page : lien de retour, nom du gymnase et adresse */}
      <div>
        <Link
          href="/gymnase"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-100 hover:text-white"
        >
          ← Tous les gymnases
        </Link>

        {/* Titre principal en blanc pour un bon contraste sur le fond bleu */}
        <h1 className="mt-1 text-2xl font-bold text-white">{gymnase.nom}</h1>

        {/* Adresse affichée uniquement si elle est renseignée */}
        {gymnase.adresse && (
          <p className="mt-1 text-sm text-blue-100">📍 {gymnase.adresse}</p>
        )}
      </div>

      {/* Liste des cartes d'informations pratiques sur fond blanc */}
      <div className="space-y-3">
        {/* Bloc 1 : repères d'accès à l'arrivée */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm">
          <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
            Accès &amp; arrivée
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {gymnase.repereAcces}
          </p>
        </div>

        {/* Bloc 2 : localisation des clés et du matériel */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm">
          <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
            Clés &amp; matériel
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {gymnase.clesEtMateriel}
          </p>
        </div>

        {/* Bloc 3 : emplacement du défibrillateur et consignes de sécurité */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm">
          <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
            Défibrillateur &amp; sécurité
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {gymnase.defibrillateur}
          </p>
        </div>

        {/* Bloc 4 : tâches de fin de créneau (liste à puces si c'est un tableau, sinon texte simple) */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm">
          <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
            Fin de créneau / rangement
          </h2>
          {Array.isArray(gymnase.consignesFin) ? (
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
              {gymnase.consignesFin.map((tache, index) => (
                <li key={index} className="flex items-start gap-2">
                  {/* Puce colorée avec la couleur principale du club */}
                  <span
                    className="mt-0.5 font-extrabold"
                    style={{ color: identiteClub.couleurs.primaire }}
                  >
                    •
                  </span>
                  <span>{tache}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              {gymnase.consignesFin}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}