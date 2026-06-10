import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Réalisations | Studio Mora",
  description:
    "Découvrez les projets de rénovation et décoration réalisés par Studio Mora à Paris.",
};

export default function RealisationsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto">
        <span className="block w-10 h-[1px] bg-[#C9B99A] mb-8" />
        <h1 className="font-[family-name:var(--font-cormorant)] font-light text-[3rem] md:text-[4rem] text-[#1A1A1A] leading-tight mb-6">
          Réalisations
        </h1>
        <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] max-w-lg leading-relaxed">
          Cette page présentera bientôt l&apos;ensemble de nos projets : photos,
          descriptifs, surfaces et services associés.
        </p>
      </main>
      <Footer />
    </>
  );
}
