'use client'

/**
 * Lớp di chuyển nhẹ theo con trỏ chuột khi chuột nằm trong section chứa nó.
 * Chỉ chạy với chuột/bút (pointer: fine) và khi không bật giảm chuyển động.
 * Dùng kèm `.float-water` (globals.css) ở phần tử con để có cảm giác bồng bềnh trên mặt nước.
 */
import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  /** biên độ dịch tối đa (px) theo trục ngang / dọc */
  rangeX?: number
  rangeY?: number
  /** góc nghiêng tối đa (độ) theo hướng chuột */
  tilt?: number
  className?: string
}

export function PointerFloat({ children, rangeX = 18, rangeY = 14, tilt = 2, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const area = el?.closest('section')
    if (!el || !area) return undefined
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0

    const render = () => {
      // nội suy mềm → chuyển động trễ nhẹ như vật trôi trên nước
      current.x += (target.x - current.x) * 0.06
      current.y += (target.y - current.y) * 0.06
      el.style.transform = `translate3d(${(current.x * rangeX).toFixed(2)}px, ${(current.y * rangeY).toFixed(2)}px, 0) rotate(${(current.x * tilt).toFixed(3)}deg)`
      if (Math.abs(target.x - current.x) > 0.001 || Math.abs(target.y - current.y) > 0.001) {
        frame = requestAnimationFrame(render)
      } else {
        frame = 0
      }
    }
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect()
      target.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
      target.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))
      kick()
    }
    const onLeave = () => {
      target.x = 0
      target.y = 0
      kick()
    }

    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    return () => {
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [rangeX, rangeY, tilt])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}
