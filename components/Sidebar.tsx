'use client'
import Link from 'next/link'
import { useEffect } from 'react'

interface SidebarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function Sidebar({ activeTab = 'overview', onTabChange }: SidebarProps) {
  useEffect(() => {
    // Initialize GSAP animations
    if (typeof window !== 'undefined' && window.gsap) {
      // Animate logo
      window.gsap.to('.logo', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      });

      // Animate navigation items
      window.gsap.to('.nav-item', {
        opacity: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.3,
        ease: "power2.out"
      });
    }
  }, []);

  const handleTabClick = (tab: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onTabChange) {
      onTabChange(tab);
    }
  };

  return (
    <aside className="hidden md:block" style={{
      background: 'var(--primary)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        content: '',
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(180deg, rgba(66, 153, 225, 0.1) 0%, transparent 100%)',
        pointerEvents: 'none'
      }}></div>
      
      <div style={{
        position: 'relative',
        zIndex: 1,
        height: '100vh',
        padding: '2rem',
        color: 'white'
      }}>
        <div 
          className="logo"
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '3rem',
            opacity: 0,
            transform: 'translateY(-20px)'
          }}
        >
          Faculty Dashboard
        </div>
        
        <nav>
          {[
            { key: 'overview', label: '📊 Overview', href: '/' },
            { key: 'attendance', label: '📱 Start Attendance', href: '#' },
            { key: 'history', label: '📋 History', href: '#' },
            { key: 'analytics', label: '📈 Analytics', href: '#' },
            { key: 'calendar', label: '📅 Calendar', href: '#' },
            { key: 'settings', label: '⚙️ Settings', href: '#' }
          ].map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => handleTabClick(item.key, e)}
              className={`nav-item block ${activeTab === item.key ? 'active' : ''}`}
              style={{
                display: 'block',
                padding: '1rem 1.5rem',
                marginBottom: '0.5rem',
                borderRadius: '12px',
                textDecoration: 'none',
                color: activeTab === item.key ? 'white' : 'rgba(255, 255, 255, 0.8)',
                background: activeTab === item.key ? 'var(--accent)' : 'transparent',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                opacity: 0,
                transform: 'translateX(-20px)'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== item.key) {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateX(5px)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== item.key) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                  e.currentTarget.style.transform = 'translateX(0)';
                }
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        
        <div style={{ 
          marginTop: '2rem', 
          padding: '1rem', 
          background: 'rgba(255, 255, 255, 0.1)', 
          borderRadius: '12px', 
          fontSize: '0.875rem' 
        }}>
          Manage classes, attendance, and analytics with advanced AI-powered insights.
        </div>
      </div>
    </aside>
  )
}