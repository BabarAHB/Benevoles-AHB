import { URL_FORMULAIRE } from "@/data/DonneesClub";
import SectionSuggestions from "@/components/SectionSuggestions";

export default function PageSuggestions() {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <SectionSuggestions urlFormulaire={URL_FORMULAIRE} />
    </main>
  );
}