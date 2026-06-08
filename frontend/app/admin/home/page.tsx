'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { Bread } from '@/types/bread'
import { LayoutGrid, Images, Package, CheckCircle, XCircle, Layers, AlertTriangle, Pencil } from 'lucide-react'
import { GiCookie } from 'react-icons/gi'
import Image from 'next/image'
import AdminShell from '../AdminShell'

const LOW_STOCK_THRESHOLD = 10

export default function AdminHomePage() {
  const router = useRouter()
  const [breads, setBreads] = useState<Bread[]>([])
  const [loading, setLoading] = useState(true)

  const [username, setUsername] = useState('Admin')
  useEffect(() => {
    setUsername(localStorage.getItem('adminUsername') || 'Admin')
  }, [])

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      router.replace('/admin')
      return
    }

    api.get('/breads', { params: { all: '1' } })
      .then((res) => setBreads(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [router])

  const totalProduk = breads.length
  const totalAktif = breads.filter((b) => b.isActive).length
  const totalNonaktif = breads.filter((b) => !b.isActive).length
  const totalStok = breads.reduce((sum, b) => sum + b.stock, 0)
  const lowStock = breads
    .filter((b) => b.stock <= LOW_STOCK_THRESHOLD)
    .sort((a, b) => a.stock - b.stock)

  const summaryCards = [
    { label: 'Total Produk', value: totalProduk, icon: <Package size={22} />, color: '#FCC0C5' },
    { label: 'Produk Aktif', value: totalAktif, icon: <CheckCircle size={22} />, color: '#8A8651' },
    { label: 'Produk Nonaktif', value: totalNonaktif, icon: <XCircle size={22} />, color: '#c0392b' },
    { label: 'Total Stok', value: totalStok, icon: <Layers size={22} />, color: '#b8a800' },
  ]

  return (
    <AdminShell>
      <div className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between" style={{ background: '#FFFAEB', borderBottom: '1.5px solid rgba(252,192,197,0.3)' }}>
        <div>
          <h1 className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Selamat Datang, {username}</h1>
          <p className="text-xs mt-0.5" style={{ color: '#8A8651' }}>Berikut ringkasan toko kamu hari ini</p>
        </div>
      </div>
      <div className="px-8 py-8 space-y-10">
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-28 rounded-2xl animate-pulse" style={{ background: '#fff' }} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {summaryCards.map(({ label, value, icon, color }) => (
              <div key={label} className="rounded-2xl p-5 flex flex-col gap-3" style={{ background: '#fff', border: `1.5px solid ${color}33`, boxShadow: `0 2px 16px ${color}22` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}22`, color }}>
                  {icon}
                </div>
                <div>
                  <p className="text-3xl font-black leading-none" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>{value}</p>
                  <p className="text-xs mt-1 font-medium" style={{ color: '#8A8651' }}>{label}</p>
                </div>
              </div>
            ))}
          </div>
        )}
        <div>
          <p className="text-sm font-black mb-4 flex items-center gap-2" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>
            <GiCookie size={16} color="#FCC0C5" /> Quick Actions
          </p>
          <div className="flex gap-3 flex-wrap">
            <button onClick={() => router.push('/admin/products')} className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm transition-all hover:opacity-90 hover:scale-[1.02]" style={{ background: 'linear-gradient(135deg, #8A8651, #6b6a3f)', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.25)' }}>
              <LayoutGrid size={16} /> Kelola Produk
            </button>
            <button onClick={() => router.push('/admin/gallery')} className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm transition-all hover:opacity-90 hover:scale-[1.02]" style={{ background: 'linear-gradient(135deg, #FCC0C5, #f9a8b0)', color: '#3a3820', boxShadow: '0 4px 16px rgba(252,192,197,0.3)' }}>
              <Images size={16} /> Kelola Gallery
            </button>
          </div>
        </div>

        {!loading && (
          <div>
            <p className="text-sm font-black mb-4 flex items-center gap-2" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>
              <AlertTriangle size={16} color="#c0392b" /> Stok Menipis
              {lowStock.length > 0 && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: '#fde8e8', color: '#c0392b' }}>
                  {lowStock.length} produk
                </span>
              )}
            </p>
            {lowStock.length === 0 ? (
              <div className="rounded-2xl px-6 py-5 flex items-center gap-3" style={{ background: '#f0faf0', border: '1.5px solid #a8d5a2' }}>
                <CheckCircle size={20} color="#4caf50" />
                <p className="text-sm font-semibold" style={{ color: '#2e7d32' }}>Semua stok aman</p>
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden" style={{ border: '1.5px solid #fde8e8' }}>
                {lowStock.map((b, i) => (
                  <div key={b.id} className="flex items-center gap-4 px-5 py-4" style={{ background: i % 2 === 0 ? '#fff' : '#fff9f9', borderBottom: i < lowStock.length - 1 ? '1px solid #fde8e8' : 'none' }}>
                    <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 relative flex items-center justify-center" style={{ background: '#fff5f6', border: '1px solid #FCC0C5' }}>
                      {b.imageUrl ? (
                        <Image src={`http://localhost:3333${b.imageUrl}`} alt={b.name} fill unoptimized className="object-contain p-1" />
                      ) : (
                        <GiCookie size={20} color="#FCC0C5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{b.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#8A8651' }}>Rp {Number(b.price).toLocaleString('id-ID')}</p>
                    </div>
                    <span className="text-xs font-black px-3 py-1.5 rounded-full flex-shrink-0" style={{ background: b.stock === 0 ? '#c0392b' : '#fde8e8', color: b.stock === 0 ? '#fff' : '#c0392b' }}>
                      {b.stock === 0 ? 'Habis' : `Stok: ${b.stock}`}
                    </span>
                    <button onClick={() => router.push(`/admin/products/edit/${b.id}`)} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all hover:opacity-80 flex-shrink-0" style={{ background: '#FEEDAA', color: '#3a3820' }}>
                      <Pencil size={12} /> Edit
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </AdminShell>
  )
}
