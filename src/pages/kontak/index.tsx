import Head from 'next/head';

export default function KontakPage() {
  return (
    <div className="kontak-wrapper">
      <Head>
        <title>Kontak Kami - Dinas Lingkungan Hidup Provinsi Sumatera Barat</title>
      </Head>

      <div className="container main-container">
        
        <div className="header-container">
          <span className="category-badge">HUBUNGI KAMI</span>
          <h1 className="main-title">Layanan Pengaduan & Informasi</h1>
          <p className="subtitle">
            Kami siap melayani pertanyaan, saran, atau laporan terkait lingkungan hidup melalui kanal komunikasi resmi kami di bawah ini.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* BAGIAN KIRI */}
          <div className="info-column">
            <div className="info-card">
              <div className="icon-box">📍</div>
              <div>
                <h3 className="info-title">Alamat Kantor</h3>
                <p className="info-desc">
                  Jl. Khatib Sulaiman No. 22, Lolong Belanti,<br/>
                  Kec. Padang Utara, Kota Padang,<br/>
                  Sumatera Barat 25135
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="icon-box">📧</div>
              <div>
                <h3 className="info-title">Email Resmi</h3>
                <p className="info-desc highlight-green">dlh@sumbarprov.go.id</p>
              </div>
            </div>

            <div className="info-card">
              <div className="icon-box">☎️</div>
              <div>
                <h3 className="info-title">Telepon / Fax</h3>
                <p className="info-desc big-number">(0751) 7055231</p>
                <p className="info-desc small-note">Senin - Jumat (08:00 - 16:00 WIB)</p>
              </div>
            </div>
          </div>

          {/* BAGIAN KANAN: PETA */}
          <div className="map-column">
            <div className="map-wrapper">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.3134604593453!2d100.3601553748232!3d-0.9115277990797179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b8cf616f7317%3A0x6730704771457850!2sDinas%20Lingkungan%20Hidup%20Provinsi%20Sumatera%20Barat!5e0!3m2!1sid!2sid!4v1709999999999!5m2!1sid!2sid"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <a href="https://maps.app.goo.gl/wS78n7UjGnd3fC97A" target="_blank" rel="noopener noreferrer" className="map-link">
              Buka di Google Maps ↗
            </a>
          </div>

        </div>
      </div>

      <style jsx>{`
        .kontak-wrapper { background-color: var(--background); min-height: 100vh; padding: 4rem 0; transition: background-color 0.3s ease; }
        .main-container { max-width: 1100px; margin: 0 auto; padding: 0 2rem; }
        
        .header-container { text-align: center; margin-bottom: 4rem; }
        .category-badge { background: #16a34a; color: white; padding: 6px 18px; border-radius: 20px; font-size: 0.8rem; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; }
        .main-title { font-size: 2.5rem; color: var(--heading-color); font-weight: 800; margin-top: 1.5rem; margin-bottom: 1rem; }
        .subtitle { color: var(--text-muted); max-width: 600px; margin: 0 auto; line-height: 1.6; }

        .contact-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 3rem; align-items: start; }
        .info-column { display: flex; flex-direction: column; gap: 1.5rem; }

        .info-card { display: flex; align-items: flex-start; gap: 20px; background-color: var(--card-bg, #ffffff); padding: 1.8rem; border-radius: 20px; border: 1px solid var(--card-border, #e2e8f0); box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); transition: all 0.3s ease; }
        .info-card:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); border-color: #16a34a; }

        .icon-box { font-size: 1.6rem; background: rgba(22, 163, 74, 0.1); width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; border-radius: 14px; flex-shrink: 0; }
        
        .info-title { font-size: 1.2rem; font-weight: 700; color: var(--heading-color, #1e293b); margin: 0 0 0.6rem 0; }
        .info-desc { color: var(--text-muted, #64748b); line-height: 1.6; margin: 0; font-size: 0.95rem; }
        
        .highlight-green { font-weight: 600; color: #16a34a; }
        .big-number { font-weight: 600; color: var(--heading-color); font-size: 1.1rem; }
        .small-note { font-size: 0.85rem; margin-top: 4px; }

        .map-column { display: flex; flex-direction: column; gap: 1rem; }
        .map-wrapper { width: 100%; height: 480px; border-radius: 24px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); border: 1px solid var(--card-border, #e2e8f0); }
        .map-link { align-self: flex-end; color: #16a34a; text-decoration: none; font-weight: 700; font-size: 0.9rem; transition: 0.2s; }
        .map-link:hover { text-decoration: underline; color: #15803d; }

        /* =========================================
           RESPONSIVE MOBILE (KONTAK)
        ========================================= */
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .map-wrapper { height: 350px; }
        }
        @media (max-width: 768px) {
          .kontak-wrapper { padding: 3rem 0; }
          .main-container { padding: 0 1rem; }
          .header-container { margin-bottom: 2rem; }
          .main-title { font-size: 1.8rem; }
          .info-card { padding: 1.2rem; flex-direction: column; align-items: center; text-align: center; gap: 10px;}
          .map-wrapper { height: 250px; border-radius: 16px; }
          .map-link { align-self: center; }
        }
      `}</style>
    </div>
  );
}