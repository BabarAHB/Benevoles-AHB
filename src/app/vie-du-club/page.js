import {
  premiersPasBenevole,
  rolesWeekEnd,
  passationPoste,
  liensUtilesClub,
  remerciementsBenevoles,
} from "@/data/DonneesClub";
import SectionVieClub from "@/components/SectionVieClub";

export default function PageVieDuClub() {
  return (
    <main className="mx-auto max-w-md px-4 py-6">
      <SectionVieClub
        premiersPas={premiersPasBenevole}
        roles={rolesWeekEnd}
        passation={passationPoste}
        liensUtiles={liensUtilesClub}
        remerciements={remerciementsBenevoles}
      />
    </main>
  );
}