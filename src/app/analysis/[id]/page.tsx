import { scrapeDailyMatches } from '@/lib/scraper';
import { analyzeMatchWithGemini } from '@/lib/gemini';
import { Brain, CheckCircle, AlertTriangle, ArrowLeft, TrendingUp, Target } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function AnalysisPage({ params }: PageProps) {
  const { id } = await params;
  
  const matches = await scrapeDailyMatches();
  const match = matches.find(m => m.id === id);

  if (!match) {
    notFound();
  }

  const analysis = await analyzeMatchWithGemini(match);

  return (
    <main className="container" style={{ padding: '2rem 0' }}>
      <Link href="/" className="btn btn-outline" style={{ display: 'inline-flex', gap: '0.5rem', marginBottom: '2rem', fontSize: '0.9rem' }}>
        <ArrowLeft size={18} /> Geri Dön
      </Link>

      {/* Match Header - Glass Card */}
      <div className="card" style={{ marginBottom: '2rem', textAlign: 'center', padding: '3rem 2rem', background: 'linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 100%)' }}>
        <div style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: '600', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          {match.league} • {match.time}
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '3rem' }}>
          <div style={{ textAlign: 'right', flex: 1 }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: '1.1', textShadow: '0 0 20px rgba(255,255,255,0.1)' }}>{match.homeTeam}</h1>
          </div>
          
          <div style={{ fontSize: '1.5rem', color: 'var(--text-muted)', fontWeight: '300' }}>vs</div>
          
          <div style={{ textAlign: 'left', flex: 1 }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: '800', lineHeight: '1.1', textShadow: '0 0 20px rgba(255,255,255,0.1)' }}>{match.awayTeam}</h1>
          </div>
        </div>
      </div>

      <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        
        {/* Main Prediction Card */}
        <div className="card" style={{ border: '1px solid rgba(249, 115, 22, 0.3)', boxShadow: '0 0 30px rgba(249, 115, 22, 0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
            <div style={{ padding: '0.75rem', background: 'rgba(249, 115, 22, 0.1)', borderRadius: '12px' }}>
              <Brain color="var(--primary)" size={28} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Yapay Zeka Tahmini</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>PRO Analiz</p>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Target size={14} /> Önerilen Bahis
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary)', lineHeight: '1.2' }}>{analysis.prediction}</div>
            </div>
            
            {analysis.scorePrediction && (
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <TrendingUp size={14} /> Skor Tahmini
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', lineHeight: '1.2' }}>{analysis.scorePrediction}</div>
                </div>
            )}
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>Güven Skoru</span>
              <span style={{ fontSize: '0.9rem', fontWeight: '800', color: analysis.confidence > 70 ? 'var(--secondary)' : 'var(--primary)' }}>%{analysis.confidence}</span>
            </div>
            <div style={{ height: '8px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ 
                width: `${analysis.confidence}%`, 
                height: '100%', 
                background: analysis.confidence > 70 ? 'var(--secondary)' : 'var(--primary-gradient)',
                boxShadow: `0 0 10px ${analysis.confidence > 70 ? 'var(--secondary)' : 'var(--primary)'}`
              }}></div>
            </div>
          </div>
        </div>

        {/* Alternative Bets */}
        {analysis.alternativeBets && analysis.alternativeBets.length > 0 && (
            <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px' }}>
                      <CheckCircle color="var(--secondary)" size={28} />
                    </div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Alternatif Bahisler</h2>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {analysis.alternativeBets.map((bet, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)', transition: 'all 0.2s' }}>
                            <span style={{ fontWeight: '600', fontSize: '1rem' }}>{bet.name}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <span style={{ fontWeight: '700', color: 'var(--primary)', fontSize: '1.1rem' }}>{bet.prediction}</span>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>%{bet.confidence}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* Key Stats */}
        {analysis.keyStats && (
            <div className="card" style={{ gridColumn: '1 / -1' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    <div style={{ padding: '0.75rem', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px' }}>
                      <AlertTriangle color="var(--text-main)" size={28} />
                    </div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Kritik Faktörler</h2>
                </div>
                <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' }}></span>
                          {match.homeTeam}
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {analysis.keyStats.homePros.map((stat, i) => (
                                <li key={i} style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', fontSize: '0.95rem', lineHeight: '1.5', color: 'var(--text-muted)' }}>
                                    <CheckCircle size={18} color="var(--secondary)" style={{ minWidth: '18px', marginTop: '3px' }} /> {stat}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ width: '8px', height: '8px', background: 'var(--text-main)', borderRadius: '50%' }}></span>
                          {match.awayTeam}
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {analysis.keyStats.awayPros.map((stat, i) => (
                                <li key={i} style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem', fontSize: '0.95rem', lineHeight: '1.5', color: 'var(--text-muted)' }}>
                                    <CheckCircle size={18} color="var(--secondary)" style={{ minWidth: '18px', marginTop: '3px' }} /> {stat}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        )}

        {/* Detailed Reasoning */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem' }}>Analiz Detayı</h2>
          <p style={{ lineHeight: '1.8', color: 'var(--text-muted)', fontSize: '1.05rem' }}>
            {analysis.reasoning}
          </p>
        </div>

      </div>
    </main>
  );
}
