import { useState, useEffect, useRef } from 'react';
import styles from './StatsSection.module.css';

// 1. UPDATE KOMPONEN COUNTER
// Sekarang menerima props 'start' (boolean) untuk memicu animasi
const Counter = ({ end, duration = 2500, start }: { end: number, duration?: number, start: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // PENTING: Jika 'start' masih false (belum muncul di layar), jangan jalankan apa-apa
    if (!start) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      // Hitung persentase kelengkapan (0 sampai 1)
      const percentage = Math.min(progress / duration, 1);
      
      // Update angka berdasarkan persentase
      setCount(Math.floor(percentage * end));

      if (progress < duration) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(end); // Pastikan angka akhir pas
      }
    };

    // Mulai animasi
    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration, start]); // Animasi ulang jika 'start' berubah jadi true

  return <span>{count}</span>;
};

export default function StatsSection() {
  // 2. LOGIKA SENSOR SCROLL (INTERSECTION OBSERVER)
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null); // Referensi ke elemen section

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Jika elemen muncul di layar (isIntersecting = true)
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Matikan sensor setelah terpicu sekali (agar tidak restart terus saat scroll naik turun)
          observer.disconnect(); 
        }
      },
      { 
        threshold: 0.3 // Animasi mulai ketika 30% bagian section sudah terlihat
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { 
      id: 1, 
      label: "Program Terlaksana", 
      value: 120, 
      suffix: "+", 
      icon: "📋" 
    },
    { 
      id: 2, 
      label: "Penghargaan Adipura", 
      value: 15, 
      suffix: "", 
      icon: "🏆" 
    },
    { 
      id: 3, 
      label: "Bank Sampah", 
      value: 450, 
      suffix: "", 
      icon: "♻️" 
    },
    { 
      id: 4, 
      label: "Kawasan Hutan Lindung", 
      value: 30, 
      suffix: "%", 
      icon: "🌲" 
    },
  ];

  return (
    // Pasang 'ref={sectionRef}' disini agar sensor tahu mana yang harus dipantau
    <section className={styles.statsSection} ref={sectionRef}>
      
      {/* JUDUL STATISTIK */}
      <div className={styles.headerContainer}>
        <h2 className={styles.title}>Statistik Kinerja Lingkungan</h2>
        <div className={styles.underline}></div>
      </div>

      <div className={styles.container}>
        {stats.map((stat) => (
          <div key={stat.id} className={styles.statItem}>
            
            {/* IKON BESAR */}
            <div className={styles.iconWrapper}>
              {stat.icon}
            </div>

            {/* ANGKA BERGERAK */}
            <h3 className={styles.statValue}>
              {/* Kirim status 'isVisible' ke komponen Counter */}
              <Counter end={stat.value} duration={2500} start={isVisible} />
              {stat.suffix}
            </h3>

            {/* LABEL */}
            <p className={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}