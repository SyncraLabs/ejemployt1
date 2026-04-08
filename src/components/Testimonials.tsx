"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "María García",
    role: "Propietaria, Restaurante Sol y Mar",
    quote:
      "Desde que instalamos los paneles con Eco Rodri, nuestra factura eléctrica bajó un 65%. La inversión se amortizó en 4 años.",
    stars: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    name: "Carlos Fernández",
    role: "Director de Operaciones, TechIndustria",
    quote:
      "El equipo de Eco Rodri nos diseñó una solución híbrida solar-eólica que cubre el 80% de nuestro consumo industrial.",
    stars: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
  {
    name: "Ana Martínez",
    role: "Familia Martínez, Madrid",
    quote:
      "Proceso impecable de principio a fin. Nos explicaron todo, la instalación fue rápida y el ahorro es real desde el primer mes.",
    stars: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-6">
            Testimonios
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Lo que dicen{" "}
            <span className="gradient-text">Nuestros Clientes</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-green-200 p-8 flex flex-col transition-all duration-300"
            >
              <Quote className="w-8 h-8 text-green-500/20 mb-4" />
              <p className="text-slate-600 leading-relaxed mb-6 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <motion.div
                    key={si}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + si * 0.1 }}
                  >
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="text-slate-900 font-semibold text-sm">{t.name}</div>
                  <div className="text-slate-400 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
