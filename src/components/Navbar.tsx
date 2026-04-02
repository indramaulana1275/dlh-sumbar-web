import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image'; 
import { useRouter } from 'next/router';
import styles from './Navbar.module.css';
import ThemeToggle from './ThemeToggle';
import SearchModal from './SearchModal';

const MENU_DATA = [
  { label: "Beranda", href: "/" },
  { 
    label: "Profil", 
    href: "#", 
    submenu: [
      { label: "Profil", icon: "🏢", href: "/profil/profil" },
      { label: "Visi & Misi", icon: "🎯", href: "/profil/visi-misi" },
      { label: "Struktur Organisasi", icon: "👥", href: "/profil/struktur-organisasi" },
      { label: "Tupoksi", icon: "📋", href: "/profil/tupoksi" }
    ]
  },
  { 
    label: "PPID", 
    href: "#",
    submenu: [
      { label: "Profil PPID", icon: "🏢", href: "/ppid/profil-ppid" },
      { label: "Visi Misi PPID", icon: "🎯", href: "/ppid/visi-misi-ppid" },
      { label: "Tugas Fungsi", icon: "⚙️", href: "/ppid/tugas-fungsi" },
      { label: "Maklumat Pelayanan PPID", icon: "🤝", href: "/publikasi/detail/maklumat-pelayanan-ppid" },
      { label: "Informasi Berkala", icon: "📅", href: "/ppid/informasi-berkala" },
      { label: "Informasi Serta Merta", icon: "⚡", href: "/ppid/informasi-serta-merta" },
      { label: "Informasi Setiap Saat", icon: "🕒", href: "/ppid/informasi-setiap-saat" },
      { label: "Informasi Dikecualikan", icon: "🚫", href: "/ppid/informasi-dikecualikan" }
    ]
  },
  { 
    label: "Publikasi", 
    href: "#",
    submenu: [
      { label: "Berita", icon: "📰", href: "/publikasi/berita" },
      { label: "Pengumuman", icon: "📢", href: "/publikasi/pengumuman" },
      { label: "Agenda", icon: "📅", href: "/publikasi/agenda" },
      { label: "Unduh Data", icon: "📥", href: "/publikasi/unduh-data" },
      { label: "Infografis", icon: "📊", href: "/publikasi/infografis" },
      { label: "Laporan Kinerja", icon: "📄", href: "/publikasi/laporan-kinerja-instansi-pemerintah" },
      { label: "Perjanjian Kinerja", icon: "🤝", href: "/publikasi/perjanjian-kinerja" },
      { label: "SOP", icon: "📋", href: "/publikasi/sop" },
      { label: "Galeri Foto", icon: "📷", href: "/publikasi/galeri-foto" },
      { label: "Video", icon: "🎥", href: "/publikasi/video" }
    ]
  },
  { 
    label: "Layanan", 
    href: "#",
    submenu: [
      { label: "Persetujuan Lingkungan", icon: "🍃", href: "/publikasi/detail/persetujuan-lingkungan-(amdal-uklupl-sppl-delh-dplh)" },
      { label: "Persetujuan Teknis (LB3)", icon: "☣️", href: "/publikasi/detail/persetujuan-teknis-(lb3-air-limbah-emisi)-dan-slo" },
      { label: "Persetujuan Teknis (Air Limbah)", icon: "💧", href: "/publikasi/detail/persetujuan-teknis-(lb3-air-limbah-emisi)-dan-slo" },
      { label: "Persetujuan Teknis (Emisi & SLO)", icon: "💨", href: "/publikasi/detail/persetujuan-teknis-(lb3-air-limbah-emisi)-dan-slo" },
      { label: "Persetujuan / Validasi KLHS", icon: "✅", href: "/publikasi/detail/persetujuan-validasi-klhs" },
      { label: "Verifikasi RPPLH", icon: "🔍", href: "/publikasi/detail/verifikasi-rpplh" },
      { label: "Laboratorium Lingkungan", icon: "🧪", href: "/publikasi/detail/laboratorium-lingkungan" },
      { label: "Pemusnahan Limbah B3 Medis", icon: "🔥", href: "/publikasi/detail/pemusnahan-limbah-lb3-medis-(insenerator)" },
      { label: "TPA Sampah Regional", icon: "🗑️", href: "/publikasi/detail/tpa-sampah-regional" },
      { label: "Pelayanan Informasi Publik", icon: "ℹ️", href: "/publikasi/detail/pelayanan-informasi-publik" },
      { label: "Standar Pelayanan", icon: "⭐", href: "/publikasi/detail/standar-pelayanan" },
      { label: "Maklumat Layanan", icon: "🤝", href: "/publikasi/detail/maklumat-pelayanan" },
      { label: "Pengaduan", icon: "☎️", href: "/publikasi/detail/pengaduan" },
      { label: "Permohonan Informasi", icon: "📩", href: "/publikasi/detail/permohonan-informasi" }
    ]
  },
  { label: "Kontak", href: "/kontak" }
];

export default function Navbar() {
  const router = useRouter();
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (router.pathname.includes('/login') || router.pathname.includes('/dashboard')) return null;
  if (!mounted) return null;

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
        <div className="container"> 
          <div className={styles.navbarContent}>
            
            <Link href="/" className={styles.logo}>
              <div className={styles.logoWrapper}>
                 <Image 
                   src="/Logo Sumbar.png" 
                   alt="Logo Pemprov Sumbar"
                   width={45} 
                   height={55}
                   className={styles.logoImage}
                   priority
                 />
              </div>
              <div className={styles.logoText}>
                <h1>DINAS LINGKUNGAN HIDUP</h1>
                <span>PROVINSI SUMATERA BARAT</span>
              </div>
            </Link>

            <nav className={styles.navLinks}>
              {MENU_DATA.map((menu, idx) => (
                <div 
                  key={idx} 
                  className={styles.navItem}
                  onMouseEnter={() => menu.submenu && setHoveredMenu(menu.label)}
                  onMouseLeave={() => setHoveredMenu(null)}
                >
                  <Link href={menu.href} className={`${styles.navLink} ${router.pathname === menu.href ? styles.active : ''}`}>
                    <span className={styles.linkText}>{menu.label}</span>
                    {menu.submenu && <span className={styles.arrow}>▾</span>}
                  </Link>

                  {menu.submenu && (
                    <div className={`${styles.megaMenu} ${hoveredMenu === menu.label ? styles.show : ''}`}>
                      <div className={styles.megaGrid}>
                        {menu.submenu.map((sub, subIdx) => (
                          <Link key={subIdx} href={sub.href} className={styles.megaCard}>
                            <div className={styles.megaIcon}>{sub.icon}</div>
                            <span className={styles.megaLabel}>{sub.label}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className={styles.rightActions}>
              <button 
                className={styles.searchBox} 
                onClick={() => setIsSearchOpen(true)}
                title="Cari (Ctrl + K)"
              >
                <span className={styles.searchText}>Pencarian...</span>
                <span className={styles.searchIcon}>🔍</span>
              </button>

              <ThemeToggle />

              <button 
                className={styles.hamburger} 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                ☰
              </button>
            </div>

          </div>
        </div>

        {mobileMenuOpen && (
          <div className={styles.mobileMenu}>
            {MENU_DATA.map((menu, idx) => (
               <div key={idx} className={styles.mobileMenuItem}>
                 <Link href={menu.href} onClick={() => setMobileMenuOpen(false)} className={styles.mobileLink}>
                   {menu.label}
                 </Link>
                 {menu.submenu && (
                    <div className={styles.mobileSubmenu}>
                      {menu.submenu.map((sub, sIdx) => (
                        <Link key={sIdx} href={sub.href} onClick={() => setMobileMenuOpen(false)} className={styles.mobileSubCard}>
                          <span className={styles.mobileSubIcon}>{sub.icon}</span> {sub.label}
                        </Link>
                      ))}
                    </div>
                 )}
               </div>
            ))}
          </div>
        )}
      </header>

      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
    </>
  );
}