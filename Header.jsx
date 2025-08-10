"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SupportedCurrencies, getCurrency, setCurrency, loadRates } from "../../../utils/currency";

export default function Header({ t, lang }) {
  const [curr, setCurr] = useState("EUR");
  useEffect(() => { setCurr(getCurrency()); loadRates(); }, []);
  function onChange(e) { setCurrency(e.target.value); setCurr(e.target.value); }

  return (
    <header className="bg-black/75 backdrop-blur text-white py-5 px-6 md:px-8 fixed top-0 left-0 right-0 z-20 flex items-center justify-between">
      <h1 className="text-2xl font-serif text-gold">{t["brand"]}</h1>
      <nav className="space-x-4 md:space-x-6 hidden md:block">
        <Link href={`/${lang}`}>{t["nav.start"]}</Link>
        <Link href={`/${lang}/perfumy`}>{t["nav.perfumy"]}</Link>
        <Link href={`/${lang}/sklep`}>{t["nav.shop"]}</Link>
        <Link href={`/${lang}/o-nas`}>{t["nav.about"]}</Link>
        <Link href={`/${lang}/kontakt`}>{t["nav.contact"]}</Link>
        <Link href={`/${lang}/vip`}>{t["nav.vip"]}</Link>
      </nav>
      <div className="flex items-center gap-2">
        <label className="text-sm opacity-80">{t["currency.label"]}</label>
        <select value={curr} onChange={onChange} className="bg-gray-800 px-2 py-1 rounded">
          {SupportedCurrencies.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div className="hidden md:flex gap-1">
          {["pl","en","ar","de","es"].map(code => (
            <a key={code} href={`/${code}`} className={"px-2 py-1 rounded " + (code===lang?"bg-gold text-black":"bg-gray-800")}>
              {code.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
