export default function SectionVieClub({
  premiersPas,
  roles,
  passation,
  liensUtiles,
  remerciements,
}) {
  return (
    <div className="space-y-6">
      {/* 1. Bienvenue nouveaux bénévoles */}
      {premiersPas && (
        <section className="rounded-2xl border border-blue-200 bg-blue-50 p-4 shadow-sm">
          <h1 className="text-xl font-bold text-blue-950">
            {premiersPas.titre}
          </h1>
          <p className="mt-1.5 text-sm text-blue-900">{premiersPas.accroche}</p>
          {Array.isArray(premiersPas.points) && premiersPas.points.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-xs text-blue-950">
              {premiersPas.points.map((point, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-blue-700">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* 2. Rôles & missions type du week-end */}
      {Array.isArray(roles) && roles.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-white">
            Rôles du week-end en 30 secondes
          </h2>
          <p className="mt-0.5 text-xs text-blue-100">
            Repères rapides pour savoir à quoi sert chaque poste.
          </p>
          <div className="mt-3 space-y-2.5">
            {roles.map((role) => (
              <div
                key={role.id}
                className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm"
              >
                <div className="font-semibold text-sm text-black">
                  {role.poste}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {role.resume}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Passation / relève de poste */}
      {passation && (
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-base font-bold text-black">{passation.titre}</h2>
          {passation.description && (
            <p className="mt-1 text-xs text-slate-700">
              {passation.description}
            </p>
          )}
          {Array.isArray(passation.etapes) && passation.etapes.length > 0 && (
            <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs text-slate-800">
              {passation.etapes.map((etape, index) => (
                <li key={index}>{etape}</li>
              ))}
            </ol>
          )}
        </section>
      )}

      {/* 4. Liens utiles & raccourcis externes */}
      {Array.isArray(liensUtiles) && liensUtiles.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-white">
            Liens utiles du club
          </h2>
          <p className="mt-0.5 text-xs text-blue-100">
            Raccourcis vers les ressources et outils externes (ouverture dans un
            nouvel onglet).
          </p>
          <ul className="mt-3 space-y-2.5">
            {liensUtiles.map((lien) => (
              <li key={lien.id}>
                <a
                  href={lien.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-blue-500"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-black">
                      {lien.nom}
                    </span>
                    {lien.externe && (
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                        Site externe ↗
                      </span>
                    )}
                  </div>
                  {lien.description && (
                    <p className="mt-1 text-xs text-slate-700">
                      {lien.description}
                    </p>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 5. Remerciements & convivialité */}
      {remerciements && (
        <section className="rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-sm">
          <h2 className="text-base font-bold text-amber-950">
            {remerciements.titre}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-amber-900">
            {remerciements.message}
          </p>
        </section>
      )}
    </div>
  );
}