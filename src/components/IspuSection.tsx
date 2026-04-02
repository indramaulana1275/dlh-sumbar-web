import { useState, useEffect } from 'react';
import styles from './IspuSection.module.css';

// LOGIKA CERDAS: Penentuan Kategori, Warna, dan Teks Berdasarkan Nilai Angka
const getIspuCategory = (value: number) => {
  if (value <= 50) return { 
    label: 'BAIK', color: '#10b981', 
    text: "Tingkat kualitas udara yang sangat baik, tidak memberikan efek negatif terhadap manusia, hewan, tumbuhan." 
  };
  if (value <= 100) return { 
    label: 'SEDANG', color: '#3b82f6', 
    text: "Tingkat kualitas udara yang tidak berpengaruh pada kesehatan manusia ataupun hewan tetapi berpengaruh pada tumbuhan yang sensitif." 
  };
  if (value <= 200) return { 
    label: 'TIDAK SEHAT', color: '#eab308', 
    text: "Tingkat kualitas udara yang merugikan pada manusia ataupun kelompok hewan yang sensitif atau bisa menimbulkan kerusakan pada tumbuhan." 
  };
  if (value <= 300) return { 
    label: 'SANGAT TIDAK SEHAT', color: '#ef4444', 
    text: "Tingkat kualitas udara yang dapat meningkatkan resiko kesehatan pada sejumlah segmen populasi yang terpapar." 
  };
  return { 
    label: 'BERBAHAYA', color: '#111827', 
    text: "Tingkat kualitas udara berbahaya yang secara umum dapat merugikan kesehatan yang serius pada populasi." 
  };
};

export default function IspuSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  // State untuk efek ngetik looping
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(50);
  
  // DATA MASTER: Cukup ubah "value"-nya saja, warna dan status otomatis berubah!
  const rawIspuData = [
    { id: 'pm10', label: 'PM10', value: 14 }, 
    { id: 'pm25', label: 'PM2.5', value: 43 }, 
    { id: 'so2', label: 'SO2', value: 0 },
    { id: 'co', label: 'CO', value: 21 },
    { id: 'o3', label: 'O3', value: 43 },
    { id: 'no2', label: 'NO2', value: 30 },
    { id: 'hc', label: 'HC', value: 0 },
  ];

  const ispuData = rawIspuData.map(item => ({
    ...item,
    color: getIspuCategory(item.value).color
  }));

  const maxIspuValue = Math.max(...ispuData.map(item => item.value));
  const overallCategory = getIspuCategory(maxIspuValue);
  const statusText = overallCategory.text;

  const [counters, setCounters] = useState(ispuData.map(() => 0));

  // 1. EFEK TEKS MENGETIK (LOOPING)
  useEffect(() => {
    const handleTyping = () => {
      const currentLength = typedText.length;

      if (!isDeleting) {
        setTypedText(statusText.substring(0, currentLength + 1));
        setTypingSpeed(50);
        if (currentLength + 1 === statusText.length) {
          setIsDeleting(true);
          setTypingSpeed(4000);
        }
      } else {
        setTypedText(statusText.substring(0, currentLength - 1));
        setTypingSpeed(20);
        if (currentLength - 1 === 0) {
          setIsDeleting(false);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, typingSpeed, statusText]);

  // 2. TRIGGER ANIMASI LOAD
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // 3. EFEK ANGKA BERJALAN
  useEffect(() => {
    if (!isLoaded) return;
    const duration = 1500; 
    const steps = 60;
    const stepTime = Math.abs(Math.floor(duration / steps));

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      setCounters(ispuData.map(item => Math.round((item.value / steps) * currentStep)));
      if (currentStep >= steps) {
        clearInterval(interval);
        setCounters(ispuData.map(item => item.value)); 
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [isLoaded]); // eslint-disable-next-line react-hooks/exhaustive-deps

  return (
    <section className={styles.section}>
      
      {/* HOLOGRAPHIC GRID & DATA STREAM PATICLES */}
      <div className={styles.hologramOverlay}></div>
      <div className={styles.dataStreams}>
        <div className={styles.stream}></div>
        <div className={styles.stream}></div>
        <div className={styles.stream}></div>
        <div className={styles.stream}></div>
      </div>

      <div className={`${styles.container} ${isLoaded ? styles.animateIn : ''}`}>
        
        {/* HEADER DENGAN TEKS BERKILAU (Animasi Glitch Dihapus) */}
        <div className={styles.header}>
          <h2 className={styles.shimmerText}>
            INDEKS STANDAR PENCEMARAN UDARA
          </h2>
          <p>Atmospheric Monitoring System v4.1 | KLHK Real-time Data</p>
        </div>

        {/* STATUS BANNER */}
        <div 
          className={styles.statusBanner}
          style={{ 
            backgroundColor: overallCategory.color,
            boxShadow: `0 0 20px ${overallCategory.color}cc, inset 0 0 10px rgba(255,255,255,0.2)` 
          }}
        >
          <p style={{ color: overallCategory.label === 'TIDAK SEHAT' ? '#020617' : 'white' }}>
            {typedText}
            <span className={styles.cursor} style={{ color: overallCategory.label === 'TIDAK SEHAT' ? '#020617' : 'white' }}>|</span>
          </p>
        </div>

        <div className={styles.gridContent}>
          {/* KIRI: KATEGORI LEGEND */}
          <div className={styles.legendArea}>
            {[
              { label: 'BERBAHAYA', styles: styles.bgBlack },
              { label: 'SANGAT TIDAK SEHAT', styles: styles.bgRed },
              { label: 'TIDAK SEHAT', styles: styles.bgYellow },
              { label: 'SEDANG', styles: styles.bgBlue },
              { label: 'BAIK', styles: styles.bgGreen }
            ].map((cat, index) => {
              const isActive = overallCategory.label === cat.label;
              return (
                <div 
                  key={index} 
                  className={`${styles.legendBox} ${cat.styles} ${isActive ? styles.activeLegend : styles.inactiveLegend}`}
                >
                  {cat.label}
                </div>
              );
            })}
            <div className={styles.legendLabel}>ATMOSPHERIC STATUS</div>
          </div>

          {/* KANAN: TABUNG KACA DENGAN CAIRAN BERGELOMBANG (LIQUID WAVE) */}
          <div className={styles.chartArea}>
            
            {ispuData.map((item, index) => (
              <div key={item.id} className={styles.barItem}>
                {/* Tabung Kaca (Glass Tube) */}
                <div className={styles.glassTube}>
                  
                  {/* Cairan Pengisi Tabung */}
                  <div 
                    className={styles.liquidContainer}
                    style={{ 
                      height: isLoaded ? `${Math.min(item.value, 100)}%` : '0%',
                      backgroundColor: item.color,
                      boxShadow: `0 0 15px ${item.color}88`
                    }}
                  >
                    {/* Efek Ombak Air di Permukaan Cairan */}
                    <div className={styles.liquidWave1} style={{ backgroundColor: item.color }}></div>
                    <div className={styles.liquidWave2} style={{ backgroundColor: item.color }}></div>
                  </div>

                  {/* Angka ditempatkan di dasar tabung kaca */}
                  <span className={`${styles.barValue} ${item.value === maxIspuValue ? styles.glitchNumber : ''}`}>
                    {counters[index]}
                  </span>
                </div>
                <span className={styles.barLabel}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* BAWAH: INDEKS KUALITAS UDARA (TAMPILAN PANEL KONTROL) */}
        <div className={styles.footerScale}>
          <div className={styles.footerHeader}>
            <div className={styles.panelLed}></div>
            <h3 className={styles.footerTitle}>INDEKS KUALITAS UDARA (AIR QUALITY INDEX)</h3>
          </div>
          <div className={styles.scaleGrid}>
            <div className={`${styles.scaleBox} ${styles.bgBlack}`}>
              <strong>≥ 300</strong>
              <span>BERBAHAYA</span>
            </div>
            <div className={`${styles.scaleBox} ${styles.bgRed}`}>
              <strong>201 - 300</strong>
              <span>SANGAT TIDAK SEHAT</span>
            </div>
            <div className={`${styles.scaleBox} ${styles.bgYellow}`}>
              <strong>101 - 200</strong>
              <span style={{color: '#111'}}>TIDAK SEHAT</span>
            </div>
            <div className={`${styles.scaleBox} ${styles.bgBlue}`}>
              <strong>51 - 100</strong>
              <span>SEDANG</span>
            </div>
            <div className={`${styles.scaleBox} ${styles.bgGreen}`}>
              <strong>0 - 50</strong>
              <span>BAIK</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}