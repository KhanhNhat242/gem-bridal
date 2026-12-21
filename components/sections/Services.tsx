import Image from 'next/image'
import { services } from '@/content/home'
import { servicePhotos } from '@/lib/images'
import { delay } from '@/lib/reveal'
import { BOOKING_ANCHOR } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { buttonClass } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRightIcon } from '@/components/ui/icons'

/**
 * Bento Box — đúng 5 dịch vụ (REQUIREMENTS mục 4), không ô trống ở mọi breakpoint:
 *  lg (12 cột):  [ Chụp ảnh 6×2 ][ Album 6×1          ]
 *                [              ][ Váy 3×1 ][ Makeup 3×1 ]
 *                [ Tư vấn concept — băng nền đen 12×1    ]
 *  md (2 cột):   Chụp ảnh (2) · Album (2) · Váy | Makeup · Tư vấn (2)
 *  mobile:       1 cột
 * Góc vuông 2px (RULES R4.1). Ô là nội dung tĩnh; một nút đặt lịch duy nhất dưới lưới (RULES R4.3).
 */
const layout = [
  { tile: 'md:col-span-2 lg:col-span-6 lg:row-span-2', h: 'h-[26rem] md:h-[30rem] lg:h-auto', size: 'lg' },
  { tile: 'md:col-span-2 lg:col-span-6', h: 'h-[20rem] md:h-[18rem] lg:h-auto', size: 'md' },
  { tile: 'lg:col-span-3', h: 'h-[22rem] lg:h-auto', size: 'sm' },
  { tile: 'lg:col-span-3', h: 'h-[22rem] lg:h-auto', size: 'sm' },
] as const

export function Services() {
  const banner = services.items[4]
  const bannerPhoto = servicePhotos[banner.key]

  return (
    <section id="dich-vu" className="bg-paper py-18 lg:py-28">
      <div className="container-lux">
        <SectionHeading
          title={services.title}
          align="center"
          className="mb-8 max-w-[52rem] lg:mb-12"
        />

        <ul className="grid gap-4 md:grid-cols-2 md:gap-7 lg:grid-cols-12 lg:grid-rows-[19rem_19rem_auto] lg:gap-8">
          {services.items.slice(0, 4).map((item, i) => {
            const photo = servicePhotos[item.key]
            const { tile, h, size } = layout[i]
            return (
              <li key={item.key} data-reveal="up" style={delay(i * 90)} className={`${tile} ${h}`}>
                <article className="relative flex size-full flex-col justify-end overflow-hidden rounded-[2px] bg-ink p-6 text-ivory md:p-8">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={size === 'lg' ? '(min-width: 1024px) 50vw, 100vw' : size === 'md' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw'}
                    className={`object-cover ${
                      size === 'md' ? 'object-[50%_30%]' : 'object-[50%_20%]'
                    }`}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_19_18/0.92)_0%,rgb(20_19_18/0.55)_42%,rgb(20_19_18/0)_72%)]"
                  />
                  <div className="relative">
                    <h3
                      className={`font-display leading-[1.08] font-medium ${
                        size === 'lg' ? 'max-w-[26rem] text-[2.25rem] md:text-5xl' : 'max-w-[22rem] text-[1.75rem] md:text-[2rem]'
                      }`}
                    >
                      {nw(item.name)}
                    </h3>
                    <p className={`mt-3 max-w-[26rem] text-sm leading-relaxed text-ivory/80 ${size === 'lg' ? 'md:text-base' : ''}`}>
                      {nw(item.text)}
                    </p>
                  </div>
                </article>
              </li>
            )
          })}

          {/* Tư vấn concept — băng nền đen, tiêu đề champagne */}
          <li data-reveal="up" style={delay(360)} className="md:col-span-2 lg:col-span-12">
            <article
              className="relative isolate flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-[2px] bg-ink p-6 text-ivory md:min-h-[18rem] md:p-10 lg:min-h-[17rem] lg:justify-center lg:px-14"
            >
              <div className="absolute inset-0 -z-10 md:left-[45%] md:[mask-image:linear-gradient(to_right,transparent,black_35%)]">
                <Image
                  src={bannerPhoto.src}
                  alt={bannerPhoto.alt}
                  fill
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="object-cover object-[50%_18%]"
                />
              </div>
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(20_19_18/0.95)_10%,rgb(20_19_18/0.3)_65%,transparent)] md:bg-[linear-gradient(to_right,rgb(20_19_18)_45%,rgb(20_19_18/0.2)_75%,transparent)]"
              />
              <div className="max-w-[34rem]">
                <h3 className="font-display text-[2rem] leading-[1.08] font-medium text-champagne md:text-[2.5rem] lg:text-5xl">
                  {nw(banner.name)}
                </h3>
                <p className="mt-3 max-w-[28rem] text-sm leading-relaxed text-ivory/80 md:text-base">{nw(banner.text)}</p>
              </div>
            </article>
          </li>
        </ul>

        <div data-reveal="up" className="mt-10 flex justify-center lg:mt-14">
          <a href={BOOKING_ANCHOR} className={buttonClass('ink')}>
            {services.cta}
            <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
