import { Globe, Mail, MonitorPlay } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'

export function ContactSection() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Contact</span>
          <h2 id="contact-title">立即聯繫漢德威，為貴司打造高效品檢方案</h2>
        </div>
      </div>
      <div className="wrap grid-contact">
        <div className="form-card">
          <ContactForm />
        </div>

        <aside className="info" aria-label="官方聯絡資訊">
          <h3>漢德威自動化科技股份有限公司</h3>
          <ul>
            <li>
              <Mail aria-hidden="true" />
              <span><small>業務信箱</small><a href="mailto:sales01@hdw.com.tw">sales01@hdw.com.tw</a></span>
            </li>
            <li>
              <Globe aria-hidden="true" />
              <span><small>官方網站</small><a href="https://reurl.cc/DeZ3ME" target="_blank" rel="noopener noreferrer">https://reurl.cc/DeZ3ME</a></span>
            </li>
            <li>
              <MonitorPlay aria-hidden="true" />
              <span><small>YouTube 頻道</small><a href="https://reurl.cc/poxMee" target="_blank" rel="noopener noreferrer">https://reurl.cc/poxMee</a></span>
            </li>
          </ul>
          <div className="line-box">
            <div className="qr">
              <img src="/images/line-qr.png" alt="LINE 官方帳號 @888xgynj 加入好友 QR Code" width={180} height={180} loading="lazy" />
            </div>
            <div>
              <p>LINE 官方帳號</p>
              <strong>@888xgynj</strong>
              <p>手機掃描 QR Code 或搜尋 ID 加入好友，即時線上諮詢。</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
