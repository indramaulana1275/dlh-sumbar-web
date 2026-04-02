// src/pages/detail/[slug].tsx

import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';

export default function DetailPublikasi() {
  const router = useRouter();
  const { slug } = router.query; 
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    const fetchDetail = async () => {
      try {
        // ==========================================================
        // PERBAIKAN PROXY: Menyembunyikan API Utama ke Proxy
        // ==========================================================
        const API_URL = `/api/proxy/api/berita/detail/${slug}`; 
        const BASE_IMAGE_DOMAIN = 'https://api-web.sumbarprov.go.id';
        const response = await fetch(API_URL);
        
        if (!response.ok) {
           throw new Error(`Server menolak (Status: ${response.status}).`);
        }
        
        const result = await response.json();
        const item = result.data;

        if (item && item.title) {
          const rawImage = item.gambar || '';
          const safeImageUrl = rawImage.startsWith('http') 
            ? rawImage 
            : `${BASE_IMAGE_DOMAIN}${rawImage}`;

          setData({
            title: item.title,
            category: item.category,
            content: item.isi, 
            image: encodeURI(safeImageUrl),
            date: item.created_at,
            author: item.created_by,
            hits: item.hits
          });
        } else {
          throw new Error("Format JSON tidak sesuai dengan yang diharapkan");
        }
      } catch (error: any) {
        console.error("Gagal menarik API Detail:", error);
        setErrorMsg(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [slug]);

  if (loading) return (
    <div style={{ padding: '10rem', textAlign: 'center', background: 'var(--background)', color: 'var(--foreground)', minHeight: '100vh' }}>
      <p style={{ color: 'var(--primary-green)', fontWeight: 'bold', fontSize: '1.2rem' }}>⏳ Mengambil konten artikel...</p>
    </div>
  );

  if (errorMsg || !data) return (
    <div style={{ padding: '10rem', textAlign: 'center', background: 'var(--background)', color: 'var(--foreground)', minHeight: '100vh' }}>
      <h2 style={{ color: 'red', marginBottom: '1rem' }}>⚠️ Gagal Memuat Detail Berita</h2>
      <p><strong>{errorMsg}</strong></p>
      <button onClick={() => router.back()} style={{ marginTop: '2rem', padding: '0.5rem 1rem', cursor: 'pointer', background: 'var(--primary-green)', color: '#fff', border: 'none', borderRadius: '8px' }}>Kembali ke Beranda</button>
    </div>
  );

  return (
    <div className="detail-page-wrapper">
      <Head>
        <title>{data.title} - Publikasi DLH Sumbar</title>
      </Head>

      <div className="container main-container">
        <button onClick={() => router.back()} className="back-btn">
          ← Kembali
        </button>

        <div className="header-container">
          <span className="category-badge">
            {data.category}
          </span>
          <h1 className="main-title">
            {data.title}
          </h1>
          <div className="meta-info">
            <span>📅 {data.date}</span><span>|</span><span>✍️ {data.author}</span><span>|</span><span>👁️ Dilihat {data.hits} kali</span>
          </div>
        </div>

        {data.image && (
          <div className="image-cover-wrapper">
            <Image src={data.image} alt={data.title} fill style={{ objectFit: 'cover' }} priority />
          </div>
        )}

        <div className="content-card" dangerouslySetInnerHTML={{ __html: data.content }} />
      </div>

      <style jsx global>{`
        .detail-page-wrapper { background-color: var(--background); min-height: 90vh; padding: 4rem 0; transition: background-color 0.3s ease; }
        .main-container { max-width: 900px; margin: 0 auto; padding: 0 2rem; }
        .back-btn { background: none; border: none; color: var(--primary-green); cursor: pointer; font-weight: bold; margin-bottom: 2rem; font-size: 1rem; display: flex; align-items: center; gap: 5px; }
        .header-container { text-align: center; margin-bottom: 3rem; }
        .category-badge { background: var(--primary-green); color: white; padding: 6px 16px; border-radius: 20px; font-size: 0.85rem; font-weight: bold; text-transform: uppercase; }
        .main-title { font-size: 2.5rem; color: var(--heading-color); font-weight: 800; margin-top: 1.5rem; margin-bottom: 1.5rem; line-height: 1.3; }
        .meta-info { display: flex; justify-content: center; gap: 15px; color: var(--text-muted); font-size: 0.9rem; flex-wrap: wrap; }
        
        .image-cover-wrapper { position: relative; width: 100%; height: 450px; border-radius: 16px; overflow: hidden; margin-bottom: 3rem; box-shadow: var(--shadow-md); }
        
        .content-card { background-color: var(--card-bg); color: var(--foreground); padding: 3rem; border-radius: 24px; box-shadow: var(--shadow-md); border: 1px solid var(--card-border); line-height: 1.8; font-size: 1.1rem; overflow: hidden; }
        .content-card h1, .content-card h2, .content-card h3 { color: var(--heading-color); font-weight: 700; margin-top: 1.5rem; }
        .content-card p, .content-card li { color: var(--text-muted); margin-bottom: 1rem; }
        .content-card a { color: var(--primary-green); font-weight: bold; text-decoration: underline; }
        .content-card img { max-width: 100%; height: auto; display: block; margin: 1.5rem auto; border-radius: 12px; box-shadow: var(--shadow-sm); }
        .content-card blockquote { border-left: 4px solid var(--primary-green); background: var(--hover-bg); padding: 1rem 1.5rem; margin: 1.5rem 0; font-style: italic; color: var(--heading-color); border-radius: 0 12px 12px 0; }

        @media (max-width: 768px) {
          .detail-page-wrapper { padding: 2rem 0; }
          .main-container { padding: 0 1rem; }
          .main-title { font-size: 1.6rem; }
          .image-cover-wrapper { height: 250px; margin-bottom: 2rem; border-radius: 12px;}
          .content-card { padding: 1.5rem; border-radius: 16px; font-size: 1rem; }
          .content-card img { margin: 1rem auto; }
        }
      `}</style>
    </div>
  );
}