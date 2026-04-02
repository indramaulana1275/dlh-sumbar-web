import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { apiService } from '@/services/api'; 
import styles from './NewsSection.module.css';

export default function NewsSection() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        // ==========================================================
        // PERBAIKAN PROXY: URL asli API Berita Utama disembunyikan
        // ==========================================================
        const API_URL = '/api/proxy/api/category/berita-utama/33'; 
        
        // URL dasar untuk gambar dibiarkan asli agar tidak membebani server Next.js
        const BASE_IMAGE_DOMAIN = 'https://api-web.sumbarprov.go.id';

        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error(`Gagal akses API. Status: ${response.status}`);
        }
        
        const result = await response.json();

        const dataArray = result.data?.data || result.data || [];

        if (Array.isArray(dataArray) && dataArray.length > 0) {
          const formattedData = dataArray.map((item: any) => {
            
            const rawImage = item.gambar || item.file_foto || item.image || '';
            const safeImageUrl = rawImage.startsWith('http') 
              ? rawImage 
              : `${BASE_IMAGE_DOMAIN}${rawImage}`;

            // FORMAT TANGGAL YANG LEBIH RAPI
            const dateObj = new Date(item.created_at || item.tanggal);
            const formattedDate = dateObj.toLocaleDateString('id-ID', { 
              day: 'numeric', month: 'long', year: 'numeric', 
              hour: '2-digit', minute: '2-digit', second: '2-digit' 
            });

            return {
              slug: item.slug,
              title: item.title || item.judul,
              category: item.category || 'Berita Utama',
              date: formattedDate.replace(/\./g, ':'), 
              image: rawImage ? encodeURI(safeImageUrl) : '/hero1.jpg', 
              excerpt: item.keterangan_singkat || "Klik untuk membaca selengkapnya..." 
            };
          });

          setNews(formattedData);
        } else {
          throw new Error("Data API ternyata Kosong");
        }
      } catch (error) {
        console.warn("API SumbarProv Gagal ditarik, menggunakan Data Cadangan...", error);
        const dummyData = await apiService.getPosts('berita');
        const formattedDummy = dummyData.map(item => ({...item, category: 'Berita Daerah'}));
        setNews(formattedDummy);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) {
    return (
      <div className={styles.container} style={{ textAlign: 'center', padding: '5rem 0' }}>
        <p style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>⏳ Memuat berita terbaru...</p>
      </div>
    );
  }

  if (news.length === 0) return null;

  const mainNews = news[0]; 
  const sideNewsRaw = news.slice(1, 5); 
  
  const sideNews = [...sideNewsRaw, ...Array(4 - sideNewsRaw.length).fill(null)];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        <div className={styles.header}>
          <h2>Berita <span className={styles.highlight}>Terkini</span></h2>
          <Link href="/publikasi/berita" className={styles.seeAll}>
            Lihat Semua &rarr;
          </Link>
        </div>

        <div className={styles.grid}>
          
          {/* UTAMA (KIRI BESAR) */}
          <Link href={`/publikasi/detail/${mainNews.slug}`} className={styles.mainCard}>
            <div className={styles.mainImage}>
              <Image 
                src={mainNews.image} 
                alt={mainNews.title} 
                fill 
                sizes="(max-width: 768px) 100vw, 60vw" 
                style={{objectFit: 'cover'}} 
                priority
              />
              <span className={styles.badge}>{mainNews.category}</span>
            </div>
            <div className={styles.mainContent}>
              <span className={styles.date}>{mainNews.date}</span>
              <h3>{mainNews.title}</h3>
              <p>{mainNews.excerpt}</p>
              <span className={styles.readMore}>Baca Selengkapnya</span>
            </div>
          </Link>

          {/* LIST KANAN (KECIL - 4 ITEM) */}
          <div className={styles.sideList}>
            {sideNews.map((item, idx) => {
              if (!item) {
                return (
                  <div key={`empty-${idx}`} className={styles.sideItem} style={{ opacity: 0.3, pointerEvents: 'none' }}>
                    <div className={styles.sideImage} style={{ background: 'var(--hover-bg)' }}></div>
                    <div className={styles.sideContent} style={{ width: '100%' }}>
                      <div style={{ height: '10px', width: '30%', background: 'var(--hover-bg)', borderRadius: '4px', marginBottom: '8px' }}></div>
                      <div style={{ height: '14px', width: '70%', background: 'var(--card-border)', borderRadius: '4px' }}></div>
                    </div>
                  </div>
                );
              }

              return (
                <Link key={idx} href={`/publikasi/detail/${item.slug}`} className={styles.sideItem}>
                  <div className={styles.sideImage}>
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill 
                      sizes="(max-width: 768px) 100vw, 30vw" 
                      style={{objectFit: 'cover'}} 
                    />
                  </div>
                  <div className={styles.sideContent}>
                    <span className={styles.dateSmall}>{item.date}</span>
                    <h4>{item.title}</h4>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}