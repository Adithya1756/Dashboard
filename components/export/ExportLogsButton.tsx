"use client"
import { exportLogsAsCSV, exportLogsAsPDF } from '../../lib/export'

export function ExportLogsButton() {
  return (
    <div className="flex items-center gap-2">
      <button onClick={()=>exportLogsAsCSV()} className="rounded-md border px-3 py-2 text-sm">Export CSV</button>
      <button onClick={()=>exportLogsAsPDF()} className="rounded-md border px-3 py-2 text-sm">Export PDF</button>
    </div>
  )
}


