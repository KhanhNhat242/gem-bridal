'use client'

import { useActionState, useEffect, useRef, useState, type FormEvent } from 'react'
import { submitBooking } from '@/app/actions/booking'
import {
  initialBookingState,
  readBookingForm,
  todayIso,
  validateBooking,
  type BookingErrors,
} from '@/lib/booking'
import { siteConfig } from '@/lib/site-config'
import { nw } from '@/lib/text'
import { buttonClass } from '@/components/ui/Button'
import { ArrowRightIcon, CheckIcon, SpinnerIcon, ZaloIcon } from '@/components/ui/icons'

const field =
  'block w-full min-h-12 border-0 border-b border-field bg-transparent px-0 py-3 text-base text-ink-soft placeholder:text-muted/70 transition-[border-color,box-shadow] duration-300 focus:border-ink-soft focus:shadow-[0_1px_0_0_var(--color-ink-soft)] focus:outline-none aria-[invalid=true]:border-error'
const labelCls = 'text-[0.75rem] font-medium uppercase tracking-[0.2em] text-muted'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="fade-up mt-2 text-sm text-error">
      {message}
    </p>
  )
}

export function BookingForm({ needs, consentLabel }: { needs: readonly string[]; consentLabel: string }) {
  const [state, formAction, pending] = useActionState(submitBooking, initialBookingState)
  const [clientErrors, setClientErrors] = useState<BookingErrors | null>(null)
  const dateRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Chặn chọn ngày quá khứ — tính ở trình duyệt (tránh new Date() khi prerender)
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = todayIso()
  }, [])

  useEffect(() => {
    if (state.status === 'success') formRef.current?.reset()
  }, [state])

  const errors: BookingErrors = clientErrors ?? state.errors ?? {}

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const found = validateBooking(readBookingForm(new FormData(e.currentTarget)), needs, todayIso())
    if (Object.keys(found).length > 0) {
      e.preventDefault()
      setClientErrors(found)
      const first = Object.keys(found)[0]
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setClientErrors(null)
  }

  if (state.status === 'success') {
    return (
      <div role="status" aria-live="polite" className="fade-up flex h-full flex-col items-center justify-center py-10 text-center">
        <span className="check-pop flex size-16 items-center justify-center rounded-full border border-champagne-deep/40 text-champagne-deep">
          <CheckIcon className="size-7" />
        </span>
        <h3 className="mt-6 font-display text-3xl text-ink-soft md:text-4xl">{nw(state.message ?? '')}</h3>
        <p className="mt-4 max-w-[26rem] text-[0.9375rem] leading-relaxed text-muted">
          {nw(`Để được phản hồi nhanh nhất, bạn có thể nhắn Zalo hoặc gọi ${siteConfig.phoneDisplay}.`)}
        </p>
        <a
          href={siteConfig.links.zalo}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass('ink', 'mt-8 [--zalo-text:var(--color-ink)] hover:[--zalo-text:var(--color-champagne)]')}
        >
          <ZaloIcon className="size-5" /> Nhắn Zalo ngay
        </a>
      </div>
    )
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="grid gap-7 md:grid-cols-2 md:gap-x-10">
      <div>
        <label htmlFor="bk-name" className={labelCls}>
          Họ và tên <span className="text-champagne-deep">*</span>
        </label>
        <input
          id="bk-name"
          name="name"
          autoComplete="name"
          placeholder="Nguyễn Thị Lan"
          className={field}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'err-name' : undefined}
          maxLength={80}
        />
        <FieldError id="err-name" message={errors.name} />
      </div>

      <div>
        <label htmlFor="bk-phone" className={labelCls}>
          Số điện thoại <span className="text-champagne-deep">*</span>
        </label>
        <input
          id="bk-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="09xx xxx xxx"
          className={field}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'err-phone' : undefined}
          maxLength={16}
        />
        <FieldError id="err-phone" message={errors.phone} />
      </div>

      <fieldset className="md:col-span-2" aria-describedby={errors.needs ? 'err-needs' : undefined}>
        <legend className={labelCls}>
          Nhu cầu của bạn <span className="text-champagne-deep">*</span>
        </legend>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {needs.map((n) => (
            <label key={n} className="cursor-pointer">
              <input type="checkbox" name="needs" value={n} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center gap-0 border border-field px-4 text-sm text-ink-soft transition-[background-color,border-color,color,gap,transform] duration-300 ease-lux select-none hover:border-ink-soft active:scale-[0.97] peer-checked:gap-2 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-champagne-deep peer-checked:[&>svg]:w-4 peer-checked:[&>svg]:opacity-100">
                <CheckIcon className="w-0 shrink-0 text-champagne opacity-0 transition-[width,opacity] duration-300 ease-lux" />
                {n}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="err-needs" message={errors.needs} />
      </fieldset>

      <div>
        <label htmlFor="bk-date" className={labelCls}>
          Ngày dự kiến
        </label>
        <input
          ref={dateRef}
          id="bk-date"
          name="date"
          type="date"
          className={`${field} [color-scheme:light]`}
          aria-invalid={!!errors.date}
          aria-describedby={errors.date ? 'err-date' : undefined}
        />
        <FieldError id="err-date" message={errors.date} />
      </div>

      <div>
        <label htmlFor="bk-note" className={labelCls}>
          Ghi chú
        </label>
        <textarea
          id="bk-note"
          name="note"
          rows={1}
          maxLength={1000}
          placeholder="Concept mong muốn, số lượng trang phục…"
          className={`${field} resize-none field-sizing-content`}
          aria-invalid={!!errors.note}
          aria-describedby={errors.note ? 'err-note' : undefined}
        />
        <FieldError id="err-note" message={errors.note} />
      </div>

      <div className="flex flex-col gap-5 md:col-span-2 md:flex-row md:items-start md:justify-between md:gap-10">
        {/* Ô đồng ý liên hệ — bắt buộc (RULES R6) */}
        <div>
          <label className="group flex min-h-11 cursor-pointer items-start gap-3 py-1.5">
            <input
              type="checkbox"
              name="consent"
              value="yes"
              className="peer sr-only"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? 'err-consent' : undefined}
            />
            <span
              aria-hidden
              className="mt-px flex size-6 shrink-0 items-center justify-center rounded-[2px] border border-field text-champagne transition-[background-color,border-color,transform] duration-300 ease-lux group-hover:border-ink-soft group-active:scale-90 peer-checked:border-ink peer-checked:bg-ink peer-checked:[&>svg]:scale-100 peer-checked:[&>svg]:opacity-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-champagne-deep peer-aria-[invalid=true]:border-error"
            >
              <CheckIcon className="size-4 scale-50 opacity-0 transition-[transform,opacity] duration-300 ease-lux" />
            </span>
            <span className="text-[0.9375rem] leading-relaxed text-ink-soft select-none">{nw(consentLabel)}</span>
          </label>
          <FieldError id="err-consent" message={errors.consent} />
        </div>
        <button type="submit" disabled={pending} className={buttonClass('ink', 'w-full shrink-0 disabled:cursor-wait disabled:opacity-70 md:w-auto')}>
          {pending && <SpinnerIcon className="size-4 animate-spin" />}
          {pending ? 'Đang gửi…' : 'Gửi đặt lịch'}
          {!pending && <ArrowRightIcon className="size-4 transition-transform duration-500 group-hover:translate-x-1" />}
        </button>
      </div>

      {state.status === 'error' && !clientErrors && (
        <p role="alert" className="fade-up text-sm text-error md:col-span-2">
          {state.message}
        </p>
      )}
    </form>
  )
}
