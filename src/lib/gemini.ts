import { GoogleGenerativeAI } from '@google/generative-ai';
import { Analysis, Match } from '@/types';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function analyzeMatchWithGemini(match: Match): Promise<Analysis> {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not set');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const prompt = `
    Sen uzman bir spor analisti ve bahis danışmanısın. Aşağıdaki maç için çok detaylı bir analiz yap.
    
    Maç: ${match.homeTeam} vs ${match.awayTeam}
    Lig: ${match.league}
    Oranlar: MS 1 (${match.odds.home}), X (${match.odds.draw}), MS 2 (${match.odds.away})
    
    Lütfen şu formatta JSON olarak yanıt ver (sadece JSON, markdown yok):
    {
      "prediction": "Ana Tahmin (Örn: MS 1 & 2.5 Üst)",
      "confidence": 0-100 arası güven puanı,
      "reasoning": "Detaylı analiz ve gerekçeler (en az 3-4 cümle)",
      "scorePrediction": "Tahmini Skor (Örn: 2-1)",
      "keyStats": {
        "homePros": ["Ev sahibi için olumlu istatistik/faktör 1", "Faktör 2"],
        "awayPros": ["Deplasman için olumlu istatistik/faktör 1", "Faktör 2"]
      },
      "alternativeBets": [
        { "name": "Karşılıklı Gol", "prediction": "Var/Yok", "confidence": 85 },
        { "name": "Toplam Gol", "prediction": "2.5 Üst", "confidence": 75 }
      ]
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean up json markdown if present
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const data = JSON.parse(jsonStr);

    return {
      matchId: match.id,
      prediction: data.prediction,
      confidence: data.confidence,
      reasoning: data.reasoning,
      scorePrediction: data.scorePrediction,
      keyStats: data.keyStats,
      alternativeBets: data.alternativeBets,
      aiModel: 'PRO'
    };
  } catch (error) {
    console.error('Gemini analysis failed:', error);
    return {
      matchId: match.id,
      prediction: 'Analiz Hatası',
      confidence: 0,
      reasoning: 'Yapay zeka servisine şu an ulaşılamıyor.',
      aiModel: 'Gemini 2.0 Flash'
    };
  }
}
