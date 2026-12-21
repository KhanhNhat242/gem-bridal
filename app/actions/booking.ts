'use server'

import { booking } from '@/content/home'
import { readBookingForm, todayIso, validateBooking, type BookingState } from '@/lib/booking'

/**
 * Điểm xử lý DUY NHẤT của form đặt lịch (docs/RULES.md R6).
 */
export async function submitBooking(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const input = readBookingForm(formData)
  // Cho phép lệch múi giờ 1 ngày giữa trình duyệt và máy chủ
  const yesterday = todayIso(new Date(Date.now() - 24 * 60 * 60 * 1000))
  const errors = validateBooking(input, booking.needs, yesterday)

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Vui lòng kiểm tra lại thông tin.', errors }
  }

  // TODO(backend): chưa xác định nơi nhận dữ liệu (REQUIREMENTS Q4 — email / Google Sheet / Zalo OA / CRM).
  // Không gửi dữ liệu khách ra dịch vụ bên thứ ba khi chưa được duyệt.

  return {
    status: 'success',
    message: 'Cảm ơn bạn! GEM Bridal đã nhận thông tin đặt lịch.',
  }
}
