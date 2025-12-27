'use client';

import { useState } from 'react';
import { Match } from '@/types';
import MatchCard from './MatchCard';
import { Trophy, Filter } from 'lucide-react';

interface MatchListProps {
  matches: Match[];
}

export default function MatchList({ matches }: MatchListProps) {
  const [selectedLeague, setSelectedLeague] = useState<string>('all');

  // Get unique leagues for dropdown
  const leagues = Array.from(new Set(matches.map(m => m.league))).sort();

  // Filter matches based on selected league (keep original order)
  const displayedMatches = selectedLeague === 'all' 
    ? matches
    : matches.filter(m => m.league === selectedLeague);

  return (
    <section>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Trophy color="var(--primary)" size={28} />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Günün Maçları</h2>
        </div>

        {/* League Filter Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Filter size={20} color="var(--text-muted)" />
          <select
            value={selectedLeague}
            onChange={(e) => setSelectedLeague(e.target.value)}
            style={{
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--glass-border)',
              background: 'var(--surface)',
              color: 'var(--text-main)',
              fontSize: '0.95rem',
              fontWeight: '500',
              cursor: 'pointer',
              minWidth: '200px',
              backdropFilter: 'var(--backdrop-blur)',
              WebkitBackdropFilter: 'var(--backdrop-blur)',
              outline: 'none',
              transition: 'all 0.2s ease'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--primary)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--glass-border)';
            }}
          >
            <option value="all">Tüm Ligler</option>
            {leagues.map(league => (
              <option key={league} value={league}>
                {league}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
        {displayedMatches.length > 0 ? (
          displayedMatches.map(match => (
            <MatchCard key={match.id} match={match} />
          ))
        ) : (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)', gridColumn: '1 / -1' }}>
            <Filter size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p>Bu ligde maç bulunmuyor.</p>
          </div>
        )}
      </div>
    </section>
  );
}
