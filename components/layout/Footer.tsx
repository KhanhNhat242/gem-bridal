import Image from 'next/image'
import { footer } from '@/content/home'
import { navItems, siteConfig } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { FacebookIcon, MailIcon, MapPinIcon, MessengerIcon, PhoneIcon, ZaloIcon } from '@/components/ui/icons'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export function Footer() {
  const { logo } = siteConfig
  return (
    <footer className="border-t border-champagne/20 bg-ink pt-12 pb-12 text-muted-light lg:pt-16 lg:pb-16">
      <div className="container-lux">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="md:col-span-2 lg:col-span-4">
            <Image
              src={logo.light.src}
              width={logo.light.width}
              height={logo.light.height}
              alt={siteConfig.name}
              className="h-16 w-auto lg:h-18"
            />
            <p className="mt-6 max-w-[24rem] text-sm leading-relaxed">{nw(footer.about)}</p>
          </div>

          <div className="lg:col-span-4">
            <h3 className="eyebrow text-champagne">Liên hệ</h3>
            <ul className="mt-4 text-sm">
              <li className="flex items-center gap-3">
                <MapPinIcon className="size-4.5 shrink-0 text-champagne" />
                <a href={siteConfig.links.directions} {...ext} className="inline-flex min-h-11 items-center transition-colors hover:text-ivory">
                  {siteConfig.address.full}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="size-4.5 shrink-0 text-champagne" />
                <a href={siteConfig.links.tel} className="inline-flex min-h-11 items-center transition-colors hover:text-ivory">
                  Hotline {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="size-4.5 shrink-0 text-champagne" />
                <a href={siteConfig.links.email} className="inline-flex min-h-11 items-center transition-colors hover:text-ivory">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-champagne">Khám phá</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 text-sm lg:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="inline-flex min-h-11 items-center transition-colors hover:text-ivory">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="eyebrow text-champagne">Kết nối</h3>
            <div className="mt-5 flex gap-3">
              {[
                { href: siteConfig.links.facebook, label: 'Facebook GEM Bridal', Icon: FacebookIcon },
                { href: siteConfig.links.zalo, label: 'Zalo GEM Bridal', Icon: ZaloIcon },
                { href: siteConfig.links.messenger, label: 'Messenger GEM Bridal', Icon: MessengerIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...ext}
                  className="flex size-11 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-colors duration-300 hover:bg-champagne hover:text-ink [--zalo-text:var(--color-ink)] hover:[--zalo-text:var(--color-champagne)]"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-champagne/20 pt-6 text-xs tracking-wide md:flex-row md:items-center md:justify-between md:pr-16 lg:mt-14">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
