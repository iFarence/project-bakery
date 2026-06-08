"use client"

import axios from "axios"
import { useEffect, useState, useRef } from "react"
import { createPortal } from "react-dom"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { api } from "@/lib/api"
import { ChevronLeft, ChevronRight, Send, Share2, Copy, Check } from 'lucide-react'
import { GiCookie, GiWheat } from "react-icons/gi"
import { FaWhatsapp, FaTwitter, FaFacebook } from "react-icons/fa"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333"

interface Post {
  id: number
  title: string
  slug: string
  thumbnail: string | null
  excerpt: string | null
  content: string
  createdAt: string
}

interface Comment {
  id: number
  body: string
  createdAt: string
  user: { name: string }
}

interface PendingComment {
  id: string
  body: string
  username: string
  createdAt: string
  pending: true
}

interface RelatedPost {
  id: number
  title: string
  slug: string
  thumbnail: string | null
  excerpt: string | null
  createdAt: string
}

function censorPreview(text: string): string {
  const visibleLength = Math.max(4, Math.floor(text.length * 0.3))
  return (
    text.slice(0, visibleLength) +
    "*".repeat(Math.min(8, text.length - visibleLength))
  )
}

function ShareButton({ title, excerpt }: { title: string; excerpt: string | null }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [canShare, setCanShare] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const url = typeof window !== "undefined" ? window.location.href : ""

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function")
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      const el = document.createElement("input")
      el.value = url
      document.body.appendChild(el)
      el.select()
      document.execCommand("copy")
      document.body.removeChild(el)
    }
    setOpen(false)
    setCopied(true)
    setShowToast(true)

    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setShowToast(false)
      setCopied(false)
    }, 3000)
  }

  const handleToggleDropdown = () => {
    setOpen((prev) => !prev)
  }

  const handleNativeShare = () => {
    setOpen(false)
    navigator.share({ title, text: excerpt ?? title, url }).catch(() => {})
  }

  const shareLinks = [
    {
      label: "WhatsApp",
      icon: <FaWhatsapp size={15} />,
      color: "#25D366",
      href: `https://wa.me/?text=${encodeURIComponent(title + " " + url)}`,
    },
    {
      label: "Twitter / X",
      icon: <FaTwitter size={15} />,
      color: "#1DA1F2",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "Facebook",
      icon: <FaFacebook size={15} />,
      color: "#1877F2",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    },
  ]

  return (
    <>
      {createPortal(
          <div style={{ position: "fixed", top: showToast ? "24px" : "-80px", left: "50%", transform: "translateX(-50%)", zIndex: 99999, pointerEvents: "none", transition: "top 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease", opacity: showToast ? 1 : 0, background: "linear-gradient(135deg, #3a3820, #5a5630)", color: "#FEEDAA", boxShadow: "0 8px 30px rgba(58,56,32,0.25)", borderRadius: "999px", padding: "10px 20px", display: "flex", alignItems: "center", gap: "8px", fontWeight: 600, fontSize: "14px", whiteSpace: "nowrap", }}>
            <Check size={15} color="#FCC0C5" />
            Link berhasil disalin!
          </div>,
          document.body,
        )}
      <div className="relative" ref={dropdownRef}>
        <button onClick={handleToggleDropdown} className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #FCC0C5, #FEEDAA)", color: "#3a3820" }}>
          <Share2 size={14} /> Bagikan
        </button>
        {open && (
          <div className="absolute right-0 mt-2 rounded-2xl overflow-hidden z-50" style={{ background: "#fff", boxShadow: "0 8px 30px rgba(138,134,81,0.15)", border: "1.5px solid rgba(252,192,197,0.4)", minWidth: "200px" }}>
            <button onClick={handleCopy} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-all hover:opacity-80" style={{ color: "#3a3820", borderBottom: "1px solid rgba(252,192,197,0.3)", background: copied ? "#FEEDAA" : "transparent" }}>
              {copied ? (
                <Check size={15} color="#8A8651" />
              ) : (
                <Copy size={15} color="#8A8651" />
              )}
              {copied ? "Link tersalin!" : "Salin Link"}
            </button>
           {shareLinks.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-all hover:opacity-80" style={{ color: "#3a3820", borderBottom: "1px solid rgba(252,192,197,0.2)", display: "flex" }}>
              <span style={{ color: item.color }}>{item.icon}</span>{item.label}
            </a>
          ))}
          {canShare && (
            <button onClick={handleNativeShare} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-all hover:opacity-80" style={{ color: "#3a3820" }}>
              <Share2 size={15} color="#8A8651" /> Lainnya
            </button>
          )}
          </div>
        )}
      </div>
    </>
  );
}

function CommentSection({ slug }: { slug: string }) {
  const [comments, setComments] = useState<Comment[]>([])
  const [pendingComments, setPendingComments] = useState<PendingComment[]>([])
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [body, setBody] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchComments = async () => {
      setLoading(true)
      try {
        const res = await api.get(`/posts/${slug}/comments`)
        setComments(res.data)
      } catch {
        setComments([])
      } finally {
        setLoading(false)
      }
    }
    fetchComments()
  }, [slug])

  const handleSubmit = async () => {
    if (!username.trim()) {
      setError("Username wajib diisi.")
      return
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Email tidak valid.")
      return
    }
    if (!body.trim() || body.trim().length < 3) {
      setError("Komentar terlalu pendek.")
      return
    }

    setSubmitting(true)
    setError("")
    try {
      await api.post(`/posts/${slug}/comments`, {
        body: body.trim(),
        username: username.trim(),
        email: email.trim(),
      })

      const newPending: PendingComment = {
        id: `pending-${Date.now()}`,
        body: body.trim(),
        username: username.trim(),
        createdAt: new Date().toISOString(),
        pending: true,
      }
      setPendingComments((prev) => [newPending, ...prev])
      setBody("")
      setSuccess(true)
      setTimeout(() => setSuccess(false), 5000)
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message ?? "Gagal mengirim komentar.")
      } else {
        setError("Terjadi kesalahan.")
      }
    } finally {
      setSubmitting(false)
    }
  }

  const totalCount = comments.length + pendingComments.length;

  return (
    <section className="mt-20 pt-10" style={{ borderTop: "2px dashed #FCC0C5" }}>
      <div className="flex items-center gap-3 mb-8">
        <GiCookie size={20} color="#FCC0C5" />
        <h2 className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820" }}>
          Komentar{" "}
          {totalCount > 0 && (
            <span className="text-base font-bold" style={{ color: "#FCC0C5" }}>({totalCount})</span>
          )}
        </h2>
      </div>
      <div className="mb-10 rounded-3xl p-6" style={{ background: "#fff", boxShadow: "0 4px 20px rgba(138,134,81,0.08)", border: "1.5px solid #FCC0C5" }}>
        <p className="text-sm font-bold mb-4" style={{ color: "#3a3820" }}>Tinggalkan komentar</p>
        {success && (
          <div className="mb-4 px-4 py-3 rounded-2xl text-sm font-medium flex items-center gap-2" style={{ background: "#FEEDAA", color: "#3a3820" }}>
            Komentar terkirim! Menunggu persetujuan admin.
          </div>
        )}
        {error && (
          <div className="mb-4 px-4 py-3 rounded-2xl text-sm font-medium" style={{ background: "#FCC0C520", color: "#c0392b" }}>{error}</div>
        )}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="text-xs font-bold uppercase tracking-widest mb-1 block" style={{ color: "#8A8651" }}>Username *</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Masukkan username" className="w-full px-4 py-2.5 rounded-2xl outline-none text-sm" style={{ background: "#FFFAEB", border: "2px solid #FCC0C540", color: "#3a3820" }} />
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-widest mb-1 block" style={{ color: "#8A8651" }}>Email *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Tidak ditampilkan publik" className="w-full px-4 py-2.5 rounded-2xl outline-none text-sm" style={{ background: "#FFFAEB", border: "2px solid #FCC0C540", color: "#3a3820" }} />
          </div>
        </div>
        <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="Tulis komentarmu di sini..." rows={3} className="w-full px-4 py-3 rounded-2xl outline-none text-sm resize-none" style={{ background: "#FFFAEB", border: "2px solid #FCC0C540", color: "#3a3820" }} />
        <div className="flex justify-end mt-3">
          <button onClick={handleSubmit} disabled={submitting || !body.trim()} className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all hover:opacity-90 disabled:opacity-50" style={{ background: "linear-gradient(135deg, #8A8651, #6b6a3f)", color: "#FEEDAA" }}>
            <Send size={13} />
            {submitting ? "Mengirim..." : "Kirim"}
          </button>
        </div>
      </div>
      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-24 rounded-2xl animate-pulse" style={{ background: "#FCC0C520" }} />
          ))}
        </div>
      ) : totalCount === 0 ? (
        <div className="text-center py-10">
          <p className="text-sm" style={{ color: "#8A8651", opacity: 0.6 }}>Belum ada komentar.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingComments.map((c) => (
            <div key={c.id} className="rounded-2xl p-5 flex gap-4" style={{ background: "#FFFAEB", border: "1.5px dashed #FCC0C5" }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0 mt-0.5" style={{ background: "linear-gradient(135deg, #FCC0C5, #FEEDAA)", color: "#3a3820" }}>
                {c.username.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="text-sm font-bold" style={{ color: "#3a3820" }}>{c.username}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: "#FEEDAA", color: "#8A8651" }}>Menunggu persetujuan</span>
                  <p className="text-xs" style={{ color: "#8A8651", opacity: 0.6 }}>
                    {new Date(c.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#3a3820", opacity: 0.75 }}>{censorPreview(c.body)}</p>
              </div>
            </div>
          ))}
          {comments.map((c) => (
            <div key={c.id} className="rounded-2xl p-5 flex gap-4" style={{ background: "#fff", border: "1.5px solid rgba(252,192,197,0.3)" }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0 mt-0.5" style={{ background: "linear-gradient(135deg, #FCC0C5, #FEEDAA)", color: "#3a3820" }}>
                {c.user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-bold" style={{ color: "#3a3820" }}>{c.user.name}</p>
                  <p className="text-xs" style={{ color: "#8A8651", opacity: 0.6 }}>
                    {new Date(c.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#3a3820", opacity: 0.75 }}>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function RelatedPosts({ currentSlug }: { currentSlug: string }) {
  const [related, setRelated] = useState<RelatedPost[]>([])

  useEffect(() => {
    api.get('/posts')
      .then((res) => {
        const others: RelatedPost[] = res.data.filter(
          (p: RelatedPost) => p.slug !== currentSlug
        )
        const shuffled = others.sort(() => Math.random() - 0.5).slice(0, 3)
        setRelated(shuffled)
      })
      .catch(() => setRelated([]))
  }, [currentSlug])

  if (related.length === 0) return null

  return (
    <section className="mt-16 pt-10" style={{ borderTop: '2px dashed #FCC0C5' }}>
      <div className="flex items-center gap-3 mb-8">
        <GiCookie size={20} color="#FCC0C5" />
        <h2 className="font-black text-xl" style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}>
          Artikel Terkait
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {related.map((post) => (
          <a
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
            style={{ background: '#fff', boxShadow: '0 4px 20px rgba(138,134,81,0.10)', border: '1.5px solid rgba(252,192,197,0.25)', textDecoration: 'none' }}
          >
            <div className="relative flex-shrink-0 overflow-hidden" style={{ height: 140, background: '#FCC0C520' }}>
              {post.thumbnail ? (
                <Image
                  src={`${API_URL}/uploads/${post.thumbnail}`}
                  alt={post.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <GiCookie size={36} color="#FCC0C5" />
                </div>
              )}
            </div>
            <div className="p-4 flex flex-col flex-1">
              <p className="text-xs font-bold mb-2" style={{ color: '#FCC0C5' }}>
                {new Date(post.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric', month: 'short', year: 'numeric'
                })}
              </p>
              <h3
                className="font-black text-sm mb-1 line-clamp-2 group-hover:opacity-80 transition-opacity"
                style={{ fontFamily: "'Playfair Display', serif", color: '#3a3820' }}
              >
                {post.title}
              </h3>
              {post.excerpt && (
                <p className="text-xs line-clamp-2 flex-1" style={{ color: '#3a3820', opacity: 0.6 }}>
                  {post.excerpt}
                </p>
              )}
              <div className="mt-3 flex items-center gap-1 text-xs font-bold" style={{ color: '#8A8651' }}>
                <span>Baca</span>
                <ChevronRight size={12} />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default function BlogDetailClient({ slug }: { slug: string }) {
  const router = useRouter()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!slug) return;
    api
      .get(`/posts/${slug}`)
      .then((res) => setPost(res.data))
      .catch((err) => {
        console.error("Failed to fetch post:", err)
        setNotFound(true)
      })
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#FFFAEB" }}>
        <div className="flex flex-col items-center gap-4">
          <GiCookie size={48} color="#FCC0C5" className="animate-bounce" />
          <p className="text-sm font-semibold" style={{ color: "#8A8651" }}>Loading article...</p>
        </div>
      </div>
    )
  }

  if (notFound || !post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6" style={{ background: "#FFFAEB" }}>
        <GiCookie size={56} color="#FCC0C5" />
        <h1 className="text-3xl font-black" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820" }}>Article not found</h1>
        <button onClick={() => router.push("/#blog")} className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-all hover:opacity-90" style={{ background: "linear-gradient(135deg, #8A8651, #6b6a3f)", color: "#FEEDAA" }}>
          <ChevronLeft size={16} /> Back to Blog
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: "#FFFAEB" }}>
      <div className="sticky top-0 z-30 px-6 py-4 flex items-center justify-between gap-3" style={{ background: "rgba(255,250,235,0.92)", backdropFilter: "blur(12px)", borderBottom: "1.5px solid rgba(252,192,197,0.3)" }}>
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={() => router.push("/#blog")} className="flex items-center gap-1 text-sm font-bold transition-all hover:opacity-70 flex-shrink-0" style={{ color: "#8A8651" }}>
            <ChevronLeft size={18} /> Back
          </button>
          <div className="h-4 w-px flex-shrink-0" style={{ background: "#FCC0C5" }} />
          <span className="text-sm font-semibold truncate" style={{ color: "#3a3820", opacity: 0.6 }}>{post.title}</span>
        </div>
      </div>
      {post.thumbnail && (
        <div className="relative w-full" style={{ height: "400px" }}>
          <Image src={`${API_URL}/uploads/${post.thumbnail}`} alt={post.title} fill unoptimized loading="eager" priority className="object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(255,250,235,1) 100%)", }} />
        </div>
      )}
      <div className="w-full px-6 md:px-16 lg:px-32 pb-24" style={{ marginTop: post.thumbnail ? "-80px" : "48px", position: "relative", zIndex: 10 }}>
        <div className="flex items-center gap-2 mb-4">
          <GiWheat size={14} color="#8A8651" />
          <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#8A8651" }}>
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#3a3820" }}>{post.title}</h1>
        {post.excerpt && (
          <p className="text-lg leading-relaxed mb-8 pb-8" style={{ color: "#3a3820", opacity: 0.65, borderBottom: "2px dashed #FCC0C5" }}>{post.excerpt}</p>
        )}
        <div className="prose-kooki" dangerouslySetInnerHTML={{ __html: post.content }} />
        <div className="flex items-center gap-4 mt-12 pt-8" style={{ borderTop: "2px dashed #FCC0C5" }}>
          <span className="text-sm font-bold" style={{ color: "#8A8651" }}>Suka artikel ini? Bagikan!</span>
          <ShareButton title={post.title} excerpt={post.excerpt} />
        </div>
        <RelatedPosts currentSlug={post.slug} />
        <CommentSection slug={post.slug} />
      </div>
    </div>
  )
}