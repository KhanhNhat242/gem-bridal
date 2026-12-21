'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { BOOKING_ANCHOR, navItems, siteConfig } from '@/lib/site-config'
import { buttonClass } from '@/components/ui/Button'
import { CloseIcon, PhoneIcon } from '@/components/ui/icons'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Khoá cuộn trang khi menu mở: qua thuộc tính data-scroll-lock trên menu (globals.css)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open
  const logo = solid ? siteConfig.logo.dark : siteConfig.logo.light

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-lux ${
        solid
          ? 'border-b border-line bg-ivory/95 shadow-[0_8px_30px_-20px_rgb(20_19_18/0.25)] backdrop-blur-md'
          : 'border-b border-ivory/10 bg-ink/10 backdrop-blur-[6px]'
      }`}
    >
      <div className="container-lux flex h-18 items-center justify-between gap-6 lg:h-20">
        <a href="#top" aria-label={`${siteConfig.name} – về đầu trang`} className="relative z-10 shrink-0">
          <Image
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt={siteConfig.name}
            className="h-11 w-auto lg:h-13"
            preload
          />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-10 xl:gap-12">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`group relative inline-flex min-h-11 items-center text-[0.8125rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                    solid ? 'text-ink-soft hover:text-champagne-deep' : 'text-ivory/90 hover:text-champagne'
                  }`}
                >
                  {item.label}
                  <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-champagne transition-transform duration-500 ease-lux group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <a href={BOOKING_ANCHOR} className={buttonClass(solid ? 'outline-dark' : 'outline-light', 'min-h-11 px-6')}>
              Đặt lịch tư vấn
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            className={`relative z-10 flex size-11 items-center justify-center lg:hidden ${solid ? 'text-ink' : 'text-ivory'}`}
          >
            {open ? (
              <CloseIcon className="size-6" />
            ) : (
              <span aria-hidden className="flex w-6 flex-col gap-1.5">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-4 self-end bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>

    </header>

      {/* Menu mobile — đặt NGOÀI <header>: backdrop-blur của header làm phần tử fixed bên trong
          bám theo header (cao 72px) thay vì cả màn hình → menu mất nền. Phủ toàn màn hình, nằm dưới header (z-50)
          để vẫn thấy logo + nút đóng, che nút liên hệ nổi (z-40). */}
      <div
        id="mobile-menu"
        data-scroll-lock={open || undefined}
        className={`fixed inset-0 z-45 h-dvh overflow-y-auto overscroll-contain bg-ivory pt-18 transition-[opacity,visibility] duration-500 ease-lux lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Điều hướng di động" className="container-lux flex min-h-full flex-col justify-between gap-10 pt-8 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
          <ul className="flex flex-col">
            {navItems.map((item, i) => (
              <li
                key={item.href}
                className={`border-b border-line transition-[opacity,transform] duration-700 ease-lux ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-5 font-display text-3xl text-ink-soft"
                >
                  {item.label}
                  <span className="font-sans text-xs tracking-[0.2em] text-champagne-deep">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <a href={BOOKING_ANCHOR} onClick={() => setOpen(false)} className={buttonClass('ink', 'w-full')}>
              Đặt lịch tư vấn
            </a>
            <a href={siteConfig.links.tel} className={buttonClass('outline-dark', 'w-full')}>
              <PhoneIcon className="size-4" /> {siteConfig.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
