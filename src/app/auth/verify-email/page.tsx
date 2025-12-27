import Link from 'next/link'

export default function VerifyEmailPage() {
  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ width: '100%', maxWidth: '500px', padding: '3rem', background: 'var(--surface)', borderRadius: '1rem', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>📧 Mailini Kontrol Et</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
          Kayıt işlemini tamamlamak için e-posta adresine bir doğrulama bağlantısı gönderdik. Lütfen gelen kutunu kontrol et ve bağlantıya tıkla.
        </p>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <p>Mail gelmedi mi? Spam klasörünü kontrol etmeyi unutma.</p>
          <div style={{ marginTop: '1.5rem' }}>
            <Link href="/login" className="btn btn-outline">
              Giriş Sayfasına Dön
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
