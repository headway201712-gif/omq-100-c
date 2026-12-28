'use client'

import { useState, useTransition, type FormEvent, type Ref } from 'react'
import { Check, X } from 'lucide-react'
import { submitLead } from '@/app/actions'
import { FormField } from '@/components/form-field'
import { isFilled, isValidContact } from '@/lib/validation'

export const QA_PDF_URL = '/files/OMQ_QA_manual.pdf'

export function LeadModal({ ref }: { ref: Ref<HTMLDialogElement> }) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [unlocked, setUnlocked] = useState(false)
  const [pending, startTransition] = useTransition()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const company = String(data.get('company') ?? '')
    const name = String(data.get('name') ?? '')
    const contact = String(data.get('contact') ?? '')

    const next: Record<string, string> = {}
    if (!isFilled(company)) next.company = '請填寫公司名稱'
    if (!isFilled(name)) next.name = '請填寫姓名'
    if (!isValidContact(contact)) next.contact = '請填寫有效的電話或 Email'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      form.querySelector<HTMLInputElement>(`[name="${Object.keys(next)[0]}"]`)?.focus()
      return
    }

    // Opened synchronously within the click so popup blockers allow it.
    window.open(QA_PDF_URL, '_blank', 'noopener')
    startTransition(async () => {
      const result = await submitLead(data)
      if (result.ok) setUnlocked(true)
      else setErrors(result.errors)
    })
  }

  return (
    <dialog
      ref={ref}
      className="lead-modal"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      <div className="modal-head">
        <h3 id="modal-title">免費索取 OMQ100C 型錄與 Q&amp;A 手冊</h3>
        <p>填寫基本資料即可解鎖下載</p>
        <form method="dialog">
          <button className="icon-btn" type="submit" aria-label="關閉">
            <X aria-hidden="true" />
          </button>
        </form>
      </div>
      <div className="modal-body">
        {unlocked ? (
          <div className="success" role="status" aria-live="polite">
            <div className="success-icon">
              <Check strokeWidth={2.5} aria-hidden="true" />
            </div>
            <h3>已為您解鎖！</h3>
            <p style={{ marginBottom: 18 }}>Q&amp;A 手冊已在新分頁開啟；若未自動開啟，請點擊下方按鈕。</p>
            <a className="btn btn-navy" href={QA_PDF_URL} target="_blank" rel="noopener">
              開啟 Q&amp;A 手冊（PDF）
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="fields">
              <FormField id="l-company" name="company" label="公司名稱" autoComplete="organization" required autoFocus maxLength={100} error={errors.company} />
              <FormField id="l-name" name="name" label="姓名" autoComplete="name" required maxLength={100} error={errors.name} />
              <FormField id="l-contact" name="contact" label="聯絡電話或 Email" autoComplete="email" required maxLength={100} error={errors.contact} />
              <button className="btn btn-red" type="submit" disabled={pending}>
                {pending ? '處理中…' : '解鎖下載'}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}
