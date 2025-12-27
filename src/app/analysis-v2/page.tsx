'use client';

import { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { searchTeam, getTeamStats, TeamStats } from '@/app/actions/footystats';
import Image from 'next/image';
import AnalysisTable from '@/components/AnalysisTable';

interface SearchResult {
  id: string;
  name: string;
  image: string;
  url: string;
}

export default function AnalysisV2Page() {
  const [teamName, setTeamName] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [debouncedTerm, setDebouncedTerm] = useState(teamName);
  const [selectedTeam, setSelectedTeam] = useState<SearchResult | null>(null);
  const [teamStats, setTeamStats] = useState<TeamStats | null>(null);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(teamName);
    }, 500);

    return () => clearTimeout(timer);
  }, [teamName]);

  // Perform search when debounced term changes
  useEffect(() => {
    const performSearch = async () => {
      if (debouncedTerm.length < 2) {
        setResults([]);
        return;
      }

      setLoading(true);
      try {
        const response = await searchTeam(debouncedTerm);
        if (response.results) {
          setResults(response.results as SearchResult[]);
        }
      } catch (error) {
        console.error('Search failed:', error);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [debouncedTerm]);

  const handleSelectTeam = (result: SearchResult) => {
    setSelectedTeam(result);
    setResults([]); // Clear dropdown
    setTeamName(result.name); // Set input to selected name
    setTeamStats(null); // Clear previous stats
  };

  const handleAnalyze = async () => {
    if (!selectedTeam) return;
    
    setAnalyzing(true);
    try {
      const response = await getTeamStats(selectedTeam.url);
      if (response.stats) {
        setTeamStats(response.stats);
      }
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <main className="container" style={{ padding: '4rem 1rem', minHeight: '80vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <header style={{ marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: 'var(--text-main)' }}>
              Takım Analizi V2
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
              İstediğiniz takımın adını girin ve FootyStats verileriyle detaylı analiz raporuna ulaşın.
            </p>
          </header>

          <div style={{ 
            background: 'var(--surface)', 
            padding: '2rem', 
            borderRadius: '1rem', 
            border: '1px solid var(--glass-border)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ position: 'relative' }}>
                <input
                  id="search-input"
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Takım ve Lig Ara"
                  autoComplete="off"
                  style={{
                    width: '100%',
                    padding: '1rem 1rem 1rem 3rem',
                    fontSize: '1rem',
                    background: 'var(--background)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: '0.75rem',
                    color: 'var(--text-main)',
                    outline: 'none',
                    transition: 'border-color 0.2s'
                  }}
                />
                {loading ? (
                  <Loader2 
                    size={20} 
                    className="animate-spin"
                    color="var(--primary)" 
                    style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} 
                  />
                ) : (
                  <Search 
                    size={20} 
                    color="var(--text-muted)" 
                    style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} 
                  />
                )}
                
                {/* Results Dropdown */}
                {results.length > 0 && (
                  <div style={{
                    background: 'var(--background)',
                    borderRadius: '0.75rem',
                    border: '1px solid var(--glass-border)',
                    maxHeight: '300px',
                    overflowY: 'auto',
                    textAlign: 'left',
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    width: '100%',
                    zIndex: 10,
                    marginTop: '0.5rem',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}>
                    {results.map((result) => (
                      <div 
                        key={result.id}
                        onClick={() => handleSelectTeam(result)}
                        style={{
                          padding: '0.75rem 1rem',
                          borderBottom: '1px solid var(--glass-border)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1rem',
                          transition: 'background 0.2s'
                        }}
                        className="hover:bg-white/5"
                      >
                        <div style={{ width: '30px', height: '30px', position: 'relative' }}>
                          <Image 
                            src={result.image} 
                            alt={result.name}
                            fill
                            style={{ objectFit: 'contain' }}
                            unoptimized
                          />
                        </div>
                        <div>
                          <div style={{ fontWeight: '600', color: 'var(--text-main)' }}>{result.name}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button 
                className="btn btn-primary"
                onClick={handleAnalyze}
                disabled={analyzing || !selectedTeam}
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  fontSize: '1.125rem', 
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  opacity: analyzing || !selectedTeam ? 0.7 : 1,
                  cursor: analyzing || !selectedTeam ? 'not-allowed' : 'pointer'
                }}
              >
                {analyzing ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Analiz Ediliyor...
                  </>
                ) : (
                  'Takımı Analiz Et'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Analysis Results */}
        <p style={{ marginTop: '3rem',  }}>
          
        </p>
        {teamStats && selectedTeam && (
          <AnalysisTable 
            stats={teamStats} 
            teamName={selectedTeam.name} 
            teamLogo={selectedTeam.image}
          />
        )}
      </div>
    </main>
  );
}
