import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function LayananDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);

    let endpoint = '';
    // ==========================================================
    // PERBAIKAN PROXY: Semua API diarahkan ke /api/proxy/
    // ==========================================================
    switch (slug) {
      case 'persetujuan-lingkungan': endpoint = '/api/proxy/api/pages/persetujuan-lingkungan-(amdal-uklupl-sppl-delh-dplh)/33'; break;
      case 'persetujuan-teknis-lb3': case 'persetujuan-teknis-air-limbah': case 'persetujuan-teknis-emisi-slo': endpoint = '/api/proxy/api/pages/persetujuan-teknis-(lb3-air-limbah-emisi)-dan-slo/33'; break;
      case 'persetujuan-validasi-klhs': endpoint = '/api/proxy/api/pages/persetujuan-validasi-klhs/33'; break;
      case 'verifikasi-rpplh': endpoint = '/api/proxy/api/pages/verifikasi-rpplh/33'; break;
      case 'laboratorium-lingkungan': endpoint = '/api/proxy/api/pages/laboratorium-lingkungan/33'; break;
      case 'pemusnahan-limbah-b3-medis': endpoint = '/api/proxy/api/pages/pemusnahan-limbah-lb3-medis-(insenerator)/33'; break;
      case 'tpa-sampah-regional': endpoint = '/api/proxy/api/pages/tpa-sampah-regional/33'; break;
      case 'pelayanan-informasi-publik': endpoint = '/api/proxy/api/pages/pelayanan-informasi-publik/33'; break;
      case 'standar-pelayanan': endpoint = '/api/proxy/api/pages/standar-pelayanan/33'; break;
      case 'maklumat-layanan': endpoint = '/api/proxy/api/pages/maklumat-pelayanan/33'; break;
      case 'pengaduan': endpoint = '/api/proxy/api/pages/pengaduan/33'; break;
      case 'permohonan-informasi': endpoint = '/api/proxy/api/pages/permohonan-informasi/33'; break;
      default: setLoading(false); return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(endpoint);
        if (!response.ok) throw new Error("Gagal menarik data layanan");
        const result = await response.json();
        setData(result.data || result);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  const pageTitle = data ? (data.judul || data.title || 'Layanan DLH') : '';
  const pageContent = data ? (data.konten || data.isi || data.content || '<p>Belum ada rincian layanan.</p>') : '';

  return (
    <div className="layanan-wrapper">
      <Head>
        <title>{loading ? 'Memuat... - Layanan DLH Sumbar' : `${pageTitle} - Layanan DLH Sumbar`}</title>
      </Head>

      <style dangerouslySetInnerHTML={{__html: `
        [data-theme='dark'] .layanan-status-screen { background-color: #0f172a !important; color: #f1f5f9 !important; }
        [data-theme='dark'] .layanan-dark-box { background-color: #1e293b !important; border: 1px solid #334155 !important; box-shadow: 0 10px 30px rgba(0,0,0,0.5) !important; }
        [data-theme='dark'] .layanan-dark-box p, [data-theme='dark'] .layanan-dark-box span, [data-theme='dark'] .layanan-dark-box div, [data-theme='dark'] .layanan-dark-box li, [data-theme='dark'] .layanan-dark-box h1, [data-theme='dark'] .layanan-dark-box h2, [data-theme='dark'] .layanan-dark-box h3, [data-theme='dark'] .layanan-dark-box h4, [data-theme='dark'] .layanan-dark-box h5, [data-theme='dark'] .layanan-dark-box h6, [data-theme='dark'] .layanan-dark-box strong, [data-theme='dark'] .layanan-dark-box b { color: #cbd5e1 !important; }
        [data-theme='dark'] .layanan-dark-box table { border-color: #334155 !important; }
        [data-theme='dark'] .layanan-dark-box th { background-color: #0f172a !important; color: #f1f5f9 !important; border-color: #334155 !important; }
        [data-theme='dark'] .layanan-dark-box tr, [data-theme='dark'] .layanan-dark-box td { background-color: #1e293b !important; color: #f1f5f9 !important; border-color: #334155 !important; }
        [data-theme='dark'] .layanan-dark-box tr:nth-child(even) td { background-color: #0f172a !important; }
        [data-theme='dark'] .layanan-main-title { color: #f1f5f9 !important; }
      `}} />

      {loading ? (
        <div className="layanan-status-screen">⏳ Memuat Data Layanan...</div>
      ) : !data ? (
        <div className="layanan-status-screen">❌ Data layanan tidak ditemukan atau belum tersedia di server Provinsi.</div>
      ) : (
        <div className="container main-container">
          
          <div className="header-container">
            <span className="category-badge">LAYANAN PUBLIK</span>
            <h1 className="layanan-main-title main-title">{pageTitle}</h1>
            <div className="header-line"></div>
          </div>

          {data.gambar && (
            <div className="image-cover">
              <img src={`https://api-web.sumbarprov.go.id${data.gambar}`} alt={pageTitle} />
            </div>
          )}

          <div className="content-card layanan-dark-box" dangerouslySetInnerHTML={{ __html: pageContent }} />

          <div className="help-section">
            <p>Butuh bantuan lebih lanjut terkait layanan ini?</p>
            <Link href="/kontak" className="help-btn">Hubungi Kami</Link>
          </div>
          
        </div>
      )}

      <style jsx global>{`
        .layanan-wrapper { background-color: var(--background); min-height: 90vh; padding: 4rem 0; transition: background-color 0.3s ease; }
        .main-container { max-width: 900px; margin: 0 auto; padding: 0 2rem; }
        .layanan-status-screen { padding: 5rem; text-align: center; background-color: #f8fafc; color: #475569; min-height: 70vh; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; font-weight: bold; }
        
        .header-container { text-align: center; margin-bottom: 3rem; }
        .category-badge { background: var(--primary-green); color: white; padding: 6px 16px; border-radius: 20px; font-size: 0.85rem; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; }
        .main-title { font-size: 2.5rem; color: var(--heading-color); font-weight: 800; margin-top: 1rem; margin-bottom: 1.5rem; line-height: 1.2; }
        .header-line { width: 80px; height: 4px; background: var(--primary-green); margin: 0 auto; border-radius: 4px; }
        
        .image-cover { text-align: center; margin-bottom: 2rem; }
        .image-cover img { max-width: 100%; border-radius: 16px; box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
        
        .content-card { background-color: var(--card-bg); color: var(--foreground); padding: 3rem; border-radius: 24px; box-shadow: var(--shadow-md); border: 1px solid var(--card-border); line-height: 1.8; font-size: 1.1rem; transition: all 0.3s ease; }
        .content-card h2, .content-card h3 { color: var(--heading-color); font-weight: 700; margin-top: 2rem; margin-bottom: 1rem; }
        .content-card p, .content-card li { color: var(--text-muted); margin-bottom: 1rem; }
        .content-card table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.95rem; overflow: hidden; border-radius: 8px; display: block; overflow-x: auto; white-space: nowrap; } 
        .content-card th { background-color: var(--primary-green); color: white; padding: 12px; text-align: left; font-weight: 600; }
        .content-card td { border: 1px solid var(--card-border); padding: 12px; color: var(--foreground); }
        .content-card tr:nth-child(even) { background-color: var(--hover-bg); }
        .content-card a { color: var(--primary-green); font-weight: bold; text-decoration: underline; }

        .help-section { text-align: center; margin-top: 3rem; }
        .help-section p { margin-bottom: 1rem; color: var(--text-muted); }
        .help-btn { display: inline-block; padding: 12px 30px; background-color: var(--primary-green); color: white; border-radius: 50px; font-weight: bold; text-decoration: none; box-shadow: 0 4px 15px rgba(6, 78, 59, 0.3); }

        @media (max-width: 768px) {
          .layanan-wrapper { padding: 2rem 0; }
          .main-container { padding: 0 1rem; }
          .main-title { font-size: 1.8rem; }
          .content-card { padding: 1.5rem; border-radius: 16px; font-size: 1rem; }
          .content-card table { white-space: normal; display: table;} 
        }
      `}</style>
    </div>
  );
}