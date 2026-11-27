// Composant d'affichage : montre un encart ponctuel uniquement s'il est activé et non vide
export default function BandeauInfoWeekEnd({ info }) {
  // Si aucune info n'est active ou que le message est vide, on n'affiche rien du tout
  if (!info || !info.actif || !info.message || !info.message.trim()) {
    return null;
  }

  // Choix des couleurs selon le niveau ("alerte" en ambre, sinon "info" en bleu)
  const estAlerte = info.niveau === "alerte";
  const styleConteneur = estAlerte
    ? "border-amber-300 bg-amber-50 text-amber-950"
    : "border-blue-200 bg-blue-50 text-blue-950";
  const styleBadge = estAlerte
    ? "bg-amber-600 text-white"
    : "bg-blue-600 text-white";

  return (
    <div className="px-4 pt-3">
      <div
        role="status"
        className={`mx-auto max-w-md rounded-xl border p-3.5 shadow-sm ${styleConteneur}`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${styleBadge}`}
          >
            {info.titre || (estAlerte ? "Attention" : "Info")}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-medium leading-relaxed">
          {info.message}
        </p>
      </div>
    </div>
  );
}