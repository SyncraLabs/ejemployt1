"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Award, Users, Globe } from "lucide-react";

const features = [
  { icon: Shield, title: "Garantía 25 años", desc: "Todos nuestros paneles con garantía extendida de producción." },
  { icon: Award, title: "Certificados", desc: "ISO 14001 y todas las certificaciones del sector energético." },
  { icon: Users, title: "Equipo Experto", desc: "Más de 120 ingenieros especializados en renovables." },
  { icon: Globe, title: "Presencia Nacional", desc: "Operamos en todas las comunidades autónomas de España." },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 px-6 bg-slate-50/50" ref={ref}>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left - Image grid */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-4">
            {/* Main large image */}
            <motion.div
              className="col-span-2 rounded-2xl overflow-hidden img-shadow img-reveal"
              whileHover={{ scale: 1.01 }}
            >
              <img
                src="https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=800&q=80"
                alt="Técnico instalando paneles solares"
                className="w-full h-64 object-cover"
              />
            </motion.div>
            {/* Bottom left */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="rounded-2xl overflow-hidden img-shadow img-reveal"
            >
              <img
                src="https://images.unsplash.com/photo-1548337138-e87d889cc369?w=400&q=80"
                alt="Equipo de ingenieros"
                className="w-full h-48 object-cover"
              />
            </motion.div>
            {/* Bottom right */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="rounded-2xl overflow-hidden img-shadow img-reveal"
            >
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&q=80"
                alt="Tecnología de monitorización"
                className="w-full h-48 object-cover"
              />
            </motion.div>
          </div>

          {/* Floating stat badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.8, type: "spring" }}
            className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-5 border border-slate-100"
          >
            <div className="text-3xl font-bold gradient-text">8+</div>
            <div className="text-slate-400 text-xs">Años de<br />Experiencia</div>
          </motion.div>
        </motion.div>

        {/* Right - Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-6">
            Sobre Nosotros
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Impulsando la{" "}
            <span className="gradient-text">Revolución Verde</span>
          </h2>
          <p className="text-slate-500 text-lg mb-10 leading-relaxed">
            En Eco Rodri creemos que la transición energética no es una opción,
            es una necesidad. Desde 2018, hemos ayudado a miles de familias y
            empresas a generar su propia energía limpia, reduciendo costes y
            protegiendo el planeta.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-green-200 p-4 group cursor-default transition-all"
              >
                <feat.icon className="w-5 h-5 text-green-600 mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-slate-900 font-semibold text-sm mb-1">{feat.title}</div>
                <div className="text-slate-400 text-xs">{feat.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
