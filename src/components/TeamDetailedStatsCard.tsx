import React from 'react';

interface TeamDetailedStatsCardProps {
  stats: string[];
}

export default function TeamDetailedStatsCard({ stats }: TeamDetailedStatsCardProps) {
  if (!stats || stats.length === 0) return null;

  return (
    <div style={{ 
      background: 'var(--surface)', 
      borderRadius: '8px', 
      padding: '1rem', 
      boxShadow: 'var(--shadow-sm)',
      width: '100%',
      maxWidth: '350px',
      fontFamily: 'sans-serif',
      marginTop: '1rem'
    }}>
      <h3 style={{ 
        fontSize: '1rem', 
        fontWeight: 'bold', 
        color: 'var(--text-main)', 
        marginBottom: '0.8rem',
        borderBottom: '1px solid var(--glass-border)',
        paddingBottom: '0.5rem'
      }}>
        Sezon Özeti
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {stats.map((stat, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
            <span style={{ color: 'var(--text-main)', fontWeight: 'bold', lineHeight: '1.4' }}>•</span>
            <p style={{ 
              fontSize: '0.85rem', 
              color: 'var(--text-main)', 
              lineHeight: '1.4',
              margin: 0,
              fontWeight: 'bold'
            }}>
              {stat}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
