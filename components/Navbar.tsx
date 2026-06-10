"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const links = [
  { id: "services", label: "Services" },
  { id: "realisations", label: "Réalisations" },
  { id: "propos", label: "À propos" },
  { id: "contact", label: "Contact" },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowFab(window.scrollY > 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (id: string) => {
    closeMenu();
    scrollTo(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF8F5]/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(201,185,154,0.3)]"
            : "bg-transparent"
        }`}
      >
        <nav className="flex items-center justify-between px-6 md:px-12 lg:px-16 h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="font-[family-name:var(--font-jost)] font-light tracking-[0.25em] text-sm uppercase text-[#1A1A1A]"
          >
            Studio Mora
          </Link>

          {/* Desktop nav + CTA */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex items-center gap-10">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="font-[family-name:var(--font-jost)] font-light text-xs tracking-[0.15em] uppercase text-[#1A1A1A] hover:text-[#C9B99A] transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => scrollTo("contact")}
              className="btn-noir text-[0.7rem]"
            >
              Prendre rendez-vous
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label="Menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden flex flex-col gap-[5px] p-1"
          >
            <span
              className={`block w-6 h-[1px] bg-[#1A1A1A] transition-transform duration-300 ${
                menuOpen ? "rotate-45 translate-y-[6px]" : ""
              }`}
            />
            <span
              className={`block w-6 h-[1px] bg-[#1A1A1A] transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-[1px] bg-[#1A1A1A] transition-transform duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[6px]" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay — always in DOM, slides in/out via variants */}
      <motion.div
        initial={false}
        animate={menuOpen ? "open" : "closed"}
        variants={{
          open: {
            x: 0,
            opacity: 1,
            transition: {
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              staggerChildren: 0.07,
              delayChildren: 0.1,
            },
          },
          closed: {
            x: "100%",
            opacity: 0,
            transition: {
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              staggerChildren: 0.04,
              staggerDirection: -1,
            },
          },
        }}
        style={{ pointerEvents: menuOpen ? "auto" : "none" }}
        className="fixed inset-0 z-40 bg-[#1A1A1A] flex flex-col justify-center items-center gap-10"
      >
        <button
          aria-label="Fermer"
          onClick={closeMenu}
          className="absolute top-5 right-6 text-[#FAF8F5]"
        >
          <Icon icon="lucide:x" width={22} />
        </button>

        {links.map((link) => (
          <motion.div
            key={link.id}
            variants={{
              open: { opacity: 1, y: 0 },
              closed: { opacity: 0, y: 16 },
            }}
            transition={{ duration: 0.3 }}
          >
            <button
              onClick={() => handleNavClick(link.id)}
              className="font-[family-name:var(--font-cormorant)] font-light text-4xl italic text-[#FAF8F5] hover:text-[#C9B99A] transition-colors"
            >
              {link.label}
            </button>
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile FAB */}
      <motion.button
        aria-label="Prendre rendez-vous"
        onClick={() => scrollTo("contact")}
        tabIndex={showFab ? 0 : -1}
        className="fixed bottom-6 right-5 z-30 md:hidden w-14 h-14 rounded-full bg-[#1A1A1A] flex items-center justify-center shadow-[0_4px_24px_rgba(26,26,26,0.35)] border border-[#C9B99A]/30"
        initial={false}
        animate={{
          opacity: showFab ? 1 : 0,
          scale: showFab ? 1 : 0.8,
          y: showFab ? 0 : 16,
        }}
        style={{ pointerEvents: showFab ? "auto" : "none" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Icon icon="lucide:calendar-check" width={18} className="text-[#C9B99A]" />
      </motion.button>
    </>
  );
}
