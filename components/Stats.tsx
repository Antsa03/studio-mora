"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function CountUp({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const easedT = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setCount(Math.round(target * easedT));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 47,
    suffix: "",
    label: "Projets réalisés",
    detail: "Familles qui vivent aujourd'hui dans leur intérieur idéal",
  },
  {
    value: 8,
    suffix: " ans",
    label: "D'expérience",
    detail: "Sans jamais dépasser les délais annoncés",
  },
  {
    value: 98,
    suffix: "%",
    label: "Clients satisfaits",
    detail: "Recommandent Studio Mora à leur entourage",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function Stats() {
  return (
    <section className="py-24 md:py-32 bg-[#1A1A1A]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={item}
              className="text-center md:text-left md:border-l md:border-[#C9B99A]/20 md:pl-10 first:border-0 first:pl-0"
            >
              <p className="font-[family-name:var(--font-cormorant)] font-light text-[4rem] md:text-[4.5rem] leading-none text-[#C9B99A] mb-3">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-[family-name:var(--font-jost)] font-light tracking-[0.15em] uppercase text-xs text-[#FAF8F5] mb-2">
                {stat.label}
              </p>
              <p className="font-[family-name:var(--font-jost)] font-light text-xs text-[#B5A595] leading-relaxed max-w-[220px] mx-auto md:mx-0">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
