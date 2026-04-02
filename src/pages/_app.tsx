import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThemeProvider } from "next-themes";
import Script from "next/script";

// Import komponen global
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RunningText from "@/components/RunningText";
import FloatingButton from "@/components/FloatingButton";
import BackToTop from "@/components/BackToTop"; // <-- KOMPONEN BIO-ENERGY POD

// PERUBAHAN: Import komponen animasi rumput (RootAnimation) telah dihapus dari sini

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider defaultTheme="system" attribute="data-theme">
      
      {/* --- WIDGET AKSESIBILITAS BARU (SCRIPT) --- */}
      {/* 1. Engine Suara (ResponsiveVoice) */}
      <Script 
        src="https://code.responsivevoice.org/responsivevoice.js?key=bzbTAKXD" 
        strategy="afterInteractive"
      />
      
      {/* 2. Tampilan Widget Disabilitas (Menu Aksesibilitas) */}
      <Script 
        src="https://web.animemusic.us/widget_disabilitas.js" 
        strategy="lazyOnload"
      />
      {/* ------------------------------------------- */}

      {/* 1. Komponen Paling Atas */}
      <RunningText />
      
      {/* 2. Navbar Utama */}
      <Navbar />
      
      {/* 3. Isi Halaman Utama (Dinamis) */}
      <Component {...pageProps} />
      
      {/* 4. Tombol-tombol Melayang (Floating) */}
      {/* Tombol Lapor/WA */}
      <FloatingButton />
      
      {/* Tombol Kembali ke Atas (Bio-Energy Pod) */}
      <BackToTop />
      
      {/* 5. Footer */}
      <Footer />
      
    </ThemeProvider>
  );
}