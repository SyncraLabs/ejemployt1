"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface CounterProps {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

function AnimatedCounter({ from, to, duration = 2, suffix = "", prefix = "" }: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(from);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration, ease: "easeOut" });
      const unsub = rounded.on("change", (v) => setDisplay(v));
      return () => { controls.stop(); unsub(); };
    }
  }, [isInView, count, to, duration, rounded]);

  return (
    <span ref={ref}>
      {prefix}{display.toLocaleString("es-ES")}{suffix}
    </span>
  );
}

const stats = [
  { value: 15000, suffix: "+", label: "Paneles Instalados", description: "En toda España desde 2018" },
  { value: 70, suffix: "%", label: "Ahorro Medio", description: "En factura eléctrica de nuestros clientes" },
  { value: 2500, suffix: "+", label: "Clientes Satisfechos", description: "Hogares y empresas confían en nosotros" },
  { value: 8400, suffix: "t", label: "CO₂ Evitadas", description: "Toneladas de emisiones reducidas al año" },
];

export default function Stats() {
  return (
    <section id="stats" className="relative py-32 px-6">
      {/* Full-width image band */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute inset-0 -z-10"
      >
        <img
          src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=1600&q=80"
          alt="Paisaje verde con energía renovable"
          className="w-full h-full object-cover opacity-[0.04]"
        />
      </motion.div>

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-sm font-medium mb-6">
            Nuestro Impacto
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Números que{" "}
            <span className="gradient-text">Importan</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="relative group rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:shadow-green-500/5 p-8 text-center transition-all duration-400"
            >
              <motion.div
                className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-green-500"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                <AnimatedCounter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-slate-900 font-semibold mb-1">{stat.label}</div>
              <div className="text-slate-400 text-sm">{stat.description}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
