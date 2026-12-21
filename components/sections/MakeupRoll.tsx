'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { makeupPhotos } from '@/lib/images'

const styles = makeupPhotos.styles
const N = styles.length
/** Góc giữa 2 mục liền nhau trên quỹ đạo (radian) */
const STEP = 0.5
/** Quãng cuộn cho mỗi mục, tính theo chiều cao màn hình */
const SCROLL_PER_ITEM_SVH = 90

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

/**
 * Carousel "quỹ đạo tròn" cho 4 phong cách makeup (chỉ desktop > 1025px, không reduced motion —
 * ẩn/hiện bằng CSS ở Makeup.tsx). Khung ghim bằng `position: sticky`; khi cuộn, tên phong cách (trái)
 * và ảnh (phải) xoay theo hai quỹ đạo tròn đối xứng, ngược chiều nhau: tên trôi từ trên xuống,
 * ảnh trôi từ dưới lên. Mục đang focus to nhất, rõ nhất, nằm trên cùng; mục xa nhỏ và mờ dần.
 * JS thuần (không thư viện animation — RULES R4): transform gán trực tiếp trong requestAnimationFrame.
 */
export function MakeupRoll() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const titleRefs = useRef<(HTMLLIElement | null)[]>([])
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)

  useEffect(() => {
    const wrap = wrapRef.current
    const stage = stageRef.current
    if (!wrap || !stage) return

    let frame = 0
    let last = -1

    const update = () => {
      frame = 0
      // Đang ẩn (màn nhỏ / reduced motion) → không tính
      if (wrap.offsetParent === null) return

      const total = wrap.offsetHeight - window.innerHeight
      const progress = total > 0 ? clamp(-wrap.getBoundingClientRect().top / total, 0, 1) : 0
      const p = progress * (N - 1)
      const h = stage.clientHeight
      const rTitle = h * 0.6
      const rCard = h * 0.72

      for (let i = 0; i < N; i++) {
        const d = i - p
        const a = d * STEP
        const k = Math.min(Math.abs(d), 3)
        const z = String(100 - Math.round(k * 10))

        const title = titleRefs.current[i]
        if (title) {
          // Tâm quỹ đạo nằm ngoài mép trái → tên xa tâm lùi sang trái; mục kế tiếp nằm phía TRÊN
          const x = rTitle * (Math.cos(a) - 1)
          const y = -rTitle * Math.sin(a)
          title.style.transform = `translate3d(${x}px, calc(${y}px - 50%), 0) scale(${Math.max(0.5, 1 - 0.45 * k)})`
          title.style.opacity = String(Math.max(0, 1 - 0.55 * k))
          title.style.zIndex = z
        }

        const card = cardRefs.current[i]
        if (card) {
          // Quỹ đạo đối xứng: tâm nằm ngoài mép phải → ảnh xa tâm lùi sang phải; mục kế tiếp nằm phía DƯỚI
          const x = rCard * (1 - Math.cos(a))
          const y = rCard * Math.sin(a)
          card.style.transform = `translate3d(calc(${x}px - 50%), calc(${y}px - 50%), 0) scale(${Math.max(0.6, 1 - 0.25 * k)})`
          card.style.opacity = String(Math.max(0, 1 - 0.45 * k))
          card.style.zIndex = z
        }
      }

      const idx = Math.round(p)
      if (idx !== last) {
        last = idx
        setActive(idx)
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  /** Bấm tên phong cách → cuộn tới đúng vị trí của mục đó */
  const goTo = (i: number) => {
    const wrap = wrapRef.current
    if (!wrap) return
    const total = wrap.offsetHeight - window.innerHeight
    const top = wrap.getBoundingClientRect().top + window.scrollY + (total * i) / (N - 1)
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div ref={wrapRef} style={{ height: `calc(100svh + ${(N - 1) * SCROLL_PER_ITEM_SVH}svh)` }} className="relative">
      <div ref={stageRef} className="sticky top-0 h-svh overflow-hidden">
        <div className="container-lux grid h-full grid-cols-12 gap-10 pt-24 pb-8">
          {/* ---------- Trái: tên phong cách trên quỹ đạo ---------- */}
          <div className="relative col-span-5">
            <ol aria-label="Các phong cách trang điểm" className="absolute inset-0">
              {styles.map((s, i) => (
                <li
                  key={s.src}
                  ref={(el) => {
                    titleRefs.current[i] = el
                  }}
                  className="absolute top-1/2 left-[12%] origin-left will-change-transform"
                >
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={active === i ? 'true' : undefined}
                    className={`min-h-11 py-1 text-left font-display text-[2.75rem] leading-[1.1] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-300 active:scale-[0.98] xl:text-[3.25rem] ${
                      active === i ? 'text-champagne' : 'text-ivory/60 hover:text-ivory'
                    }`}
                  >
                    {s.label}
                  </button>
                </li>
              ))}
            </ol>

            <p aria-live="polite" className="sr-only">
              {`Đang xem: ${styles[active].label}`}
            </p>
          </div>

          {/* ---------- Phải: ảnh phong cách trên quỹ đạo ---------- */}
          <div className="relative col-span-7">
            {styles.map((s, i) => {
              const isActive = active === i
              return (
                <figure
                  key={s.src}
                  ref={(el) => {
                    cardRefs.current[i] = el
                  }}
                  aria-hidden={!isActive}
                  className="absolute top-1/2 left-1/2 m-0 h-[min(36rem,calc(100svh-9rem))] w-[min(24rem,100%)] overflow-hidden rounded-[2px] bg-ink-soft will-change-transform"
                >
                  <Image src={s.src} alt={s.alt} fill sizes="24rem" className="object-cover object-[50%_20%]" />
                  {/* Tên đã hiện ở quỹ đạo bên trái → chỉ giữ cho trình đọc màn hình */}
                  <figcaption className="sr-only">{s.label}</figcaption>
                </figure>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
