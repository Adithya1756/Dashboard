export const mockClasses = [
  { id: 'cse201', name: 'CSE201 – Data Structures', code: 'CSE201', students: 58, attendance: 82 },
  { id: 'mth101', name: 'MTH101 – Calculus I', code: 'MTH101', students: 62, attendance: 76 },
  { id: 'phy110', name: 'PHY110 – Mechanics', code: 'PHY110', students: 47, attendance: 88 },
]

export const mockRoster = Array.from({ length: 24 }).map((_,i)=> ({
  id: `s${i+1}`,
  name: `Student ${i+1}`,
  email: `s${i+1}@university.edu`,
  present: Math.floor(10 + Math.random()*12),
  total: 24,
  status: Math.random() > 0.2 ? 'passed' : 'failed',
}))

export const mockSessions = Array.from({length: 10}).map((_,i)=> ({
  id: `sess${i+1}`,
  date: `2025-09-${(20-i).toString().padStart(2,'0')}`,
  time: '09:00',
  present: 40 + (i%10),
  total: 58,
}))

export const mockValidations = Array.from({length: 30}).map((_,i)=> ({
  id: `val${i+1}`,
  name: `Student ${1 + (i%24)}`,
  email: `s${1 + (i%24)}@university.edu`,
  time: `09:${(10+i).toString().padStart(2,'0')}`,
  checks: {
    face: Math.random() > 0.1,
    liveness: Math.random() > 0.15,
    gps: Math.random() > 0.2,
    qr: Math.random() > 0.1,
  }
}))

export const mockAnalyticsTrend = [
  { month: 'Apr', attendance: 72 },
  { month: 'May', attendance: 78 },
  { month: 'Jun', attendance: 81 },
  { month: 'Jul', attendance: 76 },
  { month: 'Aug', attendance: 84 },
  { month: 'Sep', attendance: 87 },
]

export const mockOnTimeData = [
  { week: 'W1', onTime: 42, late: 12 },
  { week: 'W2', onTime: 39, late: 16 },
  { week: 'W3', onTime: 48, late: 9 },
  { week: 'W4', onTime: 44, late: 13 },
]

export const mockEngagement = [
  { id: 'e1', name: 'Student 5', risk: 'high', reason: 'Low consistency across last 6 sessions' },
  { id: 'e2', name: 'Student 12', risk: 'medium', reason: 'Frequent late arrivals pattern' },
  { id: 'e3', name: 'Student 21', risk: 'low', reason: 'Steady participation; no action needed' },
]


