'use client'

import { useState, useTransition, type FormEvent } from 'react'
import { Check } from 'lucide-react'
import { submitContact } from '@/app/actions'
import { FormField } from '@/components/form-field'
import { isFilled, isValidPhone, WORKPIECE_TYPES } from '@/lib/validation'

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const [pending, startTransition] = useTransition()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const next: Record<string, string> = {}
    if (!isFilled(String(data.get('company') ?? ''))) next.company = '請填寫公司名稱'
    if (!isFilled(String(data.get('name') ?? ''))) next.name = '請填寫聯絡人姓名'
    if (!isValidPhone(String(data.get('phone') ?? ''))) next.phone = '請填寫有效的聯絡電話'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }
    startTransition(async () => {
      const result = await submitContact(data)
      if (result.ok) setSent(true)
      else setErrors(result.errors)
    })
  }

  if (sent) {
    return (
      <div className="success" role="status" aria-live="polite">
        <div className="success-icon">
          <Check strokeWidth={2.5} aria-hidden="true" />
        </div>
        <h3>感謝您的諮詢！</h3>
        <p>漢德威應用工程師將於 1 個工作天內與您聯繫。</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="fields">
        <div className="fields two">
          <FormField id="c-company" name="company" label="公司名稱" autoComplete="organization" required maxLength={100} error={errors.company} />
          <FormField id="c-name" name="name" label="聯絡人" autoComplete="name" required maxLength={100} error={errors.name} />
        </div>
        <FormField
          id="c-phone"
          name="phone"
          label="聯絡電話"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="例：02-1234-5678"
          required
          maxLength={20}
          error={errors.phone}
        />
        <div>
          <label className="field-label" htmlFor="c-type">預計量測工件類型</label>
          <select id="c-type" name="type" className="field-input" defaultValue="">
            <option value="">請選擇</option>
            {WORKPIECE_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="field-label" htmlFor="c-msg">需求說明（選填）</label>
          <textarea id="c-msg" name="message" rows={3} maxLength={1000} className="field-input" placeholder="例如：工件尺寸、量測項目、每日檢驗數量" />
        </div>
        <button className="btn btn-red" type="submit" disabled={pending}>
          {pending ? '送出中…' : '送出諮詢'}
        </button>
      </div>
      <p className="form-note">送出即表示同意漢德威依個資法聯繫您，資料僅用於產品諮詢服務。</p>
    </form>
  )
}
