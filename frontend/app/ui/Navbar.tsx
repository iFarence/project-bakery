'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { GiCookie } from 'react-icons/gi'
import { LogIn, LogOut, User } from 'lucide-react'

export default function Navbar() {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [userName, setUserName] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    return localStorage.getItem('userName')
  })
  const [showDropdown, setShowDropdown] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onFocus = () => setUserName(localStorage.getItem('userName'))
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleLogout = () => {
    localStorage.removeItem('userToken')
    localStorage.removeItem('userName')
    setUserName(null)
    setShowDropdown(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" style={{ background: scrolled ? 'rgba(58, 56, 32, 0.97)' : 'rgba(58, 56, 32, 0.55)', backdropFilter: 'blur(5px)', WebkitBackdropFilter: 'blur(5px)', boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.18)' : 'none', borderBottom: scrolled ? 'none' : '1px solid rgba(254,237,170,0.15)' }}>
      <div className="w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-shrink-0">
          <GiCookie size={28} color="#FCC0C5" />
          <span className="font-black text-xl tracking-tight whitespace-nowrap" style={{ fontFamily: "'Playfair Display', serif", color: '#FEEDAA' }}>Kooki</span>
        </div>
        <div className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
          {['hero', 'about', 'menu', 'blog', 'contact'].map((id) => (
            <button key={id} onClick={() => scrollTo(id)} className="capitalize text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-200" style={{ color: 'rgba(254,237,170,0.85)' }} onMouseEnter={e => (e.currentTarget.style.color = '#FEEDAA')} onMouseLeave={e => (e.currentTarget.style.color = 'rgba(254,237,170,0.85)')}>
              {id === 'hero' ? 'Home' : id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button onClick={() => scrollTo('menu')} className="px-4 py-2 rounded-full text-sm font-bold transition-all hover:scale-105 whitespace-nowrap" style={{ background: 'linear-gradient(135deg, #FEEDAA, #FCC0C5)', color: '#3a3820' }}>Order Now</button>
          {userName ? (
            <div className="relative">
              <button onClick={() => setShowDropdown(!showDropdown)} className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all hover:scale-105 whitespace-nowrap" style={{ background: 'transparent', border: '2px solid #FEEDAA', color: '#FEEDAA' }}>
                <User size={14} />
                <span className="max-w-[80px] truncate">{userName}</span>
              </button>
              {showDropdown && (
                <div className="absolute right-0 mt-2 rounded-2xl overflow-hidden shadow-xl" style={{ background: '#FFFAEB', minWidth: 160, border: '1.5px solid #FCC0C5' }}>
                  <div className="px-4 py-3 border-b" style={{ borderColor: '#FCC0C540' }}>
                    <p className="text-xs font-bold" style={{ color: '#8A8651' }}>Masuk sebagai</p>
                    <p className="text-sm font-black truncate" style={{ color: '#3a3820' }}>{userName}</p>
                  </div>
                  <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-3 text-sm font-bold transition-all hover:opacity-80" style={{ color: '#c0392b' }}>
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => router.push('/admin')} className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all hover:scale-105 whitespace-nowrap" style={{ background: 'transparent', border: '2px solid #FEEDAA', color: '#FEEDAA' }}>
              <LogIn size={14} /> Log in
            </button>
          )}
        </div>
      </div>
      {showDropdown && (
        <div className="fixed inset-0 z-[-1]" onClick={() => setShowDropdown(false)} />
      )}
    </nav>
  )
}