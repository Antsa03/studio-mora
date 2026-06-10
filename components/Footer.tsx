import Link from "next/link";
import { Icon } from "@iconify/react";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/#propos", label: "À propos" },
  { href: "/#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14 pb-14 border-b border-[#C9B99A]/15">
          {/* Brand */}
          <div>
            <p className="font-[family-name:var(--font-jost)] font-light tracking-[0.25em] text-sm uppercase text-[#FAF8F5] mb-4">
              Studio Mora
            </p>
            <p className="font-[family-name:var(--font-cormorant)] italic font-light text-base text-[#B5A595] leading-relaxed">
              Chaque espace a une âme,<br />
              on l&apos;aide à s&apos;exprimer.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-[family-name:var(--font-jost)] font-light text-[0.65rem] tracking-[0.2em] uppercase text-[#B5A595] mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-[family-name:var(--font-jost)] font-light text-sm text-[#FAF8F5]/70 hover:text-[#C9B99A] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-[family-name:var(--font-jost)] font-light text-[0.65rem] tracking-[0.2em] uppercase text-[#B5A595] mb-5">
              Contact
            </p>
            <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#FAF8F5]/70 mb-1">
              contact@studio-mora.fr
            </p>
            <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#FAF8F5]/70 mb-5">
              Paris 9ème, Île-de-France
            </p>

            {/* Social */}
            <div className="flex gap-4">
              {[
                { icon: "simple-icons:instagram", label: "Instagram" },
                { icon: "simple-icons:pinterest", label: "Pinterest" },
                { icon: "simple-icons:linkedin", label: "LinkedIn" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="text-[#FAF8F5]/40 hover:text-[#C9B99A] transition-colors duration-300"
                >
                  <Icon icon={social.icon} width={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="font-[family-name:var(--font-jost)] font-light text-[0.65rem] tracking-[0.1em] text-[#B5A595]/50">
            © {new Date().getFullYear()} Studio Mora. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {["Mentions légales", "Politique de confidentialité"].map((item) => (
              <Link
                key={item}
                href="#"
                className="font-[family-name:var(--font-jost)] font-light text-[0.65rem] tracking-[0.05em] text-[#B5A595]/50 hover:text-[#C9B99A] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
