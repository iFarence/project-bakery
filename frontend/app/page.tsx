'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { api } from '@/lib/api'
import { Bread } from '@/types/bread'
import { Search, X, ChevronDown, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import { GiCookie, GiWheat } from 'react-icons/gi'
import { LuCookie } from 'react-icons/lu'
import Navbar from "./ui/Navbar"
import { FaCookie } from "react-icons/fa"
import { getPlatform } from '@/lib/platfromConfig'

function getPaginationItems(currentPage: number, totalPage: number): (number | '...')[] {
  if (totalPage <= 4) return Array.from({ length: totalPage }, (_, i) => i + 1)
  const items: (number | '...')[] = [1]
  if (currentPage > 3) items.push('...')
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPage - 1, currentPage + 1)
  for (let i = start; i <= end; i++) items.push(i)
  if (currentPage < totalPage - 2) items.push('...')
  items.push(totalPage)
  return items
}

function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "#FCC0C5" }}>
      <div className="absolute inset-0" style={{ backgroundImage: `url('/bungkus3.jpg')`, backgroundSize: "cover", backgroundPosition: "center", filter: "saturate(0.4)", opacity: 3 }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(252,192,197,0.92) 0%, rgba(254,237,170,0.7) 50%, rgba(252,192,197,0.92) 100%)" }} />
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-40" style={{ background: "#FEEDAA", filter: "blur(60px)" }} />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-20" style={{ background: "#8A8651", filter: "blur(80px)" }} />
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-6">
          <GiWheat size={16} color="#8A8651" />
          <p className="text-xs font-bold tracking-[0.5em] uppercase" style={{ color: "#8A8651" }}>Freshly Baked Treats Inspired by New York</p>
          <GiWheat size={16} color="#8A8651" />
        </div>
        <h1 className="text-6xl md:text-8xl font-black leading-none mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820", textShadow: "0 4px 40px rgba(138,134,81,0.15)" }}>Koo<span style={{ color: "#8A8651" }}>Ki</span></h1>
        <p className="text-lg mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: "#3a3820", opacity: 0.75 }}>Freshly Baked, Just for You</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })} className="px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2" style={{ background: "linear-gradient(135deg, #8A8651, #6b6a3f)", color: "#FEEDAA", boxShadow: "0 8px 32px rgba(138,134,81,0.3)" }}>
            <LuCookie size={20} />Explore Menu
          </button>
          <button onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} className="px-8 py-4 rounded-full font-bold text-lg border-2 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2" style={{ borderColor: "#8A8651", color: "#3a3820", background: "rgba(255,250,235,0.6)" }}>
            <FaCookie size={20} />Our Story
          </button>
        </div>
        <button onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} className="mt-16 flex flex-col items-center gap-2 mx-auto animate-bounce" style={{ color: "#8A8651" }}>
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={20} />
        </button>
      </div>
    </section>
  )
}

function About() {
  const [totalMenu, setTotalMenu] = useState<number>(0)

  useEffect(() => {
    api.get("/breads").then((res) => setTotalMenu(res.data.length))
  }, [])

  return (
    <section id="about" style={{ backgroundColor: "#FFFAEB" }}>
      <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl overflow-hidden relative" style={{ height: "200px" }}>
            <Image src="/about1.jpg" alt="Bakery 1" fill unoptimized className="object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden relative" style={{ height: "200px" }}>
            <Image src="/about2.jpg" alt="Bakery 2" fill unoptimized className="object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden relative col-span-2" style={{ height: "200px" }}>
            <Image src="/about3.jpg" alt="Bakery 3" fill unoptimized className="object-cover" />
          </div>
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.4em] uppercase mb-4" style={{ color: "#FCC0C5" }}>Welcome To Our Store</p>
          <h2 className="text-5xl font-black mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820" }}>About Us:{" "}
            <span className="italic" style={{ color: "#8A8651" }}>Who We Are?</span>
          </h2>
          <p className="text-lg leading-relaxed mb-6" style={{ color: "#3a3820", opacity: 0.7 }}>Kooki was created to spread happiness through sweet treats, carefully crafted with passion, warmth, and a touch of love.</p>
          <div className="grid grid-cols-3 gap-6 mt-10">
            <div className="text-center p-4 rounded-2xl" style={{ background: "#fff", boxShadow: "0 2px 12px rgba(252,192,197,0.2)" }}>
              <p className="text-3xl font-black" style={{ color: "#8A8651", fontFamily: "'Playfair Display', serif" }}>{totalMenu > 0 ? totalMenu : "—"}</p>
              <p className="text-sm mt-1" style={{ color: "#3a3820", opacity: 0.6 }}>Menu</p>
            </div>
            {[
              ["6", "Years"],
              ["1000+", "Happy Customers"],
            ].map(([num, label]) => (
              <div key={label} className="text-center p-4 rounded-2xl" style={{ background: "#fff", boxShadow: "0 2px 12px rgba(252,192,197,0.2)" }}>
                <p className="text-3xl font-black" style={{ color: "#8A8651", fontFamily: "'Playfair Display', serif" }}>{num}</p>
                <p className="text-sm mt-1" style={{ color: "#3a3820", opacity: 0.6 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="py-20 px-6" style={{ background: "linear-gradient(135deg, #FCC0C5 0%, #FEEDAA 100%)" }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center gap-8">
            <GiCookie size={56} color="#8A8651" />
            <LuCookie size={56} color="#3a3820" />
            <GiCookie size={56} color="#8A8651" />
          </div>
          <div>
            <p className="text-4xl font-black italic leading-tight mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820" }}>Our Motto</p>
            <p className="leading-relaxed" style={{ color: "#3a3820", opacity: 0.7 }}>Freshly baked, New York inspired reflecting our passion for serving freshly baked cookies every day while bringing authentic New York flavors to your table.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333'

interface GalleryItem {
  id: number
  name: string
  filename: string
}

const GALLERY_PER_PAGE = 6

function Gallery() {
  const [photos, setPhotos] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)
  const [lightbox, setLightbox] = useState<{ index: number } | null>(null)

  useEffect(() => {
    api.get('/gallery')
      .then((res) => setPhotos(res.data))
      .catch(() => setPhotos([]))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!lightbox) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight')
        setLightbox((lb) => (lb !== null && lb.index < photos.length - 1 ? { index: lb.index + 1 } : lb))
      if (e.key === 'ArrowLeft')
        setLightbox((lb) => (lb !== null && lb.index > 0 ? { index: lb.index - 1 } : lb))
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, photos.length])

  const totalPages = Math.ceil(photos.length / GALLERY_PER_PAGE)
  const visible = photos.slice(page * GALLERY_PER_PAGE, page * GALLERY_PER_PAGE + GALLERY_PER_PAGE)

  const handlePage = (p: number) => {
    setPage(p)
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })
  }

  const currentPhoto = lightbox !== null ? photos[lightbox.index] : null

  return (
    <section id="gallery" style={{ background: '#FFFAEB' }} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.4em] uppercase mb-4" style={{ color: '#FCC0C5' }}>Our Gallery</p>
          <h2 className="text-5xl font-black" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Behind The Oven</h2>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="rounded-2xl animate-pulse" style={{ background: '#FCC0C540', height: 260 }} />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-20">
            <GiCookie size={40} color="#FCC0C5" className="mx-auto mb-3" />
            <p style={{ color: '#8A8651' }}>Belum ada foto di gallery</p>
          </div>
        ) : (
          <>
            <div style={{ minHeight: '560px' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visible.map((item, idx) => (
                  <div key={item.id} onClick={() => setLightbox({ index: page * GALLERY_PER_PAGE + idx })} className="rounded-2xl overflow-hidden relative group cursor-zoom-in" style={{ height: 260 }}>
                    <Image src={`${API_URL}/gallery-files/${item.filename}`} alt={item.name} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-500" />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'rgba(255,250,235,0.85)' }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="#8A8651" strokeWidth="2.5" width="16" height="16">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        <line x1="11" y1="8" x2="11" y2="14" /><line x1="8" y1="11" x2="14" y2="11" />
                      </svg>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300" style={{ background: 'linear-gradient(to top, rgba(58,56,32,0.75), transparent)' }}>
                      <p className="text-sm font-bold truncate" style={{ color: '#FEEDAA' }}>{item.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-12">
                <button onClick={() => handlePage(page - 1)} disabled={page === 0} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed" style={{ background: '#8A8651', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.4)' }}><ChevronLeft size={20} /></button>
                <div className="flex gap-2">
                  {getPaginationItems(page + 1, totalPages).map((item, i) => item === '...' ? (
                    <span key={`ellipsis-${i}`} className="w-10 h-10 flex items-center justify-center font-bold text-sm" style={{ color: '#8A8651' }}>...</span>
                  ) : (
                    <button key={item} onClick={() => setPage(item - 1)} className="w-10 h-10 rounded-full font-bold text-sm transition-all duration-200 hover:scale-110" style={{ background: item - 1 === page ? 'linear-gradient(135deg, #fcc0c5, #FEEDAA)' : '#FFFAEB', color: item - 1 === page ? '#3a3820' : '#8A8651', border: item - 1 === page ? 'none' : '2px solid #fcc0c5', boxShadow: item - 1 === page ? '0 4px 12px rgba(252, 192, 197, 0.4)' : 'none', fontWeight: item - 1 === page ? '900' : '600' }}>{item}</button>
                  ))}
                </div>
                <button onClick={() => handlePage(page + 1)} disabled={page === totalPages - 1} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed" style={{ background: '#8A8651', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.4)' }}><ChevronRight size={20} /></button>
              </div>
            )}
          </>
        )}
      </div>
      {currentPhoto && lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(58,56,32,0.92)', backdropFilter: 'blur(8px)' }} onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all hover:scale-110" style={{ background: 'rgba(254,237,170,0.15)', border: '1px solid rgba(254,237,170,0.3)', color: '#FEEDAA' }}>
            <X size={20} />
          </button>
          {lightbox.index > 0 && (
            <button onClick={(e) => { e.stopPropagation(); setLightbox({ index: lightbox.index - 1 }) }} className="absolute left-4 w-11 h-11 rounded-full flex items-center justify-center z-10 transition-all hover:scale-110" style={{ background: 'rgba(254,237,170,0.15)', border: '1px solid rgba(254,237,170,0.3)', color: '#FEEDAA' }}>
              <ChevronLeft size={22} />
            </button>
          )}
          <div className="relative flex items-center justify-center" style={{ maxWidth: '90vw', maxHeight: '85vh' }} onClick={(e) => e.stopPropagation()}>
            <Image src={`${API_URL}/gallery-files/${currentPhoto.filename}`} alt={currentPhoto.name} width={1200} height={900} unoptimized style={{ maxWidth: '90vw', maxHeight: '80vh', width: 'auto', height: 'auto', objectFit: 'contain', borderRadius: '16px', boxShadow: '0 24px 80px rgba(0,0,0,0.5)', display: 'block' }} />
            <div className="absolute bottom-0 left-0 right-0 text-center pb-4 pt-10 rounded-b-2xl" style={{ background: 'linear-gradient(to top, rgba(58,56,32,0.8), transparent)' }}>
              <p className="font-bold text-sm" style={{ color: '#FEEDAA' }}>{currentPhoto.name}</p>
              <p className="text-xs mt-1" style={{ color: '#FCC0C5', opacity: 0.7 }}>{lightbox.index + 1} / {photos.length}</p>
            </div>
          </div>
          {lightbox.index < photos.length - 1 && (
            <button onClick={(e) => { e.stopPropagation(); setLightbox({ index: lightbox.index + 1 }) }} className="absolute right-4 w-11 h-11 rounded-full flex items-center justify-center z-10 transition-all hover:scale-110" style={{ background: 'rgba(254,237,170,0.15)', border: '1px solid rgba(254,237,170,0.3)', color: '#FEEDAA' }}>
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      )}
    </section>
  )
}

function Menu() {
  const [breads, setBreads] = useState<Bread[]>([])
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [selectedBread, setSelectedBread] = useState<Bread | null>(null)
  const [page, setPage] = useState(0)
  const PER_PAGE = 3

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const params: Record<string, string> = {}
        if (query.trim()) params.q = query.trim()
        const res = await api.get("/breads", { params })
        setBreads(res.data)
        setPage(0)
      } finally {
        setLoading(false)
      }
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

  const totalPages = Math.ceil(breads.length / PER_PAGE)
  const visible = breads.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE)

  return (
    <section id="menu" style={{ background: "#FCC0C5" }} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.4em] uppercase mb-4" style={{ color: "#8A8651" }}>Our Menu</p>
          <h2 className="text-5xl font-black" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820" }}>Baked With Love</h2>
        </div>
        <div className="flex justify-end mb-10">
          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#8A8651" }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari produk..." className="w-full pl-10 pr-4 py-3 rounded-full outline-none text-sm" style={{ background: "#FFFAEB", border: "2px solid #FEEDAA", color: "#3a3820" }} />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2"><X size={14} style={{ color: "#8A8651" }} /></button>
            )}
          </div>
        </div>
        {loading && breads.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-3xl overflow-hidden animate-pulse" style={{ background: "#FFFAEB" }}>
                <div className="h-56" style={{ background: "#FEEDAA", opacity: 0.4 }} />
                <div className="p-5 space-y-3">
                  <div className="h-5 rounded-full w-3/4" style={{ background: "#FEEDAA", opacity: 0.4 }} />
                  <div className="h-4 rounded-full w-1/2" style={{ background: "#FEEDAA", opacity: 0.4 }} />
                </div>
              </div>
            ))}
          </div>
        ) : breads.length === 0 ? (
          <div className="text-center py-20">
            <LuCookie size={52} color="#FEEDAA" className="mx-auto mb-4" />
            <p className="font-semibold" style={{ color: "#8A8651" }}>Tidak ada produk ditemukan</p>
          </div>
        ) : (
          <>
            <div style={{ minHeight: "340px" }}>
              <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 transition-opacity duration-200 ${loading ? "opacity-50" : "opacity-100"}`}>
                {visible.map((b) => (
                  <div key={b.id} onClick={() => b.stock > 0 ? setSelectedBread(b) : null} className={`rounded-3xl overflow-hidden transition-all duration-300 ${b.stock > 0 ? 'cursor-pointer group hover:-translate-y-2' : 'cursor-not-allowed opacity-60'}`} style={{ background: "#FFFAEB", boxShadow: "0 4px 20px rgba(138,134,81,0.12)" }}>
                    <div className="relative h-56 overflow-hidden" style={{ backgroundColor: "#ffffff" }}>
                      {b.imageUrl ? (
                        <Image src={`http://localhost:3333${b.imageUrl}`} alt={b.name} fill unoptimized className="object-contain group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <GiCookie size={72} color="#FCC0C5" />
                        </div>
                      )}
                      {b.stock === 0 && (
                        <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(58,56,32,0.55)" }}>
                          <span className="px-4 py-2 rounded-full text-sm font-black tracking-widest uppercase" style={{ background: "#3a3820", color: "#FCC0C5", border: "2px solid #FCC0C5" }}>Habis</span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-black mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820" }}>{b.name}</h3>
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-xl font-bold" style={{ color: "#8A8651" }}>Rp {Number(b.price).toLocaleString("id-ID")}</p>
                        <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background: b.stock === 0 ? "#FCC0C5" : b.stock <= 10 ? "#FEEDAA" : "#FEEDAA", color: b.stock === 0 ? "#7a1a20" : "#3a3820" }}>
                          {b.stock === 0 ? "Habis" : `Stock: ${b.stock}`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-12">
                <button onClick={() => setPage((p) => p - 1)} disabled={page === 0} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed" style={{ background: "#8A8651", color: "#FEEDAA", boxShadow: "0 4px 16px rgba(138,134,81,0.4)" }}><ChevronLeft size={20} /></button>
                <div className="flex gap-2">
                  {getPaginationItems(page + 1, totalPages).map((item, i) => item === '...' ? (
                    <span key={`ellipsis-${i}`} className="w-10 h-10 flex items-center justify-center font-bold text-sm" style={{ color: '#8A8651' }}>...</span>
                  ) : (
                    <button key={item} onClick={() => setPage(item - 1)} className="w-10 h-10 rounded-full font-bold text-sm transition-all duration-200 hover:scale-110" style={{ background: item - 1 === page ? 'linear-gradient(135deg, #fcc0c5, #FEEDAA)' : '#FFFAEB', color: item - 1 === page ? '#3a3820' : '#8A8651', border: item - 1 === page ? 'none' : '2px solid #fcc0c5', boxShadow: item - 1 === page ? '0 4px 12px rgba(252, 192, 197, 0.4)' : 'none', fontWeight: item - 1 === page ? '900' : '600' }}>{item}</button>
                  ))}
                </div>
                <button onClick={() => setPage((p) => p + 1)} disabled={page === totalPages - 1} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed" style={{ background: "#8A8651", color: "#FEEDAA", boxShadow: "0 4px 16px rgba(138,134,81,0.4)" }}><ChevronRight size={20} /></button>
              </div>
            )}
          </>
        )}
      </div>
      {selectedBread && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ background: "rgba(58,56,32,0.6)", backdropFilter: "blur(4px)" }} onClick={() => setSelectedBread(null)}>
          <div className="w-full max-w-lg rounded-t-3xl p-8 animate-slide-up" style={{ background: "#FFFAEB" }} onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-1 rounded-full mx-auto mb-6" style={{ background: "#FCC0C5" }} />
            <div className="flex gap-6">
              <div className="w-28 h-28 rounded-2xl overflow-hidden flex-shrink-0 relative flex items-center justify-center" style={{ background: "#fff", border: "2px solid #FCC0C5" }}>
                {selectedBread.imageUrl ? (
                  <Image src={`http://localhost:3333${selectedBread.imageUrl}`} alt={selectedBread.name} fill unoptimized className="object-contain p-2" />
                ) : (
                  <LuCookie size={52} color="#FCC0C5" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-black mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820" }}>{selectedBread.name}</h3>
                <p className="text-sm mb-3" style={{ color: "#3a3820", opacity: 0.6 }}>{selectedBread.description || "Freshly baked daily with premium ingredients. Perfect for any occasion."}</p>
                <div className="flex items-center justify-between mt-4">
                  <p className="text-2xl font-black" style={{ color: "#8A8651" }}>Rp {Number(selectedBread.price).toLocaleString("id-ID")}</p>
                  <span className="text-sm px-2 py-1 rounded-full font-semibold" style={{ background: "#FEEDAA", color: "#3a3820" }}>Stock: {selectedBread.stock}</span>
                </div>
              </div>
            </div>
            <button disabled={selectedBread?.stock === 0} className="w-full mt-6 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all" style={{ background: selectedBread?.stock === 0 ? "#e0d9c8" : "linear-gradient(135deg, #FCC0C5, #FEEDAA)", color: selectedBread?.stock === 0 ? "#9a9280" : "#3a3820", cursor: selectedBread?.stock === 0 ? "not-allowed" : "pointer", opacity: selectedBread?.stock === 0 ? 0.7 : 1 }} onClick={() => {
              if (!selectedBread || selectedBread.stock === 0) return
              const message = `Halo Kooki! Saya ingin memesan ${selectedBread?.name} seharga Rp ${Number(selectedBread?.price).toLocaleString('id-ID')}, apakah masih tersedia?`
              const waNumber = '6282338781137'
              window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, '_blank')
            }}>
              {selectedBread?.stock === 0 ? (
                <><X size={18} /> Stok Habis</>
              ) : (
              <><ShoppingBag size={18} /> Order via WhatsApp</>
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

const API_URL_BLOG = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333'
const BLOG_PER_PAGE = 3

interface Post {
  id: number
  title: string
  slug: string
  thumbnail: string | null
  excerpt: string | null
  createdAt: string
}

function Blog() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(0)

  useEffect(() => {
    api.get('/posts')
      .then((res) => setPosts(res.data))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false))
  }, [])

  const totalPages = Math.ceil(posts.length / BLOG_PER_PAGE)
  const visible = posts.slice(page * BLOG_PER_PAGE, page * BLOG_PER_PAGE + BLOG_PER_PAGE)

  const handlePage = (p: number) => {
    setPage(p)
    document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="blog" className="py-24 px-6" style={{ background: '#FFFAEB' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.4em] uppercase mb-4" style={{ color: '#FCC0C5' }}>Our Blog</p>
          <h2 className="text-5xl font-black" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Sweet Reads</h2>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-3xl overflow-hidden animate-pulse" style={{ background: '#fff' }}>
                <div className="h-48" style={{ background: '#FCC0C540' }} />
                <div className="p-5 space-y-3">
                  <div className="h-5 rounded-full w-3/4" style={{ background: '#FEEDAA', opacity: 0.5 }} />
                  <div className="h-4 rounded-full w-full" style={{ background: '#FEEDAA', opacity: 0.3 }} />
                  <div className="h-4 rounded-full w-2/3" style={{ background: '#FEEDAA', opacity: 0.3 }} />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <GiCookie size={40} color="#FCC0C5" className="mx-auto mb-3" />
            <p style={{ color: '#8A8651' }}>Belum ada artikel.</p>
          </div>
        ) : (
          <>
            <div style={{ minHeight: '380px' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {visible.map((post) => (
                  <a key={post.id} href={`/blog/${post.slug}`} className="group rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(138,134,81,0.10)', textDecoration: 'none' }}>
                    <div className="relative h-48 overflow-hidden flex-shrink-0" style={{ background: '#FCC0C520' }}>
                      {post.thumbnail ? (
                        <Image src={`${API_URL_BLOG}/uploads/${post.thumbnail}`} alt={post.title} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <GiCookie size={56} color="#FCC0C5" />
                        </div>
                      )}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold" style={{ background: 'rgba(255,250,235,0.92)', color: '#8A8651' }}>
                        {new Date(post.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-lg font-black mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>{post.title}</h3>
                      {post.excerpt && (
                        <p className="text-sm line-clamp-3 flex-1" style={{ color: '#3a3820', opacity: 0.6 }}>{post.excerpt}</p>
                      )}
                      <div className="mt-4 flex items-center gap-1 text-xs font-bold" style={{ color: '#8A8651' }}>
                        <span>Baca Selengkapnya</span>
                        <ChevronRight size={14} />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-12">
                <button onClick={() => handlePage(page - 1)} disabled={page === 0} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed" style={{ background: '#8A8651', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.4)' }}>
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                  {getPaginationItems(page + 1, totalPages).map((item, i) =>
                    item === '...' ? (
                      <span key={`ellipsis-${i}`} className="w-10 h-10 flex items-center justify-center font-bold text-sm" style={{ color: '#8A8651' }}>...</span>
                    ) : (
                      <button key={item} onClick={() => handlePage(item - 1)} className="w-10 h-10 rounded-full font-bold text-sm transition-all duration-200 hover:scale-110" style={{ background: item - 1 === page ? 'linear-gradient(135deg, #fcc0c5, #FEEDAA)' : '#FFFAEB', color: item - 1 === page ? '#3a3820' : '#8A8651', border: item - 1 === page ? 'none' : '2px solid #fcc0c5', boxShadow: item - 1 === page ? '0 4px 12px rgba(252,192,197,0.4)' : 'none', fontWeight: item - 1 === page ? '900' : '600' }}>{item}</button>
                    )
                  )}
                </div>
                <button onClick={() => handlePage(page + 1)} disabled={page === totalPages - 1} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed" style={{ background: '#8A8651', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.4)' }}>
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

function Slogan() {
  return (
    <section className="relative py-32 px-6 overflow-hidden" style={{ background: "#3a3820" }}>
      <div className="absolute inset-0 opacity-90" style={{ backgroundImage: `url('/handmodel1.jpg')`, backgroundSize: "cover", backgroundPosition: "center", filter: "saturate(0.3)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(58,56,32,0.85) 0%, rgba(138,134,81,0.5) 100%)" }} />
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full opacity-10" style={{ background: "#FCC0C5", filter: "blur(50px)" }} />
      <div className="absolute bottom-10 right-10 w-56 h-56 rounded-full opacity-10" style={{ background: "#FEEDAA", filter: "blur(60px)" }} />
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <GiWheat size={56} color="#FCC0C5" className="mx-auto mb-8" />
        <blockquote className="text-4xl md:text-5xl font-black italic leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#FEEDAA" }}>Born to Be Gooey</blockquote>
        <p className="text-sm tracking-widest uppercase" style={{ color: "#FCC0C5" }}> — Kooki</p>
      </div>
    </section>
  )
}

interface Contact {
  id: number
  label: string
  value: string
  icon: string
  href: string
}

export function ContactSection() {
  const [contacts, setContacts] = useState<Contact[]>([])

  useEffect(() => {
    api.get('/contacts')
      .then(res => setContacts(res.data))
      .catch(() => setContacts([]))
  }, [])

  return (
    <section id="contact" className="py-24 px-6" style={{ background: '#FFFAEB' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.4em] uppercase mb-4" style={{ color: '#FCC0C5' }}>Find Us</p>
          <h2 className="text-5xl font-black" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Contact Us</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contacts.map((contact) => {
            const platform = getPlatform(contact.icon)
            const Icon = platform?.Icon

            return (
              <a key={contact.id} href={contact.href} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 p-8 rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group" style={{ background: '#fff', boxShadow: '0 4px 20px rgba(138,134,81,0.10)', border: '1.5px solid rgba(252,192,197,0.25)' }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-1 transition-all duration-300 group-hover:scale-110" style={{ background: platform ? `${platform.color}18` : 'linear-gradient(135deg, #FCC0C5, #FEEDAA)', border: platform ? `1.5px solid ${platform.color}30` : '1.5px solid rgba(252,192,197,0.3)' }}>
                  {Icon ? (
                    <Icon size={28} style={{ color: platform?.color }} />
                  ) : (
                    <span style={{ fontSize: 24, color: '#8A8651' }}>?</span>
                  )}
                </div>
                <p className="font-black text-base" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{contact.label}</p>
                <p className="text-sm text-center leading-relaxed" style={{ color: '#3a3820', opacity: 0.6 }}>{contact.value}</p>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}



function Footer() {

  return (
    <footer className="pt-12 pb-8 px-6 text-center relative" style={{ background: "linear-gradient(135deg, #3a3820, #8A8651)" }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full opacity-10" style={{ background: "#FCC0C5", filter: "blur(50px)" }} />
      <div className="relative z-10 max-w-md mx-auto">
        <GiCookie size={32} color="#FCC0C5" className="mx-auto mb-3" />
        <p className="font-black text-lg mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#FEEDAA" }}>Freshly Baked, Just for You</p>
        <div className="flex items-center justify-center gap-3 my-5">
          <div className="h-px w-16 opacity-30" style={{ background: "#FEEDAA" }} />
          <GiWheat size={14} color="#FCC0C5" />
          <div className="h-px w-16 opacity-30" style={{ background: "#FEEDAA" }} />
        </div>
        <p className="text-xs mt-2" style={{ color: "#FCC0C5", opacity: 0.6 }}>2026 · Kooki</p>
      </div>
    </footer>
  )
}

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Menu />
      <Blog />
      <Slogan />
      <ContactSection />
      <Footer />
    </>
  )
}
