import Link from 'next/link'
import clsx from 'clsx'

export function ClassCard({ cls }: { cls: { id: string; name: string; code: string; students: number; attendance: number } }) {
  return (
    <Link href={`/class/${cls.id}`} className={clsx(
      'group relative rounded-2xl border bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg'
    )}>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-semibold group-hover:text-brand-700">{cls.name}</h3>
        <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">{cls.code}</span>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-3 text-sm">
        <div>
          <div className="text-slate-500">Students</div>
          <div className="font-medium">{cls.students}</div>
        </div>
        <div>
          <div className="text-slate-500">Attendance</div>
          <div className="font-medium">{cls.attendance}%</div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-slate-900/5" />
    </Link>
  )
}


