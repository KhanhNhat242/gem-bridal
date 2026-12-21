/**
 * Cụm từ không được tách xuống dòng (tên riêng + từ ghép tiếng Việt hay gặp).
 * Tách "GEM / Bridal" hay "đồng / hành" khi xuống dòng trông rất thiếu chuyên nghiệp.
 */
const KEEP_TOGETHER = [
  'GEM Bridal',
  'Luxury Bride',
  'Cà Mau',
  'cô dâu',
  'chú rể',
  'váy cưới',
  'ảnh cưới',
  'áo dài',
  'trang điểm',
  'trang phục',
  'tạo dáng',
  'đồng hành',
  'ngoại cảnh',
  'phong cách',
  'đa dạng',
  'sang trọng',
  'tự nhiên',
  'trong trẻo',
  'truyền thống',
  'cổ điển',
  'cao cấp',
  'tư vấn',
]

const NBSP = '\u00A0'
/** độ dài tối đa (ký tự) của cụm không ngắt ở cuối dòng */
const MAX_TAIL = 18
const keepRe = new RegExp(`(${KEEP_TOGETHER.map((w) => w.replace(' ', '\\s+')).join('|')})`, 'gi')

/**
 * nw = "no widow":
 *  1) nối 2 chữ cuối bằng khoảng trắng không ngắt → KHÔNG BAO GIỜ có 1 chữ rớt một mình xuống dòng cuối;
 *  2) giữ các cụm từ ở KEEP_TOGETHER trên cùng một dòng.
 * Dùng cho mọi tiêu đề / đoạn văn hiển thị (docs/RULES.md R2).
 */
export function nw(text: string): string {
  const joined = text.trim().replace(keepRe, (m) => m.replace(/\s+/g, NBSP))
  // Nối khoảng trắng thường cuối cùng → NBSP, nhưng không tạo cụm quá dài (tránh tràn trên mobile).
  // Nếu chữ cuối đã là cụm ≥ 2 từ (vd. "cô dâu") thì dòng cuối luôn có ít nhất 2 từ.
  const i = joined.lastIndexOf(' ')
  if (i === -1) return joined
  const tail = joined.slice(i + 1)
  if (tail.includes(NBSP)) return joined // cụm cuối đã ≥ 2 từ → không cần nối thêm
  const prev = joined.slice(joined.lastIndexOf(' ', i - 1) + 1, i)
  if (prev.length + tail.length + 1 > MAX_TAIL) return joined
  return `${joined.slice(0, i)}${NBSP}${tail}`
}
