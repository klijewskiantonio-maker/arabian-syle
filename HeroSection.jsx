"use client";
import { motion } from "framer-motion";
export default function HeroSection({ t }) {
  return (
    <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
      <motion.img src="/assets/dubai-bg.jpg" alt="Dubai Skyline" className="absolute inset-0 w-full h-full object-cover" initial={{ scale: 1.2, opacity: 0.7 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 4 }} />
      <div className="absolute inset-0 bg-black/55" />
      <motion.div className="relative z-10 text-center text-white px-6" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.3 }}>
        <motion.h1 className="text-6xl md:text-7xl font-serif leading-tight inline-block" initial={{ backgroundPosition: "200% 0" }} animate={{ backgroundPosition: "-200% 0" }} transition={{ repeat: Infinity, duration: 3 }} style={{ backgroundImage: "linear-gradient(90deg, #C9A74A, #ffffff, #C9A74A)", backgroundClip: "text", WebkitBackgroundClip: "text", color: "transparent" }}>{t["hero.title"]}</motion.h1>
        <p className="mt-4 text-lg md:text-xl opacity-90">{t["hero.subtitle"]}</p>
        <a href="#collection" className="mt-8 inline-block bg-gold text-black px-8 py-3 rounded-full shadow-lg hover:scale-105 transition">{t["hero.cta"]}</a>
      </motion.div>
    </section>
  );
}
