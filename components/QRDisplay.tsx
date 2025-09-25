'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { createHashedQRPayload, generateFakePayload } from '../lib/qr'

declare global {
  interface Window {
    QRCode: any;
    gsap: any;
  }
}

export function QRDisplay({ classId }: { classId: string }) {
  const [running, setRunning] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(30)
  const [payload, setPayload] = useState('')
  const [valid, setValid] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const qrTimerRef = useRef<NodeJS.Timeout | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const progress = useMemo(() => (1 - secondsLeft/30) * 100, [secondsLeft])

  useEffect(() => {
    if (!running) return
    const start = Date.now()
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - start) / 1000)
      const remaining = Math.max(0, 30 - elapsed)
      setSecondsLeft(remaining)
    }, 250)
    timerRef.current = interval as any
    return () => clearInterval(interval)
  }, [running])

  useEffect(() => {
    if (!running) return
    const t = setInterval(() => {
      // 80% fake, 20% valid
      const showValid = Math.random() < 0.2
      const nextPayload = showValid ? createHashedQRPayload(classId) : generateFakePayload()
      setPayload(nextPayload)
      setValid(showValid)
      
      // Generate QR Code
      if (canvasRef.current && typeof window !== 'undefined' && window.QRCode) {
        window.QRCode.toCanvas(canvasRef.current, nextPayload, {
          width: 280,
          margin: 2,
          color: {
            dark: showValid ? '#2d3748' : '#718096'
          }
        })
      }
    }, 400)
    qrTimerRef.current = t
    return () => clearInterval(t)
  }, [running, classId])

  useEffect(() => {
    if (!running) return
    if (secondsLeft === 0) {
      setRunning(false)
    }
  }, [secondsLeft, running])

  useEffect(() => {
    // Add scanning line effect when component mounts
    const wrapper = document.getElementById('qrWrapper')
    if (wrapper && typeof window !== 'undefined') {
      const scanLine = document.createElement('div')
      scanLine.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, transparent, var(--accent), transparent);
        animation: scanLine 2s linear infinite;
        z-index: 2;
        display: ${running ? 'block' : 'none'};
      `
      
      wrapper.style.position = 'relative'
      wrapper.appendChild(scanLine)
      
      return () => {
        if (wrapper.contains(scanLine)) {
          wrapper.removeChild(scanLine)
        }
      }
    }
  }, [running])

  function start() {
    setSecondsLeft(30)
    setRunning(true)
    
    // Animate start
    if (typeof window !== 'undefined' && window.gsap) {
      window.gsap.to('.qr-code-wrapper', {
        scale: 1.05,
        duration: 0.3,
        yoyo: true,
        repeat: 1
      })
    }

    // Show scanning line
    const scanLine = document.querySelector('#qrWrapper div') as HTMLElement
    if (scanLine) {
      scanLine.style.display = 'block'
    }
  }

  function stop() {
    setRunning(false)
    
    // Hide scanning line
    const scanLine = document.querySelector('#qrWrapper div') as HTMLElement
    if (scanLine) {
      scanLine.style.display = 'none'
    }
    
    // Animate completion
    if (typeof window !== 'undefined' && window.gsap) {
      window.gsap.to('.progress-fill', {
        backgroundColor: '#38a169',
        duration: 0.5
      })
    }
  }

  function reset() {
    stop()
    setSecondsLeft(30)
    setPayload('')
    setValid(false)
    
    // Reset progress bar color
    if (typeof window !== 'undefined' && window.gsap) {
      window.gsap.to('.progress-fill', {
        backgroundColor: 'var(--accent)',
        duration: 0.3
      })
    }
    
    // Clear canvas
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d')
      if (ctx) {
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
      }
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
      if (qrTimerRef.current) {
        clearInterval(qrTimerRef.current)
      }
    }
  }, [])

  return (
    <div style={{ width: '100%' }}>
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
          Live QR Session
        </h3>
        <div style={{
          fontSize: '0.875rem',
          color: 'var(--text-secondary)'
        }}>
          {running ? `${secondsLeft}s left` : 'Idle'}
        </div>
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${progress}%` }} 
        />
      </div>
      
      <div style={{
        display: 'grid',
        gap: '2rem',
        gridTemplateColumns: '1fr 320px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '12px',
          border: '1px solid var(--border)',
          background: 'var(--bg-primary)',
          padding: '2rem',
          minHeight: '350px'
        }}>
          <div 
            id="qrWrapper"
            className={`qr-code-wrapper ${valid ? 'valid' : ''}`}
          >
            <canvas 
              ref={canvasRef}
              width={280} 
              height={280}
              style={{
                display: 'block',
                maxWidth: '100%',
                height: 'auto'
              }}
            />
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{
            fontSize: '0.875rem',
            color: 'var(--text-secondary)',
            margin: 0
          }}>
            QR codes rotate 2-3 times/sec. Valid codes are randomly shown and hashed with a secret key. 
            Students scan using the mobile app; only valid codes will be accepted.
          </p>
          
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {!running ? (
              <button 
                onClick={start}
                className="btn-enhanced btn-success"
                style={{ flex: 1 }}
              >
                Start Attendance
              </button>
            ) : (
              <button 
                onClick={stop}
                className="btn-enhanced btn-danger"
                style={{ flex: 1 }}
              >
                Stop Session
              </button>
            )}
            <button 
              onClick={reset}
              className="btn-enhanced"
              style={{
                background: 'var(--border)',
                color: 'var(--text-primary)'
              }}
            >
              Reset
            </button>
          </div>
          
          <div style={{
            background: 'var(--bg-primary)',
            padding: '1rem',
            borderRadius: '8px',
            fontSize: '0.875rem'
          }}>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: 500 }}>Current payload:</span> {payload || '—'}
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <span style={{ fontWeight: 500 }}>Validity:</span>{' '}
              <span style={{
                color: valid ? 'var(--success)' : 'var(--text-secondary)'
              }}>
                {valid ? 'Valid (hashed)' : 'Fake'}
              </span>
            </div>
            <div>
              <span style={{ fontWeight: 500 }}>Status:</span>{' '}
              <span style={{
                color: running ? 'var(--success)' : 'var(--text-secondary)'
              }}>
                {running ? 'Active' : 'Idle'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}