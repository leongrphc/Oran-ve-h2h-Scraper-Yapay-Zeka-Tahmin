import { Match, Coupon, CouponMatch, BetType } from '@/types';

// ============================================
// INTELLIGENT ANALYSIS FUNCTIONS
// ============================================

/**
 * Analyzes odds to predict Over/Under 2.5 Goals
 * Logic: Low odds on both sides + high draw = defensive match (Under)
 *        High odds on both sides + low draw = offensive match (Over)
 */
function predictOverUnder(match: Match): { prediction: 'OVER_2_5' | 'UNDER_2_5', confidence: number, estimatedOdds: number } {
  const { home, draw, away } = match.odds;
  
  // Defensive match indicators (Under 2.5)
  if (draw >= 3.0 && home <= 2.0 && away <= 2.0) {
    return { prediction: 'UNDER_2_5', confidence: 75, estimatedOdds: 1.65 };
  }
  
  // Very defensive (both teams weak attack)
  if (draw >= 3.5 && home >= 2.5 && away >= 2.5) {
    return { prediction: 'UNDER_2_5', confidence: 70, estimatedOdds: 1.60 };
  }
  
  // Offensive match indicators (Over 2.5)
  // One-sided match with strong favorite
  if (home <= 1.40 || away <= 1.40) {
    return { prediction: 'OVER_2_5', confidence: 80, estimatedOdds: 1.55 };
  }
  
  // Balanced competitive match
  if (draw <= 3.0 && home >= 2.0 && home <= 3.5 && away >= 2.0 && away <= 3.5) {
    return { prediction: 'OVER_2_5', confidence: 72, estimatedOdds: 1.70 };
  }
  
  // Default to Over for competitive matches
  return { prediction: 'OVER_2_5', confidence: 65, estimatedOdds: 1.75 };
}

/**
 * Predicts Both Teams to Score (BTTS)
 * Logic: Balanced odds = both teams capable of scoring
 *        One-sided match = likely only one team scores
 */
function predictBTTS(match: Match): { prediction: 'BTTS_YES' | 'BTTS_NO', confidence: number, estimatedOdds: number } {
  const { home, draw, away } = match.odds;
  
  // Very one-sided match (BTTS No)
  if (home <= 1.30 || away <= 1.30) {
    return { prediction: 'BTTS_NO', confidence: 85, estimatedOdds: 1.50 };
  }
  
  // Strong favorite (BTTS No)
  if (home <= 1.60 || away <= 1.60) {
    return { prediction: 'BTTS_NO', confidence: 70, estimatedOdds: 1.60 };
  }
  
  // Balanced match with low draw odds (both attacking)
  if (draw <= 3.2 && home >= 2.0 && away >= 2.0) {
    return { prediction: 'BTTS_YES', confidence: 78, estimatedOdds: 1.65 };
  }
  
  // High draw odds (defensive teams, unlikely both score)
  if (draw >= 3.8) {
    return { prediction: 'BTTS_NO', confidence: 68, estimatedOdds: 1.55 };
  }
  
  // Default to Yes for competitive matches
  return { prediction: 'BTTS_YES', confidence: 65, estimatedOdds: 1.70 };
}

/**
 * Predicts Half-Time/Full-Time result
 * Logic: Strong favorites likely lead from start
 *        Balanced matches often draw at HT
 */
function predictHTFT(match: Match): { prediction: string, confidence: number, estimatedOdds: number } {
  const { home, away } = match.odds;
  
  // Very strong home favorite (1/1)
  if (home <= 1.30) {
    return { prediction: '1/1', confidence: 88, estimatedOdds: 2.20 };
  }
  
  // Strong home favorite (X/1 or 1/1)
  if (home <= 1.60) {
    return { prediction: 'X/1', confidence: 75, estimatedOdds: 3.50 };
  }
  
  // Very strong away favorite (2/2)
  if (away <= 1.30) {
    return { prediction: '2/2', confidence: 88, estimatedOdds: 2.20 };
  }
  
  // Strong away favorite (X/2 or 2/2)
  if (away <= 1.60) {
    return { prediction: 'X/2', confidence: 75, estimatedOdds: 3.50 };
  }
  
  // Balanced match (X/X)
  if (home >= 2.5 && away >= 2.5) {
    return { prediction: 'X/X', confidence: 65, estimatedOdds: 4.50 };
  }
  
  // Slight home advantage
  return { prediction: 'X/1', confidence: 60, estimatedOdds: 4.00 };
}

/**
 * Predicts Double Chance for safe bets
 */
function predictDoubleChance(match: Match): { prediction: string, confidence: number, estimatedOdds: number } {
  const { home, away } = match.odds;
  
  // Strong home favorite (1X)
  if (home <= 1.50) {
    return { prediction: '1X', confidence: 95, estimatedOdds: 1.15 };
  }
  
  // Strong away favorite (X2)
  if (away <= 1.50) {
    return { prediction: 'X2', confidence: 95, estimatedOdds: 1.15 };
  }
  
  // Moderate home favorite
  if (home <= 2.0) {
    return { prediction: '1X', confidence: 85, estimatedOdds: 1.25 };
  }
  
  // Moderate away favorite
  if (away <= 2.0) {
    return { prediction: 'X2', confidence: 85, estimatedOdds: 1.25 };
  }
  
  // Balanced - exclude draw (12)
  return { prediction: '12', confidence: 75, estimatedOdds: 1.35 };
}

/**
 * Predicts exact score based on odds
 */
function predictExactScore(match: Match): { prediction: string, confidence: number, estimatedOdds: number } {
  const { home, away } = match.odds;
  
  // Very strong home favorite
  if (home <= 1.25) {
    return { prediction: '3-0', confidence: 45, estimatedOdds: 8.50 };
  }
  
  if (home <= 1.50) {
    return { prediction: '2-0', confidence: 50, estimatedOdds: 7.00 };
  }
  
  if (home <= 1.80) {
    return { prediction: '2-1', confidence: 48, estimatedOdds: 6.50 };
  }
  
  // Very strong away favorite
  if (away <= 1.25) {
    return { prediction: '0-3', confidence: 45, estimatedOdds: 8.50 };
  }
  
  if (away <= 1.50) {
    return { prediction: '0-2', confidence: 50, estimatedOdds: 7.00 };
  }
  
  if (away <= 1.80) {
    return { prediction: '1-2', confidence: 48, estimatedOdds: 6.50 };
  }
  
  // Balanced match
  return { prediction: '1-1', confidence: 42, estimatedOdds: 5.50 };
}

// ============================================
// COUPON GENERATORS
// ============================================

export function generateCoupons(matches: Match[]): Coupon[] {
  if (matches.length === 0) return [];

  const coupons: Coupon[] = [];

  // 1. Premium Banko (Ultra Safe - MS1 only)
  const premiumMatches = matches
    .filter(m => m.odds.home >= 1.05 && m.odds.home <= 1.30 && m.odds.away >= 5.0 && m.odds.draw >= 4.0)
    .sort((a, b) => a.odds.home - b.odds.home)
    .slice(0, 5);

  if (premiumMatches.length >= 3) {
    const couponMatches: CouponMatch[] = premiumMatches.map(m => ({
      ...m,
      betType: 'MS1' as BetType,
      prediction: '1',
      estimatedOdds: m.odds.home
    }));
    
    const totalOdds = couponMatches.reduce((acc, m) => acc * (m.estimatedOdds || 1), 1);
    const confidence = couponMatches.length === 3 ? 99 : couponMatches.length === 4 ? 95 : 92;
    
    coupons.push({
      id: 'premium-banko',
      title: 'Premium Banko',
      type: 'BANKO',
      matches: couponMatches,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      confidence,
      description: 'Ezici favoriler - En güvenli seçimler'
    });
  }

  // 2. Gol Şöleni (Over 2.5 Goals)
  const overMatches = matches
    .map(m => ({ match: m, analysis: predictOverUnder(m) }))
    .filter(({ analysis }) => analysis.prediction === 'OVER_2_5' && analysis.confidence >= 70)
    .sort((a, b) => b.analysis.confidence - a.analysis.confidence)
    .slice(0, 4);

  if (overMatches.length >= 3) {
    const couponMatches: CouponMatch[] = overMatches.map(({ match, analysis }) => ({
      ...match,
      betType: 'OVER_2_5' as BetType,
      prediction: 'Üst 2.5',
      estimatedOdds: analysis.estimatedOdds
    }));
    
    const totalOdds = couponMatches.reduce((acc, m) => acc * (m.estimatedOdds || 1), 1);
    const avgConfidence = Math.round(overMatches.reduce((acc, { analysis }) => acc + analysis.confidence, 0) / overMatches.length);
    
    coupons.push({
      id: 'over-goals',
      title: 'Gol Şöleni',
      type: 'SYSTEM',
      matches: couponMatches,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      confidence: avgConfidence,
      description: 'Üst 2.5 Gol - Gollü maçlar'
    });
  }

  // 3. Karşılıklı Gol (BTTS Yes)
  const bttsMatches = matches
    .map(m => ({ match: m, analysis: predictBTTS(m) }))
    .filter(({ analysis }) => analysis.prediction === 'BTTS_YES' && analysis.confidence >= 70)
    .sort((a, b) => b.analysis.confidence - a.analysis.confidence)
    .slice(0, 4);

  if (bttsMatches.length >= 3) {
    const couponMatches: CouponMatch[] = bttsMatches.map(({ match, analysis }) => ({
      ...match,
      betType: 'BTTS_YES' as BetType,
      prediction: 'KG Var',
      estimatedOdds: analysis.estimatedOdds
    }));
    
    const totalOdds = couponMatches.reduce((acc, m) => acc * (m.estimatedOdds || 1), 1);
    const avgConfidence = Math.round(bttsMatches.reduce((acc, { analysis }) => acc + analysis.confidence, 0) / bttsMatches.length);
    
    coupons.push({
      id: 'btts-yes',
      title: 'Karşılıklı Gol',
      type: 'SYSTEM',
      matches: couponMatches,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      confidence: avgConfidence,
      description: 'Her iki takım da gol atar'
    });
  }

  // 4. Savunma Duvarı (Under 2.5 Goals)
  const underMatches = matches
    .map(m => ({ match: m, analysis: predictOverUnder(m) }))
    .filter(({ analysis }) => analysis.prediction === 'UNDER_2_5' && analysis.confidence >= 70)
    .sort((a, b) => b.analysis.confidence - a.analysis.confidence)
    .slice(0, 4);

  if (underMatches.length >= 3) {
    const couponMatches: CouponMatch[] = underMatches.map(({ match, analysis }) => ({
      ...match,
      betType: 'UNDER_2_5' as BetType,
      prediction: 'Alt 2.5',
      estimatedOdds: analysis.estimatedOdds
    }));
    
    const totalOdds = couponMatches.reduce((acc, m) => acc * (m.estimatedOdds || 1), 1);
    const avgConfidence = Math.round(underMatches.reduce((acc, { analysis }) => acc + analysis.confidence, 0) / underMatches.length);
    
    coupons.push({
      id: 'under-goals',
      title: 'Savunma Duvarı',
      type: 'BANKO',
      matches: couponMatches,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      confidence: avgConfidence,
      description: 'Alt 2.5 Gol - Az gollü maçlar'
    });
  }

  // 5. Çifte Şans Güvencesi (Double Chance)
  const dcMatches = matches
    .filter(m => m.odds.home <= 2.0 || m.odds.away <= 2.0)
    .map(m => ({ match: m, analysis: predictDoubleChance(m) }))
    .filter(({ analysis }) => analysis.confidence >= 85)
    .sort((a, b) => b.analysis.confidence - a.analysis.confidence)
    .slice(0, 5);

  if (dcMatches.length >= 3) {
    const couponMatches: CouponMatch[] = dcMatches.map(({ match, analysis }) => ({
      ...match,
      betType: 'DOUBLE_CHANCE' as BetType,
      prediction: analysis.prediction,
      estimatedOdds: analysis.estimatedOdds
    }));
    
    const totalOdds = couponMatches.reduce((acc, m) => acc * (m.estimatedOdds || 1), 1);
    const avgConfidence = Math.round(dcMatches.reduce((acc, { analysis }) => acc + analysis.confidence, 0) / dcMatches.length);
    
    coupons.push({
      id: 'double-chance',
      title: 'Çifte Şans Güvencesi',
      type: 'BANKO',
      matches: couponMatches,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      confidence: avgConfidence,
      description: 'Çifte şans ile güvenli bahis'
    });
  }

  // 6. İlk Yarı Bankosu (HT/FT)
  const htftMatches = matches
    .filter(m => m.odds.home <= 1.80 || m.odds.away <= 1.80)
    .map(m => ({ match: m, analysis: predictHTFT(m) }))
    .filter(({ analysis }) => analysis.confidence >= 75)
    .sort((a, b) => b.analysis.confidence - a.analysis.confidence)
    .slice(0, 3);

  if (htftMatches.length >= 2) {
    const couponMatches: CouponMatch[] = htftMatches.map(({ match, analysis }) => ({
      ...match,
      betType: 'HT_FT' as BetType,
      prediction: analysis.prediction,
      estimatedOdds: analysis.estimatedOdds
    }));
    
    const totalOdds = couponMatches.reduce((acc, m) => acc * (m.estimatedOdds || 1), 1);
    const avgConfidence = Math.round(htftMatches.reduce((acc, { analysis }) => acc + analysis.confidence, 0) / htftMatches.length);
    
    coupons.push({
      id: 'ht-ft',
      title: 'İlk Yarı Bankosu',
      type: 'SYSTEM',
      matches: couponMatches,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      confidence: avgConfidence,
      description: 'İlk Yarı/Maç Sonucu tahminleri'
    });
  }

  // 7. Klasik Banko (MS1 - Home Wins)
  const bankoMatches = matches
    .filter(m => m.odds.home >= 1.10 && m.odds.home <= 1.60)
    .sort((a, b) => a.odds.home - b.odds.home)
    .slice(0, 4);

  if (bankoMatches.length >= 3) {
    const couponMatches: CouponMatch[] = bankoMatches.map(m => ({
      ...m,
      betType: 'MS1' as BetType,
      prediction: '1',
      estimatedOdds: m.odds.home
    }));
    
    const totalOdds = couponMatches.reduce((acc, m) => acc * (m.estimatedOdds || 1), 1);
    
    coupons.push({
      id: 'classic-banko',
      title: 'Klasik Banko',
      type: 'BANKO',
      matches: couponMatches,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      confidence: 82,
      description: 'Ev sahibi galibiyetleri'
    });
  }

  // 8. Sürpriz Kupon (High Odds)
  const surpriseMatches = matches
    .filter(m => m.odds.draw >= 2.80 || m.odds.away >= 2.50)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  if (surpriseMatches.length >= 2) {
    const couponMatches: CouponMatch[] = surpriseMatches.map(m => {
      const betType = m.odds.draw > m.odds.away ? 'MSX' : 'MS2';
      const prediction = betType === 'MSX' ? 'X' : '2';
      const estimatedOdds = betType === 'MSX' ? m.odds.draw : m.odds.away;
      
      return {
        ...m,
        betType: betType as BetType,
        prediction,
        estimatedOdds
      };
    });
    
    const totalOdds = couponMatches.reduce((acc, m) => acc * (m.estimatedOdds || 1), 1);
    
    coupons.push({
      id: 'surprise',
      title: 'Sürpriz Kupon',
      type: 'SURPRISE',
      matches: couponMatches,
      totalOdds: parseFloat(totalOdds.toFixed(2)),
      confidence: 40,
      description: 'Yüksek oranlı riskli seçimler'
    });
  }

  return coupons;
}
