import { notFound } from 'next/navigation'
import { Sidebar } from '../../../components/Sidebar'
import { Topbar } from '../../../components/Topbar'
import { ClassTabs } from '../../../components/ClassTabs'
import { mockClasses } from '../../../lib/mockData'

export default function ClassPage({ params }: { params: { id: string } }) {
  const cls = mockClasses.find((c) => c.id === params.id)
  if (!cls) return notFound()

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[260px_1fr]">
      <Sidebar />
      <div className="flex min-h-screen flex-col">
        <Topbar title={cls.name} subtitle={cls.code} />
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-6">
          <ClassTabs cls={cls} />
        </main>
      </div>
    </div>
  )
}


