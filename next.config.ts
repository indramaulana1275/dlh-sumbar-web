// Lokasi: next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Tentukan output standalone agar Docker build menjadi lebih ringan dan cepat
  // sesuai dengan alur Docker Deployment Flow di panduan klien Anda.
  output: 'standalone', 
  
  images: {
    remotePatterns: [
      // 1. YouTube Thumbnails (Selalu HTTPS)
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },

      // 2. API Utama SumbarProv (HTTPS & HTTP Cadangan)
      // Wajib didaftarkan agar komponen <Image /> bisa menampilkan gambar dari server pusat.
      {
        protocol: 'https',
        hostname: 'api-web.sumbarprov.go.id',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'api-web.sumbarprov.go.id',
        pathname: '/**',
      },

      // 3. CMS Manage SumbarProv (HTTPS & HTTP Cadangan)
      {
        protocol: 'https',
        hostname: 'manage.sumbarprov.go.id',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'manage.sumbarprov.go.id',
        pathname: '/**',
      },
      
      // 4. Cadangan Domain PPID (Jika ada aset gambar dari ppid.sumbarprov.go.id)
      {
        protocol: 'https',
        hostname: 'ppid.sumbarprov.go.id',
        pathname: '/**',
      },
    ],
  },
  
  // Penanganan asinkronus jika diperlukan di masa depan
  /*
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://api-web.sumbarprov.go.id/:path*',
      },
    ]
  },
  */
};

export default nextConfig;