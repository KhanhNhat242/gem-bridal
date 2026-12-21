'use client'

import Image from 'next/image'
import { useState } from 'react'
import { dressSection } from '@/content/home'
import { dresses } from '@/lib/images'
import { delay } from '@/lib/reveal'
import { BOOKING_ANCHOR } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { buttonClass } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRightIcon, ExpandIcon } from '@/components/ui/icons'
import { Lightbox } from '@/components/ui/Lightbox'

/**
 * 6 mẫu váy: mobile = carousel vuốt ngang · md/lg = 3 × 2 · 2xl = 6 × 1 (lấp đầy màn hình lớn)
 * Không hiển thị giá (REQUIREMENTS F4).
 */
export function Dresses() {
  const [index, setIndex] = useState<number | null>(null)

  return (
    <section id="vay-cuoi" className="bg-paper py-18 lg:py-28">
      <div className="container-lux">
        <div className="mb-8 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <SectionHeading
            title={dressSection.title}
            text={dressSection.text}
            className="max-w-[40rem]"
          />
          <a data-reveal="up" href={BOOKING_ANCHOR} className={buttonClass('ink', 'self-start lg:self-auto')}>
            {dressSection.cta}
            <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Mobile: tràn mép phải để gợi ý vuốt; từ md trở lên nằm trong container */}
      <div className="md:container-lux">
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:gap-8 2xl:grid-cols-6">
          {dresses.map((dress, i) => (
            <li
              key={dress.src}
              data-reveal="up"
              style={delay((i % 3) * 90)}
              className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-auto"
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Xem ảnh lớn mẫu váy ${dress.name}`}
                className="group relative block w-full overflow-hidden rounded-[2px]"
              >
                <span className="relative block aspect-[2/3]">
                  <Image
                    src={dress.src}
                    alt={dress.alt}
                    fill
                    sizes="(min-width: 1536px) 16vw, (min-width: 768px) 31vw, 72vw"
                    className="object-cover transition-transform duration-1000 ease-lux group-hover:scale-105"
                  />
                </span>
                <ExpandIcon className="absolute right-4 bottom-4 size-5 text-ivory opacity-0 drop-shadow transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              </button>
              <h3 className="mt-4 font-display text-[1.375rem] leading-tight font-medium text-ink-soft">{nw(dress.name)}</h3>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox photos={dresses} index={index} onChange={setIndex} />
    </section>
  )
}
