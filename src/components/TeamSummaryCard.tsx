import React from 'react';
import { TeamStats } from '@/app/actions/footystats';
import Image from 'next/image';
import { Weight } from 'lucide-react';

interface TeamSummaryCardProps {
  stats: TeamStats;
  teamName: string;
  teamLogo: string;
}

export default function TeamSummaryCard({ stats, teamName, teamLogo }: TeamSummaryCardProps) {
  const overview = stats.overview;
  
  // Helper to render form icons
  const renderFormIcons = (form: string[]) => {
    return (
      <div style={{ display: 'flex', gap: '2px' }}>
        {form.slice(0, 5).map((result, index) => {
          let bg = '#95a5a6';
          if (result === 'W' || result === 'G') bg = '#2ecc71'; // Green
          if (result === 'D' || result === 'B') bg = '#f39c12'; // Orange
          if (result === 'L' || result === 'M') bg = '#e74c3c'; // Red
          
          return (
            <span 
              key={index}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '20px',
                height: '20px',
                borderRadius: '3px',
                background: bg,
                color: 'white',
                fontSize: '10px',
                fontWeight: 'bold'
              }}
            >
              {result}
            </span>
          );
        })}
      </div>
    );
  };

  // Helper to get color from class
  const getColorFromClass = (className?: string) => {
    if (!className) return '#95a5a6'; // Default gray
    if (className.includes('green')) return '#27ae60'; // Green
    if (className.includes('red')) return '#e74c3c'; // Red
    if (className.includes('orange')) return '#f39c12'; // Orange
    return '#95a5a6';
  };

  return (
    <div style={{ 
      background: 'var(--surface)', 
      borderRadius: '8px', 
      padding: '1rem', 
      boxShadow: 'var(--shadow-sm)',
      width: '100%',
      maxWidth: '350px',
      fontFamily: 'sans-serif'
    }}>
      <h2 style={{ 
        fontSize: '1.2rem', 
        fontWeight: 'bold', 
        color: 'var(--text-main)', 
        marginBottom: '1rem',
        borderBottom: '1px solid var(--glass-border)',
        paddingBottom: '0.5rem'
      }}>
        {teamName}
      </h2>
      
      <div style={{ display: 'flex', gap: '1rem' }}>
        {/* Logo Section */}
        <div style={{ 
          flex: '0 0 100px',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center'
        }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            position: 'relative',
            border: '1px solid var(--glass-border)',
            borderRadius: '4px',
            padding: '5px',
            background: 'var(--surface-active)'
          }}>
            <Image 
              src={teamLogo} 
              alt={teamName}
              fill
              style={{ objectFit: 'contain', padding: '5px' }}
            />
          </div>
        </div>

        {/* Stats Section */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          
          {/* Form */}
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '2px' }}>
              Form - <span style={{ color: getColorFromClass(overview.formRatingClass) }}>{overview.formRating || '-'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ 
                background: getColorFromClass(overview.formRatingClass), 
                color: 'white', 
                padding: '2px 6px', 
                borderRadius: '4px', 
                fontWeight: 'bold',
                fontSize: '1rem'
              }}>
                {overview.pointsPerMatch}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: 1.2 }}>
                <span>Maç Sonuçları</span>
                {renderFormIcons(overview.form)}
              </div>
            </div>
          </div>

          {/* Goals For */}
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '0.5rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '2px' }}>
              Atılan Gol - <span style={{ color: getColorFromClass(overview.goalsForRatingClass) }}>{overview.goalsForRating || '-'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                <div style={{ width: '12px', height: '12px', background: '#a5d6a7', borderRadius: '2px' }}></div>
                <div style={{ width: '12px', height: '12px', background: '#a5d6a7', borderRadius: '2px' }}></div>
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                {overview.goalsForPerMatch}
              </div>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Atılan Gol / Maç</div>
          </div>

          {/* Goals Against */}
          <div style={{ borderTop: '1px solid #eee', paddingTop: '0.5rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#34495e', marginBottom: '2px' }}>
              Yenilen Gol - <span style={{ color: getColorFromClass(overview.goalsAgainstRatingClass) }}>{overview.goalsAgainstRating || '-'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', background: '#e57373', borderRadius: '2px' }}></div>
              <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#2c3e50' }}>
                {overview.goalsAgainstPerMatch}
              </div>
            </div>
            <div style={{ fontSize: '0.7rem', color: '#7f8c8d' }}>Yenen Gol / Maç</div>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: '1rem', paddingTop: '0.5rem', borderTop: '1px solid var(--glass-border)' }}>
    
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>Sezon :</span>
          <span style={{ 
            background: 'var(--surface-hover)', 
            padding: '2px 8px', 
            borderRadius: '4px', 
            fontSize: '0.9rem', 
            fontWeight: 'bold',
            color: 'var(--text-main)'
          }}>
            2025/26
            
          </span>
          <span style={{  borderRadius: '4px',background: 'var(--surface-hover)',width: '180px', fontSize: '0.8rem', color: 'var(--text-main)', textAlign:'center',fontWeight:'bold' }}>
            {stats.overview.leagueRanking || 'Sıralama verisi yok'}
          </span>
        </div>
      </div>
    </div>
  );
}
