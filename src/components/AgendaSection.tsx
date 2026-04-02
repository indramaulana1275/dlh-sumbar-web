import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './AgendaSection.module.css';

export default function AgendaSection() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAgenda = async () => {
      try {
        // ==========================================================
        // PERBAIKAN PROXY: URL asli disembunyikan. 
        // Menggunakan /api/proxy/ agar IP server asli tidak bocor ke publik.
        // ==========================================================
        const API_URL = '/api/proxy/api/category/agenda/33';
        
        const response = await fetch(API_URL);
        const result = await response.json();
        
        const dataArray = result.data?.data || result.data || [];

        if (Array.isArray(dataArray) && dataArray.length > 0) {
          // Ambil maksimal 3 agenda terbaru untuk ditampilkan di Beranda
          const formattedAgenda = dataArray.slice(0, 3).map((item: any) => {
            const rawDate = item.tanggal || item.created_at;
            const dateObj = rawDate ? new Date(rawDate) : new Date();
            
            const dayNum = dateObj.getDate().toString().padStart(2, '0');
            const monthStr = dateObj.toLocaleString('id-ID', { month: 'short' }).toUpperCase();

            return {
              slug: item.slug,
              title: item.judul || item.title || 'Agenda Kegiatan',
              date: dayNum,
              month: monthStr,
              time: item.jam || item.waktu || '08:00 WIB', 
              loc: item.tempat || item.lokasi || 'Dinas Lingkungan Hidup Prov. Sumbar' 
            };
          });

          setEvents(formattedAgenda);
        }
      } catch (error) {
        console.error('Error fetching Agenda:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAgenda();
  }, []);

  // =================================================================
  // LOGIKA KARTU BAYANGAN (SKELETON)
  // Memastikan selalu ada 3 item untuk di-render di layar. 
  // Jika agenda asli < 3, sisanya diisi dengan nilai `null`.
  // =================================================================
  const displayEvents = [...events, ...Array(Math.max(0, 3 - events.length)).fill(null)];

  return (
    <section className={styles.section}>
      <div className="container">
        
        {/* Container Grid: Membagi Kiri (Info) dan Kanan (List) */}
        <div className={styles.container}>
          
          {/* BAGIAN KIRI: JUDUL & TOMBOL LIHAT SEMUA */}
          <div className={styles.leftInfo}>
            <span className={styles.badge}>AGENDA TERDEKAT</span>
            <h2 className={styles.title}>Jadwal Kegiatan Dinas</h2>
            <p className={styles.description}>
              Ikuti partisipasi dan kegiatan terbaru Dinas Lingkungan Hidup Sumatera Barat untuk mewujudkan lingkungan yang lestari.
            </p>
            <Link href="/publikasi/agenda" className={styles.ctaButton}>
              Lihat Semua Agenda →
            </Link>
          </div>

          {/* BAGIAN KANAN: LIST KARTU AGENDA */}
          <div className={styles.listWrapper}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#16a34a', fontWeight: 'bold' }}>
                ⏳ Menarik Jadwal Agenda...
              </div>
            ) : (
              // Melakukan mapping (perulangan) pada 3 item
              displayEvents.map((evt, idx) => {
                
                // JIKA ITEM KOSONG (NULL), TAMPILKAN KARTU SAMAR-SAMAR
                if (!evt) {
                  return (
                    <div key={`empty-${idx}`} className={styles.card} style={{ opacity: 0.5, pointerEvents: 'none' }}>
                      {/* 1. Kotak Tanggal Skeleton */}
                      <div className={styles.dateBox} style={{ backgroundColor: '#e2e8f0', borderColor: 'transparent' }}>
                        <div style={{ width: '30px', height: '20px', backgroundColor: '#cbd5e1', borderRadius: '4px', marginBottom: '4px' }}></div>
                        <div style={{ width: '40px', height: '10px', backgroundColor: '#cbd5e1', borderRadius: '4px' }}></div>
                      </div>

                      {/* 2. Konten Tengah Skeleton */}
                      <div className={styles.cardContent} style={{ width: '100%' }}>
                        <div style={{ height: '18px', width: '70%', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '10px' }}></div>
                        <div style={{ display: 'flex', gap: '15px' }}>
                          <div style={{ height: '12px', width: '80px', backgroundColor: '#f1f5f9', borderRadius: '4px' }}></div>
                          <div style={{ height: '12px', width: '120px', backgroundColor: '#f1f5f9', borderRadius: '4px' }}></div>
                        </div>
                      </div>

                      {/* 3. Tombol Detail Skeleton */}
                      <div className={styles.detailBtn} style={{ backgroundColor: '#f1f5f9', borderColor: 'transparent', color: 'transparent' }}>Detail</div>
                    </div>
                  );
                }

                // JIKA ITEM ADA, TAMPILKAN AGENDA ASLI
                return (
                  <div key={idx} className={styles.card}>
                    {/* 1. Kotak Tanggal */}
                    <div className={styles.dateBox}>
                      <span className={styles.dateDay}>{evt.date}</span>
                      <span className={styles.dateMonth}>{evt.month}</span>
                    </div>

                    {/* 2. Konten Tengah */}
                    <div className={styles.cardContent}>
                      <h3 className={styles.cardTitle}>{evt.title}</h3>
                      <div className={styles.cardMeta}>
                        <span className={styles.metaItem}>🕒 {evt.time}</span>
                        <span className={styles.metaItem}>📍 {evt.loc}</span>
                      </div>
                    </div>

                    {/* 3. Tombol Detail */}
                    <Link href={`/publikasi/detail/${evt.slug}`} className={styles.detailBtn}>
                      Detail
                    </Link>
                  </div>
                );
              })
            )}
          </div>

        </div>
      </div>
    </section>
  );
}