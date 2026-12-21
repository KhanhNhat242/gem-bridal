import Image from 'next/image'
import { about } from '@/content/home'
import { photos } from '@/lib/images'
import { delay } from '@/lib/reveal'
import { nw } from '@/lib/text'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function About() {
  return (
    <section id="gioi-thieu" className="bg-ivory py-16 lg:py-26">
      <div className="container-lux grid items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-24">
        {/* Ảnh lớn + ảnh chi tiết đặt chồng (Editorial Grid) */}
        <div className="relative lg:col-span-6">
          <div className="relative mr-[18%] md:mr-[28%] lg:mr-[22%]">
            <div data-reveal="up" className="relative aspect-[4/5] overflow-hidden rounded-[2px]">
              <Image
                src={photos.aboutMain.src}
                alt={photos.aboutMain.alt}
                fill
                sizes="(min-width: 1024px) 38vw, (min-width: 768px) 70vw, 82vw"
                className="reveal-zoom object-cover object-[50%_25%]"
              />
            </div>
          </div>
          <div
            data-reveal="up"
            style={delay(200)}
            className="absolute right-0 -bottom-8 w-[46%] border-[6px] border-ivory bg-ivory md:w-[38%] lg:-bottom-10 lg:w-[42%]"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2px]">
              <Image
                src={photos.aboutDetail.src}
                alt={photos.aboutDetail.alt}
                fill
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Nội dung */}
        <div className="mt-6 lg:col-span-6 lg:mt-0">
          <SectionHeading title={about.title} />
          <p data-reveal="up" style={delay(160)} className="mt-6 max-w-[34rem] text-[0.9375rem] leading-relaxed text-muted md:text-base">
            {nw(about.body)}
          </p>

          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:mt-12 xl:gap-x-12">
            {about.usps.map((usp, i) => (
              <li
                key={usp.title}
                data-reveal="up"
                style={delay(120 + i * 90)}
                className="border-t border-champagne-soft py-6"
              >
                <h3 className="font-display text-[1.625rem] leading-tight font-medium text-ink-soft">{nw(usp.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{nw(usp.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
