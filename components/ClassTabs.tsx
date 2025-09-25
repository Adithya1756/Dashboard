'use client'
import { useState, useEffect } from 'react'
import { QRDisplay } from './QRDisplay'
import { LiveAttendanceFeed } from './LiveAttendanceFeed'
import { RosterTable } from './RosterTable'
import { AnalyticsDashboard } from './analytics/AnalyticsDashboard'
import { CalendarView } from './calendar/CalendarView'
import { ExportLogsButton } from './export/ExportLogsButton'
import { mockRoster, mockSessions, mockValidations } from '../lib/mockData'

type Tab = 'overview' | 'attendance' | 'history' | 'analytics' | 'calendar' | 'settings'

interface ClassTabsProps {
  cls: { id: string; name: string; code: string } | undefined;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export function ClassTabs({ cls, activeTab = 'attendance', onTabChange }: ClassTabsProps) {
  const [currentTab, setCurrentTab] = useState<Tab>(activeTab as Tab || 'attendance')

  useEffect(() => {
    setCurrentTab(activeTab as Tab || 'attendance')
  }, [activeTab])

  useEffect(() => {
    // Initialize tab button animations
    if (typeof window !== 'undefined' && window.gsap) {
      window.gsap.to('.tab-button', {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        delay: 0.7,
        ease: "power2.out"
      });
    }
  }, [])

  const handleTabClick = (tab: Tab) => {
    setCurrentTab(tab)
    if (onTabChange) {
      onTabChange(tab)
    }
    
    // Animate tab transition
    if (typeof window !== 'undefined' && window.gsap) {
      const section = document.getElementById(`section-${tab}`)
      if (section) {
        window.gsap.fromTo(section, 
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        )
      }
    }
  }

  if (!cls) return null

  return (
    <div>
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        flexWrap: 'wrap'
      }}>
        {[
          ['overview', 'Overview'],
          ['attendance', 'Start Attendance'],
          ['history', 'History'],
          ['analytics', 'Analytics'],
          ['calendar', 'Calendar'],
          ['settings', 'Settings'],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => handleTabClick(key as Tab)}
            className="tab-button btn-enhanced"
            style={{
              padding: '0.75rem 1.5rem',
              border: '2px solid var(--border)',
              background: currentTab === key ? 'var(--primary)' : 'var(--bg-secondary)',
              color: currentTab === key ? 'white' : 'var(--text-secondary)',
              borderColor: currentTab === key ? 'var(--primary)' : 'var(--border)',
              borderRadius: '25px',
              cursor: 'pointer',
              fontWeight: 500,
              opacity: 0,
              transform: 'translateY(10px)',
              boxShadow: currentTab === key ? 'var(--shadow-lg)' : 'none'
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Overview Section */}
      {currentTab === 'overview' && (
        <div id="section-overview">
          <div style={{
            display: 'grid',
            gap: '2rem',
            gridTemplateColumns: '1fr 380px'
          }}>
            <div className="enhanced-card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--primary)' }}>
                Class Roster
              </h3>
              <RosterTable rows={mockRoster} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="enhanced-card">
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--primary)' }}>
                  Quick Start
                </h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Start a 30-second attendance session with rotating QR codes.
                </p>
                <button 
                  onClick={() => handleTabClick('attendance')}
                  className="btn-enhanced btn-success"
                  style={{ width: '100%' }}
                >
                  Start Attendance Session
                </button>
              </div>
              
              <div className="enhanced-card">
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--primary)' }}>
                  Recent Sessions
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {mockSessions.slice(0, 4).map(session => (
                    <div key={session.id} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.875rem'
                    }}>
                      <span>{session.date} {session.time}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {session.present}/{session.total} present
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Section */}
      {currentTab === 'attendance' && (
        <div id="section-attendance">
          <div style={{
            display: 'grid',
            gap: '2rem',
            gridTemplateColumns: '1fr 380px'
          }}>
            <div className="enhanced-card" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--bg-primary)',
              minHeight: '400px'
            }}>
              <QRDisplay classId={cls.id} />
            </div>
            
            <div className="enhanced-card">
              <LiveAttendanceFeed validations={mockValidations} />
            </div>
          </div>
        </div>
      )}

      {/* History Section */}
      {currentTab === 'history' && (
        <div id="section-history" className="enhanced-card">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--primary)' }}>
              Attendance History
            </h3>
            <ExportLogsButton />
          </div>
          <RosterTable rows={mockRoster} showFilters />
        </div>
      )}

      {/* Analytics Section */}
      {currentTab === 'analytics' && (
        <div id="section-analytics" className="enhanced-card">
          <AnalyticsDashboard />
        </div>
      )}

      {/* Calendar Section */}
      {currentTab === 'calendar' && (
        <div id="section-calendar" className="enhanced-card">
          <CalendarView />
        </div>
      )}

      {/* Settings Section */}
      {currentTab === 'settings' && (
        <div id="section-settings">
          <div style={{
            display: 'grid',
            gap: '2rem',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))'
          }}>
            <div className="enhanced-card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--primary)' }}>
                QR Configuration
              </h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                    Session Duration (seconds)
                  </label>
                  <input 
                    type="number" 
                    defaultValue="30" 
                    min="10" 
                    max="300" 
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                    QR Rotation Speed (ms)
                  </label>
                  <input 
                    type="number" 
                    defaultValue="400" 
                    min="100" 
                    max="2000" 
                    step="100"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" defaultChecked />
                    <span>Enable GPS Validation</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" defaultChecked />
                    <span>Enable Face Recognition</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" defaultChecked />
                    <span>Enable Liveness Detection</span>
                  </label>
                </div>
              </div>
            </div>
            
            <div className="enhanced-card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--primary)' }}>
                Notification Settings
              </h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" defaultChecked />
                    <span>Email notifications for low attendance</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" defaultChecked />
                    <span>SMS alerts for session completion</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" />
                    <span>Push notifications to mobile app</span>
                  </label>
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
                    Low Attendance Threshold (%)
                  </label>
                  <input 
                    type="number" 
                    defaultValue="75" 
                    min="0" 
                    max="100"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
              </div>
            </div>
            
            <div className="enhanced-card" style={{ gridColumn: '1 / -1' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--primary)' }}>
                Data Management
              </h3>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                <button className="btn-enhanced btn-primary">Sync Roster from LMS</button>
                <button className="btn-enhanced btn-primary">Backup Attendance Data</button>
                <button className="btn-enhanced btn-primary">Generate Semester Report</button>
                <button className="btn-enhanced btn-danger">Clear All Data</button>
              </div>
              
              <div style={{
                padding: '1rem',
                background: 'var(--bg-primary)',
                borderRadius: '8px',
                borderLeft: '4px solid var(--accent)'
              }}>
                <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>Security Notice</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', margin: 0 }}>
                  All QR codes are encrypted with AES-256 and include timestamp validation. 
                  Face recognition data is processed locally and never stored permanently.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}