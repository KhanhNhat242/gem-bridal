import { siteConfig } from '@/lib/site-config'
import { photos } from '@/lib/images'
import { RevealObserver } from '@/components/RevealObserver'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FloatingContact } from '@/components/layout/FloatingContact'
import { Divider } from '@/components/ui/Divider'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Services } from '@/components/sections/Services'
import { Gallery } from '@/components/sections/Gallery'
import { Dresses } from '@/components/sections/Dresses'
import { Makeup } from '@/components/sections/Makeup'
import { Booking } from '@/components/sections/Booking'
import { Location } from '@/components/sections/Location'
import { FinalCta } from '@/components/sections/FinalCta'

/** JSON-LD LocalBusiness — chỉ dữ liệu đã có trong REQUIREMENTS (không giờ mở cửa, không đánh giá) */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.name,
  image: new URL(photos.heroDesktop.src, siteConfig.url).toString(),
  telephone: siteConfig.phone,
  email: siteConfig.email,
  url: siteConfig.url,
  sameAs: [siteConfig.links.facebook],
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.ward,
    addressRegion: siteConfig.address.city,
    addressCountry: 'VN',
  },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <Divider bg="paper" />
        <Services />
        <Divider bg="ivory" />
        <Gallery />
        <Divider bg="paper" />
        <Dresses />
        <Makeup />
        <Booking />
        <Divider bg="paper" />
        <Location />
        <FinalCta />
      </main>
      <Footer />
      <FloatingContact />
      <RevealObserver />
    </>
  )
}
