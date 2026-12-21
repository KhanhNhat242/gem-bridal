'use client'

import Image from 'next/image'
import { useState, type KeyboardEvent } from 'react'
import { gallery } from '@/content/home'
import type { Photo } from '@/lib/images'
import { delay } from '@/lib/reveal'
import { siteConfig } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRightIcon, ExpandIcon, ZaloIcon } from '@/components/ui/icons'
import { Lightbox } from '@/components/ui/Lightbox'

type Tab = 'studio' | 'outdoor'

/** Lưới 9 ảnh: ảnh đầu chiếm 2×2 → lấp kín 4 cột (3 hàng), 3 cột (4 hàng), 2 cột (6 hàng) */
const GRID_COUNT = 9

export function GalleryTabs({ studio, outdoor }: { studio: Photo[]; outdoor: Photo[] }) {
  const [tab, setTab] = useState<Tab>('studio')
  const [index, setIndex] = useState<number | null>(null)
  const list = tab === 'studio' ? studio : outdoor
  const shown = list.slice(0, GRID_COUNT)
  const keys = ['studio', 'outdoor'] as const

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = keys[(keys.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : keys.length - 1)) % keys.length]
    setTab(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Lọc album"
        className="mx-auto mt-8 mb-8 flex w-fit border-b border-line lg:mt-10 lg:mb-12"
      >
        {keys.map((key) => {
          const active = tab === key
          return (
            <button
              key={key}
              role="tab"
              type="button"
              id={`tab-${key}`}
              aria-selected={active}
              aria-controls={`panel-${key}`}
              tabIndex={active ? 0 : -1}
              onKeyDown={onTabKey}
              onClick={() => setTab(key)}
              className={`relative min-h-12 px-7 text-[0.8125rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 md:px-10 ${
                active ? 'text-ink-soft' : 'text-muted hover:text-ink-soft'
              }`}
            >
              {gallery.tabs[key]}
              <span
                className={`absolute inset-x-0 -bottom-px h-0.5 bg-champagne transition-transform duration-500 ease-lux ${
                  active ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          )
        })}
      </div>

      <div key={tab} id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="fade-up">
        {shown.length > 0 ? (
          <>
            <ul className="grid grid-flow-dense grid-cols-2 gap-4 md:grid-cols-3 md:gap-7 lg:grid-cols-4 lg:gap-8">
              {shown.map((photo, i) => (
                <li
                  key={photo.src}
                  data-reveal="up"
                  style={delay((i % 4) * 90)}
                  className={i === 0 ? 'col-span-2 row-span-2' : ''}
                >
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Xem ảnh lớn: ${photo.alt}`}
                    className="group relative block h-full w-full overflow-hidden rounded-[2px]"
                  >
                    <span className={`relative block ${i === 0 ? 'h-full' : 'aspect-[2/3]'}`}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes={i === 0 ? '(min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw'}
                        className="object-cover transition-transform duration-1000 ease-lux group-hover:scale-105"
                      />
                    </span>
                    <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/75 via-ink/0 to-ink/0 p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:p-6">
                      <span className="flex items-end justify-between gap-3 text-left">
                        <span>
                          <span className="eyebrow text-[0.625rem] text-champagne">{gallery.tabs[tab]}</span>
                          <span className="mt-1 block font-display text-xl italic text-ivory lg:text-2xl">{nw(photo.concept ?? '')}</span>
                        </span>
                        <ExpandIcon className="size-5 shrink-0 text-ivory" />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {list.length > GRID_COUNT && (
              <div className="mt-10 flex justify-center lg:mt-14">
                <button type="button" onClick={() => setIndex(GRID_COUNT)} className={buttonClass('outline-dark')}>
                  {gallery.viewAll} ({list.length})
                  <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </>
        ) : (
          // TODO(content): thay bằng ảnh ngoại cảnh thật khi khách gửi (không dùng ảnh minh hoạ/AI như tác phẩm của GEM)
          <div className="bg-ink px-6 py-16 text-center md:py-20 lg:py-24">
            <h3 className="mx-auto max-w-[32rem] font-display text-3xl leading-tight text-ivory md:text-[2.5rem]">
              {nw(gallery.outdoorEmptyTitle)}
            </h3>
            <p className="mx-auto mt-4 max-w-[28rem] text-[0.9375rem] leading-relaxed text-muted-light">
              {nw(gallery.outdoorEmptyText)}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={siteConfig.links.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass('gold', '[--zalo-text:var(--color-champagne)] hover:[--zalo-text:var(--color-ivory)]')}
              >
                <ZaloIcon className="size-5" /> Nhắn Zalo
              </a>
              <button type="button" onClick={() => setTab('studio')} className={buttonClass('outline-light')}>
                Xem album Studio
              </button>
            </div>
          </div>
        )}
      </div>

      <Lightbox photos={list} index={index} onChange={setIndex} />
    </>
  )
}
