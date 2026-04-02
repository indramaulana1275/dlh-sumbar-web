import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          
          {/* KOLOM 1: TENTANG & SOSIAL MEDIA */}
          <div className={styles.column}>
            <div className={styles.logoArea}>
              <Image src="/Logo Sumbar.png" alt="Logo" width={45} height={55} />
              <div className={styles.logoText}>
                <h3 className={styles.logoTitle}>DINAS LINGKUNGAN HIDUP</h3>
                <span className={styles.logoSub}>PROVINSI SUMATERA BARAT</span>
              </div>
            </div>
            <p className={styles.description}>
              Mewujudkan kualitas lingkungan hidup yang baik dan sehat bagi masyarakat Sumatera Barat melalui pengelolaan yang transparan dan akuntabel.
            </p>
            
            {/* PERBAIKAN: Tombol TW (Twitter) dihapus, menyisakan 3 sosmed yang aktif dengan link yang benar */}
            <div className={styles.socials}>
              <Link href="https://www.facebook.com/p/Dlh-Sumbar-100077973940996/" target="_blank" className={styles.socialIcon} title="Facebook">FB</Link>
              <Link href="https://www.instagram.com/dlh_sumbar?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" className={styles.socialIcon} title="Instagram">IG</Link>
              <Link href="http://www.youtube.com/@dinaslingkunganhidupprovsumbar" target="_blank" className={styles.socialIcon} title="YouTube">YT</Link>
            </div>
          </div>

          {/* KOLOM 2: TAUTAN SITUS */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Tautan Cepat</h4>
            <ul className={styles.links}>
              <li><Link href="/profil/visi-misi">Profil & Visi Misi</Link></li>
              <li><Link href="/publikasi/berita">Berita Terbaru</Link></li>
              <li><Link href="/publikasi/pengumuman">Pengumuman</Link></li>
              <li><Link href="/publikasi/agenda">Agenda Kegiatan</Link></li>
              <li><Link href="/publikasi/video">Galeri Video</Link></li>
              <li><Link href="/publikasi/detail/maklumat-pelayanan-ppid">PPID Utama</Link></li>
            </ul>
          </div>

          {/* KOLOM 3: HUBUNGI KAMI */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Hubungi Kami</h4>
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <span className={styles.icon}>📍</span>
                <p>Jl. Khatib Sulaiman No. 22, Padang, Sumatera Barat</p>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.icon}>📞</span>
                <p>(0751) 7055231</p>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.icon}>✉️</span>
                <p>dlh@sumbarprov.go.id</p>
              </div>
            </div>
            <div className={styles.opHours}>
              <strong>Jam Operasional:</strong>
              <p>Senin - Jumat: 08.00 - 16.00 WIB</p>
            </div>
          </div>

          {/* KOLOM 4: LOKASI KANTOR (PETA GOOGLE ASLI) */}
          <div className={styles.column}>
            <h4 className={styles.columnTitle}>Lokasi Kantor</h4>
            <div className={styles.mapWrapper}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.3102379165684!2d100.3606771!3d-0.9143977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2fd4b9286f9f303f%3A0x7d6a782806544026!2sDinas%20Lingkungan%20Hidup%20Sumatera%20Barat!5e0!3m2!1sid!2sid!4v1710135000000!5m2!1sid!2sid"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
              ></iframe>
            </div>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className={styles.bottomBar}>
          <div className={styles.bottomContent}>
            {/* PERUBAHAN: Teks Copyright disesuaikan ke Diskominfotik */}
            <p>© {currentYear} Dinas Komunikasi, Informatika dan Statistik Provinsi Sumatera Barat. All Rights Reserved.</p>
            <div className={styles.bottomLinks}>
              <Link href="#">Kebijakan Privasi</Link>
              <Link href="#">Syarat & Ketentuan</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}