import { useState, useEffect } from 'react';
import { apiService } from '@/services/api';
import Image from 'next/image';
import Link from 'next/link';
import styles from './VideoSection.module.css';

const getYouTubeID = (url: string) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export default function VideoSection() {
  const [videos, setVideos] = useState<any[]>([]);
  const [activeVideo, setActiveVideo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        // ==========================================================
        // PERBAIKAN PROXY: URL asli disembunyikan melalui /api/proxy/
        // ==========================================================
        const API_URL = '/api/proxy/api/galery-video/33';
        const response = await fetch(API_URL);
        
        if (!response.ok) throw new Error("Gagal mengambil data API");
        
        const result = await response.json();
        const dataArray = result.data || [];

        if (Array.isArray(dataArray) && dataArray.length > 0) {
          const formattedData = dataArray.map((item: any) => {
            const vidId = getYouTubeID(item.url || ''); 
            
            return {
              slug: vidId, 
              originalSlug: item.slug, 
              title: item.title,
              date: item.created_at ? item.created_at.split(' ').slice(0, 3).join(' ') : 'Tidak diketahui',
              channel: item.created_by || 'Admin DLH',
              views: `${item.hits || 0} x ditonton`,
              // Thumbnail dari server eksternal (YouTube) dibiarkan aman karena ini memang public
              thumbnail: vidId ? `https://img.youtube.com/vi/${vidId}/mqdefault.jpg` : '/Logo Sumbar.png'
            };
          });
          
          setVideos(formattedData);
          if (formattedData.length > 0) setActiveVideo(formattedData[0]);
        } else {
          throw new Error("Data API Kosong");
        }
      } catch (error) {
        console.warn("API Video Gagal, Mengalihkan ke Data Dummy...", error);
        const dummyData = await apiService.getPosts('video');
        const formattedDummy = dummyData.map((item: any) => ({
           ...item,
           thumbnail: `https://img.youtube.com/vi/${item.slug}/mqdefault.jpg`
        }));
        setVideos(formattedDummy);
        if (formattedDummy.length > 0) setActiveVideo(formattedDummy[0]);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  if (loading) return (
    <section className={styles.section} style={{ textAlign: 'center' }}>
      <p style={{ color: '#ffffff', fontWeight: 'bold' }}>⏳ Memuat Galeri Video...</p>
    </section>
  );

  if (!activeVideo) return null;

  const sideVideos = videos.filter(v => v.slug !== activeVideo.slug).slice(0, 4);

  return (
    <section className={styles.section}>
      <div className="container">
        
        {/* WADAH UTAMA KARTU PUTIH/GELAP */}
        <div className={styles.card}>
          
          {/* HEADER & TOMBOL LIHAT SEMUA */}
          <div className={styles.headerContainer}>
            <div className={styles.sectionHeader}>
              <div className={styles.pill}>GALERI VIDEO</div>
              <h2>Dokumentasi Kegiatan</h2>
            </div>
            <Link href="/publikasi/video" className={styles.seeAllBtn}>
              Lihat Semua Video &rarr;
            </Link>
          </div>

          <div className={styles.layout}>
            
            {/* KOLOM KIRI: PLAYER UTAMA */}
            <div className={styles.mainCard}>
              <div className={styles.playerWrapper}>
                <iframe 
                  src={`https://www.youtube.com/embed/${activeVideo.slug}?rel=0`} 
                  title={activeVideo.title}
                  frameBorder="0" 
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  className={styles.iframe}
                  loading="lazy" 
                ></iframe>
              </div>
              
              <div className={styles.metaData}>
                <h3 className={styles.mainTitle}>{activeVideo.title}</h3>
              </div>
            </div>

            {/* KOLOM KANAN: PLAYLIST / VIDEO LAINNYA */}
            <div className={styles.sideColumn}>
              <div className={styles.listHeader}>Video Lainnya</div>
              <div className={styles.listWrapper}>
                {sideVideos.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={`${styles.videoItem} ${activeVideo.slug === item.slug ? styles.activeItem : ''}`}
                    onClick={() => setActiveVideo(item)}
                  >
                    <div className={styles.thumbWrapper}>
                      <Image 
                        src={item.thumbnail} 
                        alt={item.title} 
                        fill 
                        sizes="(max-width: 768px) 100vw, 30vw"
                        style={{ objectFit: 'cover' }} 
                      />
                      <div className={styles.playOverlay}>▶</div>
                    </div>
                    
                    <div className={styles.itemInfo}>
                      <h4 className={styles.itemTitle}>{item.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div> {/* AKHIR WADAH KARTU */}
      </div>
    </section>
  );
}