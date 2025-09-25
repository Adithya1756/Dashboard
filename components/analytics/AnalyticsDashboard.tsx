"use client"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { mockAnalyticsTrend, mockOnTimeData, mockEngagement } from '../../lib/mockData'

export function AnalyticsDashboard() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border bg-white p-4">
        <h4 className="mb-3 font-semibold">Attendance Trend (Monthly)</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockAnalyticsTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0,100]} />
              <Tooltip />
              <Line type="monotone" dataKey="attendance" stroke="#2f74ff" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-xl border bg-white p-4">
        <h4 className="mb-3 font-semibold">On-time vs Late Arrivals</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockOnTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="onTime" fill="#22c55e" />
              <Bar dataKey="late" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-xl border bg-white p-4 lg:col-span-2">
        <h4 className="mb-2 font-semibold">AI Insights</h4>
        <ul className="grid gap-3 md:grid-cols-2">
          {mockEngagement.map(e => (
            <li key={e.id} className="rounded-md border bg-white p-3 text-sm">
              <div className="flex items-center justify-between">
                <div className="font-medium">{e.name}</div>
                <span className={`rounded-md px-2 py-1 text-xs ${e.risk==='high'?'bg-red-100 text-red-700':e.risk==='medium'?'bg-yellow-100 text-yellow-700':'bg-green-100 text-green-700'}`}>{e.risk.toUpperCase()} RISK</span>
              </div>
              <p className="mt-1 text-slate-600">{e.reason}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}


