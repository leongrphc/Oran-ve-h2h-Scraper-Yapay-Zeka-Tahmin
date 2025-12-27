import { NextResponse } from 'next/server';
import { analyzeMatchWithGemini } from '@/lib/gemini';
import { Match } from '@/types';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const match: Match = body.match;

    if (!match) {
      return NextResponse.json({ error: 'Maç verisi gerekli' }, { status: 400 });
    }

    const analysis = await analyzeMatchWithGemini(match);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Analiz yapılamadı' }, { status: 500 });
  }
}
