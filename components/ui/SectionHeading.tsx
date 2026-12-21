import { nw } from '@/lib/text'

type Props = {
  title: string
  text?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  className?: string
}

/**
 * Tiêu đề section chuẩn: tiêu đề serif + mô tả (tuỳ chọn).
 * Không eyebrow/gạch trang trí phía trên — tiêu đề tự nói nội dung (RULES R4.3).
 * Cỡ chữ nhỏ hơn tiêu đề Hero một bậc để Hero luôn là điểm nhấn lớn nhất.
 * Khoảng cách tới nội dung bên dưới do section quyết định (mb-8 lg:mb-12).
 */
export function SectionHeading({
  title,
  text,
  tone = 'light',
  align = 'left',
  as: Tag = 'h2',
  className = '',
}: Props) {
  const dark = tone === 'dark'
  const center = align === 'center'

  return (
    <div data-reveal="up" className={`${center ? 'mx-auto text-center' : ''} ${className}`}>
      <Tag
        className={`font-display text-[2.5rem] font-medium leading-[1.04] tracking-[-0.015em] md:text-[3rem] lg:text-[3.5rem] xl:text-[3.875rem] ${
          dark ? 'text-champagne' : 'text-ink-soft'
        }`}
      >
        {nw(title)}
      </Tag>
      {text && (
        <p
          className={`mt-5 max-w-[36rem] text-[0.9375rem] leading-relaxed md:text-base ${center ? 'mx-auto' : ''} ${
            dark ? 'text-muted-light' : 'text-muted'
          }`}
        >
          {nw(text)}
        </p>
      )}
    </div>
  )
}
