import { location } from '@/content/home'
import { delay } from '@/lib/reveal'
import { siteConfig } from '@/lib/site-config'
import { buttonClass } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FacebookIcon, MailIcon, MapPinIcon, PhoneIcon } from '@/components/ui/icons'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export function Location() {
  const rows = [
    { Icon: MapPinIcon, label: 'Địa chỉ', value: siteConfig.address.full, href: siteConfig.links.directions, external: true },
    { Icon: PhoneIcon, label: 'Hotline / Zalo', value: siteConfig.phoneDisplay, href: siteConfig.links.tel, external: false },
    { Icon: MailIcon, label: 'Email', value: siteConfig.email, href: siteConfig.links.email, external: false },
    { Icon: FacebookIcon, label: 'Facebook', value: 'facebook.com/gembridal', href: siteConfig.links.facebook, external: true },
  ]

  return (
    <section id="lien-he" className="bg-paper py-15 lg:py-24">
      <div className="container-lux grid gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading title={location.title} text={location.text} />

          <dl className="mt-8 lg:mt-12">
            {rows.map(({ Icon, label, value, href, external }, i) => (
              <div
                key={label}
                data-reveal="up"
                style={delay(i * 80)}
                className="flex gap-4 border-t border-champagne-soft py-3 last:border-b"
              >
                <Icon className="mt-1 size-5 shrink-0 text-champagne-deep" />
                <div>
                  <dt className="text-[0.6875rem] uppercase tracking-[0.22em] text-muted">{label}</dt>
                  <dd className="mt-1">
                    <a
                      href={href}
                      {...(external ? ext : {})}
                      className="inline-flex min-h-11 items-center text-[0.9375rem] text-ink-soft transition-colors hover:text-champagne-deep md:text-base"
                    >
                      {value}
                    </a>
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div data-reveal="up" className="mt-8 flex flex-wrap gap-3">
            <a href={siteConfig.links.directions} {...ext} className={buttonClass('gold', 'flex-1 sm:flex-none')}>
              <MapPinIcon className="size-4" /> {location.directions}
            </a>
            <a href={siteConfig.links.tel} className={buttonClass('outline-dark', 'flex-1 sm:flex-none')}>
              <PhoneIcon className="size-4" /> {location.call}
            </a>
          </div>
        </div>

        {/* Bản đồ theo địa chỉ Cà Mau (KHÔNG dùng toạ độ HCM trong phiếu – Q1) */}
        <div data-reveal="up" className="relative lg:col-span-7">
          <div className="relative h-80 overflow-hidden rounded-[2px] border border-line bg-ivory md:h-[26rem] lg:h-full lg:min-h-[30rem]">
            <iframe
              title={`Bản đồ đường đến ${siteConfig.name} – ${siteConfig.address.full}`}
              src={siteConfig.links.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full grayscale-[35%]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
