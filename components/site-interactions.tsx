'use client'

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { LeadModal } from '@/components/lead-modal'

type SiteInteractions = {
  openLeadModal: () => void
  specsOpen: boolean
  setSpecsOpen: (open: boolean) => void
}

const SiteInteractionsContext = createContext<SiteInteractions | null>(null)

export function useSiteInteractions() {
  const ctx = useContext(SiteInteractionsContext)
  if (!ctx) throw new Error('useSiteInteractions must be used within SiteInteractionsProvider')
  return ctx
}

export function SiteInteractionsProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [specsOpen, setSpecsOpen] = useState(false)

  const openLeadModal = useCallback(() => {
    dialogRef.current?.showModal()
  }, [])

  return (
    <SiteInteractionsContext.Provider value={{ openLeadModal, specsOpen, setSpecsOpen }}>
      {children}
      <LeadModal ref={dialogRef} />
    </SiteInteractionsContext.Provider>
  )
}
