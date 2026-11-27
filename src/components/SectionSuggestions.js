import { identiteClub } from "@/data/DonneesClub";

export default function SectionSuggestions({ urlFormulaire }) {
  const lienValide =
    typeof urlFormulaire === "string" && urlFormulaire.trim().length > 0;

  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Idées &amp; retours bénévoles
        </h1>
        <p className="mt-1 text-sm text-blue-100">
          Une remarque, un besoin matériel ou une idée pour améliorer le
          fonctionnement au gymnase ? Remplis le formulaire en moins d&apos;une
          minute.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm">
        <h2 className="text-base font-bold text-black">
          Formulaire en ligne (Google Forms)
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
          Toutes les réponses sont centralisées facilement pour l&apos;équipe du
          club, sans avoir besoin d&apos;envoyer un e-mail.
        </p>

        {lienValide ? (
          <div className="mt-4">
            <a
              href={urlFormulaire}
              target="_blank"
              rel="noopener noreferrer"
              style={{ backgroundColor: identiteClub.couleurs.primaire }}
              className="inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:opacity-95"
            >
              Ouvrir le formulaire de retour →
            </a>
          </div>
        ) : (
          <p className="mt-4 rounded-lg bg-slate-100 px-3 py-2.5 text-xs font-medium text-slate-700">
            Le lien du formulaire sera bientôt disponible.
          </p>
        )}
      </div>
    </section>
  );
}