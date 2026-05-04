"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";


export default function Home() {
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

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6 text-sm text-white/60">
          <Link href="/" className="text-white font-semibold">Ana Sayfa</Link>
          <Link href="/hakkimizda" className="hover:text-white transition">Hakkımızda</Link>
          <Link href="/referanslar" className="hover:text-white transition">Referanslar</Link>
          <Link href="/iletisim" className="hover:text-white transition">İletişim</Link>
        </div>

        <a href="tel:+905455854794" className="hidden md:block px-5 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full text-sm font-semibold hover:opacity-90 transition">
          Ücretsiz Danışmanlık Al
        </a>

        {/* HAMBURGER */}
        <button onClick={() => setMenuAcik(!menuAcik)} className="md:hidden flex flex-col gap-1.5 p-2">
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuAcik ? "rotate-45 translate-y-2" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuAcik ? "opacity-0" : ""}`}></span>
          <span className={`block w-6 h-0.5 bg-white transition-all ${menuAcik ? "-rotate-45 -translate-y-2" : ""}`}></span>
        </button>
      </nav>

      {/* MOBİL MENÜ */}
      <AnimatePresence>
        {menuAcik && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-b border-white/10 flex flex-col px-6 py-6 gap-4 md:hidden"
          >
            <Link href="/" onClick={() => setMenuAcik(false)} className="text-white font-semibold text-lg">Ana Sayfa</Link>
            <Link href="/hakkimizda" onClick={() => setMenuAcik(false)} className="text-white/60 text-lg hover:text-white transition">Hakkımızda</Link>
            <Link href="/referanslar" onClick={() => setMenuAcik(false)} className="text-white/60 text-lg hover:text-white transition">Referanslar</Link>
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
          Dijital Ajans — Ankara
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold leading-tight max-w-4xl"
        >
          Sadece Site Değil,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Deneyim Tasarlıyoruz.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg text-white/60 max-w-xl"
        >
          Modern, hızlı ve mobil uyumlu web siteleri tasarlayan; markalar için
          dijitalde güçlü bir kimlik oluşturan yaratıcı dijital ajans.
        </motion.p>

        <motion.a
          href="tel:+905455854794"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-4 px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition"
        >
          Ücretsiz Danışmanlık Al
        </motion.a>
      </section>

      {/* HİZMETLER */}
      <section className="px-6 py-24 max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-14"
        >
          Hizmetlerimiz
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "🌐", title: "Web Tasarım", desc: "Modern ve mobil uyumlu web siteleri tasarlıyoruz." },
            { icon: "🚀", title: "Landing Page", desc: "Dönüşüm odaklı tanıtım sayfaları geliştiriyoruz." },
            { icon: "🎨", title: "UI/UX Tasarım", desc: "Kullanıcı deneyimi odaklı arayüzler oluşturuyoruz." },
            { icon: "✨", title: "Animasyonlu Arayüzler", desc: "Framer Motion ile akıcı ve etkileyici animasyonlar." },
            { icon: "💼", title: "Marka Kimliği", desc: "Dijital görünüm ve marka danışmanlığı sunuyoruz." },
            { icon: "📈", title: "SEO Altyapısı", desc: "Arama motorlarına uyumlu site altyapısı kuruyoruz." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 cursor-pointer hover:bg-white/10 transition"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
              <p className="text-white/50 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEDEN BİZ */}
      <section className="px-6 py-24 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold text-center mb-14"
          >
            Neden Balt Dijital?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Hızlı Teslimat", desc: "Projeni en kısa sürede hayata geçiriyoruz.", color: "from-blue-500 to-blue-800" },
              { title: "Mobil Öncelikli", desc: "Her cihazda mükemmel görünen tasarımlar.", color: "from-cyan-500 to-cyan-800" },
              { title: "Gerçek Sonuç", desc: "Estetik değil, dönüşüm odaklı çalışıyoruz.", color: "from-indigo-500 to-indigo-800" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`bg-gradient-to-br ${item.color} rounded-2xl p-6`}
              >
                <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                <p className="text-white/70 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* İLETİŞİM */}
      <section className="px-6 py-24 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-14"
        >
          İletişim
        </motion.h2>
        <div className="flex flex-col gap-4">
          {[
            { label: "Telefon", value: "+90 545 585 47 94", href: "tel:+905455854794" },
            { label: "Adres", value: "Fatih, Metin Sok. No:4/5, 06080 Pursaklar / Ankara", href: "https://maps.google.com" },
            { label: "Instagram", value: "@baltdigital", href: "https://instagram.com/baltdigital" },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition"
            >
              <div>
                <p className="text-xs text-white/40 mb-0.5">{item.label}</p>
                <p className="font-medium">{item.value}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-32 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-6"
        >
          Projenizi Hayata Geçirelim
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-white/50 mb-10 max-w-md mx-auto"
        >
          Dijitalde güçlü bir kimlik oluşturmak için hemen bize ulaşın.
          İlk danışma ücretsizdir.
        </motion.p>
        <motion.a
          href="tel:+905455854794"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full font-bold text-lg hover:opacity-90 transition inline-block"
        >
          Ücretsiz Danışmanlık Al
        </motion.a>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 text-white/30 text-sm"
        >
          © 2025 Balt Dijital & Media — Tüm hakları saklıdır.
        </motion.p>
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