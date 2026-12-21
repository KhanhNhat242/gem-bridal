import type { CSSProperties } from 'react'

/** style cho độ trễ hiệu ứng data-reveal */
export const delay = (ms: number): CSSProperties => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties
