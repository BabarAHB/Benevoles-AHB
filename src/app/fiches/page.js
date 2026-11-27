import { fiches } from "@/data/DonneesClub";
import SectionFiches from "@/components/SectionFiches";

export default function PageFiches() {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <SectionFiches fiches={fiches} />
    </main>
  );
}