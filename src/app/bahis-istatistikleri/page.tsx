'use client';

import { BarChart3 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { getBettingStatistics, type StatCategory, type BettingStatistics } from '@/app/actions/statistics';

interface StatBoxProps {
  category: StatCategory;
}

function StatBox({ category }: StatBoxProps) {
  return (
    <div className="card" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div style={{ 
          color: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <BarChart3 size={20} />
        </div>
        <h3 style={{ 
          fontSize: '1rem', 
          fontWeight: '600',
          color: 'var(--text-main)',
          margin: 0
        }}>
          {category.title}
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {category.items.map((item, index) => (
          <div 
            key={index}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.75rem',
              background: 'var(--surface-hover)',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--glass-border)',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--surface-active)';
              e.currentTarget.style.borderColor = 'rgba(249, 115, 22, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--surface-hover)';
              e.currentTarget.style.borderColor = 'var(--glass-border)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '1.25rem' }}>{item.flag}</span>
              <span style={{ 
                fontSize: '0.9rem',
                color: 'var(--text-main)',
                fontWeight: '500'
              }}>
                {item.league}
              </span>
            </div>
            <div style={{
              background: item.percentage.includes('100') 
                ? 'rgba(16, 185, 129, 0.15)' 
                : 'rgba(59, 130, 246, 0.15)',
              color: item.percentage.includes('100') ? '#10b981' : '#3b82f6',
              padding: '0.35rem 0.75rem',
              borderRadius: '0.5rem',
              fontSize: '0.875rem',
              fontWeight: '600'
            }}>
              {item.percentage}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BahisIstatistikleriPage() {
  const [stats, setStats] = useState<BettingStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('Bahis Istatistikleri Page Loaded - Version: Debug-1.0');
    async function fetchStats() {
      try {
        setLoading(true);
        const result = await getBettingStatistics();
        
        if (result.error) {
          setError(result.error);
        } else if (result.stats) {
          setStats(result.stats);
        }
      } catch (err) {
        setError('Veriler yüklenirken bir hata oluştu');
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <div style={{ 
              display: 'inline-block',
              width: '3rem',
              height: '3rem',
              border: '3px solid var(--glass-border)',
              borderTopColor: 'var(--primary)',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }} />
            <style jsx>{`
              @keyframes spin {
                to { transform: rotate(360deg); }
              }
            `}</style>
            <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
              İstatistikler yükleniyor...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ color: 'var(--danger)', fontSize: '1.1rem' }}>{error}</p>
            <button 
              className="btn btn-primary" 
              style={{ marginTop: '1.5rem' }}
              onClick={() => window.location.reload()}
            >
              Tekrar Dene
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const categories = [
    stats.bttsLeagues,
    stats.scoredBothHalves,
    stats.offsideStats,
    stats.over25Stats,
    stats.cornerStats,
    stats.cardStats,
    stats.cleanSheetStats,
    stats.firstHalfGoals
  ];

  return (
    <div style={{ minHeight: '100vh', paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800',
            marginBottom: '0.75rem',
            letterSpacing: '-0.02em'
          }} className="text-gradient">
            Bahis İstatistikleri
          </h1>
          <p style={{ 
            fontSize: '1.1rem', 
            color: 'var(--text-muted)',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Detaylı lig ve takım istatistiklerini inceleyin
          </p>
        </div>

        {/* Statistics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
          gap: '1.5rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {categories.map((category, index) => (
            <StatBox
              key={index}
              category={category}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
