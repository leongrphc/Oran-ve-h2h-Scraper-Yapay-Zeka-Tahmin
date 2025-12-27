import { scrapeDailyMatches } from '@/lib/scraper';
import { generateCoupons } from '@/lib/couponGenerator';
import MatchCard from '@/components/MatchCard';
import CouponCard from '@/components/CouponCard';
import MatchList from '@/components/MatchList';
import { Trophy, Star } from 'lucide-react';

export const dynamic = 'force-dynamic'; 

export default async function Home() {
  const matches = await scrapeDailyMatches();
  const coupons = generateCoupons(matches); 

  return (
    <main className="container" style={{ paddingBottom: '4rem' }}>
      <header style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          MOZKAN Bets
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
          Yapay zeka destekli maç analizleri ve kazandıran kupon tahminleri ile kazanmaya başla.
        </p>
      </header>

      <section style={{ marginBottom: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Star color="#eab308" size={28} />
            <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Günün Kuponları</h2>
          </div>
          <a 
            href="/coupons" 
            className="btn btn-primary" 
            style={{ 
              padding: '0.5rem 1.5rem', 
              fontSize: '0.875rem',
              textDecoration: 'none'
            }}
          >
            Daha Fazla
          </a>
        </div>
        <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
          {coupons.slice(0, 2).map(coupon => (
            <CouponCard key={coupon.id} coupon={coupon} />
          ))}
        </div>
      </section>

      <section>
        <MatchList matches={matches} />
      </section>
    </main>
  );
}
