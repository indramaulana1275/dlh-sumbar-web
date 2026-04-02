// Lokasi: src/pages/api/proxy/[...path].ts
import type { NextApiRequest, NextApiResponse } from 'next';

// Menonaktifkan body parser bawaan Next.js agar kita bisa meneruskan 
// request apa adanya secara mentah (raw), berguna jika ada upload file.
export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // 1. Menangkap URL yang dikirim dari Frontend
  const { path } = req.query;
  
  // Menggabungkan array path menjadi string (contoh: api/pages/profil/33)
  const urlPath = Array.isArray(path) ? path.join('/') : path || '';

  // 2. MENGARAHKAN KE TARGET API ASLI (Disembunyikan dari browser)
  const targetUrl = `https://api-web.sumbarprov.go.id/${urlPath}`;

  try {
    // 3. MENERUSKAN REQUEST KE BACKEND
    
    // Copy semua headers dari request
    const cleanHeaders: Record<string, string> = {};
    Object.entries(req.headers).forEach(([key, value]) => {
      // PERBAIKAN TYPESCRIPT: Abaikan header 'host' agar backend menerima request dengan benar
      if (key.toLowerCase() !== 'host' && typeof value === 'string') {
        cleanHeaders[key] = value;
      } else if (key.toLowerCase() !== 'host' && Array.isArray(value)) {
        cleanHeaders[key] = value.join(',');
      }
    });

    const options: RequestInit = {
      method: req.method,
      headers: cleanHeaders,
    };

    // Teruskan body (data form/json) hanya jika bukan GET/HEAD
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      options.body = req.body as any;
    }

    const apiRes = await fetch(targetUrl, options);

    if (!apiRes.ok) {
      return res.status(apiRes.status).json({ error: "Fetch failed dari Server Utama" });
    }

    // 4. PENANGANAN RESPONSE FILE (Diadaptasi dari Panduan PDF Anda)
    let contentType = apiRes.headers.get("content-type") || "application/octet-stream";

    // Deteksi jika yang ditarik adalah file PDF
    if (/\.pdf$/i.test(urlPath as string)) {
      contentType = "application/pdf";
      res.setHeader("Content-Disposition", "inline");
    } else {
      res.setHeader(
        "Content-Disposition",
        apiRes.headers.get("content-disposition") || "inline"
      );
    }

    res.setHeader("Content-Type", contentType);

    // Mengirim kembali data biner ke frontend
    const buffer = await apiRes.arrayBuffer();
    return res.send(Buffer.from(buffer));

  } catch (error) {
    console.error("Proxy Error System:", error);
    return res.status(500).json({ error: "Internal Server Proxy Error" });
  }
}