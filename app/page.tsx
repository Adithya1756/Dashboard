'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Sidebar } from '../components/Sidebar'
import { Topbar } from '../components/Topbar'
import { ClassTabs } from '../components/ClassTabs'
import { mockClasses } from '../lib/mockData'

export default function HomePage() {
  const [selectedClass, setSelectedClass] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    // Initialize GSAP animations
    if (typeof window !== 'undefined' && window.gsap) {
      // Animate class cards
      window.gsap.utils.toArray('.class-card').forEach((card: any, i: number) => {
        window.gsap.fromTo(card,
          {
            opacity: 0,
            y: 30,
            scale: 0.95
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power2.out"
          }
        );
      });
    }
  }, []);

  const handleClassSelect = (classId: string) => {
    setSelectedClass(classId)
    setActiveTab('attendance') // Switch to attendance tab when class is selected
  }

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    if (tab === 'overview') {
      setSelectedClass(null) // Clear selected class when going back to overview
    }
  }

  if (selectedClass) {
    const selectedClassData = mockClasses.find(c => c.id === selectedClass)
    return (
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '280px 1fr', 
        minHeight: '100vh',
        gap: 0 
      }}>
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Topbar 
            title={`${selectedClassData?.name || 'Class Dashboard'}`} 
            subtitle={`${selectedClassData?.code} - Attendance Management`}
          />
          <main style={{ 
            flex: 1, 
            padding: '2rem', 
            maxWidth: '1200px', 
            margin: '0 auto',
            width: '100%'
          }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <button 
                onClick={() => setSelectedClass(null)}
                style={{
                  background: 'var(--accent)',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                ← Back to Overview
              </button>
            </div>
            <ClassTabs 
                cls={selectedClassData} 
                activeTab={activeTab}
                onTabChange={setActiveTab}
            />
          </main>
        </div>
      </div>
    )
  }

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: '280px 1fr', 
      minHeight: '100vh',
      gap: 0 
    }}>
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Topbar title="Faculty Dashboard" />
        <main style={{ 
          flex: 1, 
          padding: '2rem', 
          maxWidth: '1200px', 
          margin: '0 auto',
          width: '100%'
        }}>
          <div style={{ 
            marginBottom: '2rem', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between' 
          }}>
            <h1 style={{ 
              fontSize: '2rem', 
              fontWeight: 600, 
              margin: 0,
              color: 'var(--primary)'
            }}>
              My Classes
            </h1>
            <Link 
              href="/login" 
              style={{ 
                fontSize: '0.875rem', 
                color: 'var(--accent)', 
                textDecoration: 'none' 
              }}
            >
              Switch Account
            </Link>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gap: '1.5rem', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' 
          }}>
            {mockClasses.map((cls, index) => (
              <div
                key={cls.id}
                className="class-card enhanced-card"
                onClick={() => handleClassSelect(cls.id)}
                style={{
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  if (typeof window !== 'undefined' && window.gsap) {
                    window.gsap.to(e.currentTarget, {
                      scale: 1.02,
                      duration: 0.3,
                      ease: "power2.out"
                    });
                  }
                }}
                onMouseLeave={(e) => {
                  if (typeof window !== 'undefined' && window.gsap) {
                    window.gsap.to(e.currentTarget, {
                      scale: 1,
                      duration: 0.3,
                      ease: "power2.out"
                    });
                  }
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  marginBottom: '1rem' 
                }}>
                  <h3 style={{ 
                    fontSize: '1.25rem', 
                    fontWeight: 600, 
                    color: 'var(--primary)',
                    margin: 0 
                  }}>
                    {cls.name}
                  </h3>
                  <span style={{ 
                    background: 'var(--bg-primary)', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '12px', 
                    fontSize: '0.875rem', 
                    color: 'var(--text-secondary)' 
                  }}>
                    {cls.code}
                  </span>
                </div>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr 1fr', 
                  gap: '1rem' 
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: '1.5rem', 
                      fontWeight: 700, 
                      color: 'var(--accent)' 
                    }}>
                      {cls.students}
                    </div>
                    <div style={{ 
                      fontSize: '0.875rem', 
                      color: 'var(--text-secondary)' 
                    }}>
                      Students
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: '1.5rem', 
                      fontWeight: 700, 
                      color: cls.attendance >= 80 ? 'var(--success)' : cls.attendance >= 60 ? 'var(--warning)' : 'var(--error)'
                    }}>
                      {cls.attendance}%
                    </div>
                    <div style={{ 
                      fontSize: '0.875rem', 
                      color: 'var(--text-secondary)' 
                    }}>
                      Attendance
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity Section */}
          <div className="enhanced-card" style={{ marginTop: '2rem' }}>
            <h2 style={{ 
              fontSize: '1.25rem', 
              fontWeight: 600, 
              marginBottom: '1rem',
              color: 'var(--primary)' 
            }}>
              Recent Activity
            </h2>
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              <div className="feed-item">
                <div>
                  <div style={{ fontWeight: 600 }}>CS101 Session Completed</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    Today 10:30 AM - 42/45 students attended
                  </div>
                </div>
                <div>
                  <span className="badge badge-success">✓ Complete</span>
                </div>
              </div>
              <div className="feed-item">
                <div>
                  <div style={{ fontWeight: 600 }}>MATH201 Session Active</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    Now - 28/32 students checked in
                  </div>
                </div>
                <div>
                  <span className="badge badge-success">🔴 Live</span>
                </div>
              </div>
              <div className="feed-item">
                <div>
                  <div style={{ fontWeight: 600 }}>PHYS301 Low Attendance Alert</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    Yesterday - Only 18/28 students attended (64%)
                  </div>
                </div>
                <div>
                  <span className="badge badge-warning">⚠ Alert</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}