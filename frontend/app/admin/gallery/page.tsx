'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { api } from '@/lib/api'
import { Trash2, ImageOff, Images, Pencil, X, ImagePlus } from 'lucide-react'
import AdminShell from '../AdminShell'
import { GiCookie, GiWheat } from 'react-icons/gi'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333'
const ITEMS_PER_PAGE = 4

interface GalleryItem {
  id: number
  name: string
  filename: string
}

function getErrorMessage(err: unknown): string {
  if (err !== null && typeof err === 'object') {
    const e = err as Record<string, unknown>
    const response = e['response']
    if (response !== null && typeof response === 'object') {
      const data = (response as Record<string, unknown>)['data']
      if (data !== null && typeof data === 'object') {
        const message = (data as Record<string, unknown>)['message']
        if (typeof message === 'string') return message
      }
    }
  }
  if (err instanceof Error) return err.message
  return 'Terjadi kesalahan'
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

function PhotoModal({
  mode,
  initial,
  onClose,
  onSave,
}: {
  mode: 'add' | 'edit'
  initial?: GalleryItem
  onClose: () => void
  onSave: () => void
}) {
  const [name, setName] = useState(initial?.name ?? '')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(
    initial ? `${API_URL}/gallery-files/${initial.filename}` : null
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleSave = async () => {
    if (!name.trim()) { setError('Nama foto wajib diisi'); return }
    if (mode === 'add' && !imageFile) { setError('Foto wajib diupload'); return }
    setSaving(true)
    setError(null)
    try {
      const form = new FormData()
      form.append('name', name.trim())
      if (imageFile) form.append('image', imageFile)
      if (mode === 'add') {
        await api.post('/gallery/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      } else {
        await api.post(`/gallery/${initial!.id}/update`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
      }
      onSave()
      onClose()
    } catch (err: unknown) {
      setError(getErrorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: 'rgba(58,56,32,0.6)', backdropFilter: 'blur(4px)' }} onClick={onClose}>
      <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="px-8 py-6 flex items-center justify-between" style={{ background: 'linear-gradient(135deg, #FFFAEB 0%, #fffbf0 100%)', borderBottom: '2px solid #FEEDAA' }}>
          <div className="flex items-center gap-3">
            <GiCookie size={22} color="#8A8651" />
            <div>
              <h2 className="font-black text-lg leading-none" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>{mode === 'add' ? 'Upload Foto' : 'Edit Foto'}</h2>
              <div className="flex items-center gap-1 mt-1">
                <GiWheat size={10} color="#FEEDAA" />
                <p className="text-xs" style={{ color: '#8A8651' }}>{mode === 'add' ? 'Tambah foto ke gallery' : 'Ubah nama atau ganti foto'}</p>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl transition hover:opacity-70" style={{ background: '#FCC0C540', color: '#3a3820' }}><X size={18} /></button>
        </div>
        <div className="p-8 space-y-5" style={{ background: '#FFFAEB' }}>
          {error && (
            <div className="px-4 py-3 rounded-2xl text-sm font-semibold" style={{ background: '#FCC0C544', border: '1.5px solid #FCC0C5', color: '#c0392b' }}>{error}</div>
          )}
          <div>
            <label className="block mb-2 text-sm font-bold" style={{ color: '#8A8651' }}>Foto</label>
            {preview ? (
              <div className="relative w-full h-48 rounded-2xl overflow-hidden" style={{ border: '2px solid #FEEDAA' }}>
                <Image src={preview} alt="preview" fill unoptimized className="object-cover" />
                <button onClick={() => { setImageFile(null); setPreview(initial ? `${API_URL}/gallery-files/${initial.filename}` : null) }} className="absolute top-2 right-2 rounded-full p-1.5 shadow-md z-10 transition hover:opacity-80" style={{ background: '#fff', color: '#8A8651' }}><X size={16} /></button>
                <label className="absolute bottom-2 right-2 text-xs font-bold px-3 py-1.5 rounded-xl cursor-pointer shadow z-10" style={{ background: '#FEEDAA', color: '#3a3820' }}>Ganti Foto
                  <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
                </label>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-48 rounded-2xl border-2 border-dashed cursor-pointer transition hover:opacity-80" style={{ borderColor: '#FEEDAA', background: '#fff' }}>
                <ImagePlus size={32} className="mb-2" style={{ color: '#FEEDAA' }} />
                <span className="text-sm font-medium" style={{ color: '#8A8651' }}>Klik untuk upload gambar</span>
                <span className="text-xs mt-1" style={{ color: '#8A8651', opacity: 0.6 }}>JPG, PNG, WEBP — maks 5MB</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </label>
            )}
          </div>
          <div>
            <label className="block mb-2 text-sm font-bold" style={{ color: '#8A8651' }}>Nama Foto</label>
            <input type="text" value={name} placeholder="Contoh: Chocolate Chip Cookie" className="w-full py-4 px-4 rounded-2xl outline-none text-sm" style={{ background: '#fff', border: '2px solid #FEEDAA', color: '#3a3820' }} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={onClose} className="flex-1 py-4 rounded-2xl font-bold border-2 transition-all hover:opacity-80" style={{ borderColor: '#8A8651', color: '#8A8651', background: 'transparent' }}>Batal</button>
            <button onClick={handleSave} disabled={saving} className="flex-1 py-4 rounded-2xl font-bold text-lg transition-all hover:opacity-90 hover:scale-[1.02] disabled:opacity-60" style={{ background: 'linear-gradient(135deg, #FEEDAA, #FCC0C5)', color: '#3a3820' }}>
              {saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </div>
        <div className="py-3 text-center text-xs font-semibold flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg, #FEEDAA, #FCC0C5)', color: '#8A8651' }}>
          <GiCookie size={14} /> Kooki · {mode === 'add' ? 'Upload Foto' : 'Edit Foto'}
        </div>
      </div>
    </div>
  )
}

export default function AdminGalleryPage() {
  const router = useRouter()
  const [photos, setPhotos] = useState<GalleryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteConfirm, setDeleteConfirm] = useState<GalleryItem | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [editItem, setEditItem] = useState<GalleryItem | null>(null)
  const [page, setPage] = useState(1)
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)

  useEffect(() => {
    if (!localStorage.getItem('token')) router.push('/admin')
  }, [router])

  const loadPhotos = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.get('/gallery')
      setPhotos(res.data)
    } catch {
      setPhotos([])
      setError('Gagal memuat foto')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    api.get('/gallery')
      .then((res) => setPhotos(res.data))
      .catch(() => { setPhotos([]); setError('Gagal memuat foto') })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!lightbox) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox])

  const handleDelete = async (item: GalleryItem) => {
    try {
      await api.delete(`/gallery/${item.id}`)
      setPhotos((prev) => prev.filter((p) => p.id !== item.id))
    } catch {
      setError('Gagal menghapus foto')
    } finally {
      setDeleteConfirm(null)
    }
  }

  const totalPages = Math.ceil(photos.length / ITEMS_PER_PAGE)
  const paginatedPhotos = photos.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  return (
    <AdminShell>
      <div className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between" style={{ background: '#FFFAEB', borderBottom: '1.5px solid rgba(252,192,197,0.3)' }}>
        <h1 className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Kelola Gallery</h1>
      </div>
      <div className="px-8 py-8">
        <button onClick={() => setShowAdd(true)} className="w-full mb-6 flex flex-col items-center justify-center gap-2 py-8 rounded-2xl border-2 border-dashed transition-all hover:opacity-80" style={{ borderColor: '#8A8651', background: '#fff' }}>
          <ImagePlus size={32} style={{ color: '#8A8651' }} />
          <span className="font-bold text-sm" style={{ color: '#8A8651' }}>Klik untuk upload foto baru</span>
          <span className="text-xs" style={{ color: '#8A8651', opacity: 0.6 }}>JPG, PNG, WEBP — maks 5MB</span>
        </button>
        <div className="mb-4 px-5 py-3 rounded-2xl flex items-center gap-3" style={{ background: '#FEEDAA44', border: '1.5px solid #FEEDAA', color: '#8A8651' }}>
          <Images size={16} className="flex-shrink-0" />
          <p className="text-xs font-semibold">Foto yang diupload di sini akan langsung tampil di Landing Page</p>
        </div>
        {error && (
          <div className="mb-4 px-5 py-3 rounded-2xl text-sm font-semibold" style={{ background: '#FCC0C544', border: '1.5px solid #FCC0C5', color: '#c0392b' }}>{error}</div>
        )}
        {loading ? (
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl animate-pulse" style={{ background: '#f0e9d2' }} />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-20">
            <ImageOff size={40} color="#FCC0C5" className="mx-auto mb-3" />
            <p style={{ color: '#8A8651' }}>Belum ada foto di gallery</p>
            <p className="text-xs mt-2" style={{ color: '#8A8651', opacity: 0.7 }}>Upload foto untuk ditampilkan di landing page</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-4 gap-4">
              {paginatedPhotos.map((item, index) => {
                const globalIndex = (page - 1) * ITEMS_PER_PAGE + index
                return (
                  <div key={item.id} className="rounded-2xl overflow-hidden relative transition-all hover:shadow-lg" style={{ background: '#fff', border: globalIndex < 5 ? '2px solid #8A8651' : '1.5px solid #FCC0C5' }}>
                    {globalIndex < 5 && (
                      <div className="absolute top-2 left-2 z-10 px-2 py-1 rounded-full text-xs font-black" style={{ background: '#8A8651', color: '#FEEDAA' }}>
                        #{globalIndex + 1} Landing
                      </div>
                    )}
                    <div className="flex items-center justify-center p-4 cursor-zoom-in group relative" style={{ background: '#FFF', height: 160 }} onClick={() => setLightbox(item)}>
                      <div className="relative w-full h-full">
                        <Image src={`${API_URL}/gallery-files/${item.filename}`} alt={item.name} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ background: 'rgba(58,56,32,0.25)' }}>
                        <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,250,235,0.9)' }}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="#8A8651" strokeWidth="2.5" width="18" height="18">
                            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                            <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="p-3 pb-2">
                      <p className="font-bold text-sm mb-1 truncate" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{item.name}</p>
                    </div>
                    <div style={{ height: 1, background: '#FFFAEB', margin: '0 12px' }} />
                    <div className="flex gap-2 px-3 py-3">
                      <button onClick={() => setEditItem(item)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#FEEDAA', color: '#3a3820' }}>
                        <Pencil size={13} />Edit
                      </button>
                      <button onClick={() => setDeleteConfirm(item)} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 hover:scale-105" style={{ background: '#FCC0C5', color: '#c0392b' }}>
                        <Trash2 size={13} />Hapus
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-4 py-2 rounded-full font-bold text-sm disabled:opacity-40 transition-all hover:opacity-80" style={{ background: '#fff', border: '1.5px solid #FCC0C5', color: '#8A8651' }}>
                  <ChevronLeft size={20} />
                </button>
                {getPaginationItems(page, totalPages).map((item, i) => item === '...' ? (
                  <span key={`ellipsis-${i}`} className="w-9 h-9 flex items-center justify-center text-sm font-bold" style={{ color: '#8A8651' }}>...</span>
                ) : (
                  <button key={item} onClick={() => setPage(item)} className="w-9 h-9 rounded-full font-bold text-sm transition-all hover:opacity-80" style={{ background: page === item ? '#8A8651' : '#fff', border: '1.5px solid #fcc0c5', color: page === item ? '#FEEDAA' : '#8A8651' }}>{item}</button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-4 py-2 rounded-full font-bold text-sm disabled:opacity-40 transition-all hover:opacity-80" style={{ background: '#fff', border: '1.5px solid #FCC0C5', color: '#8A8651' }}>
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        )}
      </div>
      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(58,56,32,0.92)', backdropFilter: 'blur(8px)' }} onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all hover:scale-110" style={{ background: 'rgba(254,237,170,0.15)', border: '1px solid rgba(254,237,170,0.3)', color: '#FEEDAA' }}>
            <X size={20} />
          </button>
          <div className="relative flex items-center justify-center" style={{ maxWidth: '90vw', maxHeight: '85vh' }} onClick={(e) => e.stopPropagation()}>
            <Image src={`${API_URL}/gallery-files/${lightbox.filename}`} alt={lightbox.name} width={1200} height={900} unoptimized style={{ maxWidth: '90vw', maxHeight: '80vh', width: 'auto', height: 'auto', objectFit: 'contain', borderRadius: '16px', boxShadow: '0 24px 80px rgba(0,0,0,0.5)', display: 'block' }} />
            <div className="absolute bottom-0 left-0 right-0 text-center pb-4 pt-10 rounded-b-2xl" style={{ background: 'linear-gradient(to top, rgba(58,56,32,0.8), transparent)' }}>
              <p className="font-bold text-sm" style={{ color: '#FEEDAA' }}>{lightbox.name}</p>
            </div>
          </div>
        </div>
      )}
      {showAdd && <PhotoModal mode="add" onClose={() => setShowAdd(false)} onSave={loadPhotos} />}
      {editItem && <PhotoModal mode="edit" initial={editItem} onClose={() => setEditItem(null)} onSave={loadPhotos} />}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(58,56,32,0.6)', backdropFilter: 'blur(4px)' }}>
          <div className="w-full max-w-sm mx-4 rounded-3xl overflow-hidden shadow-2xl">
            <div className="px-8 py-6 text-center" style={{ background: 'linear-gradient(135deg, #FCC0C5, #FEEDAA)' }}>
              <Trash2 size={36} color="#3a3820" className="mx-auto mb-3" />
              <h3 className="text-xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>Hapus Foto?</h3>
              <p className="text-sm mt-2 font-bold" style={{ color: '#3a3820' }}>{deleteConfirm.name}</p>
            </div>
            <div className="p-6" style={{ background: '#FFFAEB' }}>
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