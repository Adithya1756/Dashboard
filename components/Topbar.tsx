'use client'
import { useEffect } from 'react'
import Cookies from 'js-cookie'

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  const role = Cookies.get('role') || 'faculty'
  const email = Cookies.get('email') || 'professor@university.edu'

  useEffect(() => {
    // Initialize header animation
    if (typeof window !== 'undefined' && window.gsap) {
      window.gsap.to('.header-title', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 0.5,
        ease: "power2.out"
      });
    }
  }, []);

  return (
    <header style={{
      background: 'var(--bg-secondary)',
      padding: '1.5rem 2rem',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(10px)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div>
          <h1 
            className="header-title"
            style={{
              fontSize: '1.75rem',
              fontWeight: 700,
              color: 'var(--primary)',
              opacity: 0,
              transform: 'translateY(-10px)',
              margin: 0
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p style={{ 
              fontSize: '0.875rem', 
              color: 'var(--text-secondary)',
              margin: '0.25rem 0 0 0' 
            }}>
              {subtitle}
            </p>
          )}
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            background: 'var(--accent)',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '20px',
            fontSize: '0.875rem',
            fontWeight: 500,
            textTransform: 'capitalize'
          }}>
            {role}
          </div>
          <span style={{
            color: 'var(--text-secondary)',
            fontSize: '0.875rem'
          }}>
            {email}
          </span>
        </div>
      </div>
    </header>
  )
}