import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import styles from './ThemeToggle.module.css';

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Tunggu sampai komponen dimuat di browser untuk menghindari error hidrasi
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div style={{ width: 54, height: 28 }} />; // Placeholder agar tidak loncat

  const isDark = resolvedTheme === 'dark';

  return (
    <label className={styles.switch} title={isDark ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}>
      <input 
        type="checkbox" 
        checked={isDark}
        onChange={() => setTheme(isDark ? 'light' : 'dark')}
      />
      <span className={styles.slider}>
        {/* Ikon Hiasan di Background Track (Kiri & Kanan) */}
        {/* Ikon Bulan (Muncul saat digeser) */}
        <span className={styles.iconTrack} style={{ opacity: isDark ? 1 : 0.3 }}>🌙</span>
        
        {/* Ikon Matahari */}
        <span className={styles.iconTrack} style={{ opacity: isDark ? 0.3 : 1 }}>☀️</span>
      </span>
    </label>
  );
}