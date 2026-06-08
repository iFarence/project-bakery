'use client'

import { useEffect, useState } from 'react'
import { api } from '@/lib/api'
import { Check, X, Trash2, MessageSquare } from 'lucide-react'
import AdminShell from '@/app/admin/AdminShell'

interface Comment {
  id: number
  body: string
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  user: { name: string; email: string }
  post: { title: string; slug: string }
}

const STATUS_LABEL: Record<string, { label: string; color: string; bg: string }> = {
  pending:  { label: 'Menunggu', color: '#b7791f', bg: '#FEEDAA' },
  approved: { label: 'Disetujui', color: '#276749', bg: '#c6f6d5' },
  rejected: { label: 'Ditolak',   color: '#c0392b', bg: '#FCC0C5' },
}

export default function AdminCommentsPage() {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending')
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

  const fetchComments = async () => {
    setLoading(true)
    try {
      const res = await api.get('/admin/comments')
      setComments(res.data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const fetchComments = async () => {
        setLoading(true)
        try {
            const res = await api.get('/admin/comments')
            setComments(res.data)
        } finally {
        setLoading(false)
        }
    }
    fetchComments()
  }, [])

  const handleStatus = async (id: number, status: 'approved' | 'rejected') => {
    await api.patch(`/admin/comments/${id}`, { status })
    fetchComments()
  }

  const handleDelete = async (id: number) => {
    await api.delete(`/admin/comments/${id}`)
    setDeleteConfirm(null)
    fetchComments()
  }

  const filtered = filter === 'all' ? comments : comments.filter((c) => c.status === filter)
  const pendingCount = comments.filter((c) => c.status === 'pending').length

  return (
    <AdminShell>
      <div className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between" style={{ background: '#FFFAEB', borderBottom: '1.5px solid rgba(252,192,197,0.3)' }}>
        <h1 className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Kelola Komentar</h1>
        {pendingCount > 0 && (
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: '#FEEDAA', color: '#3a3820' }}>
            {pendingCount} menunggu
          </span>
        )}
      </div>
      <div className="px-8 py-8">
        <div className="flex gap-4 mb-8 flex-wrap">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((s) => {
            const count = s === 'all' ? comments.length : comments.filter((c) => c.status === s).length
            const info = s === 'all'
              ? { label: 'Semua', color: '#3a3820', bg: '#fff' }
              : STATUS_LABEL[s]
            return (
              <button key={s} onClick={() => setFilter(s)} className="rounded-2xl p-4 text-center transition-all hover:scale-105" style={{ background: filter === s ? info.bg : '#fff', boxShadow: filter === s ? '0 4px 16px rgba(138,134,81,0.15)' : '0 2px 8px rgba(138,134,81,0.08)', borderTop: `4px solid ${filter === s ? info.color : '#FCC0C5'}`, minWidth: 100, border: filter === s ? `2px solid ${info.color}` : '2px solid transparent' }}>
                <p className="text-2xl font-black" style={{ color: info.color, fontFamily: "'Playfair Display', serif" }}>{count}</p>
                <p className="text-xs mt-1 font-medium" style={{ color: '#8A8651' }}>{info.label}</p>
              </button>
            )
          })}
        </div>
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-28 rounded-2xl animate-pulse" style={{ background: '#fff' }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <MessageSquare size={40} color="#FCC0C5" className="mx-auto mb-3" />
            <p style={{ color: '#8A8651' }}>Tidak ada komentar.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((comment) => {
              const statusInfo = STATUS_LABEL[comment.status]
              return (
                <div key={comment.id} className="rounded-2xl p-5 transition-all hover:shadow-md" style={{ background: '#fff', border: '1.5px solid #FCC0C5' }}>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0" style={{ background: 'linear-gradient(135deg, #FCC0C5, #FEEDAA)', color: '#3a3820' }}>
                        {comment.user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm" style={{ color: '#3a3820' }}>{comment.user.name}</p>
                        <p className="text-xs" style={{ color: '#8A8651' }}>{comment.user.email}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold flex-shrink-0" style={{ background: statusInfo.bg, color: statusInfo.color }}>
                      {statusInfo.label}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed mb-3 px-1" style={{ color: '#3a3820', opacity: 0.8 }}>{comment.body}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs px-2 py-1 rounded-full font-semibold truncate max-w-xs" style={{ background: '#FFFAEB', color: '#8A8651', border: '1px solid #FCC0C5' }}>
                        {comment.post.title}
                    </span>
                    <span className="text-xs" style={{ color: '#8A8651', opacity: 0.6 }}>
                      {new Date(comment.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {comment.status !== 'approved' && (
                      <button onClick={() => handleStatus(comment.id, 'approved')} className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#c6f6d5', color: '#276749' }}>
                        <Check size={13} /> Setujui
                      </button>
                    )}
                    {comment.status !== 'rejected' && (
                      <button onClick={() => handleStatus(comment.id, 'rejected')} className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#FCC0C5', color: '#c0392b' }}>
                        <X size={13} /> Tolak
                      </button>
                    )}
                    <button onClick={() => setDeleteConfirm(comment.id)} className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#f8d7da', color: '#c0392b' }}>
                      <Trash2 size={13} /> Hapus
                    </button>
                    <a href={`/blog/${comment.post.slug}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#FEEDAA', color: '#3a3820' }}>Lihat Artikel</a>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(58,56,32,0.6)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full max-w-sm mx-4 rounded-3xl overflow-hidden shadow-2xl">
            <div className="px-8 py-6 text-center" style={{ background: 'linear-gradient(135deg, #FCC0C5, #FEEDAA)' }}>
              <Trash2 size={36} color="#3a3820" className="mx-auto mb-3" />
              <h3 className="text-xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>Hapus Komentar?</h3>
            </div>
            <div className="p-6" style={{ background: '#FFFAEB' }}>
              <p className="text-sm mb-4 text-center" style={{ color: '#8A8651' }}>Komentar yang dihapus tidak bisa dikembalikan.</p>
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
