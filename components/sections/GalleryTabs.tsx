'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { gallery } from '@/content/home'
import type { Photo } from '@/lib/images'
import { delay } from '@/lib/reveal'
import { BOOKING_ANCHOR } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRightIcon, CloseIcon, ExpandIcon } from '@/components/ui/icons'
import { Lightbox } from '@/components/ui/Lightbox'

type Tab = 'studio' | 'outdoor' | 'dress'
type Item = Photo & { name?: string }

const KEYS = ['studio', 'outdoor', 'dress'] as const
/** Link "Váy cưới" trên menu trỏ tới anchor này → mở đúng tab */
const DRESS_HASH = '#vay-cuoi'

/**
 * Bố cục mosaic rải tự do (RULES R4.2) — từ lg: mặt bằng tỉ lệ 100:46, mỗi ô đặt tuyệt đối theo %
 * (l = trái, t = trên, w = rộng, theo bề ngang/chiều cao mặt bằng; a = tỉ lệ khung ô).
 * Ô xếp từ lớn đến nhỏ → ảnh đầu danh sách vào ô lớn nhất. Các ô không chồng lên nhau.
 * Dưới lg: lưới masonry 2–3 cột với khung ảnh cao thấp xen kẽ.
 */
const MOSAIC = [
  { l: 16.75, t: 14, w: 21, a: '4/5' },
  { l: 75.25, t: 8, w: 20, a: '1/1' },
  { l: 40.25, t: 16, w: 18, a: '3/4' },
  { l: 59.75, t: 40, w: 14, a: '4/5' },
  { l: 75.25, t: 55, w: 14, a: '4/5' },
  { l: 2.25, t: 33, w: 13, a: '4/5' },
  { l: 16.75, t: 72, w: 11, a: '1/1' },
  { l: 48.25, t: 72, w: 9, a: '4/5' },
  { l: 5.25, t: 6, w: 9, a: '1/1' },
  { l: 60.25, t: 20, w: 7, a: '1/1' },
  { l: 90.75, t: 56, w: 7, a: '1/1' },
  { l: 40.25, t: 72, w: 6.5, a: '1/1' },
] as const

const COUNT = MOSAIC.length
/** Khung ảnh xen kẽ cho lưới masonry dưới lg */
const MASONRY_ASPECT = ['aspect-[4/5]', 'aspect-square', 'aspect-[2/3]', 'aspect-[3/4]']
/** Ô đủ lớn để hiện chú thích khi rê chuột */
const isLarge = (i: number) => (MOSAIC[i]?.w ?? 0) >= 13

export function GalleryTabs({ studio, outdoor, dresses }: { studio: Item[]; outdoor: Item[]; dresses: Item[] }) {
  const [tab, setTab] = useState<Tab>('studio')
  const [index, setIndex] = useState<number | null>(null)
  const [moreFrom, setMoreFrom] = useState<number | null>(null)

  // TODO(content): tab "Ngoại cảnh" tạm ẩn khi chưa có ảnh (Q9) — thêm ảnh vào outdoorAlbum (lib/images.ts) là tab tự hiện lại
  const keys = KEYS.filter((key) => key !== 'outdoor' || outdoor.length > 0)
  const list = tab === 'studio' ? studio : tab === 'outdoor' ? outdoor : dresses
  const shown = list.slice(0, COUNT)
  // đủ ảnh cho mọi ô thì dùng mosaic từ lg; ít hơn thì masonry ở mọi màn hình
  const mosaic = list.length >= COUNT
  const hasMore = list.length > COUNT

  // Mở tab Váy cưới khi vào trang bằng #vay-cuoi hoặc bấm link menu "Váy cưới"
  useEffect(() => {
    const sync = () => window.location.hash === DRESS_HASH && setTab('dress')
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.(`a[href="${DRESS_HASH}"]`)) setTab('dress')
    }
    sync()
    window.addEventListener('hashchange', sync)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hashchange', sync)
      document.removeEventListener('click', onClick)
    }
  }, [])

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
        id="vay-cuoi"
        role="tablist"
        aria-label="Lọc album"
        className="mx-auto mt-8 mb-8 flex w-fit max-w-full border-b border-line lg:mt-10 lg:mb-12"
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
              className={`relative min-h-12 px-4 text-xs font-medium whitespace-nowrap uppercase tracking-[0.16em] transition-colors duration-300 sm:px-7 sm:text-[0.8125rem] sm:tracking-[0.2em] md:px-10 ${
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
        {shown.length > 0 && (
          <>
            <ul
              className={`mx-auto columns-2 gap-2.5 sm:columns-3 sm:gap-4 ${
                mosaic ? 'lg:relative lg:aspect-[100/46] lg:columns-auto' : 'max-w-[56rem]'
              }`}
            >
              {shown.map((photo, i) => {
                const slot = MOSAIC[i]
                return (
                <li
                  key={photo.src}
                  data-reveal="up"
                  style={{
                    ...delay((i % 6) * 60),
                    ...(mosaic ? { '--l': `${slot.l}%`, '--t': `${slot.t}%`, '--w': `${slot.w}%`, '--a': slot.a } : {}),
                  } as CSSProperties}
                  className={`relative mb-2.5 break-inside-avoid sm:mb-4 ${MASONRY_ASPECT[i % MASONRY_ASPECT.length]} ${
                    mosaic
                      ? 'lg:absolute lg:top-(--t) lg:left-(--l) lg:mb-0 lg:aspect-(--a) lg:w-(--w)'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Xem ảnh lớn: ${photo.name ?? photo.alt}`}
                    className="group absolute inset-0 overflow-hidden rounded-[2px]"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={`${mosaic ? `(min-width: 1024px) ${Math.ceil(slot.w)}vw, ` : ''}(min-width: 640px) 33vw, 50vw`}
                      className="object-cover object-[50%_20%] transition-transform duration-1000 ease-lux group-hover:scale-105"
                      style={photo.focus ? { objectPosition: photo.focus } : undefined}
                    />
                    <span className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/75 via-ink/0 to-ink/0 p-2.5 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:p-4">
                      {(!mosaic || isLarge(i)) && (photo.name ?? photo.concept) ? (
                        <span className="hidden font-display text-lg leading-tight italic text-ivory lg:block lg:text-xl">
                          {nw(photo.name ?? photo.concept ?? '')}
                        </span>
                      ) : (
                        <span />
                      )}
                      <ExpandIcon className="size-4 shrink-0 text-ivory lg:size-5" />
                    </span>
                  </button>
                </li>
                )
              })}
            </ul>

            {(hasMore || tab === 'dress') && (
              <div className="mt-10 flex flex-wrap justify-center gap-3 lg:mt-14 lg:gap-4">
                {hasMore && (
                  <button
                    type="button"
                    onClick={() => setMoreFrom(COUNT)}
                    className={buttonClass('outline-dark', 'max-sm:w-full')}
                  >
                    {gallery.viewMore}
                    <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </button>
                )}
                {tab === 'dress' && (
                  <a href={BOOKING_ANCHOR} className={buttonClass('ink', 'max-sm:w-full')}>
                    {gallery.dressCta}
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {moreFrom !== null && (
        <MoreModal
          title={gallery.modalTitle[tab]}
          photos={list.slice(moreFrom)}
          onOpen={(i) => setIndex(moreFrom + i)}
          onClose={() => setMoreFrom(null)}
          blocked={index !== null}
        />
      )}

      <Lightbox photos={list} index={index} onChange={setIndex} />
    </>
  )
}

/** Modal "Xem thêm": lưới đều các ảnh còn lại của tab; bấm ảnh mở lightbox (nằm trên modal) */
function MoreModal({
  title,
  photos,
  onOpen,
  onClose,
  blocked,
}: {
  title: string
  photos: Item[]
  onOpen: (i: number) => void
  onClose: () => void
  blocked: boolean
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const blockedRef = useRef(blocked)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    blockedRef.current = blocked
    onCloseRef.current = onClose
  }, [blocked, onClose])

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    // Esc đóng modal, trừ khi lightbox đang mở phía trên (lightbox tự xử lý Esc)
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && !blockedRef.current) onCloseRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus()
    }
  }, [])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="more-modal-title"
      data-scroll-lock
      className="lightbox-fade fixed inset-0 z-55 flex flex-col bg-ivory"
    >
      <div className="border-b border-line">
        <div className="container-lux flex h-16 items-center justify-between gap-4 lg:h-20">
          <h3 id="more-modal-title" className="font-display text-2xl text-ink-soft lg:text-3xl">
            {title} <span className="text-base text-muted">({photos.length})</span>
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex size-11 items-center justify-center text-ink-soft transition-colors hover:text-champagne-deep active:scale-90"
          >
            <CloseIcon className="size-6" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain py-6 lg:py-10">
        <ul className="container-lux grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7 lg:grid-cols-4 lg:gap-8">
          {photos.map((photo, i) => (
            <li key={photo.src}>
              <button
                type="button"
                onClick={() => onOpen(i)}
                aria-label={`Xem ảnh lớn: ${photo.name ?? photo.alt}`}
                className="group relative block w-full overflow-hidden rounded-[2px]"
              >
                <span className="relative block aspect-[2/3]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="object-cover transition-transform duration-1000 ease-lux group-hover:scale-105"
                  />
                </span>
                <ExpandIcon className="absolute right-3 bottom-3 size-5 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              </button>
              {(photo.name ?? photo.concept) && (
                <p className="mt-3 font-display text-lg leading-tight text-ink-soft lg:text-xl">
                  {nw(photo.name ?? photo.concept ?? '')}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
