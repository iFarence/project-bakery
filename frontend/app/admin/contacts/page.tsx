'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { Pencil, Trash2, Plus, X, Phone, ChevronDown, ExternalLink } from 'lucide-react'
import { GiCookie } from 'react-icons/gi'
import { PLATFORMS, CATEGORY_LABELS, getPlatform } from '@/lib/platfromConfig'
import AdminShell from '../AdminShell'

interface Contact {
  id: number
  label: string
  value: string
  icon: string
  href: string
}

export default function AdminContactsPage() {
  const router = useRouter()
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editTarget, setEditTarget] = useState<Contact | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const emptyForm = { label: '', value: '', href: '', icon: '' }
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      router.replace('/admin')
      return
    }
    fetchContacts()
  }, [router])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const fetchContacts = () => {
    setLoading(true)
    api.get('/contacts')
      .then(res => setContacts(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  const openAdd = () => {
    setEditTarget(null)
    setForm(emptyForm)
    setDropdownOpen(false)
    setShowForm(true)
  }

  const openEdit = (contact: Contact) => {
    setEditTarget(contact)
    setForm({
      label: contact.label,
      value: contact.value,
      href: contact.href,
      icon: contact.icon,
    })
    setDropdownOpen(false)
    setShowForm(true)
  }

  const selectPlatform = (key: string) => {
    const p = getPlatform(key)
    setForm(prev => ({
      ...prev,
      icon: key,
      label: p?.label ?? prev.label,
    }))
    setDropdownOpen(false)
  }

  const handleSave = async () => {
    if (!form.label || !form.value || !form.href || !form.icon) return
    setSaving(true)
    try {
      if (editTarget) {
        await api.put(`/contacts/${editTarget.id}`, form)
      } else {
        await api.post('/contacts', form)
      }
      setShowForm(false)
      fetchContacts()
    } catch {}
    finally { setSaving(false) }
  }

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/contacts/${id}`)
      fetchContacts()
    } catch {}
    finally { setDeleteId(null) }
  }

  const selectedPlatform = getPlatform(form.icon)
  const categorized = (cat: string) => PLATFORMS.filter(p => p.category === cat)

  return (
    <AdminShell>
      <div className="sticky top-0 z-30 px-8 py-4 flex items-center justify-between" style={{ background: '#FFFAEB', borderBottom: '1.5px solid rgba(252,192,197,0.3)' }}>
        <div>
          <h1 className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>Kelola Contacts</h1>
        </div>
      </div>
      <div className="px-8 py-8">
        <div className="flex items-end gap-4 mb-8">
          <div className="rounded-2xl p-5 text-center" style={{ background: '#fff', boxShadow: '0 2px 12px rgba(252,192,197,0.15)', borderTop: '4px solid #FCC0C5', minWidth: 160 }}>
            <p className="text-3xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{contacts.length}</p>
            <p className="text-sm mt-1 font-medium" style={{ color: '#8A8651' }}>Total Kontak</p>
          </div>
        </div>
        <div className="flex justify-end mb-4">
          <button onClick={openAdd} className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all hover:opacity-90 hover:scale-[1.02]" style={{ background: 'linear-gradient(135deg, #8A8651, #6b6a3f)', color: '#FEEDAA', boxShadow: '0 4px 16px rgba(138,134,81,0.25)' }}>
            <Plus size={16} /> Tambah Kontak
          </button>
        </div>
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 rounded-2xl animate-pulse" style={{ background: '#fff' }} />
            ))}
          </div>
        ) : contacts.length === 0 ? (
          <div className="text-center py-20">
            <GiCookie size={40} color="#FCC0C5" className="mx-auto mb-3" />
            <p style={{ color: '#8A8651' }}>Belum ada kontak. Tambahkan sekarang!</p>
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden" style={{ border: '1.5px solid rgba(252,192,197,0.3)' }}>
            <div className="grid grid-cols-12 px-5 py-3 text-xs font-black uppercase tracking-wider" style={{ background: 'linear-gradient(135deg, #FCC0C5 0%, #FEEDAA 100%)', color: '#3a3820' }}>
              <div className="col-span-1">Icon</div>
              <div className="col-span-3">Label</div>
              <div className="col-span-5">Value</div>
              <div className="col-span-3 text-center">Aksi</div>
            </div>
            {contacts.map((contact, i) => {
              const platform = getPlatform(contact.icon)
              const Icon = platform?.Icon
              return (
                <div key={contact.id} className="grid grid-cols-12 px-5 py-4 items-center" style={{ background: i % 2 === 0 ? '#fff' : '#fffdf5', borderBottom: i < contacts.length - 1 ? '1px solid rgba(252,192,197,0.2)' : 'none' }}>
                  <div className="col-span-1 flex items-center">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: platform ? `${platform.color}18` : '#f5f5f0', border: `1.5px solid ${platform?.color ?? '#e5e5e0'}30` }}>
                      {Icon ? <Icon size={18} style={{ color: platform?.color }} /> : <Phone size={16} color="#8A8651" />}
                    </div>
                  </div>
                  <div className="col-span-3">
                    <p className="font-bold text-sm" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>{contact.label}</p>
                  </div>
                  <div className="col-span-5">
                    <p className="text-sm truncate" style={{ color: '#3a3820', opacity: 0.7 }}>{contact.value}</p>
                  </div>
                  <div className="col-span-3 flex items-center justify-center gap-2">
                    <a href={contact.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-8 h-8 rounded-xl transition-all hover:opacity-80" style={{ background: '#f0f4ff', color: '#4a6fa5', border: '1px solid #c8d8f0' }} title="Buka link">
                      <ExternalLink size={13} />
                    </a>
                    <button onClick={() => openEdit(contact)} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all hover:opacity-80" style={{ background: '#FEEDAA', color: '#3a3820' }}>
                      <Pencil size={12} /> Edit
                    </button>
                    <button onClick={() => setDeleteId(contact.id)} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all hover:opacity-80" style={{ background: '#fde8e8', color: '#c0392b' }}>
                      <Trash2 size={12} /> Hapus
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(58,56,32,0.5)', backdropFilter: 'blur(4px)' }} onClick={() => { setShowForm(false); setDropdownOpen(false) }}>
          <div className="w-full max-w-lg rounded-3xl p-8 max-h-[90vh] overflow-y-auto" style={{ background: '#FFFAEB' }} onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-black text-lg" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>{editTarget ? 'Edit Kontak' : 'Tambah Kontak'}</h2>
              <button onClick={() => { setShowForm(false); setDropdownOpen(false) }}>
                <X size={20} color="#8A8651" />
              </button>
            </div>
            <div className="space-y-5">
              <div>
                <label className="text-xs font-black block mb-2 uppercase tracking-wider" style={{ color: '#8A8651' }}>Pilih Platform</label>
                <div className="relative" ref={dropdownRef}>
                  <button type="button" onClick={() => setDropdownOpen(prev => !prev)} className="w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm outline-none transition-all" style={{ background: '#fff', border: dropdownOpen ? '1.5px solid #8A8651' : '1.5px solid rgba(252,192,197,0.5)', color: '#3a3820' }}>
                    {selectedPlatform ? (
                      <span className="flex items-center gap-2 font-bold">
                        <selectedPlatform.Icon size={16} style={{ color: selectedPlatform.color }} />
                        <span>{selectedPlatform.label}</span>
                      </span>
                    ) : (
                      <span style={{ color: '#bbb' }}>Pilih platform...</span>
                    )}
                    <ChevronDown size={16} style={{ color: '#8A8651', transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.15s', flexShrink: 0 }} />
                  </button>
                  {dropdownOpen && (
                    <div className="absolute z-50 w-full rounded-2xl overflow-y-auto" style={{ top: 'calc(100% + 4px)', background: '#FFFAEB', border: '1.5px solid rgba(252,192,197,0.4)', boxShadow: '0 8px 24px rgba(58,56,32,0.12)', maxHeight: 280 }}>
                      {(['sosial', 'kontak', 'marketplace', 'food'] as const).map(cat => (
                        <div key={cat}>
                          <p className="px-4 pt-3 pb-1 text-xs uppercase tracking-wider" style={{ color: '#8A8651', opacity: 0.6 }}>{CATEGORY_LABELS[cat]}</p>
                          <div className="grid grid-cols-3 gap-1 px-3 pb-3">
                            {categorized(cat).map(p => {
                              const isSelected = form.icon === p.key
                              return (
                                <button key={p.key} type="button" onClick={() => selectPlatform(p.key)} className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style={{ background: isSelected ? `${p.color}18` : '#fff', border: isSelected ? `1.5px solid ${p.color}` : '1px solid rgba(252,192,197,0.3)', color: isSelected ? p.color : '#3a3820' }}>
                                  <p.Icon size={14} style={{ color: p.color }} />{p.label}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {selectedPlatform && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl" style={{ background: `${selectedPlatform.color}12`, border: `1.5px solid ${selectedPlatform.color}30` }}>
                  <selectedPlatform.Icon size={20} style={{ color: selectedPlatform.color }} />
                  <div>
                    <p className="text-xs font-black" style={{ color: selectedPlatform.color }}>{selectedPlatform.label} dipilih</p>
                    <p className="text-xs" style={{ color: '#8A8651' }}>Label otomatis diisi, bisa kamu ubah di bawah</p>
                  </div>
                </div>
              )}
              <div>
                <label className="text-xs font-black block mb-1 uppercase tracking-wider" style={{ color: '#8A8651' }}>Label tampilan</label>
                <input value={form.label} onChange={e => setForm({ ...form, label: e.target.value })} placeholder="contoh: Instagram" className="w-full px-4 py-3 rounded-2xl text-sm outline-none" style={{ background: '#fff', border: '1.5px solid rgba(252,192,197,0.5)', color: '#3a3820' }} />
              </div>
              <div>
                <label className="text-xs font-black block mb-1 uppercase tracking-wider" style={{ color: '#8A8651' }}>Value / Username / Nomor</label>
                <input value={form.value} onChange={e => setForm({ ...form, value: e.target.value })} placeholder={selectedPlatform?.placeholder ?? 'contoh: @kooki.id'} className="w-full px-4 py-3 rounded-2xl text-sm outline-none" style={{ background: '#fff', border: '1.5px solid rgba(252,192,197,0.5)', color: '#3a3820' }} />
              </div>
              <div>
                <label className="text-xs font-black block mb-1 uppercase tracking-wider" style={{ color: '#8A8651' }}>Href / Link</label>
                <input value={form.href} onChange={e => setForm({ ...form, href: e.target.value })} placeholder="https://..." className="w-full px-4 py-3 rounded-2xl text-sm outline-none" style={{ background: '#fff', border: '1.5px solid rgba(252,192,197,0.5)', color: '#3a3820' }} />
              </div>
            </div>
            <button onClick={handleSave} disabled={saving || !form.icon || !form.label || !form.value || !form.href} className="w-full mt-5 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed" style={{ background: 'linear-gradient(135deg, #8A8651, #6b6a3f)', color: '#FEEDAA' }}>
              {saving ? 'Menyimpan...' : 'Simpan'}
            </button>
          </div>
        </div>
      )}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(58,56,32,0.6)', backdropFilter: 'blur(4px)' }} onClick={() => setDeleteId(null)}>
          <div className="w-full max-w-sm mx-4 rounded-3xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="px-8 py-6 text-center" style={{ background: 'linear-gradient(135deg, #FCC0C5, #FEEDAA)' }}>
              <Trash2 size={36} color="#3a3820" className="mx-auto mb-3" />
              <h3 className="text-xl font-black" style={{ color: '#3a3820', fontFamily: "'Playfair Display', serif" }}>Hapus Kontak?</h3>
            </div>
            <div className="p-6" style={{ background: '#FFFAEB' }}>
              <p className="text-sm mb-4 text-center" style={{ color: '#8A8651' }}>Kontak yang dihapus tidak bisa dikembalikan.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-3 rounded-2xl font-bold border-2 transition-all hover:opacity-80" style={{ borderColor: '#8A8651', color: '#8A8651' }}>Batal</button>
                <button onClick={() => handleDelete(deleteId)} className="flex-1 py-3 rounded-2xl font-bold transition-all hover:opacity-80" style={{ background: 'linear-gradient(135deg, #FCC0C5, #f9a8b0)', color: '#3a3820' }}>Hapus</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  )
}