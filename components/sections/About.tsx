import Image from 'next/image'
import type { CSSProperties } from 'react'
import { about } from '@/content/home'
import { aboutStrip, photos } from '@/lib/images'
import { delay } from '@/lib/reveal'
import { nw } from '@/lib/text'
import { PointerFloat } from '@/components/ui/PointerFloat'
import { SectionHeading } from '@/components/ui/SectionHeading'

/** Dải ảnh dọc tự cuộn từ dưới lên; rê chuột hoặc focus vào thì dừng (CSS .marquee-up trong globals.css) */
function PhotoStrip() {
  // Nhân đôi danh sách để vòng lặp liền mạch; bản sao ẩn khỏi trình đọc màn hình
  const loop = [...aboutStrip, ...aboutStrip]

  return (
    <div className="marquee-host absolute inset-0 overflow-hidden" aria-label="Ảnh cưới tại studio GEM Bridal" role="region">
      <ul className="marquee-up" style={{ '--marquee-duration': `${aboutStrip.length * 7}s` } as CSSProperties}>
        {loop.map((photo, i) => {
          const clone = i >= aboutStrip.length
          return (
            <li key={`${photo.src}-${i}`} aria-hidden={clone || undefined} className="pb-2.5 lg:pb-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
                <Image
                  src={photo.src}
                  alt={clone ? '' : photo.alt}
                  fill
                  sizes="(min-width: 1024px) 14vw, 30vw"
                  className="object-cover object-[50%_22%]"
                />
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function About() {
  return (
    <section id="gioi-thieu" className="bg-ivory">
      <div className="container-lux grid gap-2.5 lg:min-h-[48rem] lg:grid-cols-[1.15fr_0.4fr_0.8fr] lg:gap-3">
        {/* Khối nội dung: ảnh nhỏ → tiêu đề → giới thiệu → đường kẻ → điểm mạnh */}
        <div className="flex flex-col items-center justify-center bg-paper px-6 py-12 text-center md:px-12 lg:px-14 lg:py-16 xl:px-20">
          {/* Ảnh nhỏ: bồng bềnh như trên mặt nước (.float-water) + dịch nhẹ theo chuột trong section (PointerFloat) */}
          <div data-reveal="up" className="aspect-square w-36 md:w-44 xl:w-52">
            <PointerFloat className="size-full">
              <div className="float-water relative size-full overflow-hidden rounded-[2px]">
                <Image
                  src={photos.aboutDetail.src}
                  alt={photos.aboutDetail.alt}
                  fill
                  sizes="(min-width: 1280px) 13rem, 11rem"
                  className="object-cover object-[50%_15%]"
                />
              </div>
            </PointerFloat>
          </div>

          <SectionHeading title={about.title} align="center" className="mt-8 max-w-[34rem] lg:mt-10" />
          <p data-reveal="up" style={delay(140)} className="mt-5 max-w-[32rem] text-[0.9375rem] leading-relaxed text-muted">
            {nw(about.body)}
          </p>

          <span aria-hidden className="mt-8 block h-px w-full max-w-[30rem] bg-champagne-soft lg:mt-10" />

        </div>

        {/* Mobile: ảnh lớn + dải ảnh đặt cạnh nhau; desktop: dải ảnh ở giữa, ảnh lớn bên phải */}
        <div className="grid h-[30rem] grid-cols-[1fr_2fr] gap-2.5 sm:h-[38rem] lg:contents">
          <div className="relative h-full min-h-0">
            <PhotoStrip />
          </div>
          <div data-reveal="up" className="relative h-full overflow-hidden rounded-[2px]">
            <Image
              src={photos.aboutMain.src}
              alt={photos.aboutMain.alt}
              fill
              sizes="(min-width: 1024px) 32vw, 66vw"
              className="reveal-zoom object-cover object-[50%_25%]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
