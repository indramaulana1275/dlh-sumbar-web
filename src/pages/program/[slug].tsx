import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { apiService } from '@/services/api';
import Head from 'next/head';

export default function ProgramDetail() {
  const router = useRouter();
  const { slug } = router.query;
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (slug) {
      apiService.getProfile(slug as string).then(res => setData(res));
    }
  }, [slug]);

  if (!data) return (
    <div style={{ padding: '5rem', textAlign: 'center', background: 'var(--background)', color: 'var(--foreground)', minHeight: '100vh' }}>
      Loading Program...
    </div>
  );

  return (
    <div className="program-wrapper" style={{ backgroundColor: 'var(--background)', minHeight: '90vh', padding: '4rem 0', transition: 'background-color 0.3s ease' }}>
      <Head>
        <title>{data.title} - Program DLH Sumbar</title>
      </Head>

      <div className="container main-container" style={{ maxWidth: '900px', margin: '0 auto', padding: '0 2rem' }}>
        
        <div className="header-container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="badge" style={{ background: '#0ea5e9', color: 'white', padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>
            PROGRAM UNGGULAN
          </span>
          <h1 className="main-title" style={{ fontSize: '2.5rem', color: 'var(--heading-color)', fontWeight: '800', marginTop: '1rem', marginBottom: '1.5rem' }}>
            {data.title}
          </h1>
          <div className="header-line" style={{ width: '80px', height: '4px', background: '#0ea5e9', margin: '0 auto', borderRadius: '4px' }}></div>
        </div>

        <div 
          className="content-card"
          style={{ 
            backgroundColor: 'var(--card-bg)', 
            color: 'var(--foreground)',
            padding: '3rem', 
            borderRadius: '24px', 
            boxShadow: 'var(--shadow-md)', 
            border: '1px solid var(--card-border)',
            lineHeight: '1.8', 
            fontSize: '1.1rem',
            transition: 'all 0.3s ease'
          }}
          dangerouslySetInnerHTML={{ __html: data.content }} 
        />
        
      </div>

      <style jsx global>{`
        .content-card h3 { color: var(--heading-color); font-weight: 700; margin-top: 1.5rem; }
        .content-card p, .content-card li { color: var(--text-muted); margin-bottom: 1rem; }
        .content-card strong { color: var(--heading-color); }
        .content-card ul { padding-left: 1.5rem; }
        .content-card img { max-width: 100% !important; height: auto !important; border-radius: 8px;} /* Paksa gambar responsive */

        /* =========================================
           RESPONSIVE MOBILE (PROGRAM)
        ========================================= */
        @media (max-width: 768px) {
          .program-wrapper { padding: 2rem 0 !important; }
          .main-container { padding: 0 1rem !important; }
          .header-container { margin-bottom: 2rem !important; }
          .badge { font-size: 0.75rem !important; padding: 4px 12px !important; }
          .main-title { font-size: 1.8rem !important; }
          .content-card { padding: 1.5rem !important; border-radius: 16px !important; font-size: 1rem !important; }
        }
      `}</style>
    </div>
  );
}