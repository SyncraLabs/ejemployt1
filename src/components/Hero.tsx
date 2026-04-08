"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

const words = ["Limpia", "Solar", "Eólica", "Verde"];
const WHATSAPP_URL = "https://wa.me/34623823404?text=" + encodeURIComponent("Hola, me gustaría solicitar un presupuesto de energía renovable.");

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-6 pt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left - Content */}
        <div className="relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 mb-8"
          >
            <motion.span
              className="w-2 h-2 rounded-full bg-green-500"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-sm text-green-700 font-medium">
              Líderes en Energía Renovable en España
            </span>
          </motion.div>

          {/* Main heading - word swap animation instead of letter rotation */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight text-slate-900 mb-8"
          >
            Energía{" "}
            <span className="relative inline-block">
              <motion.span
                className="gradient-text"
                key="word-cycle"
                animate={{
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "loop",
                  times: [0, 0.1, 0.9, 1],
                }}
              >
                {/* Cycling words */}
                <WordCycler words={words} />
              </motion.span>
              <motion.span
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-cyan-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
              />
            </span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.7 }}
            >
              para un Futuro
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.7 }}
              className="gradient-text"
            >
              Brillante
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="text-lg md:text-xl text-slate-500 max-w-lg mb-10 leading-relaxed"
          >
            Transformamos hogares y empresas con soluciones de energía solar,
            eólica e hidrógeno verde. Ahorra hasta un{" "}
            <span className="text-green-600 font-semibold">70%</span> en tu
            factura energética.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-green-600 to-cyan-600 text-white font-semibold text-lg shadow-xl shadow-green-600/20 hover:shadow-green-600/30 transition-all duration-300 flex items-center gap-3 justify-center"
            >
              <MessageCircle className="w-5 h-5" />
              Solicitar Presupuesto
              <motion.span
                className="inline-block"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full border border-slate-200 hover:border-green-300 text-slate-600 hover:text-green-700 font-medium text-lg transition-all duration-300 text-center"
            >
              Ver Servicios
            </motion.a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-12 flex items-center gap-6"
          >
            {[
              { number: "2,500+", label: "Clientes" },
              { number: "8 años", label: "Experiencia" },
              { number: "4.9★", label: "Valoración" },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.1 + i * 0.15 }}
                className="text-center"
              >
                <div className="text-lg font-bold text-slate-900">
                  {item.number}
                </div>
                <div className="text-xs text-slate-400">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right - Image Collage */}
        <div className="relative hidden lg:block">
          {/* Main image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl overflow-hidden img-shadow"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80"
              alt="Campo de paneles solares al atardecer"
              className="w-full h-[480px] object-cover rounded-3xl"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.6 }}
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl" />
          </motion.div>

          {/* Floating card - top right */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: -20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
            className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-4 border border-slate-100"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=200&q=80"
              alt="Turbinas eólicas"
              className="w-28 h-20 object-cover rounded-xl mb-2"
            />
            <p className="text-xs font-semibold text-slate-700">Energía Eólica</p>
            <p className="text-[10px] text-slate-400">100% renovable</p>
          </motion.div>

          {/* Floating card - bottom left */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8, type: "spring" }}
            animate-y
            className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-4 border border-slate-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <p className="text-sm font-bold text-green-600">-70%</p>
                <p className="text-[10px] text-slate-400">Factura eléctrica</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-slate-300 flex items-start justify-center p-1.5"
        >
          <motion.div
            animate={{ height: ["20%", "60%", "20%"] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 rounded-full bg-green-500"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* Word cycler component */
function WordCycler({ words }: { words: string[] }) {
  return (
    <motion.span className="inline-block">
      {words.map((word, i) => (
        <motion.span
          key={word}
          className="absolute left-0 gradient-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: [30, 0, 0, -30],
          }}
          transition={{
            duration: 3,
            delay: i * 3,
            repeat: Infinity,
            repeatDelay: (words.length - 1) * 3,
            times: [0, 0.1, 0.9, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
      {/* Invisible spacer for width */}
      <span className="invisible">{words.reduce((a, b) => (a.length > b.length ? a : b))}</span>
    </motion.span>
  );
}
