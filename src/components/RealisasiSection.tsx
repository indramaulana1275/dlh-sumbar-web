import { useEffect, useState } from 'react';
import styles from './RealisasiSection.module.css';

export default function RealisasiSection() {
  const [dataAkumulasi, setDataAkumulasi] = useState<any[]>([]);
  const [dataDLH, setDataDLH] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // LOGIKA TAHUN OTOMATIS
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 6 }, (_, i) => (currentYear + 1 - i).toString());
  const [selectedYear, setSelectedYear] = useState(currentYear.toString());

  useEffect(() => {
    const fetchRealisasi = async () => {
      setLoading(true);
      try {
        // API Simbangda dibiarkan asli (Tidak di-proxy sesuai panduan)
        const API_URL = `https://admin-dashboard.sumbarprov.go.id/api/simbangda/getlistrealisasibelanjaopd/${selectedYear}`; 
        const response = await fetch(API_URL);
        const result = await response.json();

        if (result.result?.status === "success") {
          const rawGrafik = result.result.grafik_akumulasi || [];
          const sortedGrafik = [...rawGrafik].sort((a, b) => parseInt(a.bulan) - parseInt(b.bulan));
          
          setDataAkumulasi(sortedGrafik);

          const listSKPD = result.result.data || [];
          const foundDLH = listSKPD.find((item: any) => item.skpd === "DINAS LINGKUNGAN HIDUP");
          
          if (foundDLH) {
            setDataDLH(foundDLH);
          } else {
            setDataDLH(null);
          }
        } else {
          setDataDLH(null);
          setDataAkumulasi([]);
        }
      } catch (error) {
        console.error("Gagal memuat data Simbangda:", error);
        setDataDLH(null);
        setDataAkumulasi([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchRealisasi();
  }, [selectedYear]);

  const persenRealisasi = dataDLH ? parseFloat(dataDLH.persen_realisasi_keuangan) || 0 : 0;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.pill}>TRANSPARANSI</div>
          
          {/* PERBAIKAN: Menggunakan class titleWrapper agar bisa diatur CSS-nya saat di HP */}
          <div className={styles.titleWrapper}>
            <h2>Realisasi Belanja Tahun</h2>
            
            <select 
              value={selectedYear} 
              onChange={(e) => setSelectedYear(e.target.value)}
              className={styles.selectYear} 
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <p>Tahun Anggaran {selectedYear} - Data SIMBANGDA</p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', fontWeight: 'bold' }}>⏳ Memuat Data {selectedYear}...</div>
        ) : !dataDLH ? (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'white', borderRadius: '12px', border: '1px solid #ddd' }}>
            ❌ Data Tahun {selectedYear} belum tersedia di API Provinsi.
          </div>
        ) : (
          <div className={styles.grid}>
            
            {/* --- KARTU STATISTIK KIRI --- */}
            <div className={styles.statsCard}>
              <div className={styles.statItem}>
                <span>Target Fisik</span>
                <div className={styles.barContainer}>
                  <div className={styles.barFill} style={{ width: `${dataDLH.target_fisik_akumulasi}%`, backgroundColor: '#3b82f6' }}></div>
                </div>
                <strong className={styles.percentText}>{dataDLH.target_fisik_akumulasi}%</strong>
              </div>

              <div className={styles.statItem}>
                <span>Realisasi Fisik</span>
                <div className={styles.barContainer}>
                  <div className={styles.barFill} style={{ width: `${dataDLH.realisasi_fisik_akumulasi}%`, backgroundColor: '#10b981' }}></div>
                </div>
                <strong className={styles.percentText}>{dataDLH.realisasi_fisik_akumulasi}%</strong>
              </div>

              <div className={styles.statItem}>
                <span>Realisasi Keuangan</span>
                <div className={styles.barContainer}>
                  <div className={styles.barFill} style={{ width: `${dataDLH.persen_realisasi_keuangan}%`, backgroundColor: '#f59e0b' }}></div>
                </div>
                <strong className={styles.percentText}>{dataDLH.persen_realisasi_keuangan}%</strong>
              </div>

              <div className={styles.paguBox}>
                 <p>Total Pagu Anggaran:</p>
                 <h3>Rp {Number(dataDLH.pagu).toLocaleString('id-ID')}</h3>
              </div>

              {/* PIE CHART FLAT 2D */}
              <div className={styles.pieChartWrapper}>
                <div 
                  className={styles.pieChart}
                  style={{ '--percent': `${persenRealisasi}%` } as React.CSSProperties}
                >
                  <div className={styles.pieLabelBox}>
                    <span className={styles.piePercent}>{dataDLH.persen_realisasi_keuangan}%</span>
                    <span className={styles.pieText}>REALISASI</span>
                  </div>
                </div>
              </div>

            </div>

            {/* --- TABEL DINAMIS KANAN --- */}
            <div className={styles.tableWrapper}>
              <table className={styles.gridTable}>
                <thead>
                  <tr>
                    <th>BULAN</th>
                    <th>TARGET FISIK</th>
                    <th>REALISASI FISIK</th>
                    <th>DEVIASI</th>
                  </tr>
                </thead>
                <tbody>
                  {dataAkumulasi.length > 0 ? (
                    dataAkumulasi.map((item, idx) => (
                      <tr key={idx}>
                        <td className={styles.boldCell}>Bulan {item.bulan}</td>
                        <td>{item.target_fisik}%</td>
                        <td>{item.realisasi_fisik}%</td>
                        <td className={parseFloat(item.deviasi_fisik) < 0 ? styles.negative : styles.positive}>
                          {item.deviasi_fisik}%
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', padding: '2rem' }}>
                        Belum ada data bulanan untuk tahun ini.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        <div className={styles.footerNote}>
          * Sumber data: Integrated Dashboard Pembangunan (SIMBANGDA) Prov. Sumatera Barat
        </div>
      </div>
    </section>
  );
}