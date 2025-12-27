import { NextResponse } from 'next/server';
import { scrapeDailyMatches } from '@/lib/scraper';

export async function GET() {
  try {
    const matches = await scrapeDailyMatches();
    
    if (matches.length === 0) {
      return NextResponse.json({ error: 'Maç bulunamadı veya veri çekilemedi.' }, { status: 404 });
    }

    return NextResponse.json(matches);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Sunucu hatası' }, { status: 500 });
  }
}
