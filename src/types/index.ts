export type SubscriptionTier = 'FREE' | 'NORMAL' | 'PRO';

export interface Odds {
  home: number;
  draw: number;
  away: number;
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  date: string; // ISO string
  time: string;
  odds: Odds;
  isLive?: boolean;
}

export interface Analysis {
  matchId: string;
  prediction: string;
  confidence: number; // 0-100
  reasoning: string;
  aiModel: string;
  scorePrediction?: string;
  keyStats?: {
    homePros: string[];
    awayPros: string[];
  };
  alternativeBets?: {
    name: string;
    prediction: string;
    confidence: number;
  }[];
}

export type BetType = 
  | 'MS1' // Home Win
  | 'MSX' // Draw
  | 'MS2' // Away Win
  | 'OVER_2_5' // Over 2.5 Goals
  | 'UNDER_2_5' // Under 2.5 Goals
  | 'BTTS_YES' // Both Teams to Score - Yes
  | 'BTTS_NO' // Both Teams to Score - No
  | 'HT_FT' // Half-Time/Full-Time
  | 'DOUBLE_CHANCE' // Double Chance (1X, X2, 12)
  | 'EXACT_SCORE'; // Exact Score Prediction

export interface CouponMatch extends Match {
  betType: BetType;
  prediction: string; // e.g., "1", "Over 2.5", "1-1", "1X"
  estimatedOdds?: number; // Estimated odds for this bet type
}

export interface Coupon {
  id: string;
  title: string;
  type: 'BANKO' | 'SURPRISE' | 'SYSTEM';
  matches: CouponMatch[];
  totalOdds: number;
  confidence: number;
  description?: string; // Brief description of the coupon strategy
}

