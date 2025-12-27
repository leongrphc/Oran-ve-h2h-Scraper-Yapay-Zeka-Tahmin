import { Coupon } from '@/types';
import { CheckCircle, AlertTriangle } from 'lucide-react';

interface CouponCardProps {
  coupon: Coupon;
}

export default function CouponCard({ coupon }: CouponCardProps) {
  const isBanko = coupon.type === 'BANKO';
  
  return (
    <div className="card" style={{ border: isBanko ? '1px solid var(--secondary)' : '1px solid var(--primary)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {isBanko ? <CheckCircle size={20} color="var(--secondary)" /> : <AlertTriangle size={20} color="var(--primary)" />}
          <h3 style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>{coupon.title}</h3>
        </div>
        <span style={{ 
          backgroundColor: isBanko ? 'rgba(16, 185, 129, 0.1)' : 'rgba(139, 92, 246, 0.1)', 
          color: isBanko ? 'var(--secondary)' : 'var(--primary)',
          padding: '0.25rem 0.75rem',
          borderRadius: 'var(--radius-sm)',
          fontSize: '0.875rem',
          fontWeight: '600'
        }}>
          {coupon.totalOdds.toFixed(2)} Oran
        </span>
      </div>

      {coupon.description && (
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          {coupon.description}
        </p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {coupon.matches.map((match) => (
          <div key={match.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            <span style={{ flex: 1 }}>{match.homeTeam} - {match.awayTeam}</span>
            <span style={{ fontWeight: 'bold', color: 'var(--primary)', minWidth: '80px', textAlign: 'right' }}>
              {match.prediction}
              {match.estimatedOdds && (
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.25rem' }}>
                  ({match.estimatedOdds.toFixed(2)})
                </span>
              )}
            </span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Güven: %{coupon.confidence}</span>
        <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
          Kuponu Oyna
        </button>
      </div>
    </div>
  );
}
