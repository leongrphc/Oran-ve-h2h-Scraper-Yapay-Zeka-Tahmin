import { Check } from 'lucide-react';

export default function PricingPage() {
  return (
    <main className="container" style={{ padding: '4rem 1rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem' }}>Üyelik Paketleri</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>
          Size en uygun paketi seçin ve kazanmaya başlayın.
        </p>
      </header>

      <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', alignItems: 'start' }}>
        {/* Free Tier */}
        <div className="card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Ücretsiz</h2>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2rem' }}>₺0<span style={{ fontSize: '1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ay</span></div>
          
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Günlük 3 Maç Gösterimi</li>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Temel İstatistikler</li>
            <li style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-muted)' }}><Check size={20} /> Banko Kuponlar</li>
            <li style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-muted)' }}><Check size={20} /> Yapay Zeka Analizi</li>
          </ul>
          
          <button className="btn" style={{ width: '100%', border: '1px solid var(--border)', color: 'var(--text-main)' }}>Kayıt Ol</button>
        </div>

        {/* Normal Tier */}
        <div className="card" style={{ padding: '2rem', border: '1px solid var(--primary)', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--primary)', padding: '0.25rem 1rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 'bold' }}>POPÜLER</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem', color: 'var(--primary)' }}>Normal</h2>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2rem' }}>₺199<span style={{ fontSize: '1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ay</span></div>
          
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Tüm Maçlar</li>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Detaylı İstatistikler</li>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Banko Kuponlar</li>
            <li style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-muted)' }}><Check size={20} /> Yapay Zeka Analizi</li>
          </ul>
          
          <button className="btn btn-primary" style={{ width: '100%' }}>Satın Al</button>
        </div>

        {/* Pro Tier */}
        <div className="card" style={{ padding: '2rem', background: 'linear-gradient(to bottom right, var(--surface), rgba(139, 92, 246, 0.1))' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem', background: 'linear-gradient(to right, #eab308, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Pro</h2>
          <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2rem' }}>₺399<span style={{ fontSize: '1rem', fontWeight: 'normal', color: 'var(--text-muted)' }}>/ay</span></div>
          
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Tüm Maçlar & Ligler</li>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Canlı Analizler</li>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Tüm Hazır Kuponlar</li>
            <li style={{ display: 'flex', gap: '0.75rem' }}><Check size={20} color="var(--secondary)" /> Sınırsız AI Analizi</li>
          </ul>
          
          <button className="btn" style={{ width: '100%', backgroundColor: 'var(--text-main)', color: 'var(--background)' }}>Pro Ol</button>
        </div>
      </div>
    </main>
  );
}
