import { ClipboardCheck, Package, Play, Search } from 'lucide-react'
import { ContactLink, OpenLeadButton } from '@/components/action-buttons'
import { SpecsPanel, SpecsToggle } from '@/components/specs-panel'

const VIDEO_URL = 'https://reurl.cc/poxMee'

export function ResourcesSection() {
  return (
    <section id="resources" className="section resources" aria-labelledby="res-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Resources &amp; Proof</span>
          <h2 id="res-title">產品資源與實證專區</h2>
        </div>
        <div className="res-grid">
          <article className="card">
            <div className="card-preview" aria-hidden="true">
              <div className="doc">
                <b>OMQ100C</b>
                <b>Q&amp;A 手冊</b>
                <i className="r" />
                <i />
                <i />
                <i style={{ width: '70%' }} />
                <i />
                <i style={{ width: '55%' }} />
              </div>
            </div>
            <div>
              <span className="card-tag">【技術指南】</span>
              <h3>OMQ100C 常見問題 Q&amp;A 手冊下載</h3>
            </div>
            <p>完整收錄機台操作、段差測量原理、保養維護與導入評估 FAQ，協助品保與採購團隊快速掌握設備效益。</p>
            <OpenLeadButton className="btn btn-navy btn-sm">免費索取 Q&amp;A 手冊</OpenLeadButton>
          </article>

          <article className="card">
            <a className="card-preview" href={VIDEO_URL} target="_blank" rel="noopener noreferrer" aria-label="在官方 YouTube 頻道觀看實測影片（另開新視窗）">
              <img src="/images/video.png" alt="" loading="lazy" />
              <span className="play" aria-hidden="true">
                <Play />
              </span>
            </a>
            <div>
              <span className="card-tag">【實測直擊】</span>
              <h3>客戶工件一鍵秒測實況影片</h3>
            </div>
            <p>眼見為憑！觀看多款精密五金與電子零件隨意擺放、2 秒內自動對焦並同時完成數十個尺寸判讀（OK/NG）的真實測試紀錄。</p>
            <a className="btn btn-navy btn-sm" href={VIDEO_URL} target="_blank" rel="noopener noreferrer">
              觀看實測影片<span className="sr-only">（另開新視窗）</span>
            </a>
          </article>

          <article className="card">
            <div className="card-preview" aria-hidden="true">
              <div className="specline">
                <span><b>±1.5<em>μm</em></b>重複性</span>
                <span><b>82×55</b>行程 mm</span>
                <span><b>20<em>MP</em></b>相機</span>
                <span><b>45</b>Z 軸 mm</span>
              </div>
            </div>
            <div>
              <span className="card-tag">【硬核規格】</span>
              <h3>雙遠心光學與 ±1.5 μm 高重複性配置</h3>
            </div>
            <p>配備雙遠心光學鏡頭、2000 萬像素圖像傳感器、遠心平行輪廓光與 LED 環形表面光，測量精度 ±(2.5+L/50) μm、重複性 ±1.5 μm，測量行程 82×55 mm，Z 軸自動移動 45 mm。</p>
            <SpecsToggle />
          </article>

          <article className="card">
            <div className="card-preview" aria-hidden="true">
              <div className="sample">
                <div className="sample-step"><i><Package /></i>寄送樣品</div>
                <span className="sample-arrow" />
                <div className="sample-step"><i><Search /></i>實機測試</div>
                <span className="sample-arrow" />
                <div className="sample-step"><i><ClipboardCheck /></i>檢測報告</div>
              </div>
            </div>
            <div>
              <span className="card-tag">【專屬服務】</span>
              <h3>免費寄樣試測 ‧ 出具專業檢測報告</h3>
            </div>
            <p>不確定您的工件是否適用？歡迎寄送實際樣品至漢德威，由專業應用工程師為您實機測試並提供完整量測數據報告，評估零風險。</p>
            <ContactLink className="btn btn-red btn-sm">立即申請免費試測</ContactLink>
          </article>
        </div>

        <SpecsPanel />
      </div>
    </section>
  )
}
