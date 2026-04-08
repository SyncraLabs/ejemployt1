"use client";

import { motion } from "framer-motion";

export default function GlowBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Green orb - top left */}
      <motion.div
        className="glow-orb glow-orb-green"
        animate={{
          x: ["-10%", "5%", "-10%"],
          y: ["-10%", "10%", "-10%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "-5%", left: "-5%" }}
      />
      {/* Cyan orb - center right */}
      <motion.div
        className="glow-orb glow-orb-cyan"
        animate={{
          x: ["10%", "-5%", "10%"],
          y: ["0%", "15%", "0%"],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "30%", right: "-5%" }}
      />
      {/* Green orb - bottom */}
      <motion.div
        className="glow-orb glow-orb-green"
        animate={{
          x: ["0%", "10%", "0%"],
          y: ["0%", "-10%", "0%"],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        style={{ bottom: "0%", left: "30%" }}
      />
      {/* Dot pattern overlay */}
      <div className="absolute inset-0 dot-pattern" />
    </div>
  );
}
