'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef } from 'react'
import type { Photo } from '@/lib/images'
import { ChevronIcon, CloseIcon } from './icons'

type Props = {
  photos: (Photo & { name?: string })[]
  index: number | null
  onChange: (index: number | null) => void
}

const pad = (n: number) => String(n).padStart(2, '0')

export function Lightbox({ photos, index, onChange }: Props) {
  const open = index !== null
  const touchX = useRef<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const go = useCallback(
    (step: number) => {
      if (index === null) return
      onChange((index + step + photos.length) % photos.length)
    },
    [index, onChange, photos.length],
  )

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.documentElement.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      prevFocus?.focus()
    }
  }, [open, go, onChange])

  if (index === null) return null
  const photo = photos[index]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Xem ảnh lớn"
      className="fixed inset-0 z-60 flex flex-col bg-ink/97 text-ivory"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="container-lux flex h-16 shrink-0 items-center justify-between">
        <p className="eyebrow text-champagne">
          {pad(index + 1)} <span className="text-muted-light">/ {pad(photos.length)}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={() => onChange(null)}
          aria-label="Đóng"
          className="flex size-11 items-center justify-center text-ivory transition-colors hover:text-champagne"
        >
          <CloseIcon className="size-6" />
        </button>
      </div>

      <div className="relative flex-1" onClick={() => onChange(null)}>
        <div key={photo.src} className="lightbox-fade absolute inset-x-4 inset-y-2 md:inset-x-24">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 768px) 80vw, 100vw"
            className="object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
        {photos.length > 1 &&
          (['left', 'right'] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(dir === 'right' ? 1 : -1)
              }}
              aria-label={dir === 'right' ? 'Ảnh tiếp theo' : 'Ảnh trước'}
              className={`absolute top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-colors hover:bg-champagne hover:text-ink md:flex ${
                dir === 'right' ? 'right-6' : 'left-6'
              }`}
            >
              <ChevronIcon direction={dir} className="size-6" />
            </button>
          ))}
      </div>

      <p className="container-lux flex h-16 shrink-0 items-center justify-center text-center font-display text-xl italic text-ivory/90">
        {photo.name ?? photo.concept ?? photo.alt}
      </p>
    </div>
  )
}
