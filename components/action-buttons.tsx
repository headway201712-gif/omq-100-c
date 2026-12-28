'use client'

import type { ReactNode } from 'react'
import { useSiteInteractions } from '@/components/site-interactions'

export function OpenLeadButton({ className, children }: { className: string; children: ReactNode }) {
  const { openLeadModal } = useSiteInteractions()
  return (
    <button className={className} type="button" onClick={openLeadModal}>
      {children}
    </button>
  )
}

export function ContactLink({ className, children }: { className: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href="#contact"
      onClick={() => {
        setTimeout(() => {
          const field = document.getElementById('c-company')
          if (field?.offsetParent) field.focus({ preventScroll: true })
        }, 500)
      }}
    >
      {children}
    </a>
  )
}

export function SpecsNavLink() {
  const { setSpecsOpen } = useSiteInteractions()
  return (
    <a
      href="#specs"
      onClick={(e) => {
        e.preventDefault()
        setSpecsOpen(true)
        requestAnimationFrame(() => document.getElementById('specs')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
      }}
    >
      規格配置
    </a>
  )
}
