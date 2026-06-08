'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { api } from '@/lib/api'
import { Plus, Pencil, Trash2, ImageOff, ChevronLeft, ChevronRight } from 'lucide-react'
import { GiCookie } from 'react-icons/gi'
import AdminShell from '@/app/admin/AdminShell'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333'
const ITEMS_PER_PAGE = 3

interface Post {
  id: number
  title: string
  slug: string
  thumbnail: string | null
  excerpt: string | null
  createdAt: string
}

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

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const [page, setPage] = useState(1)
  const router = useRouter()

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const res = await api.get('/posts')
      setPosts(res.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fetch = async () => {
      setLoading(true)
      try {
        const res = await api.get('/posts')
        setPosts(res.data)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const handleDelete = async (id: number) => {
    await api.delete(`/posts/${id}`)
    fetchPosts()
    setDeleteConfirm(null)
  }

  const totalPages = Math.ceil(posts.length / ITEMS_PER_PAGE)
  const paginated = posts.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  return (
    <AdminShell>
      <div className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between" style={{ background: '#FFFAEB', borderBottom: '1.5px solid rgba(252,192,197,0.3)' }}>
        <h1 className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Daftar Blog</h1>
      </div>
      <div className="px-8 py-8">
        <div className="flex items-end gap-4 mb-8">
          <div className="rounded-2xl p-5 text-center" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(252,192,197,0.15)', borderTop: '4px solid #FCC0C5', minWidth: 160 }}>
            <p className="text-3xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{posts.length}</p>
            <p className="text-sm mt-1 font-medium" style={{ color: '#8A8651' }}>Total Artikel</p>
          </div>
        </div>
        <div className="flex justify-end mb-4">
          <button onClick={() => router.push('/admin/blog/create')} className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all hover:opacity-90 hover:scale-[1.02]" style={{ background: 'linear-gradient(135deg, #8A8651, #6b6a3f)', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.25)' }}>
            <Plus size={16} />Tulis Artikel
          </button>
        </div>
        {loading ? (
          <div className="grid grid-cols-3 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl animate-pulse" style={{ background: '#fff' }} />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20">
            <GiCookie size={40} color="#FCC0C5" className="mx-auto mb-3" />
            <p style={{ color: '#8A8651' }}>Belum ada artikel.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-4">
              {paginated.map((post) => (
                <div key={post.id} className="rounded-2xl overflow-hidden transition-all hover:shadow-lg" style={{ background: '#fff', border: '1.5px solid #FCC0C5' }}>
                  <div className="flex items-center justify-center" style={{ background: '#FFFAEB', height: 160 }}>
                    {post.thumbnail ? (
                      <div className="relative w-full h-full">
                        <Image src={`${API_URL}/uploads/${post.thumbnail}`} alt={post.title} fill unoptimized loading="eager" priority className="object-cover" />
                      </div>
                    ) : (
                      <ImageOff size={32} style={{ color: '#FCC0C5' }} />
                    )}
                  </div>
                  <div className="p-3 pb-2">
                    <p className="font-bold text-sm mb-1 truncate" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{post.title}</p>
                    {post.excerpt && <p className="text-xs mb-2 line-clamp-2" style={{ color: '#8A8651' }}>{post.excerpt}</p>}
                    <p className="text-xs mt-1" style={{ color: '#FCC0C5' }}>
                      {new Date(post.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                  <div style={{ height: 1, background: '#FFFAEB', margin: '0 12px' }} />
                  <div className="flex gap-2 px-3 py-3">
                    <button onClick={() => router.push(`/admin/blog/edit/${post.slug}`)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#FEEDAA', color: '#3a3820' }}>
                      <Pencil size={13} />Edit
                    </button>
                    <button onClick={() => setDeleteConfirm(post.id)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#FCC0C5', color: '#c0392b' }}>
                      <Trash2 size={13} />Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-40 transition-all hover:scale-110 disabled:cursor-not-allowed" style={{ background: '#8A8651', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.4)' }}><ChevronLeft size={20} /></button>
                {getPaginationItems(page, totalPages).map((item, i) => item === '...' ? (
                  <span key={`e-${i}`} className="w-10 h-10 flex items-center justify-center font-bold text-sm" style={{ color: '#8A8651' }}>...</span>
                ) : (
                  <button key={item} onClick={() => setPage(item)} className="w-10 h-10 rounded-full font-bold text-sm transition-all hover:scale-110" style={{ background: page === item ? 'linear-gradient(135deg, #fcc0c5, #FEEDAA)' : '#FFFAEB', border: page === item ? 'none' : '2px solid #fcc0c5', color: page === item ? '#3a3820' : '#8A8651', boxShadow: page === item ? '0 4px 12px rgba(252,192,197,0.4)' : 'none', fontWeight: page === item ? '900' : '600' }}>{item}</button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-40 transition-all hover:scale-110 disabled:cursor-not-allowed" style={{ background: '#8A8651', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.4)' }}><ChevronRight size={20} /></button>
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
              <h3 className="text-xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>Hapus Artikel?</h3>
            </div>
            <div className="p-6" style={{ background: '#FFFAEB' }}>
              <p className="text-sm mb-4 text-center" style={{ color: '#8A8651' }}>Artikel yang dihapus tidak bisa dikembalikan.</p>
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