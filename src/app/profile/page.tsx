import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { User, CreditCard, Shield, LogOut } from 'lucide-react'
import { signout } from '../auth/actions'

export default async function ProfilePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const tier = profile?.subscription_tier || 'free'

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'pro': return 'var(--primary)'
      case 'normal': return '#3b82f6'
      default: return 'var(--text-muted)'
    }
  }

  const getTierLabel = (tier: string) => {
    switch (tier) {
      case 'pro': return 'PRO Üyelik'
      case 'normal': return 'Normal Üyelik'
      default: return 'Ücretsiz Üyelik'
    }
  }

  return (
    <div className="container" style={{ padding: '2rem 0', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Profilim</h1>

      <div style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        
        {/* User Info Card */}
        <div style={{ background: 'var(--surface)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={32} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{profile?.full_name || 'Kullanıcı'}</h2>
              <p style={{ color: 'var(--text-secondary)' }}>{user.email}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'var(--background)', borderRadius: '0.5rem' }}>
              <span>Üyelik Durumu</span>
              <span style={{ fontWeight: '600', color: getTierColor(tier) }}>{getTierLabel(tier)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'var(--background)', borderRadius: '0.5rem' }}>
              <span>Kayıt Tarihi</span>
              <span>{new Date(user.created_at).toLocaleDateString('tr-TR')}</span>
            </div>
          </div>
        </div>

        {/* Membership Actions Card */}
        <div style={{ background: 'var(--surface)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--glass-border)' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CreditCard size={20} />
            Üyelik İşlemleri
          </h3>
          
          {tier === 'free' && (
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                Daha fazla özellik ve analiz için üyeliğinizi yükseltin.
              </p>
              <button className="btn btn-primary" style={{ width: '100%' }}>
                Pro Üyeliğe Geç
              </button>
            </div>
          )}

           {tier === 'pro' && (
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ marginBottom: '1rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={16} />
                Pro üyelik avantajlarından yararlanıyorsunuz.
              </p>
            </div>
          )}

          <form action={signout}>
            <button type="submit" className="btn btn-outline" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <LogOut size={18} />
              Çıkış Yap
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}
