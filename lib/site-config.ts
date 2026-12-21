/**
 * Thông tin doanh nghiệp — NGUỒN DUY NHẤT trong code (docs/RULES.md R3).
 * Dữ liệu lấy từ docs/REQUIREMENTS.md mục 2.
 */

const ADDRESS_FULL = '56 Trần Văn Bỉnh, phường Tân Thành, Cà Mau'
// Không dùng link Maps "GEM Wedding – Ho Chi Minh" trong phiếu (mâu thuẫn, chờ sale xác nhận – Q1)
const MAPS_QUERY = encodeURIComponent('56 Trần Văn Bỉnh, Tân Thành, Cà Mau')

export const siteConfig = {
  name: 'GEM Bridal',
  tagline: 'Luxury Bride',
  city: 'Cà Mau',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',

  phone: '0946949456',
  phoneDisplay: '0946 949 456',
  email: 'gemstudio93@gmail.com',

  address: {
    street: '56 Trần Văn Bỉnh',
    ward: 'phường Tân Thành',
    city: 'Cà Mau',
    full: ADDRESS_FULL,
  },

  links: {
    tel: 'tel:0946949456',
    zalo: 'https://zalo.me/0946949456',
    // TODO(content): sale xác nhận username Messenger (Q7)
    messenger: 'https://m.me/gembridal',
    facebook: 'https://www.facebook.com/gembridal/',
    email: 'mailto:gemstudio93@gmail.com',
    directions: `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`,
    mapEmbed: `https://maps.google.com/maps?q=${MAPS_QUERY}&z=16&hl=vi&output=embed`,
  },

  logo: {
    dark: { src: '/images/brand/gem-logo-dark.png', width: 465, height: 307 },
    light: { src: '/images/brand/gem-logo-light.png', width: 465, height: 307 },
  },
} as const

export const navItems = [
  { label: 'Giới thiệu', href: '#gioi-thieu' },
  { label: 'Album', href: '#album' },
  { label: 'Váy cưới', href: '#vay-cuoi' },
  { label: 'Makeup', href: '#trang-diem' },
  { label: 'Liên hệ', href: '#lien-he' },
] as const

export const BOOKING_ANCHOR = '#dat-lich'
