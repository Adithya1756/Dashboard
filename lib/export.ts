import Papa from 'papaparse'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { mockRoster } from './mockData'

export function exportLogsAsCSV() {
  const data = mockRoster.map(r=> ({ Name: r.name, Email: r.email, Present: r.present, Total: r.total, Status: r.status }))
  const csv = Papa.unparse(data)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'attendance_logs.csv'
  a.click()
  URL.revokeObjectURL(url)
}

export function exportLogsAsPDF() {
  const doc = new jsPDF()
  doc.text('Attendance Logs', 14, 16)
  autoTable(doc, {
    startY: 22,
    head: [['Name','Email','Present','Total','Status']],
    body: mockRoster.map(r=> [r.name, r.email, String(r.present), String(r.total), r.status || ''] ),
  })
  doc.save('attendance_logs.pdf')
}


