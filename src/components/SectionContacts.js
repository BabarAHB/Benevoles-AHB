// Composant interactif côté client pour gérer les photos et le repli sur les initiales
"use client";

import { useState } from "react";
import { identiteClub } from "@/data/DonneesClub";

// Calcule les initiales (ex. "Camille Martin" -> "CM") si une photo est absente ou indisponible
function obtenirInitiales(nomComplet = "") {
  const morceaux = nomComplet.trim().split(/\s+/).filter(Boolean);
  if (morceaux.length === 0) return "AHB";
  if (morceaux.length === 1) return morceaux[0].slice(0, 2).toUpperCase();
  return `${morceaux[0][0]}${morceaux[morceaux.length - 1][0]}`.toUpperCase();
}

// Affiche la photo (ou les initiales) avec le prénom/nom juste en dessous
function PortraitPersonne({ personne, taille = "lg" }) {
  const [imageOk, setImageOk] = useState(true);

  const nomAffiche =
    personne.prenomNom || personne.nom || personne.label || "Bénévole";
  const aUnePhoto = Boolean(personne.photo && personne.photo.trim()) && imageOk;

  // Taille adaptée selon l'usage : plus marquée pour les contacts, compacte en grille trombinoscope
  const classesImage =
    taille === "sm"
      ? "h-14 w-14 rounded-full border-2 border-slate-200 object-cover shadow-xs"
      : "h-16 w-16 rounded-full border-2 border-slate-200 object-cover shadow-xs";

  const classesInitiales =
    taille === "sm"
      ? "flex h-14 w-14 items-center justify-center rounded-full text-sm font-extrabold text-white shadow-xs"
      : "flex h-16 w-16 items-center justify-center rounded-full text-base font-extrabold text-white shadow-xs";

  return (
    <div className="flex flex-col items-center text-center">
      {aUnePhoto ? (
        <img
          src={personne.photo}
          alt={`Photo de ${nomAffiche}`}
          onError={() => setImageOk(false)}
          className={classesImage}
        />
      ) : (
        <div
          style={{ backgroundColor: identiteClub.couleurs.primaire }}
          className={classesInitiales}
        >
          {obtenirInitiales(nomAffiche)}
        </div>
      )}

      {/* Prénom et nom affichés directement sous la photo */}
      <span className="mt-1.5 text-xs font-extrabold leading-tight text-slate-950">
        {nomAffiche}
      </span>
    </div>
  );
}

export default function SectionContacts({ contacts = [], trombinoscope = [] }) {
  // Garde dans cette première partie uniquement les contacts qui ont un numéro de téléphone
  const contactsAvecNumero = Array.isArray(contacts)
    ? contacts.filter((c) => Boolean(c.telephone || c.numero || c.appel))
    : [];

  return (
    <section className="space-y-7">
      {/* Partie 1 : contacts directs avec numéro de téléphone */}
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Contacts utiles</h1>
          <p className="mt-1 text-sm text-blue-100">
            Les référents à appeler directement en cas de question ou de besoin
            au gymnase.
          </p>
        </div>

        {contactsAvecNumero.length > 0 ? (
          <ul className="space-y-3">
            {contactsAvecNumero.map((contact, index) => {
              const roleAffiche =
                contact.role || contact.poste || contact.description || "";
              const numeroAffiche =
                contact.telephone || contact.numero || contact.appel || "";
              const lienAppel = (contact.appel || numeroAffiche).replace(
                /\s+/g,
                ""
              );

              return (
                <li
                  key={contact.id || index}
                  className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm"
                >
                  <div className="flex items-center gap-3.5">
                    {/* Photo + prénom/nom à gauche */}
                    <div className="w-24 shrink-0">
                      <PortraitPersonne personne={contact} taille="lg" />
                    </div>

                    {/* Rôle, numéro et bouton d'appel direct à droite */}
                    <div className="min-w-0 flex-1">
                      {roleAffiche && (
                        <div className="text-xs font-semibold text-slate-700">
                          {roleAffiche}
                        </div>
                      )}

                      <div className="mt-1 text-sm font-extrabold text-slate-950">
                        {numeroAffiche}
                      </div>

                      {lienAppel && (
                        <div className="mt-2.5">
                          <a
                            href={`tel:${lienAppel}`}
                            style={{
                              backgroundColor: identiteClub.couleurs.primaire,
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
                          >
                            Appeler →
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-700">
            Aucun contact téléphonique configuré pour le moment.
          </div>
        )}
      </div>

      {/* Partie 2 : trombinoscope des visages familiers du club (sans numéro) */}
      {Array.isArray(trombinoscope) && trombinoscope.length > 0 && (
        <div className="space-y-3">
          <div>
            <h2 className="text-lg font-bold text-white">Trombinoscope</h2>
            <p className="mt-0.5 text-xs text-blue-100">
              Quelques têtes connues au gymnase pour te repérer plus facilement
              lors de tes premiers créneaux.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {trombinoscope.map((personne, index) => (
              <div
                key={personne.id || index}
                className="flex flex-col items-center justify-start rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-sm"
              >
                <PortraitPersonne personne={personne} taille="sm" />
                {personne.role && (
                  <p className="mt-1 text-center text-[11px] leading-snug text-slate-600">
                    {personne.role}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}