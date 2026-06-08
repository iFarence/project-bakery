'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { Lock, User } from 'lucide-react'
import { GiCookie, GiWheat } from 'react-icons/gi'
import { useState } from 'react'

export default function AdminPage() {
  const router = useRouter()

  useEffect(() => {
    if (localStorage.getItem('token')) {
      router.replace('/admin/home')
    }
  }, [router])

  return <LoginView />
}

function LoginView() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async () => {
    if (!username || !password) return
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/login', { username, password })
      if (res.data.token) {
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('adminUsername', username)
        router.replace('/admin/home')
      } else {
        setError('Anda bukan admin. Akses ditolak.')
      }
    } catch {
      setError('Gagal terhubung ke server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-10 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #FEEDAA 0%, #fff8d6 40%, #FCC0C5 100%)' }}>
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-30" style={{ background: '#FCC0C5', filter: 'blur(80px)' }} />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-25" style={{ background: '#8A8651', filter: 'blur(100px)' }} />
      <div className="absolute top-1/2 right-10 w-48 h-48 rounded-full opacity-20" style={{ background: '#FEEDAA', filter: 'blur(60px)' }} />
      <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl relative z-10" style={{ boxShadow: '0 25px 60px rgba(138,134,81,0.2)' }}>
        <div className="px-8 py-10 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #FEEDAA, #ffe566)' }}>
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20" style={{ background: '#FCC0C5', filter: 'blur(30px)' }} />
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10" style={{ background: 'rgba(138,134,81,0.12)', border: '3px solid rgba(138,134,81,0.2)' }}>
            <GiCookie size={40} color="#8A8651" />
          </div>
          <h1 className="text-3xl font-black relative z-10" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Kooki</h1>
          <div className="flex items-center justify-center gap-2 mt-2 relative z-10">
            <GiWheat size={12} color="#8A8651" />
            <p className="text-xs font-bold tracking-[0.3em] uppercase" style={{ color: '#8A8651' }}>Admin Panel</p>
            <GiWheat size={12} color="#8A8651" />
          </div>
        </div>
        <div className="p-8 space-y-5" style={{ background: '#FFFAEB' }}>
          <div className="text-center mb-2">
            <h2 className="text-xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>Selamat Datang</h2>
            <p className="text-sm mt-1" style={{ color: '#8A8651' }}>Masuk untuk mengelola produk</p>
          </div>
          {error && (
            <div className="px-4 py-3 rounded-2xl text-sm font-semibold text-center" style={{ background: '#fde8e8', color: '#c0392b', border: '1px solid #f5c6cb' }}>
              {error}
            </div>
          )}
          <div className="relative">
            <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#FEEDAA' }} />
            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full pl-11 pr-4 py-4 rounded-2xl outline-none text-sm" style={{ background: '#fff', border: '2px solid #FEEDAA', color: '#3a3820' }} />
          </div>
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#FEEDAA' }} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleLogin()} className="w-full pl-11 pr-4 py-4 rounded-2xl outline-none text-sm" style={{ background: '#fff', border: '2px solid #FEEDAA', color: '#3a3820' }} />
          </div>
          <button onClick={handleLogin} disabled={loading} className="w-full py-4 rounded-2xl font-bold text-lg transition-all hover:opacity-90 hover:scale-[1.02]" style={{ background: 'linear-gradient(135deg, #FEEDAA, #FCC0C5)', color: '#3a3820', boxShadow: '0 6px 24px rgba(254,237,170,0.4)' }}>
            {loading ? 'Loading...' : 'Masuk'}
          </button>
          <button onClick={() => router.push('/')} className="w-full py-3 rounded-2xl font-semibold text-sm transition-all hover:opacity-70 border-2" style={{ borderColor: '#FCC0C5', color: '#8A8651', background: 'transparent' }}>Kembali ke Landing</button>
        </div>
        <div className="py-3 text-center text-xs font-semibold flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg, #FEEDAA, #FCC0C5)', color: '#8A8651' }}>
          <GiCookie size={14} />2026 · Kooki
        </div>
      </div>
    </div>
  )
}
