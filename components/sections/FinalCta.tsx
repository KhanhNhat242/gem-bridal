import { finalCta } from '@/content/home'
import { delay } from '@/lib/reveal'
import { BOOKING_ANCHOR, siteConfig } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRightIcon, PhoneIcon, ZaloIcon } from '@/components/ui/icons'

/**
 * Khối CTA cuối trang — nền đen, tiêu đề champagne. Bố cục lệch kiểu tạp chí:
 * tiêu đề bên trái, địa chỉ + hành động bên phải (không căn giữa, không hoạ tiết).
 */
export function FinalCta() {
  return (
    <section id="cta-cuoi" aria-labelledby="cta-cuoi-title" className="bg-ink py-18 text-ivory lg:py-28">
      <div className="container-lux grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
        <h2
          id="cta-cuoi-title"
          data-reveal="up"
          className="font-display text-[2.75rem] leading-[1.02] font-medium tracking-[-0.015em] text-champagne md:text-[4rem] lg:col-span-6 xl:text-[4.75rem]"
        >
          {nw(finalCta.title)}
        </h2>

        <div data-reveal="up" style={delay(120)} className="lg:col-span-6 lg:justify-self-end">
          <p className="max-w-[28rem] text-[0.9375rem] leading-relaxed text-muted-light md:text-base">
            {nw(finalCta.text)}
          </p>
          <a
            href={siteConfig.links.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center text-[0.9375rem] text-ivory underline decoration-champagne/50 underline-offset-4 transition-colors hover:text-champagne md:text-base"
          >
            {nw(siteConfig.address.full)}
          </a>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={BOOKING_ANCHOR} className={buttonClass('gold', 'w-full sm:w-auto')}>
              {finalCta.primary}
              <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <a href={siteConfig.links.tel} className={buttonClass('outline-light', 'flex-1 sm:flex-none')}>
              <PhoneIcon className="size-4" /> {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.links.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass('outline-light', 'flex-1 sm:flex-none [--zalo-text:var(--color-ink)] hover:[--zalo-text:var(--color-ivory)]')}
            >
              <ZaloIcon className="size-5" /> Zalo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
