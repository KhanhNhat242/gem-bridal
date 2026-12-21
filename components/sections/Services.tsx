'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { services } from '@/content/home'
import { servicePhotos } from '@/lib/images'
import { nw } from '@/lib/text'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ChevronIcon } from '@/components/ui/icons'

const items = services.items
const N = items.length
/** Quãng cuộn cho mỗi lần chuyển dịch vụ (tính theo chiều cao màn hình) */
const STEP_SVH = 110

const pad = (n: number) => String(n).padStart(2, '0')
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

/**
 * Tiến độ cuộn thô (0 → N-1) → tiến độ hiển thị: dừng một nhịp ở mỗi dịch vụ rồi chuyển mượt
 * (smoothstep trên 80% giữa mỗi bước). Reduced-motion: nhảy thẳng, không nội suy.
 */
function ease(raw: number, reduced: boolean) {
  if (reduced) return Math.round(raw)
  const k = Math.min(Math.floor(raw), N - 1)
  const g = clamp01((raw - k - 0.1) / 0.8)
  return k + g * g * (3 - 2 * g)
}

/**
 * Carousel Dịch vụ (RULES R4.2): section ghim (sticky) khi cuộn; ảnh lớn bên trái là dịch vụ active,
 * dải ảnh nhỏ bên phải trượt sang trái, ảnh nhỏ ngoài cùng vừa trượt vừa phóng to thành ảnh lớn.
 * Vị trí/kích thước do CSS nội suy từ --p (globals.css .svc-*); JS chỉ cập nhật --p.
 */
export function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const root = rootRef.current
    if (!section || !root) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      const total = section.offsetHeight - window.innerHeight
      const raw = total > 0 ? clamp01(-section.getBoundingClientRect().top / total) * (N - 1) : 0
      const p = ease(raw, motion.matches)
      root.style.setProperty('--p', p.toFixed(4))
      root.style.setProperty('--t', (Math.min(p - Math.floor(p), Math.ceil(p) - p) * 2).toFixed(4))
      setActive(Math.round(p))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  /** Cuộn trang tới vị trí ứng với dịch vụ thứ i */
  const goTo = useCallback((i: number) => {
    const section = sectionRef.current
    if (!section) return
    const target = Math.min(N - 1, Math.max(0, i))
    const total = section.offsetHeight - window.innerHeight
    const top = section.getBoundingClientRect().top + window.scrollY + (target / (N - 1)) * total
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' })
  }, [])

  return (
    <section
      id="dich-vu"
      ref={sectionRef}
      aria-label={services.title}
      className="relative bg-paper"
      style={{ height: `${100 + (N - 1) * STEP_SVH}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden pt-22 pb-6 lg:pt-28 lg:pb-12">
        <div className="container-lux h-full">
          <div ref={rootRef} className="svc-root relative flex h-full flex-col lg:block">
          <div className="svc-fade mb-5 lg:absolute lg:top-[3%] lg:left-[59.5%] lg:z-10 lg:mb-0 lg:w-[38%]">
            <SectionHeading title={services.title} className="lg:[&_h2]:text-[clamp(2.25rem,3.6vw,3.5rem)]" />
          </div>

          <div
            className="svc-stage relative min-h-0 flex-1 overflow-hidden lg:absolute lg:inset-0"
            style={{ '--n': N } as CSSProperties}
          >
            {items.map((item, i) => {
              const photo = servicePhotos[item.key]
              return (
                <article
                  key={item.key}
                  aria-current={active === i ? 'true' : undefined}
                  className="svc-card overflow-hidden rounded-[2px] bg-ink text-ivory"
                  style={{ '--i': i } as CSSProperties}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-cover object-[50%_22%]"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_19_18/0.9)_0%,rgb(20_19_18/0.45)_45%,rgb(20_19_18/0)_75%)]"
                  />
                  {/* Nội dung khi là ảnh lớn — đặt sát cạnh đáy ảnh */}
                  <div className="svc-card-body absolute inset-x-0 bottom-0 px-5 pb-5 md:px-10 md:pb-8 lg:px-12 lg:pb-10">
                    <h3 className="max-w-[30rem] font-display text-[1.75rem] leading-[1.08] font-medium md:text-4xl lg:text-5xl">
                      {nw(item.name)}
                    </h3>
                    <p className="mt-2 max-w-[28rem] text-sm leading-relaxed text-ivory/80 max-sm:line-clamp-2 md:mt-3 md:text-base">
                      {nw(item.text)}
                    </p>
                  </div>
                  {/* Nhãn khi nằm trong dải ảnh nhỏ */}
                  <p
                    aria-hidden
                    className="svc-card-label absolute inset-x-0 bottom-0 line-clamp-3 p-2.5 font-display text-sm leading-tight text-ivory md:p-4 md:text-lg"
                  >
                    {nw(item.name)}
                  </p>
                </article>
              )
            })}


            {/* Điều hướng: vị trí hiện tại + thanh tiến độ + mũi tên (cuộn trang tới dịch vụ tương ứng) */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex h-14 items-center gap-4 lg:bottom-[3%] lg:left-[59.5%] lg:h-auto lg:w-[32%]">
              <p className="flex flex-1 items-center gap-3 font-display text-lg text-ink-soft" aria-live="polite">
                <span className="sr-only">Dịch vụ </span>
                {pad(active + 1)}
                <span aria-hidden className="relative h-px flex-1 bg-line">
                  <span className="svc-progress absolute inset-0 bg-champagne-deep" />
                </span>
                <span className="text-muted">
                  <span className="sr-only">trên </span>
                  {pad(N)}
                </span>
              </p>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => goTo(active - 1)}
                  disabled={active === 0}
                  aria-label="Dịch vụ trước"
                  className="flex size-11 items-center justify-center text-ink-soft transition-colors hover:text-champagne-deep active:scale-90 disabled:text-line"
                >
                  <ChevronIcon direction="left" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(active + 1)}
                  disabled={active === N - 1}
                  aria-label="Dịch vụ tiếp theo"
                  className="flex size-11 items-center justify-center text-ink-soft transition-colors hover:text-champagne-deep active:scale-90 disabled:text-line"
                >
                  <ChevronIcon direction="right" className="size-5" />
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}
