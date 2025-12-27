'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, User, Sun, Moon, LogOut } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { signout } from '@/app/auth/actions';

interface NavbarProps {
  user?: any;
}

export default function Navbar({ user }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && (pathname === path || pathname.startsWith(`${path}/`))) return true;
    return false;
  };

  return (
    <nav style={{ 
      position: 'sticky', 
      top: 0, 
      zIndex: 100, 
      borderBottom: '1px solid var(--glass-border)', 
      padding: '1rem 0', 
      background: 'var(--surface)', 
      backdropFilter: 'var(--backdrop-blur)',
      WebkitBackdropFilter: 'var(--backdrop-blur)'
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ fontSize: '1.75rem', fontWeight: '800', letterSpacing: '-0.05em' }} className="text-gradient">
          MOZKAN Bets
        </Link>

        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link href="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Maçlar</Link>
          <Link href="/analysis" className={`nav-link ${isActive('/analysis') ? 'active' : ''}`}>Analiz</Link>
          <Link href="/analysis-v2" className={`nav-link ${isActive('/analysis-v2') ? 'active' : ''}`}>Analiz V2</Link>
          <Link href="/bahis-istatistikleri" className={`nav-link ${isActive('/bahis-istatistikleri') ? 'active' : ''}`}>Bahis İstatistikleri</Link>
          <Link href="/coupons" className={`nav-link ${isActive('/coupons') ? 'active' : ''}`}>Kuponlar</Link>
          <Link href="/pricing" className={`nav-link ${isActive('/pricing') ? 'active' : ''}`}>Üyelik</Link>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button onClick={toggleTheme} className="btn btn-outline" style={{ padding: '0.6rem', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Link href="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <User size={18} />
                </div>
                <div style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                  Profil
                </div>
              </Link>
            </div>
          ) : (
            <>
              <Link href="/login">
                <button className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '0.6rem 1.2rem' }}>
                  Giriş Yap
                </button>
              </Link>
              <Link href="/signup">
                <button className="btn btn-primary" style={{ fontSize: '0.9rem', padding: '0.6rem 1.2rem' }}>
                  Üye Ol
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
