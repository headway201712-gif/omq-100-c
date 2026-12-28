import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist_Mono, Noto_Sans_TC } from 'next/font/google'
import './globals.css'

const notoSansTC = Noto_Sans_TC({
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto',
  display: 'swap',
  preload: false,
})
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'OMQ100C 一鍵式快速影像瞬檢機｜漢德威自動化科技',
  description:
    'OMQ100C 瞬檢機：任意擺放一鍵秒測，2 秒內聚焦，測量精度 ±(2.5+L/50) μm、重複性 ±1.5 μm，同時量測 99 個部位，徹底消除人為誤差。',
  generator: 'v0.app',
  openGraph: {
    title: 'OMQ100C 一鍵式快速影像瞬檢機｜漢德威自動化科技',
    description: '任意擺放一鍵秒測，2 秒內聚焦、重複性 ±1.5 μm，同時量測 99 個部位。',
    images: ['/images/machine-real.png'],
    locale: 'zh_TW',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0F294A',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant" className={`${notoSansTC.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
