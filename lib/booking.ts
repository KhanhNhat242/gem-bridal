/**
 * Kiểm tra dữ liệu form đặt lịch — dùng chung cho client và server (docs/RULES.md R6).
 */

export type BookingField = 'name' | 'phone' | 'needs' | 'date' | 'note' | 'consent'
export type BookingErrors = Partial<Record<BookingField, string>>

export type BookingState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: BookingErrors
}

export const initialBookingState: BookingState = { status: 'idle' }

export type BookingInput = {
  name: string
  phone: string
  needs: string[]
  date: string
  note: string
  /** đã tick ô đồng ý liên hệ xác nhận lịch */
  consent: boolean
}

/** SĐT Việt Nam: 10 số bắt đầu bằng 0, hoặc +84 + 9 số. Bỏ khoảng trắng/chấm/gạch. */
export function normalizePhone(raw: string): string {
  return raw.replace(/[\s.\-()]/g, '')
}

export function isValidVnPhone(raw: string): boolean {
  return /^(0|\+84)\d{9}$/.test(normalizePhone(raw))
}

/** yyyy-mm-dd theo giờ địa phương */
export function todayIso(now = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function readBookingForm(formData: FormData): BookingInput {
  return {
    name: String(formData.get('name') ?? '').trim(),
    phone: String(formData.get('phone') ?? '').trim(),
    needs: formData.getAll('needs').map(String),
    date: String(formData.get('date') ?? '').trim(),
    note: String(formData.get('note') ?? '').trim(),
    consent: formData.get('consent') === 'yes',
  }
}

export function validateBooking(input: BookingInput, allowedNeeds: readonly string[], today: string): BookingErrors {
  const errors: BookingErrors = {}

  if (input.name.length < 2) errors.name = 'Vui lòng nhập họ tên của bạn.'
  else if (input.name.length > 80) errors.name = 'Họ tên quá dài.'

  if (!input.phone) errors.phone = 'Vui lòng nhập số điện thoại.'
  else if (!isValidVnPhone(input.phone)) errors.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0.'

  if (input.needs.length === 0) errors.needs = 'Chọn ít nhất một nhu cầu.'
  else if (input.needs.some((n) => !allowedNeeds.includes(n))) errors.needs = 'Nhu cầu không hợp lệ.'

  if (input.date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) errors.date = 'Ngày không hợp lệ.'
    else if (input.date < today) errors.date = 'Vui lòng chọn ngày từ hôm nay trở đi.'
  }

  if (input.note.length > 1000) errors.note = 'Ghi chú tối đa 1000 ký tự.'

  if (!input.consent) errors.consent = 'Vui lòng đồng ý để GEM Bridal liên hệ xác nhận lịch.'

  return errors
}
