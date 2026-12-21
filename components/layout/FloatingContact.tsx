'use client'

import { useEffect, useState } from 'react'
import { siteConfig } from '@/lib/site-config'
import { MessengerIcon, PhoneIcon, ZaloIcon } from '@/components/ui/icons'

const items = [
  { label: `Gọi ${siteConfig.phoneDisplay}`, href: siteConfig.links.tel, Icon: PhoneIcon, external: false },
  { label: 'Nhắn Zalo', href: siteConfig.links.zalo, Icon: ZaloIcon, external: true },
  { label: 'Nhắn Messenger', href: siteConfig.links.messenger, Icon: MessengerIcon, external: true },
]

/** Vùng đã có sẵn nút liên hệ riêng → ẩn cụm nút nổi trên mobile/tablet để không che nội dung */
const HIDE_ON_SMALL = ['#top', '#dich-vu', '#booking-form', '#cta-cuoi', 'footer']

/**
 * Cụm 3 nút nổi Gọi / Zalo / Messenger (F7).
 * Mobile/tablet: tự ẩn ở Hero, carousel Dịch vụ (đã có nút đặt lịch), form đặt lịch (không che nút gửi) và footer.
 */
export function FloatingContact() {
  const [hideOnMobile, setHideOnMobile] = useState(true)

  useEffect(() => {
    const visible = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target)
          else visible.delete(e.target)
        }
        setHideOnMobile(visible.size > 0)
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    HIDE_ON_SMALL.forEach((sel) => {
      const el = document.querySelector(sel)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <div
      className={`fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex flex-col gap-2.5 md:gap-3 transition-[opacity,transform] duration-500 ease-lux md:right-6 md:bottom-6 ${
        hideOnMobile ? 'pointer-events-none translate-y-6 opacity-0 lg:pointer-events-auto lg:translate-y-0 lg:opacity-100' : ''
      }`}
    >
      {items.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className={`group relative flex size-11 items-center lg:size-12 justify-center rounded-full border border-champagne/60 bg-ink text-champagne shadow-[0_10px_30px_-12px_rgb(20_19_18/0.6)] transition-[color,background-color,transform] duration-300 hover:bg-champagne hover:text-ink active:scale-90 [--zalo-text:var(--color-ink)] hover:[--zalo-text:var(--color-champagne)]`}
        >
          <Icon className="size-5 lg:size-5.5" />
          <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap bg-ink px-3 py-1.5 text-xs tracking-wide text-ivory opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
            {label}
          </span>
        </a>
      ))}
    </div>
  )
}
