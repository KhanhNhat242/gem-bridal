'use client'

import { useEffect } from 'react'

/**
 * Gắn class .is-revealed cho mọi phần tử [data-reveal] khi cuộn tới (xem globals.css).
 * Theo dõi cả phần tử thêm sau (vd. đổi tab album).
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    const observeAll = (root: ParentNode) => {
      root.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el))
    }
    observeAll(document)

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return
          if (node.matches('[data-reveal]')) io.observe(node)
          observeAll(node)
        })
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return null
}
