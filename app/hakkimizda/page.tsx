"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";



export default function Hakkimizda() {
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
          <Link href="/hakkimizda" className="text-white font-semibold">Hakkımızda</Link>
          <Link href="/referanslar" className="hover:text-white transition">Referanslar</Link>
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
            <Link href="/hakkimizda" onClick={() => setMenuAcik(false)} className="text-white font-semibold text-lg">Hakkımızda</Link>
            <Link href="/referanslar" onClick={() => setMenuAcik(false)} className="text-white/60 text-lg hover:text-white transition">Referanslar</Link>
            <Link href="/iletisim" onClick={() => setMenuAcik(false)} className="text-white/60 text-lg hover:text-white transition">İletişim</Link>
            <a href="tel:+905455854794" className="mt-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-semibold text-center hover:opacity-90 transition">
              Ücretsiz Danışmanlık Al
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-48 pb-24 gap-6 max-w-3xl mx-auto">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest uppercase bg-white/10 border border-white/20 px-4 py-1.5 rounded-full"
        >
          Biz Kimiz?
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold leading-tight"
        >
          Dijitalde{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Güçlü Kimlikler
          </span>{" "}
          İnşa Ediyoruz
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg text-white/60"
        >
          Balt Dijital & Media olarak markalar için modern, hızlı ve mobil uyumlu
          web siteleri tasarlıyor, dijital dünyada kalıcı izler bırakmalarınıza yardımcı oluyoruz.
        </motion.p>
      </section>

      {/* DEĞERLER */}
      <section className="px-6 pb-24 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Misyonumuz", desc: "Her markanın dijital dünyada güçlü ve profesyonel bir kimlikle var olmasını sağlamak." },
            { title: "Vizyonumuz", desc: "Türkiye'nin en yenilikçi dijital ajansı olarak global standartlarda projeler üretmek." },
            { title: "Yaklaşımımız", desc: "Sadece estetik değil, dönüşüm ve sonuç odaklı tasarımlar üretiyoruz." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 cursor-pointer hover:bg-white/10 transition"
            >
              <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
              <p className="text-white/50 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EKİP */}
      <section className="px-6 py-24 bg-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold mb-14"
          >
            Ekibimiz
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { isim: "Burak Altun", rol: "Kurucu & Web Tasarımcı" },
              { isim: "Balt Dijital", rol: "Kreatif & Strateji Ekibi" },
            ].map((kisi, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col items-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-2xl font-bold">
                  {kisi.isim[0]}
                </div>
                <h3 className="font-bold text-xl">{kisi.isim}</h3>
                <p className="text-white/50 text-sm">{kisi.rol}</p>
              </motion.div>
            ))}
          </div>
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
          Birlikte Çalışalım
        </motion.h2>
        <Link
          href="/iletisim"
          className="px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-bold text-lg hover:opacity-90 transition inline-block"
        >
          İletişime Geç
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