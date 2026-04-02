import { useState, useEffect, useCallback } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  // --- STATE UNTUK GAMBAR SLIDER ---
  const [slides, setSlides] = useState<any[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // --- STATE UNTUK EFEK TYPEWRITER (NGETIK) ---
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [delta, setDelta] = useState(150 - Math.random() * 50);
  const toRotate = ["Provinsi Sumatera Barat", "Ranah Minang", "Paru-paru Dunia"];
  const period = 2000;

  // ==========================================
  // 1. MENGAMBIL DATA GAMBAR DARI API
  // ==========================================
  useEffect(() => {
    const fetchSliders = async () => {
      try {
        // ==========================================================
        // PERBAIKAN PROXY: URL asli disembunyikan menggunakan /api/proxy/
        // ==========================================================
        const API_URL = '/api/proxy/api/slider/33';
        
        const response = await fetch(API_URL);
        
        if (!response.ok) throw new Error("Gagal mengambil gambar slider");
        const result = await response.json();

        if (result.data && result.data.length > 0) {
          // Hanya ambil data yang statusnya "Publish"
          const published = result.data.filter((item: any) => item.status === 'Publish');
          
          const apiSlides = published.map((item: any, index: number) => {
            // Gabungkan URL dasar dengan path gambar dari API
            // (Gambar dibiarkan tidak diproxy agar tidak membebani server Next.js)
            const baseUrl = 'https://api-web.sumbarprov.go.id'; 
            const safeImageUrl = baseUrl + encodeURI(item.gambar);

            return {
              id: index + 1,
              image: safeImageUrl
            };
          });
          
          setSlides(apiSlides);
        }
      } catch (error) {
        console.error("Gagal menarik data slider:", error);
      }
    };

    fetchSliders();
  }, []);

  // ==========================================
  // 2. LOGIKA GANTI GAMBAR SLIDER OTOMATIS
  // ==========================================
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (slides.length > 1) {
      const interval = setInterval(nextSlide, 5000); // Ganti gambar setiap 5 detik
      return () => clearInterval(interval);
    }
  }, [nextSlide, slides.length]);

  // ==========================================
  // 3. LOGIKA EFEK NGETIK (TYPEWRITER)
  // ==========================================
  useEffect(() => {
    let ticker = setInterval(() => tick(), delta);
    return () => clearInterval(ticker);
  }, [text, delta]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting 
      ? fullText.substring(0, text.length - 1) 
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) setDelta(prevDelta => prevDelta / 1.5);

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setDelta(200);
    }
  };

  return (
    <section className={styles.heroSection}>
      
      {/* MERENDER SEMUA GAMBAR DARI API */}
      {slides.length > 0 ? (
        slides.map((slide, index) => (
          <div key={slide.id} className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}>
            <div className={styles.imageWrapper}>
              <img 
                src={slide.image} 
                alt={`Hero Slide ${index + 1}`} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div className={styles.overlay}></div>
            </div>
          </div>
        ))
      ) : (
        // Gambar default/fallback saat loading
        <div className={`${styles.slide} ${styles.active}`} style={{ backgroundColor: '#064e3b' }}></div>
      )}

      {/* KONTEN TEKS TENGAH */}
      <div className={styles.heroContent}>
        <div className={styles.welcomeBadge}>✨ Selamat Datang di</div>
        <h2 className={styles.staticTitle}>Website Resmi</h2>
        <h1 className={styles.mainTitle}>
          Dinas Lingkungan Hidup <br />
          <span className={styles.typingText}>{text}<span className={styles.cursor}>|</span></span>
        </h1>
        <p className={styles.subtitle}>Jelajahi berbagai layanan dan informasi untuk menjaga kelestarian lingkungan hidup di Sumatera Barat.</p>
      </div>

      {/* TOMBOL NAVIGASI KIRI & KANAN */}
      {slides.length > 1 && (
        <>
          <button className={styles.navButtonLeft} onClick={prevSlide}>&#10094;</button>
          <button className={styles.navButtonRight} onClick={nextSlide}>&#10095;</button>
        </>
      )}

      {/* INDIKATOR BAWAH (DOTS & PILL) */}
      {slides.length > 1 && (
        <div className={styles.dotsContainer}>
          {slides.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Pindah ke slide ${index + 1}`}
            ></button>
          ))}
        </div>
      )}

    </section>
  );
}