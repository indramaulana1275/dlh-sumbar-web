import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import styles from '@/styles/Profil.module.css';

export default function PpidPage() {
  const router = useRouter();
  const { slug } = router.query;

  const [staticData, setStaticData] = useState<any>(null);
  const [dipData, setDipData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageInfo, setPageInfo] = useState({ title: '', isStatic: true });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    if (!slug) return;
    setCurrentPage(1);
    setStaticData(null);
    setDipData([]);
    setErrorMsg(null);

    const fetchData = async () => {
      setLoading(true);
      
      let endpoint = '';
      let title = '';
      let isStatic = true; 

      try {
        // ==========================================================
        // PERBAIKAN PROXY: API Profil Utama ke proxy.
        // Pengecualian: API ppid.sumbarprov.go.id tetap asli sesuai Guideline.
        // ==========================================================
        switch (slug) {
          case 'profil-ppid': endpoint = '/api/proxy/api/pages/profil-ppid/33'; title = 'Profil PPID'; break;
          case 'visi-misi-ppid': endpoint = '/api/proxy/api/pages/visi-misi-ppid/33'; title = 'Visi Misi PPID'; break;
          case 'tugas-fungsi': endpoint = '/api/proxy/api/pages/tugas-fungsi-ppid/33'; title = 'Tugas Fungsi PPID'; break;
          case 'maklumat-pelayanan': endpoint = '/api/proxy/api/pages/maklumat-pelayanan/33'; title = 'Maklumat Pelayanan'; break;

          // JANGAN UBAH INI KE PROXY KARENA INI SUMBER LAIN (API PPID)
          case 'informasi-berkala': endpoint = 'https://ppid.sumbarprov.go.id/api/cluster-data?id_instansi=40&id_category=3'; title = 'Informasi Berkala'; isStatic = false; break;
          case 'informasi-serta-merta': endpoint = 'https://ppid.sumbarprov.go.id/api/cluster-data?id_instansi=40&id_category=1'; title = 'Informasi Serta Merta'; isStatic = false; break;
          case 'informasi-setiap-saat': endpoint = 'https://ppid.sumbarprov.go.id/api/cluster-data?id_instansi=40&id_category=2'; title = 'Informasi Setiap Saat'; isStatic = false; break;
          case 'informasi-dikecualikan': endpoint = 'https://ppid.sumbarprov.go.id/api/cluster-data?id_instansi=40&id_category=6'; title = 'Informasi Dikecualikan'; isStatic = false; break;
          default: setLoading(false); return;
        }

        setPageInfo({ title, isStatic });

        const response = await fetch(endpoint);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const result = await response.json();

        if (isStatic) {
          setStaticData(result.data || result);
        } else {
          let extractedData = [];
          if (Array.isArray(result)) extractedData = result;
          else if (result.data && Array.isArray(result.data)) extractedData = result.data;
          
          setDipData(extractedData);
        }

      } catch (error: any) {
        console.error('Error fetching PPID data:', error);
        setErrorMsg(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = dipData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(dipData.length / itemsPerPage);

  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return (
    <>
      <Head>
        <title>{pageInfo.title ? `${pageInfo.title} - PPID DLH Sumbar` : 'Memuat... - PPID DLH Sumbar'}</title>
      </Head>

      <style dangerouslySetInnerHTML={{__html: `
        [data-theme='dark'] .ppid-loading-screen { background-color: #0f172a !important; color: #f1f5f9 !important; }
        [data-theme='dark'] .ppid-dark-box { background-color: #1e293b !important; border-color: #334155 !important; box-shadow: 0 10px 30px rgba(0,0,0,0.5) !important; }
        [data-theme='dark'] .ppid-dark-box p, [data-theme='dark'] .ppid-dark-box span, [data-theme='dark'] .ppid-dark-box div, [data-theme='dark'] .ppid-dark-box li, [data-theme='dark'] .ppid-dark-box h1, [data-theme='dark'] .ppid-dark-box h2, [data-theme='dark'] .ppid-dark-box h3, [data-theme='dark'] .ppid-dark-box h4, [data-theme='dark'] .ppid-dark-box h5, [data-theme='dark'] .ppid-dark-box h6, [data-theme='dark'] .ppid-dark-box strong, [data-theme='dark'] .ppid-dark-box b { color: #cbd5e1 !important; }
        [data-theme='dark'] .ppid-dark-box th { background-color: #0f172a !important; color: #f1f5f9 !important; border: 1px solid #334155 !important; }
        [data-theme='dark'] .ppid-dark-box tr, [data-theme='dark'] .ppid-dark-box td { background-color: #1e293b !important; color: #f1f5f9 !important; border: 1px solid #334155 !important; }
        [data-theme='dark'] .ppid-dark-box tr:hover td { background-color: #0f172a !important; }
        [data-theme='dark'] .ppid-page-info { color: #94a3b8 !important; }
        [data-theme='dark'] .dlh-link-file { color: #38bdf8 !important; }
        [data-theme='dark'] .ppid-error-box { background-color: rgba(185, 28, 28, 0.2) !important; color: #fca5a5 !important; }
      `}} />

      {loading ? (
        <div className="ppid-loading-screen" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', color: '#475569', fontSize: '1.2rem', fontWeight: 'bold' }}>
          ⏳ Memuat Data PPID...
        </div>
      ) : (
        <main className={styles.mainContainer}>
          <div className={styles.headerBanner}>
            <h1>{pageInfo.title}</h1>
          </div>

          <div className={`${styles.contentWrapper} ppid-dark-box ppid-card`} style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', marginTop: '2rem', border: '1px solid #e2e8f0', transition: 'all 0.3s ease' }}>
            
            {errorMsg && !pageInfo.isStatic && (
              <div className="ppid-error-box" style={{ backgroundColor: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center' }}>
                <strong>Gagal Memuat Data:</strong> {errorMsg}
              </div>
            )}

            {pageInfo.isStatic && staticData ? (
              <>
                {staticData.gambar && (
                  <img src={`https://api-web.sumbarprov.go.id${staticData.gambar}`} alt={pageInfo.title} className={styles.coverImage} style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px', marginBottom: '1rem' }} />
                )}
                <div 
                  className={styles.htmlContent} 
                  dangerouslySetInnerHTML={{ __html: staticData.konten || staticData.isi || staticData.content || 'Data belum tersedia.' }} 
                />
              </>
            ) : null}

            {!pageInfo.isStatic ? (
              <div className={styles.tableContainer}>
                <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
                  <table className={`${styles.dataTable} ppid-table`} style={{ width: '100%', borderCollapse: 'collapse', border: '2px solid #000000', minWidth: '600px' }}>
                    <thead>
                      <tr>
                        <th style={{ width: '5%', textAlign: 'center', padding: '1rem', border: '1px solid #000000', backgroundColor: '#f8fafc', color: '#0f172a' }}>No</th>
                        <th style={{ width: '25%', padding: '1rem', border: '1px solid #000000', backgroundColor: '#f8fafc', color: '#0f172a', textAlign: 'left' }}>Nama Instansi</th>
                        <th style={{ width: '45%', padding: '1rem', border: '1px solid #000000', backgroundColor: '#f8fafc', color: '#0f172a', textAlign: 'left' }}>Judul</th>
                        <th style={{ width: '10%', textAlign: 'center', padding: '1rem', border: '1px solid #000000', backgroundColor: '#f8fafc', color: '#0f172a' }}>Tahun</th>
                        <th style={{ width: '15%', textAlign: 'center', padding: '1rem', border: '1px solid #000000', backgroundColor: '#f8fafc', color: '#0f172a' }}>File</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems && currentItems.length > 0 ? (
                        currentItems.map((item, index) => {
                          const itemTitle = item.title_content || 'Tanpa Judul';
                          const itemInstansi = 'Dinas Lingkungan Hidup'; 
                          const itemYear = item.tahun || (item.created ? item.created.substring(0, 4) : '-');
                          const fileUrl = item.downloads || '#';

                          return (
                            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8fafc' }}>
                              <td style={{ textAlign: 'center', padding: '1rem', border: '1px solid #000000' }}>{indexOfFirstItem + index + 1}</td>
                              <td style={{ padding: '1rem', border: '1px solid #000000', fontSize: '0.95rem' }}>{itemInstansi}</td>
                              <td style={{ padding: '1rem', border: '1px solid #000000', fontWeight: '500' }}>{itemTitle}</td>
                              <td style={{ textAlign: 'center', padding: '1rem', border: '1px solid #000000' }}>{itemYear}</td>
                              <td style={{ textAlign: 'center', padding: '1rem', border: '1px solid #000000' }}>
                                <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="dlh-link-file" style={{ display: 'inline-block', color: '#0284c7', fontSize: '0.85rem', fontWeight: 'bold', textDecoration: 'none' }}>
                                  UNDUH
                                </a>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', border: '1px solid #000000', color: '#64748b' }}>
                            Tidak ada data informasi pada kategori ini.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className={styles.pagination} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '2rem', flexWrap: 'wrap' }}>
                    <button onClick={handlePrev} disabled={currentPage === 1} style={{ padding: '8px 16px', border: '1px solid #cbd5e1', borderRadius: '6px', backgroundColor: currentPage === 1 ? '#f1f5f9' : '#ffffff', color: currentPage === 1 ? '#94a3b8' : '#1e293b', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}>
                      &larr; Prev
                    </button>
                    <span className="ppid-page-info" style={{ color: '#475569', fontWeight: 600, fontSize: '0.9rem' }}>
                      Hal. <strong>{currentPage}</strong> dari {totalPages}
                    </span>
                    <button onClick={handleNext} disabled={currentPage === totalPages} style={{ padding: '8px 16px', border: '1px solid #cbd5e1', borderRadius: '6px', backgroundColor: currentPage === totalPages ? '#f1f5f9' : '#ffffff', color: currentPage === totalPages ? '#94a3b8' : '#1e293b', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}>
                      Next &rarr;
                    </button>
                  </div>
                )}
              </div>
            ) : null}

          </div>
        </main>
      )}

      <style jsx global>{`
        @media (max-width: 768px) {
          .ppid-card { padding: 1.5rem !important; margin-top: 1rem !important; }
          .ppid-table th, .ppid-table td { padding: 0.5rem !important; font-size: 0.85rem !important; }
        }
      `}</style>
    </>
  );
}