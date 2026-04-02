// Lokasi: src/components/SearchModal.tsx
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import styles from './SearchModal.module.css';

// DATA SARAN PENCARIAN (Bukan data utama, hanya rekomendasi cepat)
const SUGGESTION_DATA = [
  { id: 1, title: "Layanan Pengaduan Lingkungan", category: "Layanan", desc: "Laporkan pencemaran lingkungan secara online.", url: "/publikasi/detail/pengaduan" },
  { id: 2, title: "Izin AMDAL & UKL-UPL", category: "Layanan", desc: "Panduan pengurusan izin lingkungan hidup.", url: "/publikasi/detail/persetujuan-lingkungan-(amdal-uklupl-sppl-delh-dplh)" },
  { id: 3, title: "Gotong Royong Sungai Batang Arau", category: "Berita", desc: "Kegiatan bersih-bersih sungai bersama warga.", url: "/publikasi/berita" },
  { id: 4, title: "Visi & Misi Dinas", category: "Profil", desc: "Mengenal visi misi DLH Sumatera Barat.", url: "/profil/visi-misi" },
  { id: 5, title: "Laboratorium Lingkungan", category: "Layanan", desc: "Jasa pengujian sampel air dan udara.", url: "/publikasi/detail/laboratorium-lingkungan" },
  { id: 6, title: "Struktur Organisasi", category: "Profil", desc: "Susunan pejabat Dinas Lingkungan Hidup.", url: "/profil/struktur-organisasi" },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter(); // Router untuk memindahkan halaman

  // Focus ke input saat modal terbuka
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Reset query saat ditutup
  useEffect(() => {
    if (!isOpen) setQuery("");
  }, [isOpen]);

  // Cegah scroll body saat modal terbuka
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isOpen]);

  // ==========================================
  // PERBAIKAN: FUNGSI TEKAN ENTER UNTUK MENCARI
  // ==========================================
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && query.trim() !== '') {
      e.preventDefault();
      onClose(); // Tutup modal
      router.push(`/pencarian?q=${encodeURIComponent(query)}`); // Pindah ke halaman pencarian
    }
  };

  if (!isOpen) return null;

  // LOGIKA FILTER SARAN PENCARIAN
  const filteredData = SUGGESTION_DATA.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.desc.toLowerCase().includes(query.toLowerCase())
  );

  // Helper untuk warna badge
  const getBadgeClass = (cat: string) => {
    if (cat === 'Berita') return styles['cat-berita'];
    if (cat === 'Layanan') return styles['cat-layanan'];
    if (cat === 'Data') return styles['cat-data'];
    return styles['cat-profil'];
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      {/* Stop Propagation agar klik di kotak tidak menutup modal */}
      <div className={styles.modalContainer} onClick={(e) => e.stopPropagation()}>
        
        {/* Header Input */}
        <div className={styles.inputWrapper}>
          <span className={styles.searchIcon}>🔍</span>
          <input 
            ref={inputRef}
            type="text" 
            className={styles.searchInput}
            placeholder="Ketik lalu tekan Enter untuk mencari..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown} // Menambahkan event tombol Enter
          />
          <button className={styles.closeButton} onClick={onClose}>ESC</button>
        </div>

        {/* Hasil Pencarian */}
        <div className={styles.resultsList}>
          {query.length === 0 ? (
            <div className={styles.noResult}>
              <p>Mulai ketik untuk mencari di seluruh website...</p>
            </div>
          ) : filteredData.length > 0 ? (
            <>
              {/* Tampilkan Saran Langsung Jika Ada Cocok di Sistem Statis */}
              <div style={{ padding: '0 1rem', fontSize: '0.85rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 'bold' }}>Saran Cepat:</div>
              {filteredData.map((item) => (
                <a key={item.id} href={item.url} className={styles.resultItem} onClick={onClose}>
                  <div className={styles.itemContent}>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                  <span className={`${styles.categoryBadge} ${getBadgeClass(item.category)}`}>
                    {item.category}
                  </span>
                </a>
              ))}
              
              {/* Tombol Utama untuk Mencari ke Database Server */}
              <button 
                onClick={() => {
                  onClose();
                  router.push(`/pencarian?q=${encodeURIComponent(query)}`);
                }}
                style={{
                  width: '100%', padding: '15px', marginTop: '10px', background: '#f0fdf4', color: '#16a34a', border: '1px dashed #16a34a', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', transition: '0.2s'
                }}
              >
                Cari "{query}" di seluruh website &rarr;
              </button>
            </>
          ) : (
            <div className={styles.noResult}>
              <p>Saran cepat tidak ditemukan.</p>
              <button 
                onClick={() => {
                  onClose();
                  router.push(`/pencarian?q=${encodeURIComponent(query)}`);
                }}
                style={{
                  marginTop: '15px', padding: '12px 24px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
                }}
              >
                Cari "{query}" di seluruh website
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}