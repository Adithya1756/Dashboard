"use client"
import dayjs from 'dayjs'
import { useMemo } from 'react'

export function CalendarView() {
  const today = dayjs()
  const start = today.startOf('month').startOf('week')
  const end = today.endOf('month').endOf('week')
  const days = useMemo(()=>{
    const arr: string[] = []
    let d = start
    while(d.isBefore(end) || d.isSame(end,'day')){
      arr.push(d.format('YYYY-MM-DD'))
      d = d.add(1, 'day')
    }
    return arr
  },[start,end])

  function colorFor(date: string) {
    const day = dayjs(date).date()
    const pct = [65, 72, 81, 55, 43, 90, 77][day % 7]
    if (pct >= 80) return 'bg-green-100 text-green-700'
    if (pct >= 60) return 'bg-yellow-100 text-yellow-700'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-semibold">{today.format('MMMM YYYY')}</h4>
        <div className="text-xs text-slate-600">Heatmap colors reflect attendance levels</div>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=> <div key={d} className="px-2 py-1 text-xs text-slate-500">{d}</div>)}
        {days.map(date => (
          <div key={date} className="rounded-md border bg-white p-2">
            <div className="mb-2 text-xs text-slate-500">{dayjs(date).date()}</div>
            <div className={`inline-block rounded-md px-2 py-1 text-xs ${colorFor(date)}`}>{dayjs(date).isBefore(today)? 'Past' : 'Upcoming'}</div>
          </div>
        ))}
      </div>
    </div>
  )
}


