import type { Metadata, Viewport } from "next";
import { Cormorant, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Studio Mora | Architecte d'intérieur Paris",
  description:
    "Studio Mora, architecte d'intérieur freelance à Paris 9ème. Rénovation d'appartement, décoration et conseil. Chaque espace a une âme, on l'aide à s'exprimer.",
  keywords: [
    "architecte intérieur Paris",
    "rénovation appartement Paris",
    "décoration intérieure",
    "Studio Mora",
  ],
  openGraph: {
    title: "Studio Mora | Architecte d'intérieur Paris",
    description:
      "Chaque espace a une âme, on l'aide à s'exprimer. Rénovation, décoration et conseil à Paris.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
