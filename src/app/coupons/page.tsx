import { scrapeDailyMatches } from '@/lib/scraper';
import { generateCoupons } from '@/lib/couponGenerator';
import CouponCard from '@/components/CouponCard';
import { Ticket } from 'lucide-react';

export default async function CouponsPage() {
  const matches = await scrapeDailyMatches();
  const coupons = generateCoupons(matches);

  return (
    <main className="container" style={{ padding: '4rem 1rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Hazır Kuponlar</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
          Yapay zeka ve uzman ekibimizin hazırladığı günlük kupon önerileri.
        </p>
      </header>

      <div className="grid-layout" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
        {coupons.map(coupon => (
          <CouponCard key={coupon.id} coupon={coupon} />
        ))}
      </div>
    </main>
  );
}
