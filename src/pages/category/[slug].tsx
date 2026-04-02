import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// ==========================================
// DATA DUMMY UNTUK SIMULASI
// ==========================================
const DUMMY_ARTICLES = [
  { id: 1, title: "Dinas Lingkungan Hidup Gelar Uji Emisi Gratis", date: "12 Feb 2024", excerpt: "Kegiatan ini bertujuan untuk mengurangi polusi udara di kota Padang..." },
  { id: 2, title: "Peringatan Hari Peduli Sampah Nasional 2024", date: "21 Feb 2024", excerpt: "Mari kita tingkatkan kesadaran dalam mengelola sampah dari sumbernya..." },
  { id: 3, title: "Kualitas Udara Sumbar Kategori Baik", date: "25 Feb 2024", excerpt: "Berdasarkan data ISPU, kualitas udara di mayoritas wilayah Sumbar masih aman..." },
];

const DUMMY_VIDEOS = [
  { id: 101, title: "Profil DLH Prov. Sumbar", date: "10 Jan 2024", youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  { id: 102, title: "Tutorial Pengujian Sampel Air", date: "15 Jan 2024", youtubeUrl: "https://www.youtube.com/embed/LXb3EKWsInQ" },
  { id: 103, title: "Dokumentasi Aksi Bersih Pantai", date: "20 Jan 2024", youtubeUrl: "https://www.youtube.com/embed/jfKfPfyJRdk" },
  { id: 104, title: "Webinar Lingkungan Hidup", date: "25 Jan 2024", youtubeUrl: "https://www.youtube.com/embed/5qap5aO4i9A" },
];


export default function CategoryPage() {
  const router = useRouter();
  const { slug } = router.query; 
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const isVideoCategory = slug === 'video' || slug === 'galeri-video';

  useEffect(() => {
    if (!router.isReady) return;
    setLoading(true);
    setTimeout(() => {
        if (isVideoCategory) setPosts(DUMMY_VIDEOS);
        else setPosts(DUMMY_ARTICLES);
        setLoading(false);
    }, 500);
  }, [router.isReady, slug, isVideoCategory]);

  const categoryTitle = slug ? (slug as string).replace(/-/g, ' ').toUpperCase() : 'KATEGORI';

  if (loading) return (
    <div style={{ padding: '5rem', textAlign: 'center', background: 'var(--background)', color: 'var(--foreground)', minHeight: '100vh' }}>
      Loading Data...
    </div>
  );

  return (
    <div className="category-page-wrapper">
      <Head>
        <title>{categoryTitle} - DLH Prov. Sumbar</title>
      </Head>

      <div className="container main-container">
        
        <div className="category-header">
            <span className="category-badge">ARSIP KATEGORI</span>
            <h1 className="category-title">{categoryTitle}</h1>
            <div className="header-line"></div>
        </div>

        {isVideoCategory ? (
            /* --- TAMPILAN KHUSUS VIDEO (GRID) --- */
            <div className="video-grid">
                {posts.map((item) => (
                    <div key={item.id} className="video-card">
                        <div className="iframe-wrapper">
                            {item.youtubeUrl ? (
                                <iframe 
                                    src={item.youtubeUrl} 
                                    title={item.title}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowFullScreen
                                ></iframe>
                            ) : (
                                <div className="no-video-placeholder">Video Tidak Tersedia</div>
                            )}
                        </div>
                        <div className="video-card-content">
                            <span className="date-text">📅 {item.date}</span>
                            <h3 className="card-heading">{item.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            /* --- TAMPILAN ARTIKEL BIASA (LIST) --- */
            <div className="article-list">
                {posts.map((item) => (
                   <div key={item.id} className="article-card">
                       <div className="article-content">
                           <h2 className="card-heading">{item.title}</h2>
                           <div className="article-meta">
                               <span>📅 {item.date}</span>
                               <span>👤 Admin</span>
                           </div>
                           <p className="article-excerpt">{item.excerpt}</p>
                           <Link href={`/detail/${item.id}`} className="read-more-btn">
                               Baca Selengkapnya →
                           </Link>
                       </div>
                   </div>
                ))}
            </div>
        )}
      </div>

      <style jsx>{`
        .category-page-wrapper {
            background-color: var(--background);
            min-height: 90vh;
            padding: 4rem 0;
            transition: background-color 0.3s ease;
        }
        .main-container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
        .category-header { textAlign: center; margin-bottom: 4rem; }
        .category-badge { background: var(--accent-orange); color: white; padding: 6px 16px; border-radius: 20px; font-size: 0.85rem; fontWeight: bold; letter-spacing: 1px; }
        .category-title { font-size: 2.5rem; font-weight: 800; margin: 1rem 0; color: var(--heading-color); }
        .header-line { width: 80px; height: 4px; background: var(--accent-orange); margin: 0 auto; border-radius: 4px; }

        .video-card, .article-card { background-color: var(--card-bg); border: 1px solid var(--card-border); box-shadow: var(--shadow-sm); border-radius: 16px; overflow: hidden; transition: all 0.3s ease; }
        .card-heading { color: var(--heading-color); font-weight: 700; }
        .date-text, .article-meta, .article-excerpt { color: var(--text-muted); }

        .video-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2.5rem; }
        .video-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); border-color: #ef4444; }
        .iframe-wrapper { position: relative; width: 100%; padding-bottom: 56.25%; background: #000; }
        .iframe-wrapper iframe { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none; }
        .video-card-content { padding: 1.5rem; }
        .video-card-content .card-heading { font-size: 1.15rem; margin: 0.5rem 0 0 0; line-height: 1.4; }

        .article-list { display: flex; flex-direction: column; gap: 2rem; max-width: 800px; margin: 0 auto; }
        .article-card { padding: 2rem; }
        .article-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); border-color: var(--primary-green); }
        .article-content .card-heading { font-size: 1.5rem; margin-bottom: 1rem; }
        .article-meta { display: flex; gap: 15px; font-size: 0.9rem; margin-bottom: 1rem; }
        .article-excerpt { line-height: 1.6; margin-bottom: 1.5rem; }
        .read-more-btn { display: inline-block; padding: 10px 20px; background: var(--hover-bg); color: var(--heading-color); border-radius: 8px; font-weight: 600; text-decoration: none; transition: 0.3s; border: 1px solid var(--card-border); }
        .read-more-btn:hover { background: var(--primary-green); color: white; border-color: var(--primary-green); }

        /* =========================================
           RESPONSIVE MOBILE (CATEGORY)
        ========================================= */
        @media (max-width: 768px) {
          .category-page-wrapper { padding: 3rem 0; }
          .main-container { padding: 0 1rem; }
          .category-title { font-size: 1.8rem; }
          .video-grid { grid-template-columns: 1fr; gap: 1.5rem; }
          .article-list { gap: 1.5rem; }
          .article-card { padding: 1.5rem; }
          .article-content .card-heading { font-size: 1.3rem; }
          .read-more-btn { width: 100%; text-align: center; }
        }
      `}</style>
    </div>
  );
}