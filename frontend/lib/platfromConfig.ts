import {
  FaWhatsapp, FaInstagram, FaTiktok, FaYoutube,
  FaFacebook, FaTelegram, FaLine,
} from 'react-icons/fa6'
import { FaTwitter, FaMapMarkerAlt, FaStore } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { SiShopee, SiGojek } from 'react-icons/si'
import type { ComponentType } from 'react'

export interface PlatformConfig {
  key: string
  label: string
  color: string
  Icon: ComponentType<{ size?: number; style?: React.CSSProperties }>
  category: 'sosial' | 'kontak' | 'marketplace' | 'food'
  placeholder: string
}

export const PLATFORMS: PlatformConfig[] = [
  { key: 'whatsapp', label: 'WhatsApp', color: '#25d366', Icon: FaWhatsapp, category: 'sosial', placeholder: '+62 812 3456 7890' },
  { key: 'instagram', label: 'Instagram', color: '#e1306c', Icon: FaInstagram, category: 'sosial', placeholder: '@kooki.id' },
  { key: 'tiktok', label: 'TikTok', color: '#010101', Icon: FaTiktok, category: 'sosial', placeholder: '@kooki.id' },
  { key: 'youtube', label: 'YouTube', color: '#ff0000', Icon: FaYoutube, category: 'sosial', placeholder: 'youtube.com/@kooki' },
  { key: 'facebook', label: 'Facebook', color: '#1877f2', Icon: FaFacebook, category: 'sosial', placeholder: 'facebook.com/kooki' },
  { key: 'twitter', label: 'Twitter / X', color: '#000000', Icon: FaTwitter, category: 'sosial', placeholder: '@kooki_id' },
  { key: 'telegram', label: 'Telegram', color: '#229ED9', Icon: FaTelegram, category: 'sosial', placeholder: 't.me/kooki' },
  { key: 'line', label: 'Line', color: '#06C755', Icon: FaLine, category: 'sosial', placeholder: '@kooki' },
  { key: 'email', label: 'Email', color: '#8A8651', Icon: MdEmail, category: 'kontak', placeholder: 'hello@kooki.id' },
  { key: 'gmaps', label: 'Google Maps', color: '#EA4335', Icon: FaMapMarkerAlt, category: 'kontak', placeholder: 'maps.app.goo.gl/...' },
  { key: 'shopee', label: 'Shopee', color: '#EE4D2D', Icon: SiShopee, category: 'marketplace', placeholder: 'shopee.co.id/kooki' },
  { key: 'tokopedia', label: 'Tokopedia', color: '#42B549', Icon: FaStore, category: 'marketplace', placeholder: 'tokopedia.com/kooki' },
  { key: 'gofood', label: 'GoFood', color: '#E83B3B', Icon: SiGojek, category: 'food', placeholder: 'Link GoFood restoran' },
  { key: 'shopeefood', label: 'ShopeeFood', color: '#EE4D2D', Icon: SiShopee, category: 'food', placeholder: 'Link ShopeeFood restoran' },
]

export const getPlatform = (key: string) =>
  PLATFORMS.find(p => p.key === key)

export const CATEGORY_LABELS: Record<string, string> = {
  sosial: 'Sosial media',
  kontak: 'Email & lokasi',
  marketplace: 'Marketplace',
  food: 'Food delivery',
}