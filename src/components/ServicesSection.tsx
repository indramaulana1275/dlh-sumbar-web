import Link from 'next/link';
import styles from './ServicesSection.module.css';

// DAFTAR 14 LAYANAN BERDASARKAN URL YANG MAS INDRA BERIKAN
const serviceList = [
  { judul: "Persetujuan Lingkungan", icon: "🍃", slug: "persetujuan-lingkungan-(amdal-uklupl-sppl-delh-dplh)" },
  { judul: "Pertek (LB3)", icon: "☣️", slug: "persetujuan-teknis-(lb3-air-limbah-emisi)-dan-slo" },
  { judul: "Pertek (Air Limbah)", icon: "💧", slug: "persetujuan-teknis-(lb3-air-limbah-emisi)-dan-slo" },
  { judul: "Pertek (Emisi & SLO)", icon: "💨", slug: "persetujuan-teknis-(lb3-air-limbah-emisi)-dan-slo" },
  { judul: "Validasi KLHS", icon: "✅", slug: "persetujuan-validasi-klhs" },
  { judul: "Verifikasi RPPLH", icon: "🔍", slug: "verifikasi-rpplh" },
  { judul: "Laboratorium Lingkungan", icon: "🔬", slug: "laboratorium-lingkungan" },
  { judul: "Limbah B3 Medis", icon: "🔥", slug: "pemusnahan-limbah-lb3-medis-(insenerator)" },
  { judul: "TPA Sampah Regional", icon: "🚛", slug: "tpa-sampah-regional" },
  { judul: "Informasi Publik", icon: "ℹ️", slug: "pelayanan-informasi-publik" },
  { judul: "Standar Pelayanan", icon: "📜", slug: "standar-pelayanan" },
  { judul: "Maklumat Pelayanan", icon: "🤝", slug: "maklumat-pelayanan" },
  { judul: "Pengaduan", icon: "📞", slug: "pengaduan" },
  { judul: "Permohonan Informasi", icon: "📩", slug: "permohonan-informasi" },
];

const listLeft = serviceList.slice(0, 7);
const listRight = serviceList.slice(7, 14);

export default function ServicesSection() {
  return (
    <section className={styles.section}>
      
      {/* 1. ATMOSPHERIC MIST LOBBY (NUANSA LINGKUNGAN NGERI) */}
      <div className={styles.mistOverlay}></div>
      <div className={`${styles.mistLayer} ${styles.mistTop}`}></div>
      <div className={`${styles.mistLayer} ${styles.mistBottom}`}></div>

      {/* 2. BIO-LUMINESCENT PARTICLES */}
      <div className={styles.particles}>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* HEADER DENGAN JUDUL SHIMMER */}
        <div className={styles.header}>
          <h2 className={styles.title}>Layanan Publik</h2>
          <p className={styles.subtitle}>
            Mengintegrasikan teknologi biometrik lingkungan dan kecerdasan ekologis untuk pelayanan yang presisi, transparan, dan berkelanjutan.
          </p>
        </div>

        {/* --- DESKTOP: DUAL BIO-DIGITAL HUB --- */}
        <div className={styles.dualHubContainer}>
          
          {/* =========================================
             SYSTEM 1 (KIRI) - THE ROOT NETWORK
             ========================================= */}
          <div className={`${styles.hubWrapper} ${styles.leftSystem}`}>
            
            {/* 3. SVG BIO-DIGITAL ROOT NETWORK (Jaringan Akar Elektromagnetik) */}
            <svg className={styles.rootNetwork} viewBox="0 0 500 500">
              <defs>
                <filter id="glowLeft">
                  <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              {/* Pola akar melingkar rumput */}
              <circle cx="250" cy="250" r="180" className={styles.rootOrbitLine} filter="url(#glowLeft)" />
              {listLeft.map((_, index) => {
                const angle = (index / listLeft.length) * (2 * Math.PI) - (Math.PI / 2);
                const x2 = 250 + 180 * Math.cos(angle);
                const y2 = 250 + 180 * Math.sin(angle);
                return (
                  <line 
                    key={`line-l-${index}`} 
                    x1="250" y1="250" x2={x2} y2={y2} 
                    className={styles.rootConnector} 
                    filter="url(#glowLeft)"
                  />
                );
              })}
            </svg>

            <div className={styles.centerHub}>
              <div className={styles.hubContent}>
                <img src="/Logo Sumbar.png" alt="Logo" className={styles.hubLogo} />
              </div>
              {/* 4. INTI PLASMA ORGANIK BERPUTAR */}
              <div className={styles.organicPlasma}></div>
              <div className={styles.glowEffect}></div>
              <div className={styles.pulseRing}></div>
            </div>

            <div className={`${styles.orbitContainer} ${styles.rotateCW}`}>
              {listLeft.map((service, index) => {
                const angle = (index / listLeft.length) * 360;
                return (
                  <div 
                    key={`left-${index}`} 
                    className={styles.orbitItem}
                    style={{ '--angle': `${angle}deg` } as any}
                  >
                    <div className={`${styles.counterRotate} ${styles.rotateCCW}`}>
                      <Link href={`/publikasi/detail/${service.slug}`} className={`${styles.node} ${styles.bioNode}`}>
                        <span className={styles.icon}>{service.icon}</span>
                        <div className={styles.nodeTooltip}>{service.judul}</div>
                        {/* Efek bio-luminescent saat aktif */}
                        <div className={styles.bioGlow}></div>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* =========================================
             SYSTEM 2 (KANAN) - THE ROOT NETWORK REVERSE
             ========================================= */}
          <div className={`${styles.hubWrapper} ${styles.rightSystem}`}>
            
            {/* SVG BIO-DIGITAL ROOT NETWORK (MUNDUR) */}
            <svg className={styles.rootNetwork} viewBox="0 0 500 500">
              <defs>
                <filter id="glowRight">
                  <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <circle cx="250" cy="250" r="180" className={styles.rootOrbitLine} filter="url(#glowRight)" />
              {listRight.map((_, index) => {
                const angle = (index / listRight.length) * (2 * Math.PI) - (Math.PI / 2);
                const x2 = 250 + 180 * Math.cos(angle);
                const y2 = 250 + 180 * Math.sin(angle);
                return (
                  <line 
                    key={`line-r-${index}`} 
                    x1="250" y1="250" x2={x2} y2={y2} 
                    className={styles.rootConnector} 
                    filter="url(#glowRight)"
                  />
                );
              })}
            </svg>

            <div className={styles.centerHub}>
              <div className={styles.hubContent}>
                <img src="/Logo Sumbar.png" alt="Logo" className={styles.hubLogo} />
              </div>
              {/* INTI PLASMA ORGANIK BERPUTAR */}
              <div className={styles.organicPlasma}></div>
              <div className={styles.glowEffect}></div>
              <div className={styles.pulseRing}></div>
            </div>

            <div className={`${styles.orbitContainer} ${styles.rotateCCW}`}>
              {listRight.map((service, index) => {
                const angle = (index / listRight.length) * 360;
                return (
                  <div 
                    key={`right-${index}`} 
                    className={styles.orbitItem}
                    style={{ '--angle': `${angle}deg` } as any}
                  >
                    <div className={`${styles.counterRotate} ${styles.rotateCW}`}>
                      <Link href={`/publikasi/detail/${service.slug}`} className={`${styles.node} ${styles.bioNode}`}>
                        <span className={styles.icon}>{service.icon}</span>
                        <div className={styles.nodeTooltip}>{service.judul}</div>
                        <div className={styles.bioGlow}></div>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* MOBILE GRID (TETAP SAMA AGAR RINGAN) */}
        <div className={styles.mobileGrid}>
           {serviceList.map((service, index) => (
             <Link href={`/publikasi/detail/${service.slug}`} key={index} className={styles.mobileCard}>
               <span className={styles.mobileIcon}>{service.icon}</span>
               <h4 className={styles.mobileText}>{service.judul}</h4>
             </Link>
           ))}
        </div>

      </div>

      {/* WAVE DIVIDER DENGAN WARNA BAGUS */}
      <div className={styles.waveDivider}>
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className={styles.shapeFill}></path>
        </svg>
      </div>
    </section>
  );
}