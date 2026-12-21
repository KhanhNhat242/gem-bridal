import Image from 'next/image'
import { makeup } from '@/content/home'
import { makeupPhotos } from '@/lib/images'
import { delay } from '@/lib/reveal'
import { BOOKING_ANCHOR } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { buttonClass } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRightIcon } from '@/components/ui/icons'

export function Makeup() {
  const { feature, styles } = makeupPhotos

  return (
    <section id="trang-diem" className="relative isolate overflow-hidden bg-ink py-16 text-ivory lg:py-26">
      <div className="container-lux grid gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20">
        {/* Ảnh bìa high-fashion */}
        <div data-reveal="up" className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] md:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[36rem]">
            <Image
              src={feature.src}
              alt={feature.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="reveal-zoom object-cover object-[50%_20%]"
            />
          </div>
        </div>

        {/* Nội dung + 4 phong cách */}
        <div className="flex flex-col lg:col-span-7">
          <SectionHeading title={makeup.title} tone="dark" />
          <p data-reveal="up" style={delay(160)} className="mt-6 max-w-[34rem] text-[0.9375rem] leading-relaxed text-muted-light md:text-base">
            {nw(makeup.text)}
          </p>
          <div data-reveal="up" style={delay(220)} className="mt-8">
            <a href={BOOKING_ANCHOR} className={buttonClass('gold')}>
              {makeup.cta}
              <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-7 lg:mt-auto lg:pt-12 lg:gap-6 xl:gap-8">
            {styles.map((s, i) => (
              <li key={s.src} data-reveal="up" style={delay(120 + i * 90)}>
                <figure className="group">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-[2px]">
                    <Image
                      src={s.src}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 1024px) 13vw, (min-width: 768px) 23vw, 46vw"
                      className="object-cover object-top transition-transform duration-1000 ease-lux group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3 border-t border-champagne/40 pt-3 font-display text-lg leading-snug italic text-ivory/90">
                    {nw(s.label)}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
