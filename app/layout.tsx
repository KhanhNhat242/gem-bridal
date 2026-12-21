import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense } from 'react'
import { AntdProvider } from '@/components/AntdProvider'
import { siteConfig } from '@/lib/site-config'
import { photos } from '@/lib/images'

// Font bắt buộc có subset tiếng Việt (docs/RULES.md R4)
const display = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const body = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

const title = 'GEM Bridal – Chụp ảnh cưới & Váy cưới Cà Mau'
const description =
  'GEM Bridal Cà Mau: chụp ảnh cưới studio và ngoại cảnh, album Luxury Bride, váy cưới cao cấp, trang điểm cô dâu. Đặt lịch tư vấn: 0946 949 456.'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: '%s | GEM Bridal – Chụp ảnh cưới & Váy cưới Cà Mau' },
  description,
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: siteConfig.name,
    title,
    description,
    images: [{ url: photos.heroDesktop.src, width: photos.heroDesktop.width, height: photos.heroDesktop.height, alt: photos.heroDesktop.alt }],
  },
  icons: { icon: '/favicon.ico' },
}

export const viewport: Viewport = {
  themeColor: '#141312',
  colorScheme: 'light',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-full">
        <Suspense fallback={null}>
          <AntdRegistry>
            <AntdProvider>{children}</AntdProvider>
          </AntdRegistry>
        </Suspense>
      </body>
    </html>
  )
}
