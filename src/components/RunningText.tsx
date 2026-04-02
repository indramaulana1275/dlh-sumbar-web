import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Link from 'next/link'; 
import styles from './RunningText.module.css';

export default function RunningText() {
  const router = useRouter();
  
  const [pengumuman, setPengumuman] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPengumuman = async () => {
      try {
        // ==========================================================
        // PERBAIKAN PROXY: URL asli disembunyikan melalui /api/proxy/
        // ==========================================================
        const API_URL = '/api/proxy/api/category/pengumuman/33';
        const response = await fetch(API_URL);

        if (!response.ok) throw new Error("Gagal menarik data");

        const result = await response.json();

        if (result.data && result.data.length > 0) {
          const reversedData = result.data.reverse();
          setPengumuman(reversedData);
        }
      } catch (err) {
        console.error("Error API Pengumuman:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPengumuman();
  }, []);

  if (router.pathname.includes("/login") || router.pathname.includes("/dashboard")) {
    return null;
  }

  return (
    <div className={styles.container}>
      {/* BAGIAN KIRI: MERAH */}
      <div className={styles.label}>
        PENGUMUMAN :
      </div>

      {/* BAGIAN KANAN: HIJAU (Teks Berjalan) */}
      <div className={styles.marquee}>
        <div className={styles.track}>
          
          {loading ? (
            <span>Memuat pengumuman terbaru...</span>
          ) : error || pengumuman.length === 0 ? (
            <span>Belum ada pengumuman terbaru saat ini.</span>
          ) : (
            pengumuman.map((item, idx) => (
              <span key={idx}>
                <Link href={`/detail/${item.slug}`} className={styles.link}>
                  {item.title}
                </Link>
                
                {idx < pengumuman.length - 1 && (
                  <span className={styles.separator}> &nbsp; | &nbsp; </span>
                )}
              </span>
            ))
          )}

        </div>
      </div>
    </div>
  );
}