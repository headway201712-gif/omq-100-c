'use client'

import { useRef } from 'react'
import { X } from 'lucide-react'
import { ContactLink } from '@/components/action-buttons'
import { useSiteInteractions } from '@/components/site-interactions'

const SPECS: { label: string; value: React.ReactNode; mono?: boolean }[] = [
  { label: '型號', value: 'OMQ100C', mono: true },
  { label: '外形尺寸（mm）', value: '260 × 450 × 660', mono: true },
  { label: '重量（KG）', value: '28', mono: true },
  { label: '承重（KG）', value: '5', mono: true },
  { label: '測量行程（mm）', value: '82 × 55', mono: true },
  { label: 'Z 軸移動方式', value: '自動' },
  { label: '光學鏡頭', value: '雙遠心光學鏡頭' },
  { label: '圖像傳感器（像素）', value: '2000 萬' },
  { label: '測量精度（μm）', value: '± (2.5 + L/50)', mono: true },
  { label: '重複性', value: '±1.5', mono: true },
  { label: '光源', value: '256 級程控光源' },
  { label: '輪廓光', value: '遠心平行光' },
  { label: '表面光', value: 'LED 環形光' },
  { label: '圖像處理', value: 'IVT 先進圖像分析方法，256 灰度等級，20:1 亞像素處理技術' },
  { label: '軟體', value: '3D-QCOS2' },
  { label: '最小顯示單位（μm）', value: '0.00001', mono: true },
  { label: 'Z 軸移動範圍（mm）', value: '45', mono: true },
  { label: 'Z 軸工作距離（mm）', value: '145', mono: true },
  {
    label: '使用環境',
    value: (
      <>
        電源：220V / 50Hz<br />
        振動：{'< 0.002 mm/s，< 15Hz'}<br />
        溫度：22℃ ± 5℃<br />
        濕度：20% ~ 80%
      </>
    ),
  },
]

export function SpecsToggle() {
  const { specsOpen, setSpecsOpen } = useSiteInteractions()
  return (
    <button
      className="btn btn-navy btn-sm"
      type="button"
      id="specs-toggle"
      aria-expanded={specsOpen}
      aria-controls="specs"
      onClick={() => {
        const next = !specsOpen
        setSpecsOpen(next)
        if (next) requestAnimationFrame(() => document.getElementById('specs')?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
      }}
    >
      {specsOpen ? '收合配置清單' : '查看詳細配置清單'}
    </button>
  )
}

export function SpecsPanel() {
  const { specsOpen, setSpecsOpen } = useSiteInteractions()
  const ref = useRef<HTMLDivElement>(null)
  if (!specsOpen) return <div id="specs" hidden />

  return (
    <div className="specs" id="specs" ref={ref} role="region" aria-labelledby="specs-title">
      <div className="specs-head">
        <h3 id="specs-title">OMQ100C 主要配置清單</h3>
        <button
          className="icon-btn"
          type="button"
          aria-label="收合配置清單"
          onClick={() => {
            setSpecsOpen(false)
            document.getElementById('specs-toggle')?.focus()
          }}
        >
          <X aria-hidden="true" />
        </button>
      </div>
      <table>
        <tbody>
          {SPECS.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className={row.mono ? 'mono' : undefined}>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="specs-foot">
        <span>需要完整規格書或客製化配置？歡迎與應用工程師諮詢。</span>
        <ContactLink className="btn btn-red btn-sm">聯絡諮詢</ContactLink>
      </div>
    </div>
  )
}
