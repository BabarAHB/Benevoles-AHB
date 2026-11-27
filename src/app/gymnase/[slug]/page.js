import { Suspense } from "react";
// 1. On importe "gymnasesClub" (le nom exact utilisé dans DonneesClub.js)
import { gymnasesClub } from "@/data/DonneesClub";
import FicheGymnaseDetail from "@/components/FicheGymnaseDetail";

// 2. Indique à Next.js les 3 pages gymnases à pré-générer lors du build
export function generateStaticParams() {
  return gymnasesClub.map((g) => ({
    slug: g.slug || g.id,
  }));
}

// Sous-composant qui lit l'URL ("params") à l'intérieur de <Suspense>
async function ContenuGymnase({ params }) {
  const { slug } = await params;

  // 3. On cherche le gymnase correspondant dans "gymnasesClub"
  const gymnase = gymnasesClub.find((g) => (g.slug || g.id) === slug);

  return <FicheGymnaseDetail gymnase={gymnase} />;
}

export default function PageGymnaseDetail({ params }) {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-700 shadow-sm">
            Chargement de la fiche gymnase...
          </div>
        }
      >
        <ContenuGymnase params={params} />
      </Suspense>
    </main>
  );
}