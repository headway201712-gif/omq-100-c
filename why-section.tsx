const INDUSTRIES = ['機械五金', '精密衝壓', '電子連接器', '注塑模具', '橡膠密封圈']
const HASHTAGS = ['#漢德威自動化', '#一鍵瞬檢機', '#光學影像量測', '#品保升級', '#零人為誤差']
const COMPARISON = [
  ['工件定位', '需治具、反覆校正', '任意擺放、免治具'],
  ['對焦時間', '人工手動調整', '2 秒內自動聚焦'],
  ['量測部位', '逐點逐項量測', '同時 99 個部位'],
  ['段差工件', '易失焦、誤判', '高景深清晰成像'],
  ['操作人員', '依賴資深經驗', '無需培訓零門檻'],
  ['數據報表', '人工抄錄整理', '一鍵自動輸出'],
]

export function WhySection() {
  return (
    <section id="why" className="section why" aria-labelledby="why-title">
      <div className="wrap">
        <div>
          <span className="eyebrow">Why OMQ100C</span>
          <h2 id="why-title">告別傳統量測耗時與人為誤差，讓品檢進入一鍵秒測時代</h2>
          <div className="industries" aria-label="適用產業">
            {INDUSTRIES.map((item) => <span key={item}>{item}</span>)}
          </div>
          <p className="body">
            針對上述產業的品檢痛點，OMQ100C 搭載 <b>2000 萬高清晰相機</b>與<b>雙遠心光學鏡頭（測量行程 82×55 mm）</b>
            。具備高景深與近乎零畸變特性，即使工件有高低段差，成像依然清晰無比；搭配 <b>3D-QCOS2 智慧軟體</b>
            與自動對焦系統，無需治具定位、不挑操作人員，一鍵按下即可完成批量檢測與數據報表輸出，大幅節省人力與時間成本。
          </p>
          <div className="hashtags" aria-label="標籤">
            {HASHTAGS.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        </div>
        <div className="compare" role="table" aria-label="傳統量測與 OMQ100C 比較">
          <div className="compare-row" role="row">
            <div role="columnheader">比較項目</div>
            <div role="columnheader">傳統量測</div>
            <div role="columnheader">OMQ100C</div>
          </div>
          {COMPARISON.map(([label, legacy, omq]) => (
            <div className="compare-row" role="row" key={label}>
              <div role="rowheader">{label}</div>
              <div role="cell">{legacy}</div>
              <div role="cell">{omq}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
