"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Appartement Batignolles",
    category: "Rénovation complète",
    surface: "94 m²",
    src: "/images/projet-1.jpg",
    span: "col-span-2 row-span-2",
  },
  {
    id: 2,
    title: "Studio Pigalle",
    category: "Décoration",
    surface: "32 m²",
    src: "/images/projet-2.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    title: "Duplex Marais",
    category: "Rénovation complète",
    surface: "120 m²",
    src: "/images/projet-3.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    title: "Appartement Madeleine",
    category: "Décoration",
    surface: "65 m²",
    src: "/images/projet-4.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 5,
    title: "Loft Oberkampf",
    category: "Aménagement",
    surface: "78 m²",
    src: "/images/projet-5.jpg",
    span: "col-span-1 row-span-1",
  },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function Gallery() {
  return (
    <section id="realisations" className="py-24 md:py-36 bg-[#EDE5D8]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-14 md:mb-18 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="rule-gold mb-6" />
            <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[2.4rem] md:text-[3.2rem] text-[#1A1A1A] leading-tight mt-6">
              Des intérieurs qui vous
              <br />
              ressemblent
            </h2>
            <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] mt-4 max-w-sm leading-relaxed">
              Une sélection de projets récents. Chacun est unique, comme le
              serait le vôtre.
            </p>
          </div>
          <Link
            href="/realisations"
            className="btn-outline self-start md:self-auto shrink-0"
          >
            Voir tous les projets
          </Link>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              variants={item}
              className={`group relative overflow-hidden bg-[#D6C7B0] ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
              style={{
                aspectRatio: i === 0 ? "auto" : "4/3",
                minHeight: i === 0 ? "400px" : "auto",
              }}
            >
              <Image
                src={project.src}
                alt={project.title}
                fill
                sizes={i === 0 ? "50vw" : "33vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover overlay — dark wash */}
              <div className="absolute inset-0 bg-[#1A1A1A]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Project info — centered fade-in */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="block w-6 h-[1px] bg-[#C9B99A]" />
                <p className="font-[family-name:var(--font-cormorant)] font-light text-[1.1rem] text-[#FAF8F5] text-center px-4 leading-snug">
                  {project.title}
                </p>
                <p className="font-[family-name:var(--font-jost)] font-light text-[0.6rem] tracking-[0.15em] uppercase text-[#C9B99A]">
                  {project.category} · {project.surface}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile CTA */}
        <div className="md:hidden mt-8 text-center">
          <Link href="/realisations" className="btn-noir">
            Voir tous les projets
          </Link>
        </div>
      </div>
    </section>
  );
}
