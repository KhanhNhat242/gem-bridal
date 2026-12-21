/**
 * Đường kẻ mảnh champagne nhạt tách 2 section nền sáng (ngà/trắng) — không hoạ tiết, không khung hộp.
 * `bg` = nền của section phía sau.
 */
export function Divider({ bg }: { bg: 'ivory' | 'paper' }) {
  return (
    <div aria-hidden className={bg === 'ivory' ? 'bg-ivory' : 'bg-paper'}>
      <div className="container-lux">
        <span className="block h-px bg-champagne-soft" />
      </div>
    </div>
  )
}
