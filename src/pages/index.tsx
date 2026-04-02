// Lokasi: src/pages/index.tsx

import Head from 'next/head';
import Hero from "@/components/Hero";
import IspuSection from "@/components/IspuSection"; 
import ServicesSection from "@/components/ServicesSection"; 
import NewsSection from "@/components/NewsSection"; 
import VideoSection from "@/components/VideoSection"; 
import AgendaSection from "@/components/AgendaSection";
import RealisasiSection from "@/components/RealisasiSection"; 
import IKMSection from "@/components/IKMSection"; // <-- 1. IMPORT KOMPONEN IKM
import InstagramSection from '@/components/InstagramSection';
import SocialSidebar from '@/components/SocialSidebar';

export default function Home() {
  return (
    <>
      <Head>
        <title>Dinas Lingkungan Hidup Prov. Sumbar</title>
      </Head>

      {/* SIDEBAR SOSIAL MEDIA (MELAYANG) */}
      <SocialSidebar />

      <main>
        {/* 1. HERO (Latar Belakang Gambar & Animasi Ngetik) */}
        <Hero />
        
        {/* 2. ISPU (Indeks Standar Pencemaran Udara - Animasi Bar & Counter) */}
        <IspuSection />
        
        {/* 3. BERITA TERKINI */}
        <NewsSection />

        {/* 4. LAYANAN KAMI */}
        <ServicesSection />

        {/* 5. JADWAL / AGENDA DINAS */}
        <AgendaSection />

        {/* 6. DOKUMENTASI VIDEO */}
        <VideoSection />

        {/* 7. DASHBOARD REALISASI PEMBANGUNAN (SPM) */}
        <RealisasiSection />

        {/* 8. INDEKS KEPUASAN MASYARAKAT (IKM) - BARU */}
        <IKMSection />
        
        {/* 9. GALERI INSTAGRAM */}
        <InstagramSection />
      </main>
    </>
  );
}