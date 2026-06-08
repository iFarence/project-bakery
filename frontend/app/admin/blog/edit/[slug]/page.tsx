'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { api } from '@/lib/api'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { ArrowLeft, Bold, Italic, UnderlineIcon, List, ListOrdered, AlignLeft, AlignCenter, AlignRight, Heading2, Heading3, ImageIcon } from 'lucide-react'
import NextImage from 'next/image'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3333'

export default function AdminBlogEditPage() {
  const router = useRouter()
  const params = useParams()
  const slug = params.slug as string

  const [postId, setPostId] = useState<number | null>(null)
  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [existingThumbnail, setExistingThumbnail] = useState<string | null>(null)
  const [thumbnail, setThumbnail] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Image,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    content: '',
    editorProps: {
      attributes: {
        class: 'blog-editor focus:outline-none min-h-[400px] px-4 py-3',
        style: 'color: #3a3820; font-size: 15px; line-height: 1.8;',
      },
    },
  })

  useEffect(() => {
    api.get(`/posts/${slug}`).then((res) => {
      const post = res.data
      setPostId(post.id)
      setTitle(post.title)
      setExcerpt(post.excerpt ?? '')
      setExistingThumbnail(post.thumbnail)
      editor?.commands.setContent(post.content)
    }).finally(() => setLoading(false))
  }, [slug, editor])

  const handleThumbnail = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setThumbnail(file)
    setThumbnailPreview(URL.createObjectURL(file))
  }

  const handleSave = async () => {
    if (!title.trim()) { setError('Judul tidak boleh kosong.'); return }
    if (!editor?.getText().trim()) { setError('Konten tidak boleh kosong.'); return }
    if (!postId) return
    setSaving(true)
    setError('')
    try {
      const form = new FormData()
      form.append('title', title)
      form.append('excerpt', excerpt)
      form.append('content', editor?.getHTML() ?? '')
      if (thumbnail) form.append('thumbnail', thumbnail)
      await api.post(`/posts/${postId}/update`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
      router.push('/admin/blog')
    } catch {
      setError('Gagal menyimpan artikel. Coba lagi.')
    } finally {
      setSaving(false)
    }
  }

  const previewSrc = thumbnailPreview ?? (existingThumbnail ? `${API_URL}/uploads/${existingThumbnail}` : null)

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#FFFAEB' }}>
      <div className="animate-pulse text-sm" style={{ color: '#8A8651' }}>Memuat artikel...</div>
    </div>
  )

  return (
    <div className="min-h-screen" style={{ background: '#FFFAEB' }}>
      <div className="sticky top-0 z-30 px-8 py-3 flex items-center justify-between" style={{ background: '#FFFAEB', borderBottom: '1.5px solid rgba(252,192,197,0.3)' }}>
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: 'rgba(138,134,81,0.1)', color: '#8A8651' }}>
            <ArrowLeft size={18} />
          </button>
          <span className="text-sm font-medium" style={{ color: '#8A8651' }}>Draft</span>
        </div>
        <div className="flex items-center gap-3">
          {error && <span className="text-xs font-medium" style={{ color: '#c0392b' }}>{error}</span>}
          <button onClick={handleSave} disabled={saving} className="px-5 py-2 rounded-full font-bold text-sm transition-all hover:opacity-90 disabled:opacity-60" style={{ background: 'linear-gradient(135deg, #8A8651, #6b6a3f)', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.25)' }}>
            {saving ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </div>
      <div className="mx-auto px-8 py-10">
        <label className="cursor-pointer block mb-8">
          <div className="rounded-2xl overflow-hidden flex items-center justify-center transition-all hover:opacity-90" style={{ background: '#fff', border: '2px dashed #FCC0C5', minHeight: previewSrc ? 0 : 180 }}>
            {previewSrc ? (
              <div className="relative w-full" style={{ height: 360 }}>
                <NextImage src={previewSrc} alt="preview" fill unoptimized className="object-cover" />
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 py-12">
                <ImageIcon size={36} style={{ color: '#FCC0C5' }} />
                <p className="text-sm font-medium" style={{ color: '#8A8651' }}>Klik untuk upload thumbnail</p>
                <p className="text-xs" style={{ color: '#8A8651', opacity: 0.6 }}>JPG, PNG, WEBP — maks 2MB</p>
              </div>
            )}
          </div>
          <input type="file" accept="image/*" onChange={handleThumbnail} className="hidden" />
        </label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Judul artikel..." className="w-full outline-none bg-transparent mb-4" style={{ fontSize: 36, fontWeight: 900, fontFamily: "'Playfair Display', serif", color: title ? '#3a3820' : '#c8c4a0', lineHeight: 1.2 }} />
        <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} placeholder="Cuplikan singkat artikel..." rows={2} className="w-full outline-none bg-transparent resize-none mb-6" style={{ fontSize: 16, color: excerpt ? '#8A8651' : '#c8c4a0', lineHeight: 1.6, borderBottom: '1.5px solid rgba(252,192,197,0.4)' }}></textarea>
        <div className="flex flex-wrap gap-1 mb-3">
          {[
            { icon: <Bold size={14} />, action: () => editor?.chain().focus().toggleBold().run(), active: editor?.isActive('bold') },
            { icon: <Italic size={14} />, action: () => editor?.chain().focus().toggleItalic().run(), active: editor?.isActive('italic') },
            { icon: <UnderlineIcon size={14} />, action: () => editor?.chain().focus().toggleUnderline().run(), active: editor?.isActive('underline') },
            { icon: <Heading2 size={14} />, action: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(), active: editor?.isActive('heading', { level: 2 }) },
            { icon: <Heading3 size={14} />, action: () => editor?.chain().focus().toggleHeading({ level: 3 }).run(), active: editor?.isActive('heading', { level: 3 }) },
            { icon: <List size={14} />, action: () => editor?.chain().focus().toggleBulletList().run(), active: editor?.isActive('bulletList') },
            { icon: <ListOrdered size={14} />, action: () => editor?.chain().focus().toggleOrderedList().run(), active: editor?.isActive('orderedList') },
            { icon: <AlignLeft size={14} />, action: () => editor?.chain().focus().setTextAlign('left').run(), active: editor?.isActive({ textAlign: 'left' }) },
            { icon: <AlignCenter size={14} />, action: () => editor?.chain().focus().setTextAlign('center').run(), active: editor?.isActive({ textAlign: 'center' }) },
            { icon: <AlignRight size={14} />, action: () => editor?.chain().focus().setTextAlign('right').run(), active: editor?.isActive({ textAlign: 'right' }) },
          ].map((btn, i) => (
            <button key={i} onMouseDown={(e) => { e.preventDefault(); btn.action() }} type="button" className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-110" style={{ background: btn.active ? '#8A8651' : 'rgba(138,134,81,0.08)', color: btn.active ? '#FEEDAA' : '#8A8651' }}>{btn.icon}</button>
          ))}
        </div>
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}