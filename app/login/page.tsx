"use client"
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Cookies from 'js-cookie'

export default function LoginPage() {
  const router = useRouter()
  const [role, setRole] = useState<'faculty' | 'student'>('faculty')
  const [email, setEmail] = useState('professor@university.edu')

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    Cookies.set('role', role, { expires: 7 })
    Cookies.set('email', email, { expires: 7 })
    router.push('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white to-slate-50 p-6">
      <div className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-card">
        <h1 className="mb-6 text-center text-2xl font-semibold">Sign in</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" className="w-full rounded-md border px-3 py-2 outline-none focus:border-brand-500" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Role</label>
            <select value={role} onChange={(e)=>setRole(e.target.value as any)} className="w-full rounded-md border px-3 py-2 outline-none focus:border-brand-500">
              <option value="faculty">Faculty</option>
              <option value="student">Student</option>
            </select>
          </div>
          <button className="w-full rounded-md bg-brand-600 py-2 text-white hover:bg-brand-700">Continue</button>
        </form>
      </div>
    </div>
  )
}


