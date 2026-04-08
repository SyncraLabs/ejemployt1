"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sun, Wind, Droplets, Battery, Leaf, BarChart3 } from "lucide-react";

const services = [
  {
    icon: Sun,
    title: "Energía Solar",
    description:
      "Instalación de paneles fotovoltaicos de última generación con eficiencia superior al 22%.",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=80",
    iconBg: "bg-yellow-50",
    iconColor: "text-yellow-500",
    span: "md:col-span-2 md:row-span-1",
  },
  {
    icon: Wind,
    title: "Energía Eólica",
    description:
      "Mini aerogeneradores para autoconsumo residencial e industrial.",
    image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&q=80",
    iconBg: "bg-cyan-50",
    iconColor: "text-cyan-500",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    icon: Battery,
    title: "Almacenamiento",
    description:
      "Baterías inteligentes para maximizar el autoconsumo de tu energía.",
    image: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?w=600&q=80",
    iconBg: "bg-green-50",
    iconColor: "text-green-500",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    icon: Droplets,
    title: "Hidrógeno Verde",
    description:
      "Soluciones pioneras en producción y almacenamiento de hidrógeno verde para industria.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    icon: Leaf,
    title: "Consultoría Ambiental",
    description:
      "Auditorías energéticas y planes de descarbonización personalizados para tu negocio.",
    image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600&q=80",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-500",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    icon: BarChart3,
    title: "Monitorización 24/7",
    description:
      "Dashboard en tiempo real para controlar tu producción y consumo energético.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-500",
    span: "md:col-span-1 md:row-span-1",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

export default function BentoGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-medium mb-6"
          >
            Nuestros Servicios
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Soluciones{" "}
            <span className="gradient-text">Integrales</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">
            Desde la consultoría hasta la instalación y monitorización,
            cubrimos todo el ciclo de tu transición energética.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[240px]"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{ scale: 1.02, y: -4 }}
              className={`${service.span} group relative rounded-2xl card-light glow-border overflow-hidden cursor-default`}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-0 group-hover:opacity-15 transition-opacity duration-700"
                />
              </div>

              <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                <div>
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center mb-4 ${service.iconColor}`}
                  >
                    <service.icon className="w-6 h-6" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {service.title}
                  </h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-600 transition-colors">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
