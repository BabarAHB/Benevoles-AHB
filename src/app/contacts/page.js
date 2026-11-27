import { contacts, trombinoscope } from "@/data/DonneesClub";
import SectionContacts from "@/components/SectionContacts";

export default function PageContacts() {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <SectionContacts contacts={contacts} trombinoscope={trombinoscope} />
    </main>
  );
}