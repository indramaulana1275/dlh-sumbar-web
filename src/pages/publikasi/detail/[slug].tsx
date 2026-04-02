// Lokasi: src/pages/publikasi/detail/[slug].tsx

import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import styles from '@/styles/Profil.module.css'; 

export default function DetailPublikasiPage() {
  const router = useRouter();
  const { slug } = router.query;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchDetail = async () => {
      setLoading(true);
      try {
        let apiSlug = slug as string;
        let forceTitle = "";

        if (apiSlug === 'maklumat-pelayanan-ppid') {
          apiSlug = 'maklumat-pelayanan'; 
          forceTitle = "MAKLUMAT PELAYANAN PPID"; 
        }

        const layananKeywords = [
          'persetujuan', 'teknis', 'klhs', 'rpplh', 'laboratorium', 
          'pemusnahan', 'sampah', 'pelayanan', 'standar', 'maklumat', 
          'pengaduan', 'permohonan'
        ];

        const isPage = layananKeywords.some(key => apiSlug.includes(key));

        // ==========================================================
        // PERBAIKAN PROXY: URL Detail Berita & Halaman disembunyikan
        // ==========================================================
        const endpoint = isPage 
          ? `/api/proxy/api/pages/${apiSlug}/33`
          : `/api/proxy/api/berita/detail/${apiSlug}`;

        const response = await fetch(endpoint);
        const result = await response.json();
        
        let finalData = result.data || result;

        if (finalData) {
          if (forceTitle) finalData.judul_custom = forceTitle;
          const rawContent = finalData.isi || finalData.konten || finalData.content || '';
          finalData.isi_bersih = rawContent.replace(/Inspektorat/g, "Dinas Lingkungan Hidup");
        }

        setData(finalData);
      } catch (error) {
        console.error('Error fetching Detail:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  const title = data ? (data.judul_custom || data.judul || data.title || 'Detail Informasi') : 'Memuat...';

  return (
    <>
      <Head>
        <title>{title} - DLH Provinsi Sumatera Barat</title>
      </Head>

      <style dangerouslySetInnerHTML={{__html: `
        [data-theme='dark'] .detail-status-screen { background-color: #0f172a !important; color: #f1f5f9 !important; }
        [data-theme='dark'] .detail-content-box { background-color: #1e293b !important; border: 1px solid #334155 !important; box-shadow: 0 10px 30px rgba(0,0,0,0.5) !important; }
        [data-theme='dark'] .detail-title { color: #f1f5f9 !important; }
        [data-theme='dark'] .detail-body, [data-theme='dark'] .detail-body p, [data-theme='dark'] .detail-body span, [data-theme='dark'] .detail-body div, [data-theme='dark'] .detail-body li { color: #cbd5e1 !important; }
        [data-theme='dark'] .detail-back-btn { color: #94a3b8 !important; }
        [data-theme='dark'] .detail-back-btn:hover { color: #f1f5f9 !important; }
      `}} />

      {loading ? (
        <div className="detail-status-screen" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', color: '#475569', fontSize: '1.2rem', fontWeight: 'bold' }}>
          ⏳ Memuat informasi...
        </div>
      ) : !data ? (
        <div className="detail-status-screen" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', color: '#475569', fontSize: '1.2rem', fontWeight: 'bold' }}>
          ❌ Informasi tidak ditemukan.
        </div>
      ) : (
        <main className={styles.mainContainer}>
          <div className={styles.headerBanner} style={{ padding: '2rem 20px', marginBottom: '-5rem' }}></div>

          <div 
            className={`${styles.contentWrapper} detail-content-box`} 
            style={{ marginTop: '2rem', backgroundColor: '#ffffff', padding: '3rem', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', maxWidth: '1000px', margin: '2rem auto' }}
          >
            <Link href="/" className="detail-back-btn" style={{ color: '#64748b', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem', display: 'block', marginBottom: '1.5rem', transition: '0.2s' }}>
              ← Kembali ke Beranda
            </Link>

            <h1 className="detail-title" style={{ fontSize: '2.2rem', color: '#1e293b', marginBottom: '10px', fontWeight: 800, textTransform: 'uppercase', lineHeight: '1.3' }}>
              {title}
            </h1>
            
            <div style={{ height: '4px', width: '60px', background: '#16a34a', marginBottom: '2rem', borderRadius: '2px' }}></div>

            <div
              className={`${styles.htmlContent} detail-body`}
              style={{ lineHeight: '1.8', color: '#334155', fontSize: '1.1rem' }}
              dangerouslySetInnerHTML={{ __html: data.isi_bersih || data.isi }}
            />

          </div>
        </main>
      )}
    </>
  );
}