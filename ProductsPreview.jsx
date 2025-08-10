"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { getCurrency, getRatesSync, convertEUR, format } from "../../../utils/currency";
export default function ProductsPreview({ products, lang }) {
  const curr = typeof window !== "undefined" ? getCurrency() : "EUR";
  const rates = typeof window !== "undefined" ? getRatesSync() : { EUR: 1 };
  return (
    <section id="collection" className="py-16 bg-black">
      <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.slice(0,6).map((p, idx) => {
          const price = convertEUR(p.price, curr, rates);
          const desc = typeof p.description === "object" ? (p.description[lang] || p.description["en"] || "") : p.description;
          return (
            <motion.article key={p.id} className="bg-gray-900/70 p-6 rounded-lg border border-gray-800" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: idx * 0.05 }}>
              <img src={p.images?.[0] || '/assets/placeholder.jpg'} alt={p.name} className="w-full h-56 object-cover rounded" />
              <h3 className="mt-4 font-serif text-xl">{p.name}</h3>
              <p className="mt-2 text-gray-200">{desc}</p>
              <p className="mt-4 font-bold text-gold">{format(price, curr)}</p>
              <Link href={`/${lang}/sklep`} className="inline-block mt-4 underline">Buy</Link>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
