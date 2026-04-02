// Lokasi: src/pages/publikasi/[slug].tsx

import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import styles from '@/styles/Publikasi.module.css';

export default function PublikasiPage() {
  const router = useRouter();
  const { slug } = router.query;

  const [dataList, setDataList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [pageInfo, setPageInfo] = useState({ title: '', type: 'list' }); 

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; 

  useEffect(() => {
    if (!slug) return;

    const fetchData = async () => {
      setLoading(true);
      setCurrentPage(1); 

      try {
        let endpoint = '';
        let title = '';
        let type = 'list';

        // ==========================================================
        // PERBAIKAN PROXY: Semua API diarahkan ke /api/proxy/
        // ==========================================================
        switch (slug) {
          case 'unduh-data': endpoint = '/api/proxy/api/category/download/33'; title = 'Unduh Data'; break;
          case 'infografis': endpoint = '/api/proxy/api/category/infografis/33'; title = 'Infografis'; break;
          case 'laporan-kinerja-instansi-pemerintah': endpoint = '/api/proxy/api/category/laporan-kinerja-instansi-pemerintah/33'; title = 'Laporan Kinerja Instansi Pemerintah'; break;
          case 'perjanjian-kinerja': endpoint = '/api/proxy/api/category/perjanjian-kinerja/33'; title = 'Perjanjian Kinerja'; break;
          case 'rencana-kerja': endpoint = '/api/proxy/api/category/rencana-kerja/33'; title = 'Rencana Kerja'; break;
          case 'rencana-kinerja-tahunan': endpoint = '/api/proxy/api/category/rencana-kinerja-tahunan/33'; title = 'Rencana Kerja Tahunan'; break;
          case 'rencana-strategis': endpoint = '/api/proxy/api/category/rencana-strategis/33'; title = 'Rencana Strategis'; break;
          case 'sop': endpoint = '/api/proxy/api/category/sop/33'; title = 'SOP'; break;
          case 'indikator-kinerja-individu': endpoint = '/api/proxy/api/category/indikator-kinerja-individu/33'; title = 'Indikator Kinerja Individu'; break;
          case 'renaksi-dan-realisasi-renaksi': endpoint = '/api/proxy/api/category/renaksi-dan-realisasi-renaksi/33'; title = 'Renaksi dan Realisasi Renaksi'; break;
          case 'skp': endpoint = '/api/proxy/api/category/skp/33'; title = 'SKP'; break;
          case 'iku': endpoint = '/api/proxy/api/category/iku/33'; title = 'IKU'; break;
          case 'berita': endpoint = '/api/proxy/api/category/berita-utama/33'; title = 'Berita Terbaru'; break;
          case 'pengumuman': endpoint = '/api/proxy/api/category/pengumuman/33'; title = 'Pengumuman'; break;
          case 'agenda': endpoint = '/api/proxy/api/category/agenda/33'; title = 'Jadwal & Agenda'; break;
          case 'galeri-foto': endpoint = '/api/proxy/api/galery-foto/2823'; title = 'Galeri Foto'; type = 'gallery'; break;
          case 'video': endpoint = '/api/proxy/api/galery-video/33'; title = 'Galeri Video'; type = 'video'; break;
          default: setLoading(false); return;
        }

        setPageInfo({ title, type });

        const response = await fetch(endpoint);
        const result = await response.json();

        const items = result.data?.data || result.data || result || [];
        setDataList(Array.isArray(items) ? items : []);

      } catch (error) {
        console.error('Error fetching Publikasi data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = dataList.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(dataList.length / itemsPerPage);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };

  if (loading) return <div className={styles.statusContainer}>⏳ Menarik Data dari Server...</div>;

  return (
    <>
      <Head>
        <title>{pageInfo.title} - DLH Provinsi Sumatera Barat</title>
      </Head>

      <style dangerouslySetInnerHTML={{__html: `
        [data-theme='dark'] .publikasi-dark-card { background-color: #1e293b !important; border-color: #334155 !important; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5) !important; }
        [data-theme='dark'] .publikasi-dark-card h2, [data-theme='dark'] .publikasi-dark-card .${styles.cardTitle} { color: #f1f5f9 !important; }
        [data-theme='dark'] .publikasi-dark-card div, [data-theme='dark'] .publikasi-dark-card span, [data-theme='dark'] .publikasi-dark-card .${styles.cardDate} { color: #cbd5e1 !important; }
        [data-theme='dark'] .publikasi-dark-gallery-title { background-color: #1e293b !important; border: 1px solid #334155 !important; }
        [data-theme='dark'] .publikasi-dark-gallery-title h3, [data-theme='dark'] .publikasi-dark-gallery-title h4, [data-theme='dark'] .publikasi-dark-gallery-title span { color: #f1f5f9 !important; }
        [data-theme='dark'] .publikasi-dark-text { color: #cbd5e1 !important; }
        @media (max-width: 768px) {
          .pagination-container { flex-wrap: wrap; gap: 8px !important; justify-content: center; }
          .pagination-btn { padding: 6px 12px !important; font-size: 0.85rem !important; }
          .gallery-image { height: 180px !important; }
        }
      `}} />

      <main className={styles.mainContainer}>
        <div className={styles.headerBanner}>
          <h1>{pageInfo.title}</h1>
        </div>

        <div className={styles.contentWrapper}>
          
          {(pageInfo.type === 'gallery' || pageInfo.type === 'video') && (
            <div className={styles.galleryGrid}>
              {currentItems.length > 0 ? (
                currentItems.map((item: any, index: number) => {
                  let mediaUrl = `https://api-web.sumbarprov.go.id${item.gambar || item.file_foto || item.thumbnail}`;
                  let targetLink = '#';
                  
                  if (pageInfo.type === 'video' && item.url) {
                    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
                    const match = item.url.match(regExp);
                    const vidId = (match && match[2].length === 11) ? match[2] : null;
                    if (vidId) {
                      mediaUrl = `https://img.youtube.com/vi/${vidId}/mqdefault.jpg`;
                      targetLink = item.url; 
                    }
                  }

                  return (
                    <a key={index} href={targetLink} target={pageInfo.type === 'video' ? "_blank" : "_self"} rel="noreferrer" className={`${styles.galleryItem} publikasi-dark-gallery-title`} style={{ textDecoration: 'none', display: 'block', borderRadius: '12px', overflow: 'hidden' }}>
                      <div style={{ position: 'relative' }}>
                        <img src={mediaUrl} alt={item.judul || item.title} className={`${styles.galleryImage} gallery-image`} onError={(e) => { (e.target as HTMLImageElement).src = '/Logo Sumbar.png' }} />
                        {pageInfo.type === 'video' && (
                          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.3)', fontSize: '3rem', color: 'white', transition: 'background-color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.3)'}>
                            ▶
                          </div>
                        )}
                      </div>
                      <h3 className={styles.galleryTitle} style={{ padding: '1rem', margin: 0, textAlign: 'center', fontSize: '1rem', fontWeight: 'bold' }}>
                        {item.judul || item.title || 'Dokumentasi'}
                      </h3>
                    </a>
                  );
                })
              ) : (
                <div className="publikasi-dark-text" style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '3rem' }}>Belum ada media tersedia.</div>
              )}
            </div>
          )}

          {pageInfo.type === 'list' && (
            <div className={styles.gridContainer}>
              {currentItems.length > 0 ? (
                currentItems.map((item: any, index: number) => {
                  const title = item.judul || item.title || item.nama_dokumen || 'Tanpa Judul';
                  const date = item.created_at || item.tanggal || item.tgl_publish;
                  const isArticleType = slug === 'berita' || slug === 'pengumuman' || slug === 'agenda';
                  
                  return (
                    <div key={index} className={`${styles.card} publikasi-dark-card`}>
                      {item.gambar && (
                        <img src={`https://api-web.sumbarprov.go.id${item.gambar}`} alt={title} className={styles.cardImage} />
                      )}
                      <div className={styles.cardBody}>
                        {date && (
                          <div className={styles.cardDate}>
                            📅 {new Date(date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                          </div>
                        )}
                        <h2 className={styles.cardTitle} style={{fontSize: '1.1rem'}}>{title}</h2>
                        <Link href={isArticleType ? `/publikasi/detail/${item.slug}` : '#'} className={styles.cardButton}>
                          {isArticleType ? 'Baca Selengkapnya' : 'Lihat / Unduh Dokumen'}
                        </Link>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="publikasi-dark-text" style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '3rem' }}>Data belum tersedia di kategori ini.</div>
              )}
            </div>
          )}

          {dataList.length > 0 && (
            <div className={`pagination-container ${styles.pagination}`} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '15px', marginTop: '2rem' }}>
              <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1} className={`${styles.pageBtn} pagination-btn`}>
                ← Sebelumnya
              </button>
              {Array.from({ length: totalPages === 0 ? 1 : totalPages }, (_, i) => {
                 return (
                   <button key={i + 1} onClick={() => paginate(i + 1)} className={`${styles.pageBtn} pagination-btn ${currentPage === i + 1 ? styles.activePage : ''}`}>
                     {i + 1}
                   </button>
                 );
              })}
              <button onClick={() => paginate(currentPage + 1)} disabled={currentPage === totalPages || totalPages === 0} className={`${styles.pageBtn} pagination-btn`}>
                Selanjutnya →
              </button>
            </div>
          )}

        </div>
      </main>
    </>
  );
}