'use server'

import { isFilled, isValidContact, isValidPhone, WORKPIECE_TYPES } from '@/lib/validation'

export type ActionResult = { ok: true } | { ok: false; errors: Record<string, string> }

function field(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export async function submitLead(formData: FormData): Promise<ActionResult> {
  const company = field(formData, 'company')
  const name = field(formData, 'name')
  const contact = field(formData, 'contact')

  const errors: Record<string, string> = {}
  if (!isFilled(company)) errors.company = '請填寫公司名稱'
  if (!isFilled(name)) errors.name = '請填寫姓名'
  if (!isValidContact(contact)) errors.contact = '請填寫有效的電話或 Email'
  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return { ok: true }
}

export async function submitContact(formData: FormData): Promise<ActionResult> {
  const company = field(formData, 'company')
  const name = field(formData, 'name')
  const phone = field(formData, 'phone')
  const type = field(formData, 'type')
  const message = field(formData, 'message')

  const errors: Record<string, string> = {}
  if (!isFilled(company)) errors.company = '請填寫公司名稱'
  if (!isFilled(name)) errors.name = '請填寫聯絡人姓名'
  if (!isValidPhone(phone)) errors.phone = '請填寫有效的聯絡電話'
  if (type && !WORKPIECE_TYPES.includes(type)) errors.type = '請選擇有效的工件類型'
  if (message.length > 1000) errors.message = '需求說明請在 1000 字以內'
  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return { ok: true }
}
