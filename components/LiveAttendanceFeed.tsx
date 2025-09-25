"use client"
import { useEffect, useState } from 'react'

type Validation = { id: string; name: string; email: string; time: string; checks: { face: boolean; liveness: boolean; gps: boolean; qr: boolean } }

export function LiveAttendanceFeed({ validations }: { validations: Validation[] }) {
  const [feed, setFeed] = useState<Validation[]>([])

  useEffect(()=>{
    setFeed([])
    let i = 0
    const t = setInterval(()=>{
      setFeed(prev=> [validations[i % validations.length], ...prev].slice(0,10))
      i++
    }, 800)
    return ()=> clearInterval(t)
  },[validations])

  return (
    <div>
      <h3 className="mb-3 text-lg font-semibold">Live Attendance Feed</h3>
      <ul className="space-y-2">
        {feed.map(v => (
          <li key={v.id} className="flex items-center justify-between rounded-md border bg-white p-2 text-sm">
            <div>
              <div className="font-medium">{v.name}</div>
              <div className="text-xs text-slate-600">{v.email}</div>
            </div>
            <div className="flex items-center gap-1 text-[11px]">
              <Badge ok={v.checks.face}>Face</Badge>
              <Badge ok={v.checks.liveness}>Live</Badge>
              <Badge ok={v.checks.gps}>GPS</Badge>
              <Badge ok={v.checks.qr}>QR</Badge>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Badge({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return <span className={`rounded-md px-2 py-1 ${ok? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{children}</span>
}


