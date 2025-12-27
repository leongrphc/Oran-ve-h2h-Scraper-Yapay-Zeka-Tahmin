import React from 'react';

interface HalfTimeStats {
  win: string;
  draw: string;
  loss: string;
}

interface TeamHalfTimeStatsCardProps {
  stats?: {
    total?: HalfTimeStats;
    home?: HalfTimeStats;
    away?: HalfTimeStats;
  };
}

export default function TeamHalfTimeStatsCard({ stats }: TeamHalfTimeStatsCardProps) {
  if (!stats || !stats.total) return null;

  const renderBadge = (value: string, color: string) => (
    <span style={{ 
      background: color, 
      color: 'white', 
      padding: '10px', 
      borderRadius: '6px', 
      fontWeight: 'bold', 
      fontSize: '0.85rem',
      minWidth: '45px',
      textAlign: 'center',
      display: 'inline-block',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      {value}
    </span>
  );

  const renderRow = (label: string, data?: HalfTimeStats) => {
    if (!data) return null;
    return (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem 0', borderBottom: '1px solid var(--glass-border)' }}>
        <span style={{ fontWeight: 'bold', color: 'var(--text-main)', width: '30%', fontSize: '0.9rem' }}>{label}</span>
        <div style={{ width: '23%', display: 'flex', justifyContent: 'center' }}>
          {renderBadge(data.win, '#2ecc71')}
        </div>
        <div style={{ width: '23%', display: 'flex', justifyContent: 'center' }}>
          {renderBadge(data.draw, '#f39c12')}
        </div>
        <div style={{ width: '23%', display: 'flex', justifyContent: 'center' }}>
          {renderBadge(data.loss, '#e74c3c')}
        </div>
      </div>
    );
  };

  return (
    <div style={{ 
      background: 'var(--surface)', 
      borderRadius: '12px', 
      padding: '1.2rem', 
      boxShadow: 'var(--shadow-sm)',
      width: '100%',
      maxWidth: '350px',
      fontFamily: 'sans-serif',
      marginTop: '1.5rem',
      border: '1px solid var(--glass-border)'
    }}>
      <h3 style={{ 
        fontSize: '1.1rem', 
        fontWeight: '800', 
        color: 'var(--text-main)', 
        marginBottom: '1rem',
        borderBottom: '2px solid var(--glass-border)',
        paddingBottom: '0.8rem'
      }}>
        İlk Yarı Performansı
      </h3>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', color: '#95a5a6', fontWeight: 'bold' }}>
        <span style={{ width: '30%' }}></span>
        <span style={{ width: '23%', textAlign: 'center' }}>G</span>
        <span style={{ width: '23%', textAlign: 'center' }}>B</span>
        <span style={{ width: '23%', textAlign: 'center' }}>M</span>
      </div>

      {renderRow('Toplam', stats.total)}
      {renderRow('Ev', stats.home)}
      {renderRow('Dep', stats.away)}
    </div>
  );
}
