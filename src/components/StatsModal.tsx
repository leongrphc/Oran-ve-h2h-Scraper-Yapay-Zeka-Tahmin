'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { StatItem } from '@/app/actions/statistics';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  items: StatItem[];
  allStatsUrl: string;
}

export default function StatsModal({ isOpen, onClose, title, items, allStatsUrl }: StatsModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        animation: 'fadeIn 0.2s ease-out'
      }}
      onClick={onClose}
    >
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
      
      <div 
        className="card"
        style={{
          maxWidth: '800px',
          width: '100%',
          maxHeight: '80vh',
          overflow: 'auto',
          padding: '2rem',
          position: 'relative',
          animation: 'slideUp 0.3s ease-out'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          marginBottom: '1.5rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--glass-border)'
        }}>
          <h2 style={{ 
            fontSize: '1.5rem', 
            fontWeight: '700',
            margin: 0,
            color: 'var(--text-main)'
          }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--surface-hover)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text-main)',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--surface-active)';
              e.currentTarget.style.transform = 'rotate(90deg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--surface-hover)';
              e.currentTarget.style.transform = 'rotate(0deg)';
            }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Stats List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {items.map((item, index) => (
            <div 
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem',
                background: 'var(--surface-hover)',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--glass-border)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--surface-active)';
                e.currentTarget.style.borderColor = 'rgba(249, 115, 22, 0.3)';
                e.currentTarget.style.transform = 'translateX(4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--surface-hover)';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ 
                  fontSize: '1.5rem',
                  minWidth: '2rem',
                  textAlign: 'center'
                }}>
                  {item.flag}
                </span>
                <div>
                  <div style={{ 
                    fontSize: '1rem',
                    color: 'var(--text-main)',
                    fontWeight: '500',
                    marginBottom: '0.25rem'
                  }}>
                    {item.league}
                  </div>
                  {item.keyStats && item.keyStats.length > 0 && (
                    <div style={{ 
                      fontSize: '0.85rem',
                      color: 'var(--text-muted)',
                      display: 'flex',
                      gap: '1rem',
                      flexWrap: 'wrap'
                    }}>
                      {item.keyStats.slice(0, 3).map((stat, i) => (
                        <span key={i}>
                          {stat.label}: <strong>{stat.value}</strong>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div style={{
                background: item.percentage.includes('100') 
                  ? 'rgba(16, 185, 129, 0.15)' 
                  : 'rgba(59, 130, 246, 0.15)',
                color: item.percentage.includes('100') ? '#10b981' : '#3b82f6',
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                fontSize: '0.95rem',
                fontWeight: '700',
                minWidth: '4rem',
                textAlign: 'center'
              }}>
                {item.percentage}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
