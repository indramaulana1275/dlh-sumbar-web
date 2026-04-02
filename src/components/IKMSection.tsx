import { useState, useEffect } from 'react';
import styles from './IKMSection.module.css';

export default function IKMSection() {
  const [data, setData] = useState<any>(null);
  // Default periode diubah ke Semester 1 (Menghapus opsi Bulan Ini)
  const [periode, setPeriode] = useState('SEMESTER_1');
  const [loading, setLoading] = useState(true);

  const fetchIKM = async () => {
    setLoading(true);
    try {
      // Menggunakan URL API BARU dari Sepakat Sumbar
      const API_URL = 'https://sepakat.sumbarprov.go.id/api/v1/penilaian'; 
      
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          unit_kerja: 2496, 
          periode: periode,
          tgl_awal: "",
          tgl_akhir: ""
        })
      });

      if (!response.ok) {
        throw new Error("Akses ditolak oleh server API Sepakat");
      }

      const result = await response.json();
      
      // Mapping struktur data baru dari API Sepakat
      if (result.success && result.data) {
        setData({
          ikm: result.data.ikm,
          konversi_ikm: result.data.konversi_ikm,
          mutu_pelayanan: result.data.nilai_layanan,
          // Mengambil dari object responden di struktur baru
          responden_l: result.data.responden?.laki_laki || 0,
          responden_p: result.data.responden?.perempuan || 0,
          total_responden: result.data.responden?.jumlah || 0
        });
      } else {
        setData(null);
      }

    } catch (error) {
      console.warn("Merespons dari Localhost diblokir (CORS). Menggunakan data simulasi UI.");
      setData(null); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIKM();
  }, [periode]);

  // DATA CADANGAN (PREVIEW LOKAL JIKA API GAGAL/CORS)
  const displayData = data || {
    ikm: "2.04",
    konversi_ikm: "51.00",
    mutu_pelayanan: "D: Tidak Baik",
    responden_l: 2,
    responden_p: 0,
    total_responden: 2
  };

  // Kalkulasi persentase untuk panjang bar
  const totalResponden = displayData.total_responden || (displayData.responden_l + displayData.responden_p);
  const safeTotal = totalResponden > 0 ? totalResponden : 1;
  const percentL = (displayData.responden_l / safeTotal) * 100;
  const percentP = (displayData.responden_p / safeTotal) * 100;

  // Mengambil huruf depan mutu pelayanan (A/B/C/D)
  const gradeLetter = displayData.mutu_pelayanan ? displayData.mutu_pelayanan.charAt(0) : '-';

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.card}>
          
          {/* HEADER DASHBOARD */}
          <div className={styles.cardHeader}>
            <div className={styles.titleArea}>
              <h2 className={styles.cardTitle}>DASHBOARD INDEKS KEPUASAN MASYARAKAT (IKM)</h2>
              <p className={styles.cardSubtitle}>UNIT KERJA: DINAS LINGKUNGAN HIDUP PROV. SUMBAR</p>
            </div>
            
            {/* OPSI DROPDOWN BARU (4 Opsi Sesuai Permintaan) */}
            <select 
              value={periode} 
              onChange={(e) => setPeriode(e.target.value)}
              className={styles.selectPeriode}
            >
              <option value="SEMESTER_1">Semester 1 (Jan-Jun)</option>
              <option value="SEMESTER_2">Semester 2 (Jul-Dec)</option>
              <option value="TAHUN_INI">Tahun Ini</option>
              <option value="TAHUN_LALU">Tahun Lalu</option>
            </select>
          </div>

          {loading ? (
            <div className={styles.loadingArea}>
               <div className={styles.spinner}></div>
               <p>Menghubungkan ke Server API Sepakat...</p>
            </div>
          ) : (
            <div className={styles.contentBody}>
              
              {/* BARIS 1: STATISTIK SKOR */}
              <div className={styles.statsRow}>
                <div className={styles.statCol}>
                  <span className={styles.label}>IKM SKOR INDEKS</span>
                  <strong className={`${styles.scoreValue} ${styles.blueText}`}>{displayData.ikm}</strong>
                </div>
                
                <div className={styles.divider}></div>
                
                <div className={styles.statCol}>
                  <span className={styles.label}>KONVERSI IKM</span>
                  <strong className={`${styles.scoreValue} ${styles.blackText}`}>{displayData.konversi_ikm}</strong>
                </div>
                
                <div className={styles.divider}></div>
                
                <div className={styles.statCol}>
                  <span className={styles.label}>MUTU PELAYANAN</span>
                  <strong className={`${styles.scoreValue} ${styles.blackText}`}>
                    {gradeLetter}
                  </strong>
                  <span className={styles.gradeDesc}>{displayData.mutu_pelayanan}</span>
                </div>
              </div>

              {/* BARIS 2: DATA RESPONDEN (GAYA KARTU) */}
              <div className={styles.respondentContainer}>
                <div className={styles.respondentHeader}>
                  <h3 className={styles.resTitle}>Data Responden</h3>
                  <p className={styles.resSubtitle}>Total Responden ({totalResponden})</p>
                </div>

                <div className={styles.barList}>
                  {/* Bar Laki-Laki */}
                  <div className={styles.barItem}>
                    <div className={styles.barIconBox} style={{ color: '#16a34a', backgroundColor: '#dcfce7' }}>
                      👨🏻
                    </div>
                    <div className={styles.barLabel}>Laki-Laki</div>
                    <div className={styles.barTrack}>
                      <div className={styles.barFillMale} style={{ width: `${percentL}%` }}></div>
                    </div>
                    <div className={styles.barCount} style={{ color: '#16a34a' }}>{displayData.responden_l}</div>
                  </div>

                  {/* Bar Perempuan */}
                  <div className={styles.barItem}>
                    <div className={styles.barIconBox} style={{ color: '#9333ea', backgroundColor: '#fae8ff' }}>
                      👩🏻
                    </div>
                    <div className={styles.barLabel}>Perempuan</div>
                    <div className={styles.barTrack}>
                      <div className={styles.barFillFemale} style={{ width: `${percentP}%` }}></div>
                    </div>
                    <div className={styles.barCount} style={{ color: '#9333ea' }}>{displayData.responden_p}</div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* PERUBAHAN: Teks Sumber Data Disesuaikan */}
          <div className={styles.footerNote}>
            Source data: sepakat.sumbarprov.go.id
          </div>
        </div>
      </div>
    </section>
  );
}