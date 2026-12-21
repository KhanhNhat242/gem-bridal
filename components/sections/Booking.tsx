import Image from 'next/image'
import { booking } from '@/content/home'
import { bookingPhoto } from '@/lib/images'
import { siteConfig } from '@/lib/site-config'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { MessengerIcon, PhoneIcon, ZaloIcon } from '@/components/ui/icons'
import { BookingForm } from './BookingForm'

const quick = [
  { label: siteConfig.phoneDisplay, sub: 'Gọi hotline', href: siteConfig.links.tel, Icon: PhoneIcon, ext: false },
  { label: 'Zalo', sub: 'Nhắn tin', href: siteConfig.links.zalo, Icon: ZaloIcon, ext: true },
  { label: 'Messenger', sub: 'Nhắn tin', href: siteConfig.links.messenger, Icon: MessengerIcon, ext: true },
]

export function Booking() {
  return (
    <section id="dat-lich" className="bg-ivory py-18 lg:py-28">
      <div className="container-lux">
        <SectionHeading
          title={booking.title}

          align="center"
          className="mb-8 max-w-[44rem] lg:mb-12"
        />

        <div className="grid lg:grid-cols-12">
          {/* Ảnh + liên hệ nhanh */}
          <div data-reveal="up" className="relative hidden overflow-hidden lg:col-span-5 lg:block">
            <Image
              src={bookingPhoto.src}
              alt={bookingPhoto.alt}
              fill
              sizes="40vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_19_18/0.95)_0%,rgb(20_19_18/0.8)_38%,rgb(20_19_18/0.1)_70%,transparent)]" />
            <div className="absolute inset-x-0 bottom-0 p-8 xl:p-10">
              <p className="eyebrow text-champagne">{booking.quickContact}</p>
              <ul className="mt-5 grid gap-2.5">
                {quick.map(({ label, sub, href, Icon, ext }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex min-h-13 items-center gap-4 border border-ivory/20 px-4 text-ivory transition-colors duration-300 hover:border-champagne hover:bg-champagne/10 [--zalo-text:var(--color-ink)]"
                    >
                      <Icon className="size-5 text-champagne" />
                      <span className="text-sm font-medium whitespace-nowrap">{label}</span>
                      <span className="ml-auto text-[0.6875rem] uppercase tracking-[0.18em] text-ivory/60">{sub}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Form */}
          <div
            id="booking-form"
            data-reveal="up"
            className="border border-line bg-paper p-6 md:p-10 lg:col-span-7 lg:border-l-0 xl:p-14"
          >
            <BookingForm needs={booking.needs} consentLabel={booking.consent} />
          </div>
        </div>
      </div>
    </section>
  )
}
