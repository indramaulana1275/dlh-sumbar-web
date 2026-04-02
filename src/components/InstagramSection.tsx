import Script from 'next/script';
import styles from './InstagramSection.module.css';

export default function InstagramSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        {/* HEADER SECTION WEB */}
        <div className={styles.sectionHeader}>
          <h2>Galeri Instagram</h2>
          <p>Ikuti aktivitas terbaru kami langsung dari Instagram resmi</p>
        </div>

        {/* BINGKAI UTAMA INSTAGRAM */}
        <div className={styles.igContainer} style={{ padding: '0', overflow: 'hidden' }}>
          
          {/* --- BAGIAN WIDGET ELFSIGHT --- */}
          {/* Profil, Sorotan, dan Feed foto sekarang SEPENUHNYA ditangani oleh Elfsight */}
          <div className={styles.widgetWrapper} style={{ margin: '0' }}>
            <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
            <div className="elfsight-app-d044d4b7-6b9a-4491-ab0d-ff14dd6f9cdb" data-elfsight-app-lazy></div>
          </div>

        </div>
      </div>
    </section>
  );
}