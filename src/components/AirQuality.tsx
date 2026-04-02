import { useRef } from 'react';
import styles from './AirQuality.module.css';

const DATA_ISPU = [
  { id: 1, kota: "Padang", value: 45, status: "BAIK" },
  { id: 2, kota: "Bukittinggi", value: 38, status: "BAIK" },
  { id: 3, kota: "Solok", value: 60, status: "SEDANG" },
  { id: 4, kota: "Pariaman", value: 25, status: "BAIK" },
  { id: 5, kota: "Padang Panjang", value: 30, status: "BAIK" },
  { id: 6, kota: "Payakumbuh", value: 55, status: "SEDANG" },
  { id: 7, kota: "Sawahlunto", value: 40, status: "BAIK" },
  { id: 8, kota: "Agam", value: 35, status: "BAIK" },
  { id: 9, kota: "Dharmasraya", value: 65, status: "SEDANG" },
  { id: 10, kota: "Kep. Mentawai", value: 20, status: "BAIK" },
  { id: 11, kota: "Lima Puluh Kota", value: 42, status: "BAIK" },
  { id: 12, kota: "Padang Pariaman", value: 50, status: "BAIK" },
  { id: 13, kota: "Pasaman", value: 28, status: "BAIK" },
  { id: 14, kota: "Pasaman Barat", value: 58, status: "SEDANG" },
  { id: 15, kota: "Pesisir Selatan", value: 33, status: "BAIK" },
  { id: 16, kota: "Sijunjung", value: 45, status: "BAIK" },
  { id: 17, kota: "Solok Selatan", value: 29, status: "BAIK" },
  { id: 18, kota: "Tanah Datar", value: 36, status: "BAIK" },
  { id: 19, kota: "Kab. Solok", value: 41, status: "BAIK" },
];

export default function AirQuality() {
  // Ref untuk mengakses wrapper agar bisa di-scroll manual
  const wrapperRef = useRef<HTMLDivElement>(null);

  const getColor = (val: number) => {
    if (val <= 50) return '#22c55e'; // Hijau
    if (val <= 100) return '#3b82f6'; // Biru
    if (val <= 200) return '#eab308'; // Kuning
    return '#ef4444'; // Merah
  };

  // Fungsi untuk scroll manual saat tombol ditekan
  const scrollManual = (direction: 'left' | 'right') => {
    if (wrapperRef.current) {
      const scrollAmount = 350; // Jarak geser per klik
      if (direction === 'left') {
        wrapperRef.current.scrollLeft -= scrollAmount;
      } else {
        wrapperRef.current.scrollLeft += scrollAmount;
      }
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Pantauan Kualitas Udara (ISPU)</h2>
        <p className={styles.subtitle}>Data Indeks Standar Pencemar Udara Real-time se-Sumatera Barat</p>

        {/* Container Relatif untuk menampung Marquee + Tombol */}
        <div className={styles.sliderContainer}>
          
          {/* Tombol Kiri */}
          <button 
            className={`${styles.navButton} ${styles.prevButton}`} 
            onClick={() => scrollManual('left')}
            aria-label="Geser Kiri"
          >
            &#10094;
          </button>

          {/* Wrapper Marquee (Ref dipasang disini) */}
          <div className={styles.marqueeWrapper} ref={wrapperRef}>
            <div className={styles.marqueeTrack}>
              
              {/* Kita render data 2 kali untuk efek infinite loop */}
              {[...DATA_ISPU, ...DATA_ISPU].map((item, index) => {
                const color = getColor(item.value);
                
                return (
                  <div key={`${item.id}-${index}`} className={styles.card} style={{ borderTopColor: color }}>
                    <h3 className={styles.cityName}>{item.kota}</h3>
                    
                    <div className={styles.valueCircle} style={{ color: color, borderColor: color }}>
                      {item.value}
                    </div>
                    
                    <span className={styles.badge} style={{ backgroundColor: color }}>
                      {item.status}
                    </span>
                  </div>
                );
              })}

            </div>
          </div>

          {/* Tombol Kanan */}
          <button 
            className={`${styles.navButton} ${styles.nextButton}`} 
            onClick={() => scrollManual('right')}
            aria-label="Geser Kanan"
          >
            &#10095;
          </button>

        </div>
      </div>
    </section>
  );
}