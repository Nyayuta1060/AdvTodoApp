import { useState } from 'react'

const packingLayers = [
  { icon: '▰', label: '梱包テープをはがす', hint: '閉じるボタンは箱の内側です。' },
  { icon: '▧', label: '緩衝材を取り出す', hint: '箱が開きました。中の緩衝材を取り出してください。' },
  { icon: '×', label: '広告を閉じて続ける', hint: '閉じるボタンが見つかりました。' },
]

export function PackageClose({ onClose }: { onClose: () => void }) {
  const [layer, setLayer] = useState(0)
  const current = packingLayers[layer]

  return (
    <section className="package-close" aria-label="梱包された広告の閉じ方" data-layer={layer}>
      <p role="status">{current.hint}</p>
      <button type="button" onClick={() => {
        if (layer === packingLayers.length - 1) onClose()
        else setLayer(layer + 1)
      }}>
        <span key={layer} className="package-close-icon" aria-hidden="true">{current.icon}</span>
        {current.label}
      </button>
    </section>
  )
}

const floors = [
  { code: '03', name: '軌道', message: '軌道階です。お忘れ物は地球を一周します。' },
  { code: '02', name: '成層圏', message: '成層圏です。降車口はまだ先です。' },
  { code: '01', name: '雲', message: '雲の階です。ドアの外は真っ白です。' },
  { code: 'G', name: '地上', message: '地上に到着しました。降車できます。' },
]

export function ElevatorClose({ onClose }: { onClose: () => void }) {
  const [floorIndex, setFloorIndex] = useState(0)
  const floor = floors[floorIndex]

  return (
    <section className="elevator-close" aria-label="広告のエレベーター操作盤">
      <div className="elevator-display" role="status">
        <strong>{floor.code}</strong>
        <span>{floor.message}</span>
      </div>
      <div className="elevator-buttons" role="group" aria-label="停車階を選ぶ">
        {floors.map(({ code, name }, index) => (
          <button key={code} type="button" aria-pressed={floorIndex === index} aria-label={`${code}・${name}`} onClick={() => setFloorIndex(index)}>{code}</button>
        ))}
      </div>
      <button className="elevator-exit" type="button" disabled={floor.code !== 'G'} onClick={onClose}>降車して広告を閉じる</button>
    </section>
  )
}
