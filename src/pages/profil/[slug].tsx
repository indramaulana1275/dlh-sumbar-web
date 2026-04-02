// Lokasi file: src/pages/profil/[slug].tsx

import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import styles from '@/styles/Profil.module.css';

export default function ProfilPage() {
  const router = useRouter();
  const { slug } = router.query;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setErrorMsg(null);

    let endpoint = '';
    
    // ==========================================================
    // PERBAIKAN PROXY: URL diarahkan ke proxy NextJS
    // ==========================================================
    switch (slug) {
      case 'profil': endpoint = '/api/proxy/api/pages/profil/33'; break;
      case 'visi-misi': endpoint = '/api/proxy/api/pages/visi-dan-misi/33'; break;
      case 'struktur-organisasi': endpoint = '/api/proxy/api/pages/struktur-organisasi/33'; break;
      case 'tupoksi': endpoint = '/api/proxy/api/pages/tupoksi/33'; break;
      default: setLoading(false); return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(endpoint, {
          headers: { 'Accept': 'application/json' }
        });
        if (!response.ok) throw new Error("Gagal menarik data dari server.");
        
        const result = await response.json();
        setData(result.data || result);

      } catch (error: any) {
        console.error('Error fetching data:', error);
        setErrorMsg(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  const pageTitle = data ? (data.judul || data.title || 'Profil Instansi') : '';

  return (
    <div className="profil-wrapper">
      <Head>
        <title>{loading ? 'Memuat... - DLH Provinsi Sumatera Barat' : `${pageTitle} - DLH Provinsi Sumatera Barat`}</title>
      </Head>

      <style dangerouslySetInnerHTML={{__html: `
        [data-theme='dark'] .profil-status-screen { background-color: #0f172a !important; color: #f1f5f9 !important; }
        [data-theme='dark'] .profil-dark-box { background-color: #1e293b !important; border-color: #334155 !important; box-shadow: 0 10px 30px rgba(0,0,0,0.5) !important; }
        [data-theme='dark'] .profil-dark-box h1, [data-theme='dark'] .profil-dark-box h2, [data-theme='dark'] .profil-dark-box h3, [data-theme='dark'] .profil-dark-box strong { color: #f1f5f9 !important; }
        [data-theme='dark'] .profil-dark-box p, [data-theme='dark'] .profil-dark-box span, [data-theme='dark'] .profil-dark-box div, [data-theme='dark'] .profil-dark-box li, [data-theme='dark'] .profil-dark-box td { color: #cbd5e1 !important; }
      `}} />

      {loading ? (
        <div className="profil-status-screen" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', color: '#475569', fontSize: '1.2rem', fontWeight: 'bold' }}>
          ⏳ Memuat data profil...
        </div>
      ) : errorMsg ? (
        <div className="profil-status-screen" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fee2e2', color: '#b91c1c', fontSize: '1.2rem', fontWeight: 'bold' }}>
          ❌ Gagal: {errorMsg}
        </div>
      ) : !data ? (
        <div className="profil-status-screen" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', color: '#475569', fontSize: '1.2rem', fontWeight: 'bold' }}>
          ❌ Data tidak ditemukan.
        </div>
      ) : (
        <main className={`${styles.mainContainer} profil-main-container`}>
          <div className={`${styles.headerBanner} profil-header-banner`}>
            <h1 className="profil-title-banner">{pageTitle}</h1>
          </div>

          <div className={`${styles.contentWrapper} profil-dark-box profil-card`} style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', marginTop: '2rem', border: '1px solid #e2e8f0', transition: 'all 0.3s ease' }}>
            
            {data.gambar && (
              <img
                src={`https://api-web.sumbarprov.go.id${data.gambar}`}
                alt={pageTitle}
                className={styles.coverImage}
                style={{ width: '100%', borderRadius: '8px', marginBottom: '2rem', objectFit: 'cover' }}
              />
            )}

            <div
              className={`${styles.htmlContent} profil-html`}
              style={{ lineHeight: '1.8', fontSize: '1.05rem', color: '#334155' }}
              dangerouslySetInnerHTML={{ __html: data.konten || data.isi || data.content || '' }}
            />

          </div>
        </main>
      )}

      <style jsx global>{`
        @media (max-width: 768px) {
          .profil-main-container { padding: 1rem !important; }
          .profil-header-banner { padding: 2rem 1rem !important; margin-bottom: -3rem !important;}
          .profil-title-banner { font-size: 1.8rem !important; }
          .profil-card { padding: 1.5rem !important; border-radius: 12px !important; }
          .profil-html { font-size: 0.95rem !important; }
          .profil-html img { max-width: 100% !important; height: auto !important; } 
        }
      `}</style>
    </div>
  );
}