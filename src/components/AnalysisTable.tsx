import React from 'react';
import { TeamStats } from '@/app/actions/footystats';
import TeamSummaryCard from './TeamSummaryCard';
import TeamDetailedStatsCard from './TeamDetailedStatsCard';
import TeamHalfTimeStatsCard from './TeamHalfTimeStatsCard';

interface AnalysisTableProps {
  stats: TeamStats;
  teamName: string;
  teamLogo?: string;
}

export default function AnalysisTable({ stats, teamName, teamLogo }: AnalysisTableProps) {
  const renderFormBadge = (result: string, index: number) => {
    let color = '#95a5a6'; // Default gray
    let bg = '#ecf0f1';
    let text = '#7f8c8d';
    
    // Colors based on the screenshot
    if (result === 'G') { // Win - Green
      bg = '#2ecc71'; 
      text = '#fff';
    }
    if (result === 'B') { // Draw - Orange/Yellow
      bg = '#f39c12'; 
      text = '#fff';
    }
    if (result === 'M') { // Loss - Red
      bg = '#e74c3c'; 
      text = '#fff';
    }

    return (
      <span 
        key={index}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '22px',
          height: '22px',
          borderRadius: '3px',
          background: bg,
          color: text,
          fontSize: '11px',
          fontWeight: 'bold',
          marginRight: '3px',
          boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
        }}
      >
        {result}
      </span>
    );
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse' as const,
    marginTop: '1rem',
    background: 'var(--surface)',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-sm)'
  };

  const thStyle = {
    background: 'var(--surface-hover)',
    padding: '12px',
    textAlign: 'center' as const,
    fontWeight: 'bold',
    color: 'var(--text-main)',
    borderBottom: '2px solid var(--glass-border)',
    fontSize: '0.9rem'
  };

  const tdStyle = {
    padding: '12px',
    textAlign: 'center' as const,
    borderBottom: '1px solid var(--glass-border)',
    color: 'var(--text-main)',
    fontSize: '0.95rem'
  };

  const cellStyle = {
    padding: '12px',
    textAlign: 'center' as const,
    color: 'var(--text-main)'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>

        {/* Left Side: Summary Card */}
        {teamLogo && (
          <div style={{ flex: '0 0 auto', marginTop: '3rem', display: 'flex', flexDirection: 'column' }}>
            <TeamSummaryCard stats={stats} teamName={teamName} teamLogo={teamLogo} />
            <TeamDetailedStatsCard stats={stats.overview.seasonDetailedStats || []} />
            <TeamHalfTimeStatsCard stats={stats.overview.halfTimeStats} />
          </div>
        )}

        {/* Right Side: Tables */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          {/* Overview Table */}
          <div style={{ overflowX: 'auto' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text-main)' }}>Genel İstatistikler</h3>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Durum</th>
                  <th style={thStyle}>O</th>
                  <th style={thStyle}>G</th>
                  <th style={thStyle}>B</th>
                  <th style={thStyle}>M</th>
                  <th style={thStyle}>MBP</th>
                  <th style={thStyle}>Form</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...tdStyle, fontWeight: 'bold' }}>Toplam</td>
                  <td style={tdStyle}>{stats.overview.played}</td>
                  <td style={tdStyle}>{stats.overview.wins}</td>
                  <td style={tdStyle}>{stats.overview.draws}</td>
                  <td style={tdStyle}>{stats.overview.losses}</td>
                  <td style={{ ...tdStyle, fontWeight: 'bold', color: '#2ecc71' }}>{stats.overview.pointsPerMatch}</td>
                  <td style={tdStyle}>
                    {stats.overview.form.map((r, i) => renderFormBadge(r, i))}
                  </td>
                </tr>
                <tr>
                  <td style={{ ...tdStyle, fontWeight: 'bold' }}>Ev Sahibi</td>
                  <td style={tdStyle}>{stats.home.played}</td>
                  <td style={tdStyle}>{stats.home.wins}</td>
                  <td style={tdStyle}>{stats.home.draws}</td>
                  <td style={tdStyle}>{stats.home.losses}</td>
                  <td style={{ ...tdStyle, fontWeight: 'bold', color: '#2ecc71' }}>{stats.home.pointsPerMatch}</td>
                  <td style={tdStyle}>
                    {stats.home.form.map((r, i) => renderFormBadge(r, i))}
                  </td>
                </tr>
                <tr>
                  <td style={{ ...tdStyle, fontWeight: 'bold' }}>Deplasman</td>
                  <td style={tdStyle}>{stats.away.played}</td>
                  <td style={tdStyle}>{stats.away.wins}</td>
                  <td style={tdStyle}>{stats.away.draws}</td>
                  <td style={tdStyle}>{stats.away.losses}</td>
                  <td style={{ ...tdStyle, fontWeight: 'bold', color: '#2ecc71' }}>{stats.away.pointsPerMatch}</td>
                  <td style={tdStyle}>
                    {stats.away.form.map((r, i) => renderFormBadge(r, i))}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Advanced Stats Table */}
          <div style={{ marginTop: '2rem', overflowX: 'auto' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text-main)' }}>Gelişmiş İstatistikler</h3>
            <table style={tableStyle}>
              <thead>
                <tr>
                  <th style={thStyle}>Durum</th>
                  <th style={thStyle}>GYM (CS)</th>
                  <th style={thStyle}>KG (BTTS)</th>
                  <th style={thStyle}>GAM (FTS)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>Toplam</td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.cleanSheets.total.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>{stats.advanced.cleanSheets.total.count}</span>
                  </td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.btts.total.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'normal' }}>{stats.advanced.btts.total.count}</span>
                  </td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.failedToScore.total.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'normal' }}>{stats.advanced.failedToScore.total.count}</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>Ev Sahibi</td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.cleanSheets.home.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'normal' }}>{stats.advanced.cleanSheets.home.count}</span>
                  </td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.btts.home.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'normal' }}>{stats.advanced.btts.home.count}</span>
                  </td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.failedToScore.home.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'normal' }}>{stats.advanced.failedToScore.home.count}</span>
                  </td>
                </tr>
                <tr>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>Deplasman</td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.cleanSheets.away.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'normal' }}>{stats.advanced.cleanSheets.away.count}</span>
                  </td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.btts.away.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'normal' }}>{stats.advanced.btts.away.count}</span>
                  </td>
                  <td style={{ ...cellStyle, fontWeight: 'bold' }}>
                    {stats.advanced.failedToScore.away.percent}
                    <br />
                    <span style={{ fontSize: '0.8rem', color: '#555', fontWeight: 'normal' }}>{stats.advanced.failedToScore.away.count}</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Other Stats Table */}
          {stats.overview.otherStats && stats.overview.otherStats.length > 0 && (
            <div style={{ marginTop: '2rem', overflowX: 'auto' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text-main)' }}>Diğer İstatistikler</h3>
              <table style={tableStyle}>
                <tbody>
                  {stats.overview.otherStats.map((stat, index) => (
                    <tr key={index}>
                      <td style={{ ...tdStyle, textAlign: 'left', fontWeight: 'bold' }}>{stat.label}</td>
                      <td style={{ ...tdStyle, fontWeight: 'bold' }}>{stat.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
