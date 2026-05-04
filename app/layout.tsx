import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const BASE_URL = "https://www.baltdijital.com"; // ← kendi domain adresinle değiştir

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Balt Dijital & Media | Web Tasarım Ajansı — Ankara",
    template: "%s | Balt Dijital & Media",
  },
  description:
    "Ankara merkezli dijital ajans. Modern, hızlı ve mobil uyumlu web siteleri, landing page ve UI/UX tasarımı. Markanız için dijitalde güçlü bir kimlik oluşturuyoruz.",
  keywords: [
    "web tasarım ankara",
    "dijital ajans ankara",
    "landing page tasarım",
    "ui ux tasarım",
    "mobil uyumlu web sitesi",
    "seo uyumlu web tasarım",
    "next.js web sitesi",
    "framer motion animasyon",
    "marka kimliği ankara",
    "balt dijital",
  ],
  authors: [{ name: "Balt Dijital & Media", url: BASE_URL }],
  creator: "Balt Dijital & Media",
  publisher: "Balt Dijital & Media",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: BASE_URL,
    siteName: "Balt Dijital & Media",
    title: "Balt Dijital & Media | Web Tasarım Ajansı — Ankara",
    description:
      "Modern, hızlı ve mobil uyumlu web siteleri tasarlayan Ankara merkezli dijital ajans. İlk danışma ücretsizdir.",
    images: [
      {
        url: "/og-image.jpg", // public/ klasörüne 1200x630 px bir görsel ekle
        width: 1200,
        height: 630,
        alt: "Balt Dijital & Media — Web Tasarım Ajansı Ankara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Balt Dijital & Media | Web Tasarım Ajansı — Ankara",
    description:
      "Modern, hızlı ve mobil uyumlu web siteleri tasarlayan Ankara merkezli dijital ajans.",
    images: ["/og-image.jpg"],
    creator: "@baltdigital",
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    // Google Search Console'dan aldığın kodu buraya ekle:
    // google: "BURAYA_GOOGLE_DOGRULAMA_KODUNU_YAZ",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png", // public/ klasörüne 180x180 px ekle
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${syne.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden bg-black text-white">
        {children}
      </body>
    </html>
  );
}