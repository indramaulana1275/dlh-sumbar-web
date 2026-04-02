import { useRouter } from 'next/router';
import styles from './FloatingButton.module.css';

export default function FloatingButton() {
  const router = useRouter();

  // Sembunyikan di halaman admin
  if (router.pathname.includes("/dashboard") || router.pathname.includes("/login")) {
    return null;
  }

  return (
    <a 
      href="https://www.lapor.go.id/" // Link sudah diganti ke portal resmi LAPOR!
      target="_blank" 
      rel="noopener noreferrer"
      className={styles.floatBtn}
      title="Portal Pengaduan SP4N-LAPOR!" // Tulisan hover diperbarui
    >
      <div className={styles.icon}>
        {/* Ikon Chat Bubble SVG (Tetap sama) */}
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      </div>
      <span className={styles.text}>Lapor!</span>
    </a>
  );
}