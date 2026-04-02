import Link from 'next/link';
import styles from './QuickLinks.module.css';

export default function QuickLinks() {
  const links = [
    { icon: "📄", label: "DIKPLH", href: "/category/pengumuman" },
    { icon: "⚖️", label: "Peraturan", href: "/category/pengumuman" },
    { icon: "💧", label: "Kualitas Air", href: "/category/berita" },
    { icon: "💰", label: "Keuangan", href: "#" },
    { icon: "🔍", label: "Kajian", href: "#" },
    { icon: "🏭", label: "Emisi", href: "#" },
  ];

  return (
    <section className={styles.wrapper}>
      {/* Container menjaga agar panel lurus dengan Navbar */}
      <div className="container"> 
        <div className={styles.panel}>
          
          <div className={styles.header}>
            <h3>Akses Cepat Data</h3>
            <div className={styles.divider}></div>
          </div>

          <div className={styles.grid}>
            {links.map((item, idx) => (
              <Link key={idx} href={item.href} className={styles.item}>
                <div className={styles.iconBox}>
                  {item.icon}
                </div>
                <span className={styles.label}>{item.label}</span>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}