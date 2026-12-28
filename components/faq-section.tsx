import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: '可測量的視野範圍有多大？',
    a: (
      <p>
        可測量的物件大小，取決於測量視野範圍。一鍵式快速影像量測儀 OMQ 系列配備雙遠心大視野光學鏡頭與自動升降平台，可測量的視野範圍，以 OMQ100C 為例，其測量行程為 <b>82 × 55 mm</b>。
      </p>
    ),
  },
  {
    q: '不需要定位測量物件嗎？',
    a: (
      <p>
        不需要，只需將測量工件隨意擺放到有效測量區域內（支援 <b>360° 任意角度放置</b>），輕輕按下一鍵，軟體即可自動辨別匹配工件位置並執行測量，瞬間完成所有二維尺寸測量、判定結果與自動保存數據。每次測量時完全無需設定原點或準備定位夾具，且支援同類型零件多個一次同時測量；若開啟「連續測量」模式，更可無需按鍵立即進行即時測量並判斷 NG / OK。
      </p>
    ),
  },
  {
    q: '測量精度如何？',
    a: (
      <>
        <p>
          OMQ 系列快速影像量測儀包括 OMQ100C、OMQ120C、OMQ100D、OMQ322、OMQ432、OMQ542 六種型號。基於機台類型，可根據不同測量需求選擇對應的測量行程與視野。根據選擇的型號與視野範圍（平台移動或未移動），確定重複精度與測量精度（以下數值單位均為 μm，測試環境溫度為 +23℃ ±1℃，L 為平台移動距離，單位 mm）。
        </p>
        <dl className="faq-spec">
          <div>
            <dt>測量精度</dt>
            <dd className="mono">±(2.5+L/50) μm</dd>
          </div>
          <div>
            <dt>單視野精度</dt>
            <dd className="mono">±3.0 μm</dd>
          </div>
          <div>
            <dt>重複性精度</dt>
            <dd className="mono">±1.5 μm</dd>
          </div>
        </dl>
        <p className="faq-note">以上以 OMQ100C 為例。</p>
      </>
    ),
  },
  {
    q: '能否同時測量多個測量物件？',
    a: (
      <p>
        OMQ 系列（含 OMQ100C 等全系列機型）支援同類零件多個一次測量，亦支援「<b>創建多模板</b>」功能，在同一個測量程序內同時辨識並測量多種不同形狀之工件。具「模板辨別」功能，工件可隨意擺放免夾具，一次辨別並分別完成測量；尺寸數量無限制，一般測量 <b>1 秒內</b>完成。
      </p>
    ),
  },
  {
    q: '測量時間可縮短多少？',
    a: (
      <p>
        若使用一般投影儀進行一次測量需 300 秒，假設 1 天進行 50 次測量（約 4.17 小時／天，以年工作 240 天計），那麼一年共需花費 1000 小時進行測量。但導入 OMQ 系列快速影像量測儀後，每次測量僅需花費數秒（5 秒以下），一年所需的測量時間可縮短至 40 小時左右，總計可大幅節省約 <b>960 小時（高達 96% 以上）</b>的檢測工時！
      </p>
    ),
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title">常見問題 FAQ</h2>
        </div>
        <div className="faq-list">
          {FAQS.map(({ q, a }, i) => (
            <details key={q} className="faq-item" name="omq-faq" open={i === 0}>
              <summary>
                <span className="faq-q mono" aria-hidden="true">Q{i + 1}</span>
                <span className="faq-title">{q}</span>
                <ChevronDown className="faq-chev" aria-hidden="true" />
              </summary>
              <div className="faq-a">{a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
