import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  URL_FORMULAIRE,
  urgences,
  infoWeekEnd,
  identiteClub,
} from "@/data/DonneesClub";
import MenuNavigation from "@/components/MenuNavigation";
import BandeauInfoWeekEnd from "@/components/BandeauInfoWeekEnd";
import PiedPageCommun from "@/components/PiedPageCommun";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Titre et description adaptés au club de handball
export const metadata = {
  title: "Fiches mémo bénévoles - Club de Hand",
  description: "Fiches pratiques, contacts et retours pour les bénévoles du club.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        style={{ backgroundColor: identiteClub.couleurs.fondPage }}
        className="flex min-h-full flex-col text-white"
      >
        {/* Enveloppé dans Suspense pour compatibilité avec le pré-rendu et usePathname() */}
        <Suspense fallback={<nav className="h-12" aria-hidden="true" />}>
          {/* Menu de navigation affiché en haut de chaque page */}
          <MenuNavigation />
        </Suspense>

        {/* Bandeau d'info / alerte ponctuelle visible sur toutes les pages */}
        <BandeauInfoWeekEnd info={infoWeekEnd} />

        {/* Contenu propre à la page active ("children") */}
        <div className="flex-1">{children}</div>

        {/* Urgences et accès rapide au formulaire affichés en bas de chaque page */}
        <PiedPageCommun urgences={urgences} urlFormulaire={URL_FORMULAIRE} />
      </body>
    </html>
  );
}