import { Clock, Zap } from 'lucide-react'

const ROWS = [
  { key: 'legacy', label: '傳統投影儀測量', perRun: '300 秒', yearly: '1,000', approx: false, width: '100%', Icon: Clock },
  { key: 'omq', label: 'OMQ100C 一鍵瞬檢', perRun: '5 秒以下', yearly: '40', approx: true, width: '4%', Icon: Zap },
]

export function SavingsBanner() {
  return (
    <section className="savings-wrap" aria-labelledby="savings-title">
      <div className="wrap">
        <div className="savings">
          <div className="savings-head">
            <span className="eyebrow">Time Savings</span>
            <h2 id="savings-title">檢測工時節省效益對比</h2>
            <p>以每日測量 50 次、年工作 240 天計算</p>
          </div>

          <div className="savings-body">
            <ul className="savings-bars">
              {ROWS.map(({ key, label, perRun, yearly, approx, width, Icon }) => (
                <li key={key} className={`savings-row is-${key}`}>
                  <div className="savings-row-top">
                    <span className="savings-label">
                      <Icon aria-hidden="true" />
                      {label}
                    </span>
                    <span className="savings-meta">
                      單次 <b>{perRun}</b>
                    </span>
                  </div>
                  <div className="savings-track" aria-hidden="true">
                    <span className="savings-fill" style={{ width }} />
                  </div>
                  <div className="savings-year">
                    年耗時{approx && ' 約'} <b className="mono">{yearly}</b> 小時
                  </div>
                </li>
              ))}
            </ul>

            <div className="savings-result">
              <span className="savings-result-label">每年大幅節省約</span>
              <span className="savings-result-num">
                <span className="mono">960</span>
                <small>小時</small>
              </span>
              <span className="savings-result-pct">
                高達 <b>96%</b> 以上檢測工時
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
