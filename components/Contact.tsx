"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const serviceOptions = [
  { value: "renovation", label: "Rénovation complète" },
  { value: "decoration", label: "Décoration & Aménagement" },
  { value: "conseil", label: "Conseil en ligne (1h)" },
  { value: "autre", label: "Autre" },
];

const initialForm: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

function ServiceSelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = serviceOptions.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between bg-transparent border-b border-[#C9B99A]/40 py-3 text-sm font-[family-name:var(--font-jost)] font-light text-left outline-none focus:border-[#1A1A1A] transition-colors duration-300"
      >
        <span className={selected ? "text-[#1A1A1A]" : "text-[#B5A595]"}>
          {selected ? selected.label : "Service souhaité"}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[#C9B99A] shrink-0"
        >
          <Icon icon="lucide:chevron-down" width={14} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-0 right-0 z-20 bg-[#FAF8F5] border border-[#C9B99A]/30 shadow-[0_8px_32px_rgba(26,26,26,0.08)]"
          >
            {serviceOptions.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 text-sm font-[family-name:var(--font-jost)] font-light transition-colors duration-150 ${
                    value === option.value
                      ? "text-[#1A1A1A] bg-[#EDE5D8]"
                      : "text-[#8B7D6B] hover:text-[#1A1A1A] hover:bg-[#F5F0EA]"
                  }`}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulated submit — wire to backend/email service later
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
    setForm(initialForm);
  };

  const fieldClass =
    "w-full bg-transparent border-b border-[#C9B99A]/40 py-3 text-sm font-[family-name:var(--font-jost)] font-light text-[#1A1A1A] placeholder-[#B5A595] outline-none focus:border-[#1A1A1A] transition-colors duration-300";

  return (
    <section id="contact" className="py-24 md:py-36 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="rule-gold mb-6" />
          <h2 className="font-[family-name:var(--font-cormorant)] font-light text-[2.4rem] md:text-[3.2rem] text-[#1A1A1A] leading-tight mt-6">
            Votre appartement attend
            <br />
            ce premier pas
          </h2>
          <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] mt-4 max-w-md leading-relaxed">
            Décrivez-moi votre projet en quelques lignes. Je vous réponds
            personnellement sous 48h.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {status === "sent" ? (
              <div className="flex flex-col items-start gap-4 py-12">
                <span className="rule-gold" />
                <h3 className="font-[family-name:var(--font-cormorant)] font-light text-[2rem] text-[#1A1A1A] mt-4">
                  Message envoyé.
                </h3>
                <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#8B7D6B] leading-relaxed">
                  Merci pour votre message. Je vous répondrai dans les
                  48 heures.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-4 font-[family-name:var(--font-jost)] font-light text-xs tracking-[0.12em] uppercase text-[#C9B99A] border-b border-[#C9B99A]/40 pb-0.5 hover:border-[#C9B99A] transition-colors"
                >
                  Envoyer un autre message →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Votre nom *"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Email *"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Téléphone"
                      value={form.phone}
                      onChange={handleChange}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <ServiceSelect
                      value={form.service}
                      onChange={(val) =>
                        setForm((prev) => ({ ...prev, service: val }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <textarea
                    name="message"
                    placeholder="Décrivez votre projet : surface, état actuel, souhaits... *"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={`${fieldClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-noir self-start disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            className="flex flex-col gap-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Contact details */}
            <div className="space-y-6">
              {[
                {
                  icon: "lucide:map-pin",
                  label: "Localisation",
                  value: "Paris 9ème, Île-de-France",
                },
                {
                  icon: "lucide:mail",
                  label: "Email",
                  value: "contact@studio-mora.fr",
                },
                {
                  icon: "lucide:phone",
                  label: "Téléphone",
                  value: "+33 6 XX XX XX XX",
                },
                {
                  icon: "lucide:clock",
                  label: "Disponibilité",
                  value: "Lundi – Vendredi, 9h – 19h",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="mt-0.5 text-[#C9B99A] shrink-0">
                    <Icon icon={item.icon} width={18} />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-jost)] font-light text-[0.65rem] tracking-[0.15em] uppercase text-[#B5A595] mb-0.5">
                      {item.label}
                    </p>
                    <p className="font-[family-name:var(--font-jost)] font-light text-sm text-[#1A1A1A]">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Separator */}
            <span className="rule-gold" />

            {/* Manifeste quote */}
            <blockquote className="font-[family-name:var(--font-cormorant)] italic font-light text-[1.3rem] text-[#1A1A1A] leading-snug">
              &ldquo;Chaque espace a une âme, on l&apos;aide à
              s&apos;exprimer.&rdquo;
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
