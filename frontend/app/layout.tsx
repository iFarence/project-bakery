import "./globals.css"
import { Inter } from 'next/font/google'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Kooki — Freshly Baked, Just for You',
    template: '%s | Kooki',
  },
  description: 'Kooki adalah toko kue premium terinspirasi New York. Freshly baked cookies dengan bahan pilihan, dikirim langsung untuk Anda.',
  keywords: ['kooki', 'cookies', 'kue', 'bakery', 'freshly baked', 'new york cookies'],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Kooki',
    title: 'Kooki — Freshly Baked, Just for You',
    description: 'Premium cookies terinspirasi New York. Freshly baked, just for you.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Kooki Bakery' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kooki — Freshly Baked, Just for You',
    description: 'Premium cookies terinspirasi New York.',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={inter.className} style={{ scrollbarGutter: 'stable' }}>
        {children}
      </body>
    </html>
  )
}



// import "./globals.css"
// import { Inter } from 'next/font/google'
// import type { Metadata } from 'next'

// const inter = Inter({ subsets: ['latin'] })

// export const metadata: Metadata = {
//   metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
//   title: {
//     default: 'Kooki — Freshly Baked, Just for You',
//     template: '%s | Kooki',
//   },
//   description: 'Kooki adalah toko kue premium terinspirasi New York. Freshly baked cookies dengan bahan pilihan, dikirim langsung untuk Anda.',
//   keywords: ['kooki', 'cookies', 'kue', 'bakery', 'freshly baked', 'new york cookies'],
//   openGraph: {
//     type: 'website',
//     locale: 'id_ID',
//     siteName: 'Kooki',
//     title: 'Kooki — Freshly Baked, Just for You',
//     description: 'Premium cookies terinspirasi New York. Freshly baked, just for you.',
//     images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Kooki Bakery' }],
//   },
//   twitter: {
//     card: 'summary_large_image',
//     title: 'Kooki — Freshly Baked, Just for You',
//     description: 'Premium cookies terinspirasi New York.',
//     images: ['/og-image.jpg'],
//   },
// }

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="id">
//       <body className={inter.className} style={{ scrollbarGutter: 'stable' }}>
//         {children}
//       </body>
//     </html>
//   )
// }