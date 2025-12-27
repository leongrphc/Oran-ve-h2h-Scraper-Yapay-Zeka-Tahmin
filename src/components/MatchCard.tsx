'use client';

import { Match } from '@/types';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

interface MatchCardProps {
  match: Match;
}

export default function MatchCard({ match }: MatchCardProps) {
  const router = useRouter();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    router.push(`/analysis/${match.id}`);
  };
  // Defensive check for odds
  if (!match.odds || !match.odds.home || !match.odds.draw || !match.odds.away) {
    return null;
  }

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header: League & Time */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' }}></span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {match.league}
          </span>
        </div>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: '600', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.25rem 0.75rem', borderRadius: '2rem' }}>
          {match.time}
        </span>
      </div>

      {/* Teams */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1 }}>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)' }}>{match.homeTeam}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Ev Sahibi</span>
        </div>
        
        <div style={{ padding: '0 1.5rem', color: 'var(--text-muted)', fontWeight: '300', fontSize: '1.5rem' }}>vs</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', flex: 1, textAlign: 'right' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)' }}>{match.awayTeam}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Deplasman</span>
        </div>
      </div>

      {/* Odds & Action */}
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', flex: 1 }}>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>MS 1</div>
            <div style={{ fontWeight: '700', color: 'var(--secondary)' }}>{match.odds.home.toFixed(2)}</div>
          </div>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>MS X</div>
            <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>{match.odds.draw.toFixed(2)}</div>
          </div>
          <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>MS 2</div>
            <div style={{ fontWeight: '700', color: 'var(--secondary)' }}>{match.odds.away.toFixed(2)}</div>
          </div>
        </div>

        <button 
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="btn btn-primary" 
          style={{ 
            padding: '0.75rem', 
            aspectRatio: '1', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            opacity: isAnalyzing ? 0.7 : 1,
            cursor: isAnalyzing ? 'not-allowed' : 'pointer'
          }}
        >
          {isAnalyzing ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <ArrowRight size={20} />
          )}
        </button>
      </div>
    </div>
  );
}
