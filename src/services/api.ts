// src/services/api.ts

export const apiService = {
  // 1. DATA POSTINGAN (BERITA, PENGUMUMAN, VIDEO)
  getPosts: async (category: string) => {
    
    // --- KATEGORI BERITA ---
    if (category === 'berita') {
      return [
        { slug: 'uji-emisi-gratis', title: "DLH Sumbar Gelar Uji Emisi Gratis", date: "24 Jan 2026", image: "/hero1.jpg", excerpt: "Uji emisi gratis untuk kendaraan roda empat..." },
        { slug: 'sungai-bersih', title: "Aksi Bersih Sungai Batang Arau", date: "22 Jan 2026", image: "/hero2.jpg", excerpt: "Kolaborasi masyarakat menjaga kebersihan sungai." },
        { slug: 'penanaman-pohon', title: "Penanaman 1000 Pohon Mangrove", date: "20 Jan 2026", image: "/hero3.jpg", excerpt: "Upaya pencegahan abrasi pantai." },
        { slug: 'sekolah-adiwiyata', title: "Penghargaan Sekolah Adiwiyata 2025", date: "18 Jan 2026", image: "/hero1.jpg", excerpt: "Daftar sekolah berbudaya lingkungan." },
        { slug: 'bank-sampah', title: "Bank Sampah Raih Omzet Tertinggi", date: "15 Jan 2026", image: "/hero2.jpg", excerpt: "Inovasi pengolahan sampah plastik." },
      ];
    }
    
    // --- KATEGORI PENGUMUMAN ---
    if (category === 'pengumuman') {
      return [
        { slug: 'rekrutmen-relawan', title: "Open Recruitment Relawan Lingkungan", date: "30 Jan 2026", image: "/hero3.jpg", excerpt: "Mari bergabung..." },
        { slug: 'rapat-koordinasi', title: "Undangan Rapat Koordinasi AMDAL", date: "28 Jan 2026", image: "/hero1.jpg", excerpt: "Diharapkan kehadiran..." },
      ];
    }

    // --- KATEGORI VIDEO ---
    if (category === 'video') {
      return [
        { 
          slug: 'ZA9TOhQoYcU', 
          title: "Metoda Sampling : Sampling Air Sungai", 
          date: "20 Des 2022", 
          channel: "DLH Prov. Sumbar",
          views: "1.2rb x ditonton",
          desc: "Panduan teknis pengambilan sampel air sungai sesuai standar SNI."
        },
        { 
          slug: 'dQw4w9WgXcQ', 
          title: "Profil Laboratorium Lingkungan Hidup", 
          date: "15 Jan 2024", 
          channel: "DLH Prov. Sumbar",
          views: "850 x ditonton",
          desc: "Mengenal fasilitas dan layanan pengujian kualitas air dan udara di UPTD Laboratorium."
        },
        { 
          slug: 'tgbNymZ7vqY', 
          title: "Tutorial Pembuatan Kompos Skala Rumah Tangga", 
          date: "05 Feb 2024", 
          channel: "DLH Prov. Sumbar",
          views: "2.5rb x ditonton",
          desc: "Cara mudah mengolah sampah organik menjadi pupuk yang bermanfaat."
        },
        { 
          slug: 'LXb3EKWsInQ', 
          title: "Peringatan Hari Lingkungan Hidup Sedunia", 
          date: "05 Jun 2023", 
          channel: "DLH Prov. Sumbar",
          views: "500 x ditonton",
          desc: "Dokumentasi kegiatan penanaman pohon dan bersih pantai."
        },
      ];
    }
    
    return [];
  },

  // 2. DATA GALERI FOTO
  getGaleri: async () => {
    return [
      { src: "/hero1.jpg", title: "Kegiatan Uji Emisi", date: "24 Jan 2026" },
      { src: "/hero2.jpg", title: "Rapat Staf", date: "23 Jan 2026" },
      { src: "/hero3.jpg", title: "Kunjungan Lapangan", date: "20 Jan 2026" },
      { src: "/hero1.jpg", title: "Penghargaan Kalpataru", date: "15 Jan 2026" },
      { src: "/hero2.jpg", title: "Sosialisasi Bank Sampah", date: "10 Jan 2026" },
      { src: "/hero3.jpg", title: "Gotong Royong", date: "05 Jan 2026" },
    ];
  },

  // 3. DETAIL BERITA/POSTINGAN
  getDetail: async (slug: string) => {
    return {
      title: "Judul Lengkap dari " + slug,
      date: "24 Januari 2026",
      image: "/hero1.jpg",
      content: "Lorem ipsum dolor sit amet. Ini adalah konten simulasi panjang untuk artikel berita."
    };
  },

  // 4. AGENDA KEGIATAN
  getAgenda: async () => {
    return [
      { id: 1, day: "12", month: "FEB", year: "2026", title: "Rapat Koordinasi Adipura se-Sumatera Barat", location: "Aula Kantor Gubernur", time: "09:00 WIB" },
      { id: 2, day: "15", month: "FEB", year: "2026", title: "Pelatihan Bank Sampah Unit", location: "Hotel Pangeran", time: "08:30 WIB" },
      { id: 3, day: "20", month: "FEB", year: "2026", title: "Uji Emisi Gratis Kendaraan Dinas", location: "Parkir DLH", time: "10:00 WIB" },
    ];
  },

  // 5. DATA HALAMAN DINAMIS (PROFIL, PROGRAM, & LAYANAN)
  getProfile: async (slug: string) => {
    
    // --- A. DATA PROFIL ---
    if (slug === 'visi-misi') {
      return {
        title: "Visi & Misi",
        content: `<h3>Visi</h3><p>"Terwujudnya Sumatera Barat yang Madani, Unggul dan Berkelanjutan melalui Tata Kelola Lingkungan Hidup yang Berkualitas."</p><hr/><h3>Misi</h3><ol><li>Meningkatkan kualitas pengendalian pencemaran dan kerusakan lingkungan.</li><li>Mewujudkan konservasi sumber daya alam dan keanekaragaman hayati.</li><li>Meningkatkan kapasitas kelembagaan dan peran serta masyarakat.</li><li>Menguatkan penegakan hukum lingkungan yang berkeadilan.</li></ol>`
      };
    }
    if (slug === 'struktur-organisasi') {
      return {
        title: "Struktur Organisasi",
        content: `<p>Bagan struktur organisasi DLH Sumbar...</p><div style="background:#eee;padding:2rem;text-align:center;">[GAMBAR BAGAN]</div>`
      };
    }
    if (slug === 'sejarah') {
      return {
        title: "Sejarah Singkat",
        content: `<p>Sejarah panjang DLH Sumbar dimulai sejak tahun 1980...</p>`
      };
    }
    if (slug === 'tupoksi') {
      return {
        title: "Tugas Pokok & Fungsi",
        content: `<h3>Tugas Pokok</h3><p>Membantu Gubernur...</p>`
      };
    }

    // --- B. DATA PROGRAM ---
    if (slug === 'langit-biru') {
      return {
        title: "Program Langit Biru",
        content: `
          <p><strong>Program Langit Biru</strong> adalah program nasional untuk mengendalikan dan mencegah pencemaran udara.</p>
          <h3>Kegiatan Utama:</h3>
          <ul>
            <li>Pemantauan Kualitas Udara Ambien secara berkala.</li>
            <li>Uji Emisi Kendaraan Bermotor (Spot Check).</li>
            <li>Pengawasan industri yang berpotensi mencemari udara.</li>
            <li>Kampanye Car Free Day dan penggunaan transportasi umum.</li>
          </ul>
        `
      };
    }
    if (slug === 'kali-bersih') {
      return {
        title: "Program Kali Bersih (PROKASIH)",
        content: `
          <p><strong>PROKASIH</strong> bertujuan untuk meningkatkan kualitas air sungai dan mengurangi beban pencemaran limbah.</p>
          <h3>Fokus Kegiatan:</h3>
          <ul>
            <li>Patroli sungai dan pembersihan sampah fisik.</li>
            <li>Pengawasan pembuangan limbah industri ke badan air.</li>
            <li>Penanaman pohon di bantaran sungai (Riparian Zone).</li>
          </ul>
        `
      };
    }
    if (slug === 'adipura') {
      return {
        title: "Program Adipura",
        content: `<p><strong>Adipura</strong> adalah instrumen pengawasan kinerja pengelolaan lingkungan hidup daerah perkotaan.</p>`
      };
    }
    if (slug === 'kampung-iklim') {
      return {
        title: "Program Kampung Iklim (ProKlim)",
        content: `<p><strong>ProKlim</strong> adalah program berlingkup nasional untuk meningkatkan keterlibatan masyarakat...</p>`
      };
    }

    // --- C. DATA LAYANAN (DITAMBAHKAN AGAR LENGKAP) ---
    if (slug === 'pengaduan') {
      return {
        title: "Layanan Pengaduan Lingkungan",
        content: `
          <p>Masyarakat dapat melaporkan dugaan pencemaran melalui:</p>
          <ul><li>Aplikasi SP4N Lapor!</li><li>WhatsApp Center: 0812-XXXX-XXXX</li></ul>
        `
      };
    }
    if (slug === 'uji-lab') {
      return {
        title: "UPTD Laboratorium Lingkungan",
        content: `<p>Layanan pengujian kualitas air, udara, dan tanah yang terakreditasi KAN.</p>`
      };
    }
    if (slug === 'izin-lingkungan') {
      return {
        title: "Perizinan Lingkungan",
        content: `<p>Layanan proses Persetujuan Lingkungan terintegrasi OSS RBA.</p>`
      };
    }
    if (slug === 'bank-sampah') {
      return {
        title: "Layanan Bank Sampah",
        content: `<p>Kami menerima tabungan sampah anorganik terpilah dari masyarakat.</p>`
      };
    }

    return { title: "Halaman Tidak Ditemukan", content: "Data belum tersedia." };
  }
};