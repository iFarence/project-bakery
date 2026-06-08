'use client'

import { api } from '@/lib/api'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import Image from 'next/image'
import { GiCookie, GiWheat } from 'react-icons/gi'

export default function AddPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', category: 'Cookies', price: 0, stock: 0, description: '' })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const removeImage = () => { setImageFile(null); setPreview(null) }

  const submit = async () => {
    const data = new FormData()
    data.append('name', form.name)
    data.append('category', form.category)
    data.append('price', String(form.price))
    data.append('stock', String(form.stock))
    data.append('description', form.description)
    if (imageFile) data.append('image', imageFile)
    await api.post('/breads', data, { headers: { 'Content-Type': 'multipart/form-data' } })
    router.push('/admin/products')
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-10 relative overflow-hidden" style={{ background: '#FFFAEB' }}>
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-35" style={{ background: '#FEEDAA', filter: 'blur(100px)' }} />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-25" style={{ background: '#FCC0C5', filter: 'blur(80px)' }} />
      <div className="absolute top-1/3 left-1/4 w-48 h-48 rounded-full opacity-15" style={{ background: '#8A8651', filter: 'blur(60px)' }} />
      <div className="w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative z-10" style={{ boxShadow: '0 25px 60px rgba(254,237,170,0.25)' }}>
        <div className="px-8 py-7 flex items-center gap-4" style={{ background: 'linear-gradient(135deg, #FFFAEB 0%, #fffbf0 100%)', borderBottom: '2px solid #FEEDAA' }}>
          <GiCookie size={26} color="#8A8651" />
          <div>
            <h1 className="text-2xl font-black leading-none" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Tambah Produk</h1>
            <div className="flex items-center gap-1 mt-1">
              <GiWheat size={10} color="#FEEDAA" />
              <p className="text-xs" style={{ color: '#8A8651' }}>Isi detail produk baru</p>
            </div>
          </div>
        </div>
        <div className="p-8 space-y-5" style={{ background: '#FFFAEB' }}>
          <div>
            <label className="block mb-2 text-sm font-bold" style={{ color: '#8A8651' }}>Foto Produk</label>
            {preview ? (
              <div className="relative w-full h-48 rounded-2xl overflow-hidden" style={{ border: '2px solid #FEEDAA' }}>
                <Image src={preview} alt="preview" fill unoptimized className="object-cover" />
                <button onClick={removeImage} className="absolute top-2 right-2 rounded-full p-1.5 shadow-md transition z-10" style={{ background: '#fff', color: '#FEEDAA' }}><X size={16} /></button>
                <label className="absolute bottom-2 right-2 text-xs font-bold px-3 py-1.5 rounded-xl cursor-pointer shadow z-10" style={{ background: '#FEEDAA', color: '#3a3820' }}> Ganti Foto
                  <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
                </label>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-48 rounded-2xl border-2 border-dashed cursor-pointer transition hover:opacity-80"
                style={{ borderColor: '#FEEDAA', background: '#fff' }}>
                <ImagePlus size={32} className="mb-2" style={{ color: '#FEEDAA' }} />
                <span className="text-sm font-medium" style={{ color: '#8A8651' }}>Klik untuk upload gambar</span>
                <span className="text-xs mt-1" style={{ color: '#8A8651', opacity: 0.6 }}>JPG, PNG, WEBP — maks 2MB</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </label>
            )}
          </div>
          <div>
            <label className="block mb-2 text-sm font-bold" style={{ color: '#8A8651' }}>Nama Produk</label>
            <input type="text" placeholder="Masukkan nama produk" className="w-full py-4 px-4 rounded-2xl outline-none text-sm" style={{ background: '#fff', border: '2px solid #FEEDAA', color: '#3a3820' }} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-2 text-sm font-bold" style={{ color: '#8A8651' }}>Harga</label>
              <input type="number" placeholder="0" className="w-full py-4 px-4 rounded-2xl outline-none text-sm" style={{ background: '#fff', border: '2px solid #FEEDAA', color: '#3a3820' }} onChange={(e) => setForm({ ...form, price: +e.target.value })} />
            </div>
            <div>
              <label className="block mb-2 text-sm font-bold" style={{ color: '#8A8651' }}>Stok</label>
              <input type="number" placeholder="0" className="w-full py-4 px-4 rounded-2xl outline-none text-sm" style={{ background: '#fff', border: '2px solid #FEEDAA', color: '#3a3820' }} onChange={(e) => setForm({ ...form, stock: +e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block mb-2 text-sm font-bold" style={{ color: '#8A8651' }}>Deskripsi</label>
            <textarea placeholder="Deskripsi produk..." rows={3} className="w-full py-4 px-4 rounded-2xl outline-none text-sm resize-none" style={{ background: '#fff', border: '2px solid #FEEDAA', color: '#3a3820' }} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => router.push('/admin/products')} className="flex-1 py-4 rounded-2xl font-bold border-2 transition-all hover:opacity-80" style={{ borderColor: '#8A8651', color: '#8A8651', background: 'transparent' }}>Batal</button>
            <button onClick={submit} className="flex-1 py-4 rounded-2xl font-bold text-lg transition-all hover:opacity-90 hover:scale-[1.02]" style={{ background: 'linear-gradient(135deg, #FEEDAA, #FCC0C5)', color: '#3a3820', boxShadow: '0 6px 20px rgba(254,237,170,0.3)' }}>Simpan</button>
          </div>
        </div>
        <div className="py-3 text-center text-xs font-semibold flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg, #FEEDAA, #FCC0C5)', color: '#8A8651' }}>
          <GiCookie size={14} /> Kooki · Tambah Produk
        </div>
      </div>
    </div>
  )
}