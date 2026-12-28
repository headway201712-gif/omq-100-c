import { Phone } from 'lucide-react'
import { ContactLink, OpenLeadButton, SpecsNavLink } from '@/components/action-buttons'

export function SiteHeader() {
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="漢德威自動化 HDW 回到頂部">
          <span className="brand-mark" aria-hidden="true">HDW</span>
          <span className="brand-name">
            <strong>漢德威自動化</strong>
            <span>HANDWAY AUTOMATION</span>
          </span>
        </a>
        <nav className="nav-links" aria-label="主要導覽">
          <a href="#why">核心優勢</a>
          <a href="#resources">產品資源</a>
          <SpecsNavLink />
          <a href="#faq">常見問題FAQ</a>
          <a href="#contact">聯絡我們</a>
        </nav>
        <ContactLink className="btn btn-red btn-sm">
          <Phone aria-hidden="true" />
          快速聯絡
        </ContactLink>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© 2026 漢德威自動化科技股份有限公司 HDW. All rights reserved.</span>
        <span>OMQ100C 一鍵式快速影像瞬檢機</span>
      </div>
    </footer>
  )
}

export function MobileCta() {
  return (
    <div className="mobile-cta">
      <ContactLink className="btn btn-red">預約免費試測</ContactLink>
      <OpenLeadButton className="btn btn-outline">索取 Q&amp;A</OpenLeadButton>
    </div>
  )
}
