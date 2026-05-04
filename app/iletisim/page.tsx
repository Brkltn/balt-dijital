"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function Iletisim() {
  const [menuAcik, setMenuAcik] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white font-sans">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur-md border-b border-white/10">
        <Link href="/" className="flex items-center gap-3 group">
  
          {/* LOGO ICON */}
          <div className="relative w-15 h-15 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-xl shadow-cyan-500/30 group-hover:scale-105 transition">
            {/* Ana Harfler */}
            <span className="text-black font-extrabold text-lg tracking-widest">
              BALT
            </span>

            {/* Glow efekti */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 blur-lg opacity-25 group-hover:opacity-50 transition"></div>

            {/* İnce çerçeve */}
            <div className="absolute inset-0 rounded-2xl ring-2 ring-white/20 group-hover:ring-white/40 transition"></div>
          </div>

          {/* TEXT */}
          <div className="flex flex-col leading-tight">
            <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Balt
            </span>
            <span className="text-xl font-bold text-white">
              Dijital & Media
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm text-white/60">
          <Link href="/" className="hover:text-white transition">Ana Sayfa</Link>
          <Link href="/hakkimizda" className="hover:text-white transition">Hakkımızda</Link>
          <Link href="/referanslar" className="hover:text-white transition">Referanslar</Link>
          <Link href="/iletisim" className="text-white font-semibold">İletişim</Link>
        </div>

        <a href="tel:+905455854794" className="hidden md:block px-5 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full text-sm font-semibold hover:opacity-90 transition">
          Ücretsiz Danışmanlık Al
        </a>

        <button onClick={() => setMenuAcik(!menuAcik)} className="md:hidden flex flex-col gap-1.5 p-2">
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuAcik ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuAcik ? "opacity-0" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuAcik ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>
      </nav>

      <AnimatePresence>
        {menuAcik && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-b border-white/10 flex flex-col px-6 py-6 gap-4 md:hidden"
          >
            <Link href="/" onClick={() => setMenuAcik(false)} className="text-white/60 text-lg hover:text-white transition">Ana Sayfa</Link>
            <Link href="/hakkimizda" onClick={() => setMenuAcik(false)} className="text-white/60 text-lg hover:text-white transition">Hakkımızda</Link>
            <Link href="/referanslar" onClick={() => setMenuAcik(false)} className="text-white/60 text-lg hover:text-white transition">Referanslar</Link>
            <Link href="/iletisim" onClick={() => setMenuAcik(false)} className="text-white font-semibold text-lg">İletişim</Link>
            <a href="tel:+905455854794" className="mt-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-semibold text-center hover:opacity-90 transition">
              Ücretsiz Danışmanlık Al
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-48 pb-24 gap-6">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest uppercase bg-white/10 border border-white/20 px-4 py-1.5 rounded-full"
        >
          İletişime Geçin
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold leading-tight"
        >
          Projenizi{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Hayata Geçirelim
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg text-white/60 max-w-xl"
        >
          İlk danışma ücretsizdir. Bize ulaşın, birlikte konuşalım.
        </motion.p>
      </section>

      {/* İLETİŞİM KARTLARI */}
      <section className="px-6 pb-24 max-w-3xl mx-auto">
        <div className="flex flex-col gap-4">
          {[
            { label: "Telefon", value: "+90 545 585 47 94", href: "tel:+905455854794", bg: "from-blue-500 to-blue-800" },
            { label: "Adres", value: "Fatih, Metin Sok. No:4/5, 06080 Pursaklar / Ankara", href: "https://maps.google.com/?q=Pursaklar+Ankara", bg: "from-cyan-500 to-cyan-800" },
            { label: "Instagram", value: "@baltdigital", href: "https://instagram.com/baltdigital", bg: "from-indigo-500 to-indigo-800" },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`bg-gradient-to-br ${item.bg} rounded-2xl p-6 flex flex-col gap-1 cursor-pointer`}
            >
              <p className="text-xs text-white/50 uppercase tracking-widest">{item.label}</p>
              <p className="font-bold text-lg">{item.value}</p>
            </motion.a>
          ))}
        </div>
      </section>

      {/* ÇAĞRI */}
      <section className="px-6 py-24 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-6"
        >
          Hemen Arayın
        </motion.h2>
        <motion.a
          href="tel:+905455854794"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-bold text-lg hover:opacity-90 transition inline-block"
        >
          Ücretsiz Danışmanlık Al
        </motion.a>
      </section>
      {/* FLOATING BUTTONS */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">

        {/* TELEFON */}
        <a
          href="tel:+905455854794"
          className="group relative w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-cyan-500/30 hover:scale-110 transition"
        >
          📞
          <span className="absolute right-16 bg-black text-white text-xs px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
            Hemen Ara
          </span>
        </a>

        {/* WHATSAPP */}
        <a
          href="https://wa.me/905455854794"
          target="_blank"
          className="group relative w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-cyan-500/30 hover:scale-110 transition"
        >
          💬
          <span className="absolute right-16 bg-black text-white text-xs px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
            WhatsApp
          </span>
        </a>

        {/* INSTAGRAM */}
        <a
          href="https://instagram.com/baltdigital"
          target="_blank"
          className="group relative w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-cyan-500/30 hover:scale-110 transition"
        >
          📸
          <span className="absolute right-16 bg-black text-white text-xs px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
            Instagram
          </span>
        </a>

      </div>

    </main>
  );
}