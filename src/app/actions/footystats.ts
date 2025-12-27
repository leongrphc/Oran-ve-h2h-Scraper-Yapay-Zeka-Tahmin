'use server';

export async function searchTeam(query: string) {
  if (!query || query.length < 2) {
    return { results: [] };
  }

  try {
    const formData = new URLSearchParams();
    formData.append('searchString', query);

    const response = await fetch('https://footystats.org/tr/search.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'X-Requested-With': 'XMLHttpRequest',
        'Origin': 'https://footystats.org',
        'Referer': 'https://footystats.org/tr/',
      },
      body: formData,
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      console.error('FootyStats API error:', response.status, response.statusText);
      return { error: 'Failed to fetch data from FootyStats' };
    }

    const html = await response.text();
    const results = parseSearchResults(html);
    return { results };
  } catch (error) {
    console.error('Search error:', error);
    return { error: 'An error occurred during search' };
  }
}

function parseSearchResults(html: string) {
  const results = [];
  const regex = /<a class='cf'\s+href='([^']+)'[^>]*>.*?<img\s+src='([^']+)'[^>]*>.*?<div class='name'>([^<]+)<\/div>/g;
  let match;

  while ((match = regex.exec(html)) !== null) {
    results.push({
      id: match[1], // Using href as ID
      name: match[3],
      image: match[2],
      url: 'https://footystats.org' + match[1]
    });
  }

  return results;
}

export interface TeamStats {
  overview: {
    played: number;
    wins: number;
    draws: number;
    losses: number;
    goalsFor: number;
    goalsAgainst: number;
    pointsPerMatch: string;
    goalsForPerMatch: string;
    goalsAgainstPerMatch: string;
    goalsForRating?: string;
    goalsForRatingClass?: string;
    goalsAgainstRating?: string;
    goalsAgainstRatingClass?: string;
    formRating?: string;
    formRatingClass?: string;
    seasonDetailedStats?: string[];
    leagueRanking?: string;
    otherStats?: { label: string; value: string }[];
    halfTimeStats?: {
      total?: { win: string; draw: string; loss: string };
      home?: { win: string; draw: string; loss: string };
      away?: { win: string; draw: string; loss: string };
    };
    form: string[];
  };
  home: {
    played: number;
    wins: number;
    draws: number;
    losses: number;
    goalsFor: number;
    goalsAgainst: number;
    pointsPerMatch: string;
    goalsForPerMatch: string;
    goalsAgainstPerMatch: string;
    form: string[];
  };
  away: {
    played: number;
    wins: number;
    draws: number;
    losses: number;
    goalsFor: number;
    goalsAgainst: number;
    pointsPerMatch: string;
    goalsForPerMatch: string;
    goalsAgainstPerMatch: string;
    form: string[];
  };
  advanced: {
    cleanSheets: { total: { percent: string; count: string }; home: { percent: string; count: string }; away: { percent: string; count: string } };
    btts: { total: { percent: string; count: string }; home: { percent: string; count: string }; away: { percent: string; count: string } };
    failedToScore: { total: { percent: string; count: string }; home: { percent: string; count: string }; away: { percent: string; count: string } };
  };
}

export async function getTeamStats(url: string): Promise<{ stats?: TeamStats; error?: string }> {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Referer': 'https://footystats.org/',
      },
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      return { error: 'Failed to fetch team page' };
    }

    const html = await response.text();
    const stats = parseTeamStats(html);
    return { stats };
  } catch (error) {
    console.error('Get stats error:', error);
    return { error: 'Failed to parse team stats' };
  }
}

function parseTeamStats(html: string): TeamStats {
  // Initialize default stats
  const stats: TeamStats = {
    overview: { played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, pointsPerMatch: '0.00', goalsForPerMatch: '0.00', goalsAgainstPerMatch: '0.00', form: [] },
    home: { played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, pointsPerMatch: '0.00', goalsForPerMatch: '0.00', goalsAgainstPerMatch: '0.00', form: [] },
    away: { played: 0, wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0, pointsPerMatch: '0.00', goalsForPerMatch: '0.00', goalsAgainstPerMatch: '0.00', form: [] },
    advanced: {
      cleanSheets: { 
        total: { percent: '0%', count: '' }, 
        home: { percent: '0%', count: '' }, 
        away: { percent: '0%', count: '' } 
      },
      btts: { 
        total: { percent: '0%', count: '' }, 
        home: { percent: '0%', count: '' }, 
        away: { percent: '0%', count: '' } 
      },
      failedToScore: { 
        total: { percent: '0%', count: '' }, 
        home: { percent: '0%', count: '' }, 
        away: { percent: '0%', count: '' } 
      }
    }
  };

  try {
    // Parse O G B M Table (Standard FootyStats structure)
    
    const parseRow = (label: string) => {
      const regex = new RegExp(`>\\s*${label}\\s*<\\/td>\\s*<td[^>]*>(\\d+)<\\/td>\\s*<td[^>]*>(\\d+)<\\/td>\\s*<td[^>]*>(\\d+)<\\/td>\\s*<td[^>]*>(\\d+)<\\/td>`, 'i');
      const match = html.match(regex);
      if (match) {
        return {
          played: parseInt(match[1]),
          wins: parseInt(match[2]),
          draws: parseInt(match[3]),
          losses: parseInt(match[4]),
          goalsFor: 0, // Placeholder
          goalsAgainst: 0 // Placeholder
        };
      }
      return null;
    };

    const totalRow = parseRow('Toplam');
    const homeRow = parseRow('Ev Sahibi');
    const awayRow = parseRow('Deplasman');

    if (totalRow) Object.assign(stats.overview, totalRow);
    if (homeRow) Object.assign(stats.home, homeRow);
    if (awayRow) Object.assign(stats.away, awayRow);

    // Calculations
    const calcStats = (s: any) => {
      if (s.played > 0) {
        s.pointsPerMatch = ((s.wins * 3 + s.draws) / s.played).toFixed(2);
      } else {
        s.pointsPerMatch = '0.00';
        s.goalsForPerMatch = '0.00';
        s.goalsAgainstPerMatch = '0.00';
      }
    };

    calcStats(stats.overview);
    calcStats(stats.home);
    calcStats(stats.away);

    // --- NEW: Parse Goals Ratings and Averages (Atılan Gol / Yenilen Gol / Form) ---
    
    // 1. Atılan Gol (Attack)
    // Capture class (group 1) and text (group 2)
    const attackRegex = /<div class=["']row info-box attack["']>[\s\S]*?<h4>.*?<span class=["']normal["']>-<\/span>\s*<span class=["']([^"']+)["']>([^<]+)<\/span>[\s\S]*?<h4[^>]*goals-scored[^>]*>([\d.]+)<\/h4>/i;
    const attackMatch = html.match(attackRegex);
    if (attackMatch) {
      stats.overview.goalsForRatingClass = attackMatch[1]; // e.g. "red3", "green1"
      stats.overview.goalsForRating = attackMatch[2].trim(); // e.g. "Kötü"
      stats.overview.goalsForPerMatch = attackMatch[3]; // e.g. "1.00"
    }

    // 2. Yenilen Gol (Defence)
    const defenceRegex = /<div class=["']row info-box defence["']>[\s\S]*?<h4>.*?<span class=["']normal["']>-<\/span>\s*<span class=["']([^"']+)["']>([^<]+)<\/span>[\s\S]*?<h4[^>]*goals-scored[^>]*>([\d.]+)<\/h4>/i;
    const defenceMatch = html.match(defenceRegex);
    if (defenceMatch) {
      stats.overview.goalsAgainstRatingClass = defenceMatch[1];
      stats.overview.goalsAgainstRating = defenceMatch[2].trim();
      stats.overview.goalsAgainstPerMatch = defenceMatch[3];
    }

    // 3. Form
    // <div class="row info-box form"><h4>Form <span class="normal">-</span> <span class="red3">Çok Kötü</span></h4>...
    const formRegex = /<div class=["']row info-box form["']>[\s\S]*?<h4>.*?<span class=["']normal["']>-<\/span>\s*<span class=["']([^"']+)["']>([^<]+)<\/span>/i;
    const formMatch = html.match(formRegex);
    if (formMatch) {
      stats.overview.formRatingClass = formMatch[1];
      stats.overview.formRating = formMatch[2].trim();
    }

    // 4. Season Detailed Stats
    // <p class="w100 pt05e pb05e pr mild-small lh14e">• <strong ...>...
    const pRegex = /<p class=["']w100 pt05e pb05e pr mild-small lh14e["']>([\s\S]*?)<\/p>/g;
    const seasonStats: string[] = [];
    let pMatch;
    while ((pMatch = pRegex.exec(html)) !== null) {
        // Strip tags to get clean text
        let text = pMatch[1].replace(/<[^>]+>/g, '').trim();
        // Remove bullet points (entity or char)
        text = text.replace(/&bull;/g, '').replace(/•/g, '').trim();
        if (text) seasonStats.push(text);
    }
    stats.overview.seasonDetailedStats = seasonStats;

    // 5. League Ranking
    // <p class="mild-small dark-gray lh14e mt05e">• <strong>Fenerbahçe Süper Lig Puan Tablosunda 2. sırada.</strong></p>
    const rankingRegex = /<p class=["']mild-small dark-gray lh14e mt05e["']>[\s\S]*?<strong>([\s\S]*?)<\/strong><\/p>/i;
    const rankingMatch = html.match(rankingRegex);
    if (rankingMatch) {
      let text = rankingMatch[1].replace(/<[^>]+>/g, '').trim();
      stats.overview.leagueRanking = text;
    }

    // 6. Other Stats (Diğer İstatistikler)
    // <table class="w100 stats-to-odds-table">...</table>
    const otherStatsRegex = /<table class=["']w100 stats-to-odds-table["']>([\s\S]*?)<\/table>/i;
    const otherStatsMatch = html.match(otherStatsRegex);
    if (otherStatsMatch) {
      const rows = otherStatsMatch[1].split('<tr');
      const otherStats: { label: string; value: string }[] = [];
      
      rows.forEach(row => {
        const labelMatch = row.match(/<div class=["']dFlex flex-center mild-small dark-gray semi-bold["']>([\s\S]*?)<\/div>/i);
        const valueMatch = row.match(/<td class=["']semi-bold w50["']>([\s\S]*?)<\/td>/i);
        
        if (labelMatch && valueMatch) {
          otherStats.push({
            label: labelMatch[1].trim(),
            value: valueMatch[1].trim()
          });
        }
      });
      stats.overview.otherStats = otherStats;
    }

    // 7. Half-Time Stats (İlk Yarı)
    // <div class="club-performance csftsbttstable widget fl widget-width col-sm-12"><table>...</table></div>
    const htStatsRegex = /<div class=["']club-performance csftsbttstable widget fl widget-width col-sm-12["']>[\s\S]*?<table[^>]*>([\s\S]*?)<\/table>/i;
    const htMatch = html.match(htStatsRegex);
    if (htMatch) {
      const rows = htMatch[1].split('<tr');
      
      const parseHTRow = (rowHtml: string) => {
        const cells = rowHtml.match(/<td[^>]*>([\s\S]*?)<\/td>/g);
        if (cells && cells.length >= 4) {
          const clean = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
          return {
            win: clean(cells[1]),
            draw: clean(cells[2]),
            loss: clean(cells[3])
          };
        }
        return { win: '0%', draw: '0%', loss: '0%' };
      };

      rows.forEach(row => {
        if (row.includes('Toplam')) stats.overview.halfTimeStats = { ...stats.overview.halfTimeStats, total: parseHTRow(row) };
        if (row.includes('Ev Sahibi')) stats.overview.halfTimeStats = { ...stats.overview.halfTimeStats, home: parseHTRow(row) };
        if (row.includes('Deplasman')) stats.overview.halfTimeStats = { ...stats.overview.halfTimeStats, away: parseHTRow(row) };
      });
    }

    // Parse Advanced Stats (GYM, KG, GAM)
    const advancedTableRegex = /<table[^>]*>[\s\S]*?class=["']cs["'][\s\S]*?class=["']btts["'][\s\S]*?<\/table>/i;
    const tableMatch = html.match(advancedTableRegex);
    const advancedTableHtml = tableMatch ? tableMatch[0] : html;

    const parseCellContent = (content: string) => {
      if (!content) return { percent: '0%', count: '' };
      
      const percentMatch = content.match(/(\d+%)/);
      const percent = percentMatch ? percentMatch[1] : '0%';
      
      const countMatch = content.match(/\(([^)]+)\)/);
      const count = countMatch ? `(${countMatch[1]})` : '';
      
      return { percent, count };
    };

    // Split by <tr to isolate rows
    const rows = advancedTableHtml.split('<tr');

    rows.forEach(row => {
      const isTotal = />\s*Toplam\s*<\/td>/i.test(row);
      const isHome = />\s*Ev Sahibi\s*<\/td>/i.test(row);
      const isAway = />\s*Deplasman\s*<\/td>/i.test(row);
      
      if (!isTotal && !isHome && !isAway) return;

      const csMatch = row.match(/<td\s+class=["']cs["'][^>]*>([\s\S]*?)<\/td>/i);
      const bttsMatch = row.match(/<td\s+class=["']btts["'][^>]*>([\s\S]*?)<\/td>/i);
      const ftsMatch = row.match(/<td\s+class=["']fts["'][^>]*>([\s\S]*?)<\/td>/i);

      const cleanSheets = parseCellContent(csMatch ? csMatch[1] : '');
      const btts = parseCellContent(bttsMatch ? bttsMatch[1] : '');
      const failedToScore = parseCellContent(ftsMatch ? ftsMatch[1] : '');

      if (isTotal) {
        stats.advanced.cleanSheets.total = cleanSheets;
        stats.advanced.btts.total = btts;
        stats.advanced.failedToScore.total = failedToScore;
      } else if (isHome) {
        stats.advanced.cleanSheets.home = cleanSheets;
        stats.advanced.btts.home = btts;
        stats.advanced.failedToScore.home = failedToScore;
      } else if (isAway) {
        stats.advanced.cleanSheets.away = cleanSheets;
        stats.advanced.btts.away = btts;
        stats.advanced.failedToScore.away = failedToScore;
      }
    });
    
    // Parse Form (Son 5)
    const parseFormForRow = (rowLabel: string): string[] => {
      const rowRegex = new RegExp(`<td[^>]*>\\s*${rowLabel}\\s*</td>[\\s\\S]*?<ul\\s+class=["']form-run["'][^>]*>([\\s\\S]*?)</ul>`, 'i');
      const rowMatch = html.match(rowRegex);
      
      if (rowMatch && rowMatch[1]) {
        const formRegex = /<a\s+class=["']form-run-box["'][^>]*>([GBM])<\/a>/gi;
        const matches = [...rowMatch[1].matchAll(formRegex)].map(m => m[1].toUpperCase());
        return matches.slice(0, 5);
      }
      return [];
    };
    
    stats.overview.form = parseFormForRow('Toplam');
    stats.home.form = parseFormForRow('Ev Sahibi');
    stats.away.form = parseFormForRow('Deplasman');

  } catch (e) {
    console.error('Parsing error details:', e);
  }

  return stats;
}
