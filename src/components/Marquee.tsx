"use client";

import { motion } from "framer-motion";

const items = [
  "Energía Solar",
  "Energía Eólica",
  "Hidrógeno Verde",
  "Autoconsumo",
  "Almacenamiento",
  "Net Zero",
  "Sostenibilidad",
  "Descarbonización",
];

export default function Marquee() {
  return (
    <div className="relative py-8 overflow-hidden border-y border-slate-100">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap"
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="mx-8 text-2xl md:text-3xl font-bold text-slate-200 hover:text-green-500/40 transition-colors duration-500 cursor-default select-none"
          >
            {item}
            <span className="mx-8 text-green-300/30">●</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
