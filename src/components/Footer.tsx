"use client";

import { motion } from "framer-motion";
import { Leaf, ArrowUpRight, Heart, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/34623823404?text=" + encodeURIComponent("Hola, quiero información sobre energía renovable.");

const footerLinks = {
  Servicios: [
    { name: "Energía Solar", href: "#services" },
    { name: "Energía Eólica", href: "#services" },
    { name: "Hidrógeno Verde", href: "#services" },
    { name: "Almacenamiento", href: "#services" },
  ],
  Empresa: [
    { name: "Sobre Nosotros", href: "#about" },
    { name: "Equipo", href: "#about" },
    { name: "Certificaciones", href: "#about" },
    { name: "Blog", href: "#" },
  ],
  Legal: [
    { name: "Privacidad", href: "#" },
    { name: "Términos", href: "#" },
    { name: "Cookies", href: "#" },
    { name: "Aviso Legal", href: "#" },
  ],
};

const socials = [
  { name: "LinkedIn", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "WhatsApp", href: WHATSAPP_URL },
];

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 px-6 border-t border-slate-100 bg-slate-50/50">
      {/* Top gradient line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          {/* Brand column */}
          <div className="col-span-2">
            <motion.a
              href="#hero"
              className="flex items-center gap-2 mb-6 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-slate-900">Eco</span>
                <span className="gradient-text"> Rodri</span>
              </span>
            </motion.a>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              Transformando el futuro energético de España con soluciones
              renovables accesibles, eficientes y sostenibles.
            </p>
            <div className="flex gap-3 flex-wrap">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target={social.name === "WhatsApp" ? "_blank" : undefined}
                  rel={social.name === "WhatsApp" ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-green-600 hover:border-green-300 text-xs font-medium transition-all"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links], ci) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1, duration: 0.5 }}
            >
              <h4 className="text-slate-900 font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <motion.a
                      href={link.href}
                      className="text-slate-400 hover:text-green-600 text-sm transition-colors flex items-center gap-1 group"
                      whileHover={{ x: 3 }}
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Eco Rodri. Todos los derechos
            reservados.
          </p>
          <p className="text-slate-400 text-sm flex items-center gap-1">
            Hecho con{" "}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="w-3 h-3 text-green-500 fill-green-500" />
            </motion.span>{" "}
            por el planeta
          </p>
        </div>
      </div>
    </footer>
  );
}
