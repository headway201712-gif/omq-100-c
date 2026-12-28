import { ArrowRight, Download } from 'lucide-react'
import { ContactLink, OpenLeadButton } from '@/components/action-buttons'

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div>
          <span className="eyebrow reveal">Instant Vision Measuring System</span>
          <h1 id="hero-title" className="reveal" style={{ animationDelay: '.08s' }}>
            <span className="model">OMQ100C 瞬檢機</span>
            <span className="sub">一鍵式快速影像量測儀</span>
          </h1>
          <p className="lead reveal" style={{ animationDelay: '.16s' }}>
            任意擺放一鍵秒測，<b>2 秒內聚焦清晰</b>、重複性高達 <b className="mono">±1.5 μm</b>
            ！徹底消除人為操作誤差，顯著提升品質檢驗產能。
          </p>
          <ul className="chips reveal" style={{ animationDelay: '.24s' }} aria-label="核心亮點">
            <li>一鍵秒測</li>
            <li>免夾具定位</li>
            <li>同時量測 99 個部位</li>
            <li>無需培訓零門檻</li>
          </ul>
          <div className="cta-row reveal" style={{ animationDelay: '.32s' }}>
            <ContactLink className="btn btn-red">
              預約免費樣品試測
              <ArrowRight aria-hidden="true" />
            </ContactLink>
            <OpenLeadButton className="btn btn-outline">
              <Download aria-hidden="true" />
              下載產品型錄與Q&amp;A
            </OpenLeadButton>
          </div>
        </div>

        <figure className="stage reveal" style={{ animationDelay: '.2s' }}>
          <div className="stage-photo">
            <img
              src="/images/machine-front.png"
              alt="OMQ100C 一鍵式快速影像瞬檢機正面，白色機身印有紅色品牌標誌，量測腔內放置綠色工件"
              fetchPriority="high"
            />
          </div>
          <div className="screen">
            <img
              src="/images/software-real.png"
              alt="3D-QCOS2 量測軟體畫面：左側為齒輪工件影像，中間為齒形輪廓比對圖，右側為量測數據列表"
            />
          </div>
          <div className="readout" role="img" aria-label="量測結果示意：3 項尺寸皆判定 OK，耗時 1.8 秒">
            <div className="readout-head">
              <span>3D-QCOS2 · 批次量測</span>
              <span className="mono">1.8 s</span>
            </div>
            <div className="readout-row"><span>孔徑 Ø A01</span><span className="mono">4.002</span><span className="ok">OK</span></div>
            <div className="readout-row"><span>間距 L B07</span><span className="mono">12.498</span><span className="ok">OK</span></div>
            <div className="readout-row"><span>角度 ∠ C12</span><span className="mono">89.98°</span><span className="ok">OK</span></div>
          </div>
          <figcaption className="stage-bar">
            <span className="live">自動對焦完成</span>
            <span>
              行程 <b className="mono">82×55 mm</b> · 重複性 <b className="mono">±1.5 μm</b>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
