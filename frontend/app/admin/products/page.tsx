'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { api } from '@/lib/api'
import { Bread } from '@/types/bread'
import { Plus, Pencil, Trash2, Eye, EyeOff, ImageOff, Search, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { GiCookie } from 'react-icons/gi'
import AdminShell from '@/app/admin/AdminShell'

const ITEMS_PER_PAGE = 4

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

export default function ProductsAdminPage() {
  const [breads, setBreads] = useState<Bread[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all')
  const [sortBy, setSortBy] = useState<'default' | 'name' | 'price_asc' | 'price_desc' | 'stock'>('default')
  const [page, setPage] = useState(1)
  const router = useRouter()

  const fetchBreads = useCallback(async (q: string) => {
    setLoading(true)
    try {
      const params: Record<string, string> = { all: '1' }
      if (q.trim()) params.q = q.trim()
      const res = await api.get('/breads', { params })
      setBreads(res.data)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => fetchBreads(query), 300)
    return () => clearTimeout(timer)
  }, [query, fetchBreads])

  const handleToggle = async (id: number) => {
    await api.post(`/breads/${id}/toggle`)
    setBreads(prev => prev.map(b => b.id === id ? { ...b, isActive: !b.isActive } : b))
  }

  const handleDelete = async (id: number) => {
    await api.delete(`/breads/${id}`)
    fetchBreads(query)
    setDeleteConfirm(null)
  }

  const filteredBreads = breads
    .filter(b => {
      if (filterStatus === 'active') return b.isActive
      if (filterStatus === 'inactive') return !b.isActive
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'price_asc') return Number(a.price) - Number(b.price)
      if (sortBy === 'price_desc') return Number(b.price) - Number(a.price)
      if (sortBy === 'stock') return b.stock - a.stock
      return 0
    })

  const totalPages = Math.ceil(filteredBreads.length / ITEMS_PER_PAGE)
  const paginatedBreads = filteredBreads.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  return (
    <AdminShell>
      <div className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between" style={{ background: '#FFFAEB', borderBottom: '1.5px solid rgba(252,192,197,0.3)' }}>
        <h1 className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Daftar Produk</h1>
      </div>
      <div className="px-8 py-8">
        <div className="grid grid-cols-3 gap-4 mb-8">
          {([
            ['Total Produk', breads.length, '#FCC0C5', 'all'],
            ['Aktif', breads.filter(b => b.isActive).length, '#FEEDAA', 'active'],
            ['Nonaktif', breads.filter(b => !b.isActive).length, '#8A8651', 'inactive'],
          ] as const).map(([label, val, color, status]) => (
            <div key={label} onClick={() => { setFilterStatus(status); setPage(1) }} className="rounded-2xl p-5 text-center transition-all hover:shadow-md cursor-pointer" style={{ background: '#fff', boxShadow: filterStatus === status ? `0 4px 20px ${color}55` : '0 2px 12px rgba(252,192,197,0.15)', border: filterStatus === status ? `2px solid ${color}` : '2px solid transparent', borderTop: filterStatus === status ? `4px solid ${color}` : `4px solid ${color}30` }}>
              <p className="text-3xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{val}</p>
              <p className="text-sm mt-1 font-medium" style={{ color: '#8A8651' }}>{label}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mb-6 gap-4">
          <div className="relative">
            <select value={sortBy} onChange={(e) => { setSortBy(e.target.value as typeof sortBy); setPage(1) }} className="appearance-none pl-4 pr-8 py-2 rounded-full text-xs font-bold outline-none cursor-pointer" style={{ background: '#fff', border: '1.5px solid #e5e5e5', color: '#8A8651' }}>
              <option value="name">Nama A-Z</option>
              <option value="price_asc">Harga Termurah</option>
              <option value="price_desc">Harga Termahal</option>
              <option value="stock">Stok Terbanyak</option>
            </select>
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" width={12} height={12} fill="none" stroke="#8A8651" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-72">
              <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#FCC0C5' }} />
              <input value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} placeholder="Cari produk..." className="w-full pl-10 pr-9 py-2.5 rounded-full outline-none text-sm" style={{ background: '#fff', border: '2px solid #FCC0C5', color: '#3a3820' }} />
              {query && (
                <button onClick={() => { setQuery(''); setPage(1) }} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X size={13} style={{ color: '#8A8651' }} />
                </button>
              )}
            </div>
            <button onClick={() => router.push('/admin/products/add')} className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all hover:opacity-90 hover:scale-[1.02] whitespace-nowrap" style={{ background: 'linear-gradient(135deg, #8A8651, #6b6a3f)', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.25)' }}>
              <Plus size={16} />Tambah Produk
            </button>
          </div>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl animate-pulse" style={{ background: '#fff' }} />
            ))}
          </div>
        ) : filteredBreads.length === 0 ? (
          <div className="text-center py-20">
            <GiCookie size={40} color="#FCC0C5" className="mx-auto mb-3" />
            <p style={{ color: '#8A8651' }}>Tidak ada produk ditemukan</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {paginatedBreads.map((b) => (
                <div key={b.id} className="rounded-2xl overflow-hidden transition-all hover:shadow-lg" style={{ background: '#fff', border: '1.5px solid #FCC0C5', opacity: b.isActive ? 1 : 0.55 }}>
                  <div className="flex items-center justify-center p-4" style={{ background: '#FFF', height: 160 }}>
                    {b.imageUrl ? (
                      <div className="relative w-full h-full">
                        <Image src={`http://localhost:3333${b.imageUrl}`} alt={b.name} fill unoptimized className="object-contain" />
                      </div>
                    ) : (
                      <ImageOff size={32} style={{ color: '#FCC0C5' }} />
                    )}
                  </div>
                  <div className="p-3 pb-2">
                    <p className="font-bold text-sm mb-1 truncate" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{b.name}</p>
                    {b.description && <p className="text-xs mb-2 truncate" style={{ color: '#8A8651' }}>{b.description}</p>}
                    <p className="font-black text-base mb-2" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>Rp {Number(b.price).toLocaleString('id-ID')}</p>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: '#FFFAEB', border: '1px solid #FCC0C5', color: '#8A8651' }}>Stok: {b.stock}</span>
                      <button onClick={() => handleToggle(b.id)} className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold transition-all hover:opacity-80" style={{ background: b.isActive ? '#FCC0C5' : '#e5e5e5', color: b.isActive ? '#3a3820' : '#888' }}>
                        {b.isActive ? <><Eye size={11} />Aktif</> : <><EyeOff size={11} />Nonaktif</>}
                      </button>
                    </div>
                  </div>
                  <div style={{ height: 1, background: '#FFFAEB', margin: '0 12px' }} />
                  <div className="flex gap-2 px-3 py-3">
                    <button onClick={() => router.push(`/admin/products/edit/${b.id}`)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#FEEDAA', color: '#3a3820' }}>
                      <Pencil size={13} />Edit
                    </button>
                    <button onClick={() => setDeleteConfirm(b.id)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#FCC0C5', color: '#c0392b' }}>
                      <Trash2 size={13} />Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm disabled:opacity-40 transition-all hover:scale-110 disabled:cursor-not-allowed" style={{ background: '#8A8651', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.4)' }}><ChevronLeft size={20} /></button>
                {getPaginationItems(page, totalPages).map((item, i) => item === '...' ? (
                  <span key={`ellipsis-${i}`} className="w-10 h-10 flex items-center justify-center font-bold text-sm" style={{ color: '#8A8651' }}>...</span>
                ) : (
                  <button key={item} onClick={() => setPage(item)} className="w-10 h-10 rounded-full font-bold text-sm transition-all hover:scale-110" style={{ background: page === item ? 'linear-gradient(135deg, #fcc0c5, #FEEDAA)' : '#FFFAEB', border: page === item ? 'none' : '2px solid #fcc0c5', color: page === item ? '#3a3820' : '#8A8651', boxShadow: page === item ? '0 4px 12px rgba(252, 192, 197, 0.4)' : 'none', fontWeight: page === item ? '900' : '600' }}>{item}</button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm disabled:opacity-40 transition-all hover:scale-110 disabled:cursor-not-allowed" style={{ background: '#8A8651', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.4)' }}><ChevronRight size={20} /></button>
              </div>
            )}
          </>
        )}
      </div>
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(58,56,32,0.6)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full max-w-sm mx-4 rounded-3xl overflow-hidden shadow-2xl">
            <div className="px-8 py-6 text-center" style={{ background: 'linear-gradient(135deg, #FCC0C5, #FEEDAA)' }}>
              <Trash2 size={36} color="#3a3820" className="mx-auto mb-3" />
              <h3 className="text-xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>Hapus Produk?</h3>
            </div>
            <div className="p-6" style={{ background: '#FFFAEB' }}>
              <p className="text-sm mb-4 text-center" style={{ color: '#8A8651' }}>Yakin ingin menghapus produk ini?</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-3 rounded-2xl font-bold border-2 transition-all hover:opacity-80" style={{ borderColor: '#8A8651', color: '#8A8651' }}>Batal</button>
                <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-3 rounded-2xl font-bold transition-all hover:opacity-80" style={{ background: 'linear-gradient(135deg, #FCC0C5, #f9a8b0)', color: '#3a3820' }}>Hapus</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  )
}