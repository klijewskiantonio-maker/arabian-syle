"use client";
import { motion } from "framer-motion";
export default function DubaiParallax({ t }) {
  return (
    <motion.section className="relative h-[420px] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ backgroundImage: 'url("/assets/dubai-marina.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }} initial={{ scale: 1.1, y: -20 }} whileInView={{ scale: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 2 }} />
      <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
        <h2 className="text-4xl md:text-5xl text-white font-serif">{t["home.parallax"]}</h2>
      </div>
    </motion.section>
  );
}
