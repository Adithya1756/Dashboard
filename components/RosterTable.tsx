"use client"
import { useMemo, useState } from 'react'

type Row = { id: string; name: string; email: string; present: number; total: number; status?: string }

export function RosterTable({ rows, showFilters = false }: { rows: Row[]; showFilters?: boolean }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')

  const filtered = useMemo(()=>{
    return rows.filter(r=>{
      const q = query.toLowerCase()
      const matches = r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q)
      const statusOk = status==='all' ? true : (r.status===status)
      return matches && statusOk
    })
  },[rows, query, status])

  return (
    <div>
      {showFilters && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search by name or email" className="w-full max-w-xs rounded-md border px-3 py-2 text-sm outline-none focus:border-brand-500" />
          <select value={status} onChange={(e)=>setStatus(e.target.value)} className="rounded-md border px-3 py-2 text-sm outline-none focus:border-brand-500">
            <option value="all">All</option>
            <option value="passed">Passed Validation</option>
            <option value="failed">Failed Validation</option>
          </select>
        </div>
      )}
      <div className="overflow-hidden rounded-lg border">
        <table className="min-w-full divide-y">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Name</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Email</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Present</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Total</th>
              <th className="px-4 py-2 text-left text-sm font-medium text-slate-600">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y bg-white">
            {filtered.map(r=> (
              <tr key={r.id} className="hover:bg-slate-50">
                <td className="px-4 py-2 text-sm">{r.name}</td>
                <td className="px-4 py-2 text-sm text-slate-600">{r.email}</td>
                <td className="px-4 py-2 text-sm">{r.present}</td>
                <td className="px-4 py-2 text-sm">{r.total}</td>
                <td className="px-4 py-2 text-sm">
                  <span className={`rounded-md px-2 py-1 text-xs ${r.status==='passed'?'bg-green-100 text-green-700': r.status==='failed'?'bg-red-100 text-red-700':'bg-slate-100 text-slate-600'}`}>{r.status || '—'}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


