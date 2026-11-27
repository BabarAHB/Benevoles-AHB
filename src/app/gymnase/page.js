import { gymnasesClub } from "@/data/DonneesClub";
import SectionInfosGymnase from "@/components/SectionInfosGymnase";

export default function PageGymnase() {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <SectionInfosGymnase gymnases={gymnasesClub} />
    </main>
  );
}