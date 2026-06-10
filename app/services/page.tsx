import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Studio Mora",
  description:
    "Rénovation complète, décoration et aménagement, conseil en ligne. Découvrez l'offre de Studio Mora.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto">
        <span className="block w-10 h-[1px] bg-[#C9B99A] mb-8" />
        <h1 className="font-[family-name:var(--font-cormorant)] font-light text-[3rem] md:text-[4rem] text-[#1A1A1A] leading-tight mb-6">
          Services
        </h1>
        <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] max-w-lg leading-relaxed">
          Le détail complet de chaque prestation sera disponible prochainement.
          En attendant, découvrez l&apos;essentiel sur la page d&apos;accueil ou
          contactez-moi directement.
        </p>
      </main>
      <Footer />
    </>
  );
}
