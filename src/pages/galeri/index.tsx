import Head from 'next/head';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const DUMMY_GALLERY = [
  { id: 1, title: "Penanaman Mangrove Bersama Gubernur", date: "12 Feb 2024", img: "/hero1.jpg" },
  { id: 2, title: "Uji Emisi Gratis di Kantor DLH", date: "10 Jan 2024", img: "/hero2.jpg" },
  { id: 3, title: "Rapat Koordinasi Adipura", date: "05 Dec 2023", img: "/hero3.jpg" },
  { id: 4, title: "Kunjungan Laboratorium Lingkungan", date: "22 Nov 2023", img: "/hero1.jpg" },
  { id: 5, title: "Sosialisasi Bank Sampah", date: "15 Oct 2023", img: "/hero2.jpg" },
  { id: 6, title: "Verifikasi Lapangan PROPER", date: "01 Sep 2023", img: "/hero3.jpg" },
];

export default function GaleriPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  if (loading) return (
    <div style={{ padding: '5rem', textAlign: 'center', background: 'var(--background)', color: 'var(--foreground)', minHeight: '100vh' }}>
      Loading Galeri...
    </div>
  );

  return (
    <div className="galeri-wrapper">
      <Head>
        <title>Galeri Kegiatan - DLH Prov. Sumbar</title>
      </Head>

      <style dangerouslySetInnerHTML={{__html: `
        [data-theme='dark'] .galeri-wrapper h1,
        [data-theme='dark'] .galeri-wrapper p,
        [data-theme='dark'] .galeri-wrapper h3 { color: #f1f5f9 !important; }
        [data-theme='dark'] .gallery-card { background-color: #1e293b !important; border-color: #334155 !important; box-shadow: 0 4px 6px rgba(0,0,0,0.5) !important; }
      `}} />

      <div className="container main-container">
        <div className="header-container">
          <span className="category-badge">DOKUMENTASI</span>
          <h1 className="main-title">Galeri Kegiatan</h1>
          <p className="subtitle">
            Kumpulan dokumentasi kegiatan Dinas Lingkungan Hidup Provinsi Sumatera Barat dalam menjaga kelestarian lingkungan.
          </p>
        </div>

        <div className="gallery-grid">
          {DUMMY_GALLERY.map((item) => (
            <div key={item.id} className="gallery-card">
              <div className="image-wrapper">
                <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover' }} className="zoom-image"/>
                <div className="overlay">
                  <span className="date-badge">📅 {item.date}</span>
                </div>
              </div>
              <div className="card-content">
                <h3 className="card-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .galeri-wrapper { background-color: var(--background); min-height: 100vh; padding: 4rem 0; transition: background-color 0.3s ease; }
        .main-container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
        
        .header-container { text-align: center; margin-bottom: 3rem; }
        .category-badge { background: #d946ef; color: white; padding: 6px 16px; border-radius: 20px; font-size: 0.85rem; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; }
        .main-title { font-size: 2.5rem; color: #1e293b; font-weight: 800; margin-top: 1rem; margin-bottom: 1rem; }
        .subtitle { color: #475569; max-width: 600px; margin: 0 auto; line-height: 1.6;}

        .gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; }
        .gallery-card { background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; transition: all 0.3s ease; cursor: pointer; }
        .gallery-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); border-color: #d946ef; }

        .image-wrapper { position: relative; width: 100%; height: 220px; overflow: hidden; }
        .gallery-card:hover :global(.zoom-image) { transform: scale(1.1); transition: transform 0.5s ease; }

        .overlay { position: absolute; bottom: 10px; left: 10px; z-index: 10; }
        .date-badge { background: rgba(0, 0, 0, 0.6); color: white; padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 600; backdrop-filter: blur(4px); }

        .card-content { padding: 1.5rem; }
        .card-title { font-size: 1.1rem; font-weight: 700; color: #1e293b; margin: 0; line-height: 1.4; }

        /* =========================================
           RESPONSIVE MOBILE (GALERI)
        ========================================= */
        @media (max-width: 768px) {
          .galeri-wrapper { padding: 3rem 0; }
          .main-container { padding: 0 1rem; }
          .main-title { font-size: 1.8rem; }
          .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.5rem; }
          .image-wrapper { height: 180px; }
          .card-content { padding: 1rem; }
        }
      `}</style>
    </div>
  );
}