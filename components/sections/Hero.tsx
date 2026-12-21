import { getImageProps } from 'next/image'
import type { CSSProperties } from 'react'
import { hero } from '@/content/home'
import { photos } from '@/lib/images'
import { BOOKING_ANCHOR, siteConfig } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRightIcon } from '@/components/ui/icons'
import { DepthText } from '@/components/ui/DepthText'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** Ảnh ngang cho desktop, ảnh dọc cho mobile (art direction theo docs next/image) */
function HeroPicture() {
  const common = { alt: photos.heroDesktop.alt, quality: 75 }
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    src: photos.heroDesktop.src,
    width: photos.heroDesktop.width,
    height: photos.heroDesktop.height,
    sizes: '70vw',
  })
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    src: photos.heroMobile.src,
    width: photos.heroMobile.width,
    height: photos.heroMobile.height,
    sizes: '100vw',
    fetchPriority: 'high',
    loading: 'eager',
  })

  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={desktop} sizes="70vw" />
      <source media="(max-width: 1023px)" srcSet={mobile} sizes="100vw" />
      <img {...rest} alt={photos.heroDesktop.alt} className="size-full object-cover object-[50%_0%] lg:object-[52%_40%]" />
    </picture>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Giới thiệu GEM Bridal"
      className="relative isolate flex h-svh min-h-[40rem] flex-col overflow-hidden bg-ink text-ivory lg:min-h-[42rem] lg:max-h-[52rem]"
    >
      {/* Ảnh: tràn viền trên mobile, chiếm ~68% bên phải trên desktop và hoà vào nền tối */}
      <div className="absolute inset-0 -z-10 lg:left-[32%] lg:[mask-image:linear-gradient(to_right,transparent,black_28%)]">
        <HeroPicture />
      </div>
      {/* Lớp phủ giúp chữ nổi rõ */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(20_19_18/0.97)_0%,rgb(20_19_18/0.9)_32%,rgb(20_19_18/0.55)_52%,rgb(20_19_18/0.05)_72%,rgb(20_19_18/0.45))] lg:bg-[linear-gradient(to_right,rgb(20_19_18)_30%,rgb(20_19_18/0.55)_48%,transparent_70%),linear-gradient(to_top,rgb(20_19_18/0.7),transparent_30%)]"
      />

      <div className="container-lux relative flex flex-1 flex-col justify-end pt-24 pb-13 lg:justify-center lg:pt-28 lg:pb-22">
        <div className="max-w-[36rem] lg:max-w-[44rem]">

          <h1 className="mt-6 font-display font-medium leading-[0.98] tracking-[-0.015em]">
            <span
              className="hero-in block text-[clamp(3.5rem,min(14vw,11vh),8.5rem)] italic text-champagne"
              style={d(300)}
            >
              {hero.titleAccent}
            </span>
            <span
              className="hero-in mt-2 block text-[clamp(2.25rem,min(8vw,7vh),5rem)] text-ivory"
              style={d(450)}
            >
              <span className="sr-only">— </span>
              <DepthText
                text={nw(hero.title)}
                layers={20}
                depth={1.2}
                faceColor="var(--color-ivory)"
                depthColor="var(--color-champagne-deep)"
                tilt={7.5}
                orbitSpeed={0.35}
                hoverPush={0.5}
                shadow={false}
              />
            </span>
          </h1>

          <p
            className="hero-in mt-6 max-w-[30rem] text-[0.9375rem] leading-relaxed text-ivory/80 md:text-base lg:mt-8"
            style={d(600)}
          >
            {nw(hero.lead)}
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3 lg:mt-10 lg:gap-4" style={d(750)}>
            <a href={BOOKING_ANCHOR} className={buttonClass('gold', 'flex-1 sm:flex-none')}>
              {hero.primaryCta}
              <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
            <a href="#album" className={buttonClass('outline-light', 'flex-1 sm:flex-none')}>
              {hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      {/* Thanh dưới cùng: chỉ thông tin thật — địa chỉ + hotline */}
      <div className="container-lux relative hidden pb-8 lg:block">
        <div
          className="hero-in flex items-center justify-between gap-8 border-t border-ivory/15 pt-6 text-[0.75rem] uppercase tracking-[0.22em] text-ivory/70"
          style={d(950)}
        >
          <a
            href={siteConfig.links.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center transition-colors hover:text-champagne"
          >
            {siteConfig.address.full}
          </a>
          <a href={siteConfig.links.tel} className="mr-16 inline-flex min-h-11 items-center transition-colors hover:text-champagne">
            Hotline <span className="ml-3 font-display text-xl tracking-normal text-ivory normal-case">{siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
