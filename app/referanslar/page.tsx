"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";



export default function Referanslar() {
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
          <Link href="/referanslar" className="text-white font-semibold">Referanslar</Link>
          <Link href="/iletisim" className="hover:text-white transition">İletişim</Link>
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
            <Link href="/referanslar" onClick={() => setMenuAcik(false)} className="text-white font-semibold text-lg">Referanslar</Link>
            <Link href="/iletisim" onClick={() => setMenuAcik(false)} className="text-white/60 text-lg hover:text-white transition">İletişim</Link>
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
          Çalışmalarımız
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold leading-tight"
        >
          Projelerimiz &{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Referanslarımız
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg text-white/60 max-w-xl"
        >
          Markalar için hayata geçirdiğimiz dijital projelerden bir seçki.
        </motion.p>
      </section>

      {/* PROJELER */}
      <section className="px-6 pb-24 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { isim: "Restoran Web Sitesi", kategori: "Web Tasarım", desc: "Modern ve mobil uyumlu restoran tanıtım sitesi.", renk: "from-blue-500 to-blue-800" },
            { isim: "E-Ticaret Landing Page", kategori: "Landing Page", desc: "Dönüşüm odaklı ürün tanıtım ve satış sayfası.", renk: "from-cyan-500 to-cyan-800" },
            { isim: "Klinik Tanıtım Sitesi", kategori: "UI/UX Tasarım", desc: "Sağlık kliniği için profesyonel kurumsal site.", renk: "from-indigo-500 to-indigo-800" },
            { isim: "İnşaat Firması", kategori: "Marka Kimliği", desc: "İnşaat sektörü için dijital kimlik ve web sitesi.", renk: "from-blue-600 to-cyan-600" },
            { isim: "Hukuk Bürosu", kategori: "SEO + Web", desc: "SEO uyumlu hukuk bürosu kurumsal web sitesi.", renk: "from-cyan-600 to-indigo-600" },
            { isim: "Güzellik Salonu", kategori: "Animasyonlu Site", desc: "Framer Motion animasyonlu güzellik salonu sitesi.", renk: "from-indigo-600 to-blue-600" },
          ].map((proje, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`bg-gradient-to-br ${proje.renk} rounded-2xl p-8 cursor-pointer`}
            >
              <span className="text-xs font-semibold tracking-widest uppercase bg-white/20 px-3 py-1 rounded-full">
                {proje.kategori}
              </span>
              <h3 className="font-bold text-2xl mt-4 mb-2">{proje.isim}</h3>
              <p className="text-white/70 text-sm">{proje.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold mb-6"
        >
          Siz de Listede Yerinizi Alın
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-white/50 mb-10 max-w-md mx-auto"
        >
          Projenizi birlikte hayata geçirelim. İlk danışma ücretsizdir.
        </motion.p>
        <Link
          href="/iletisim"
          className="px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-bold text-lg hover:opacity-90 transition inline-block"
        >
          Ücretsiz Danışmanlık Al
        </Link>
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