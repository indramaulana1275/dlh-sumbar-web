// Lokasi: src/components/BackToTop.tsx
import { useState, useEffect } from 'react';
import styles from './BackToTop.module.css';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Fungsi Cerdas: Mengecek posisi scroll berdasarkan persentase (3/4 Halaman)
  const toggleVisibility = () => {
    // 1. Ambil posisi scroll saat ini dari atas
    const scrolled = window.scrollY;
    
    // 2. Hitung total tinggi halaman yang bisa di-scroll (Tinggi Total - Tinggi Layar HP/Laptop)
    const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
    
    // 3. Logika 3/4 Halaman: Muncul HANYA JIKA sudah melewati 75% (0.75) dari total scroll
    if (totalScrollable > 0) {
      setIsVisible(scrolled > totalScrollable * 0.75);
    } else {
      setIsVisible(false); // Sembunyikan jika halaman sangat pendek
    }
  };

  // Fungsi untuk scroll mulus ke atas
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    // Jalankan sekali saat load
    toggleVisibility();
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      <button
        onClick={scrollToTop}
        className={`${styles.backToTopBtn} ${isVisible ? styles.visible : ''}`}
        title="Kembali ke Atas (Bio-Energy Pod)"
      >
        <div className={styles.bioPod}>
          {/* Lapis 1: Serabut Bio-Energi (Kuning/Oranye) */}
          <svg className={styles.bioRoot} viewBox="0 0 100 100">
            <path d="M20,80 Q30,60, 50,70 T80,80 Q90,60, 70,50 T40,60 Z" fill="none" stroke="#fbbf24" strokeWidth="1.5"/>
            <path d="M40,90 Q50,75, 60,85 T75,90" fill="none" stroke="#fbbf24" strokeWidth="1"/>
          </svg>

          {/* Lapis 2: Panah Bioluminescent (Hijau) & Filamen */}
          <svg className={styles.bioArrowGroup} viewBox="0 0 100 100">
             {/* Filamen Bio-Energi */}
             <circle cx="50" cy="50" r="25" stroke="#10b981" strokeWidth="0.5" fill="none" opacity="0.4">
                <animate attributeName="r" values="25;35;25" dur="4s" repeatCount="indefinite" />
             </circle>
             
             {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
                <line key={angle} x1="50" y1="50" x2={50 + 20 * Math.cos(angle * Math.PI / 180)} y2={50 + 20 * Math.sin(angle * Math.PI / 180)} stroke="#10b981" strokeWidth="0.5" opacity="0.6">
                    <animate attributeName="opacity" values="0.6;1;0.6" dur="3s" begin={`${angle/10}s`} repeatCount="indefinite" />
                </line>
             ))}
             
             {/* Panah Atas Neon (Hijau-ke-Oranye di dasar) */}
             <linearGradient id="bio-arrow-grad" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#fbbf24"/>
                  <stop offset="30%" stopColor="#10b981"/>
                  <stop offset="100%" stopColor="#10b981"/>
             </linearGradient>
             <path d="M50,20 L80,50 L65,50 L65,80 L35,80 L35,50 L20,50 Z" fill="#10b981" filter="drop-shadow(0 0 8px #10b981)" />
             <path d="M50,20 L80,50 L65,50 L65,80 L35,80 L35,50 L20,50 Z" fill="url(#bio-arrow-grad)"/>
          </svg>

          {/* Lapis 3: Spora/Partikel Bio Mengambang */}
          <div className={styles.bioParticles}>
            <div className={styles.bioParticle}></div>
            <div className={styles.bioParticle}></div>
            <div className={styles.bioParticle}></div>
          </div>
        </div>
      </button>
    </>
  );
}