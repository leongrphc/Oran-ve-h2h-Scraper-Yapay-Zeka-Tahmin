import { scrapeDailyMatches } from '@/lib/scraper';
import MatchCard from '@/components/MatchCard';
import { Trophy } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AnalysisIndexPage() {
  const matches = await scrapeDailyMatches();

  return (
    <main className="container" style={{ padding: '4rem 1rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text-main)' }}>
          Maç Analizleri
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
          Detaylı yapay zeka analizi için listeden bir maç seçin.
        </p>
      </header>

      <section>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <Trophy color="var(--primary)" size={28} />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Analiz Bekleyen Maçlar</h2>
        </div>
        <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
          {matches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </section>
    </main>
  );
}
