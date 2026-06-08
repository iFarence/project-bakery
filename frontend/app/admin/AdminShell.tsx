'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { LogOut, LayoutGrid, Images, Home, BookOpen, MessageSquare, Phone } from 'lucide-react'
import { GiCookie, GiWheat } from 'react-icons/gi'


export default function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [username, setUsername] = useState('Admin')

  useEffect(() => {
    const stored = localStorage.getItem('adminUsername')
    if (stored) setUsername(stored)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('adminUsername')
    window.location.href = '/admin'
  }

  const navItems = [
    { label: 'Home', href: '/admin/home', icon: <Home size={18} /> },
    { label: 'Produk', href: '/admin/products', icon: <LayoutGrid size={18} /> },
    { label: 'Gallery', href: '/admin/gallery', icon: <Images size={18} /> },
    { label: 'Blog', href: '/admin/blog', icon: <BookOpen size={18} /> },
    { label: 'Komentar', href: '/admin/comments', icon: <MessageSquare size={18} /> },
    { label: 'Contacts', href: '/admin/contacts', icon: <Phone size={18} /> },
  ]

  return (
    <div className="min-h-screen flex" style={{ background: '#FFFAEB' }}>
      <aside className="fixed top-0 left-0 h-full z-40 flex flex-col" style={{ width: 240, background: 'linear-gradient(180deg, #FEEDAA 0%, #FCC0C5 100%)', boxShadow: '4px 0 24px rgba(138,134,81,0.15)' }}>
        <div className="flex flex-col items-center pt-8 pb-6 px-5" style={{ borderBottom: '1.5px solid rgba(138,134,81,0.15)' }}>
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3" style={{ background: 'rgba(138,134,81,0.12)', border: '2px solid rgba(138,134,81,0.2)' }}>
            <GiCookie size={30} color="#8A8651" />
          </div>
          <p className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Kooki</p>
          <div className="flex items-center gap-1.5 mt-1">
            <GiWheat size={10} color="#8A8651" />
            <p className="text-xs font-bold tracking-widest uppercase" style={{ color: '#8A8651' }}>Admin</p>
            <GiWheat size={10} color="#8A8651" />
          </div>
        </div>
        <div className="mx-4 mt-5 mb-4 rounded-2xl px-4 py-3 flex items-center gap-3" style={{ background: 'rgba(255,255,255,0.45)' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0" style={{ background: '#8A8651', color: '#FEEDAA' }}>
            {username.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-sm truncate" style={{ color: '#3a3820' }}>{username}</p>
            <p className="text-xs" style={{ color: '#8A8651' }}>Administrator</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map(({ label, href, icon }) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            return (
              <button key={href} onClick={() => router.push(href)} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all hover:opacity-90" style={{ background: active ? 'linear-gradient(135deg, #8A8651, #6b6a3f)' : 'rgba(138,134,81,0.08)', color: active ? '#FEEDAA' : '#8A8651', boxShadow: active ? '0 4px 16px rgba(138,134,81,0.25)' : 'none' }}>
                {icon}{label}
              </button>
            )
          })}
        </nav>
        <div className="px-4 pb-6 pt-2" style={{ borderTop: '1.5px solid rgba(138,134,81,0.15)' }}>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all hover:opacity-80" style={{ background: 'rgba(192,57,43,0.1)', color: '#c0392b', border: '1.5px solid rgba(192,57,43,0.15)' }}>
            <LogOut size={18} />Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 min-h-screen" style={{ marginLeft: 240 }}>{children}</main>
    </div>
  )
}