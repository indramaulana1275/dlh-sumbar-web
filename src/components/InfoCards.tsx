import Link from 'next/link';
import styles from './InfoCards.module.css';

export default function InfoCards() {
  const cards = [
    { title: "Layanan Pengaduan", desc: "Laporkan pencemaran atau kerusakan lingkungan.", icon: "📢", link: "/kontak" },
    { title: "Perizinan Lingkungan", desc: "Informasi dan pengajuan izin AMDAL, UKL-UPL.", icon: "📄", link: "/category/pengumuman" },
    { title: "Data Kualitas Udara", desc: "Pantau indeks standar pencemar udara (ISPU).", icon: "☁️", link: "/category/berita" },
    { title: "Laboratorium", desc: "Jasa pengujian sampel air, udara, dan tanah.", icon: "🧪", link: "/category/pengumuman" }
  ];

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Layanan Utama</h2>
      <div className={styles.divider}></div>
      <div className={styles.grid}>
        {cards.map((card, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.iconCircle}>{card.icon}</div>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardDesc}>{card.desc}</p>
            <Link href={card.link} className={styles.link}>Selengkapnya &rarr;</Link>
          </div>
        ))}
      </div>
    </section>
  );
}