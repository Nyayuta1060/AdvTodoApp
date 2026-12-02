import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { ads } from './ads'
import type { Ad } from './ads'
import { presentations } from './ad-presentations'
import { ElevatorClose, PackageClose } from './ad-close-controls'
import { Dialog } from './dialog'
import './sponsor.css'

const skipDelay = 3
const escapeLimit = 3
const closeQuestions = [
  { text: 'もう広告を閉じますか？', answer: true },
  { text: '商品ページを開かず、このまま閉じますか？', answer: true },
  { text: 'この広告をもう少し見続けますか？', answer: false },
  { text: 'それでは、広告を閉じてタスクに戻りますか？', answer: true },
]

export function adHref(ad: Ad) {
  return `#ad/${ad.id}`
}

export function AdTicker({ ad }: { ad: Ad }) {
  const [paused, setPaused] = useState(false)
  const headline = `${ad.brand}　◆　${ad.title}`

  return (
    <div className="ticker">
      <div className="wrap">
        <b>PR</b>
        <a className="ticker-link" href={adHref(ad)}>
          <span className="ticker-track" data-paused={paused}>
            <span>{headline}</span><span aria-hidden="true">{headline}</span>
          </span>
        </a>
        <button className="ticker-pause" type="button" aria-label={paused ? '広告の動きを再開' : '広告の動きを一時停止'} onClick={() => setPaused(current => !current)}>
          {paused ? '▶' : 'Ⅱ'}
        </button>
      </div>
    </div>
  )
}

export function AdCard({ ad, billboard = false }: { ad: Ad; billboard?: boolean }) {
  const presentation = presentations[ad.id]

  return (
    <article className={`ad ${ad.color} motion-${ad.motion} format-${presentation.format}${billboard ? ' billboard' : ''}`} style={{ '--print': presentation.color } as CSSProperties}>
      <div className="ad-notation"><span className="ad-label">PR</span><span>{presentation.imprint}</span></div>
      <span className="ad-icon" aria-hidden="true">{ad.icon}</span>
      <span className="ad-brand">{ad.brand}</span>
      <strong>{ad.title}</strong>
      <p>{ad.copy}</p>
      <a className="ad-link" href={adHref(ad)} aria-label={`${ad.brand}の詳しい情報`}>詳しく見る <span aria-hidden="true">↗</span></a>
    </article>
  )
}

function SponsorTicket({ ad }: { ad: Ad }) {
  const [sample, setSample] = useState(-1)
  const revealed = sample >= 0

  return (
    <div className="sponsor-ticket">
      <div className="ticket-edge" aria-hidden="true">★　★　★　★　★</div>
      <button className="ticket-button" type="button" onClick={() => setSample(current => (current + 1) % ad.demo.options.length)}>
        <span aria-hidden="true" className="ticket-pointer">☞</span>
        {revealed ? 'もう一度押す' : ad.demo.label}
        <span aria-hidden="true">↗</span>
      </button>
      <div className="ticket-reveal" role="status">
        {revealed && <p key={sample}>{ad.demo.options[sample][1]}</p>}
      </div>
      {revealed && <a className="ticket-link" href={adHref(ad)}>商品ページでもっと試す ↗</a>}
    </div>
  )
}

function CloseConfirmation({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<{ index: number; retry: boolean } | null>(null)

  if (!step) {
    return <button className="primary wide" type="button" onClick={() => setStep({ index: 0, retry: false })}>広告を閉じて続ける</button>
  }

  const { index, retry } = step
  const question = closeQuestions[index]

  function answer(value: boolean) {
    if (value !== question.answer) {
      setStep({ index: 0, retry: true })
    } else if (index === closeQuestions.length - 1) {
      onClose()
    } else {
      setStep({ index: index + 1, retry: false })
    }
  }

  return (
    <section className="close-confirmation" aria-label="広告を閉じるための確認">
      <div role="status">
        <p className="confirmation-count">確認 {index + 1} / {closeQuestions.length}</p>
        <p className="confirmation-question">{question.text}</p>
        {retry && <p className="confirmation-retry">確認できませんでした。最初からやり直してください。</p>}
      </div>
      <div className="confirmation-buttons">
        <button className="primary" type="button" autoFocus onClick={() => answer(true)}>はい</button>
        <button className="primary confirmation-no" type="button" onClick={() => answer(false)}>いいえ</button>
      </div>
    </section>
  )
}

export function AdPopup({ ad, reason, onClose }: { ad: Ad; reason: string; onClose: () => void }) {
  const [attempts, setAttempts] = useState(0)
  const [seconds, setSeconds] = useState(ad.dismiss === 'countdown' ? skipDelay : 0)
  const stacked = ad.dismiss === 'stack'
  const hasTinyClose = ad.dismiss === 'tiny' || ad.dismiss === 'decoy'
  const currentAd = stacked && attempts > 0 ? ads[(ads.indexOf(ad) + 1) % ads.length] : ad

  useEffect(() => {
    if (seconds === 0) return
    const tick = window.setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => window.clearTimeout(tick)
  }, [seconds])

  return (
    <Dialog onClose={onClose} closeButton={!ad.dismiss}>
      <h2 id="dialog-title">{reason}</h2>
      {ad.dismiss === 'decoy' && <a className="close decoy-close" href={adHref(ad)} aria-label={`${ad.brand}の商品ページを開く`}>×</a>}
      <div className={stacked && attempts === 0 ? 'ad-stack' : undefined}>
        <AdCard ad={currentAd} />
      </div>
      <SponsorTicket key={currentAd.id} ad={currentAd} />
      {ad.dismiss === 'chase' ? (
        <div className={`chase-controls chase-step-${attempts}`}>
          <button className="close chase-close" aria-label="広告を閉じる" autoFocus
            onPointerEnter={event => {
              if (event.pointerType === 'mouse') setAttempts(current => Math.min(current + 1, escapeLimit))
            }}
            onClick={event => {
              if (attempts === escapeLimit || event.detail === 0) onClose()
              else setAttempts(current => Math.min(current + 1, escapeLimit))
            }}
          >×</button>
        </div>
      ) : hasTinyClose ? (
        <div className="tiny-close-strip">
          <button className="tiny-close" type="button" aria-label="広告を閉じる" onClick={onClose}>×</button>
        </div>
      ) : ad.dismiss === 'confirm' ? (
        <CloseConfirmation onClose={onClose} />
      ) : ad.dismiss === 'package' ? (
        <PackageClose onClose={onClose} />
      ) : ad.dismiss === 'elevator' ? (
        <ElevatorClose onClose={onClose} />
      ) : (
        <div className="popup-actions">
          {ad.dismiss === 'countdown' && (
            <>
              <progress className="ad-progress" value={skipDelay - seconds} max={skipDelay} aria-label="スキップまでの進捗" />
              <p role="status" className="sr-only">{seconds === 0 ? '広告を閉じられます' : '広告を閉じられるまでお待ちください'}</p>
            </>
          )}
          <button className="primary wide" disabled={seconds > 0} onClick={() => {
            if (stacked && attempts === 0) setAttempts(1)
            else onClose()
          }}>
            {seconds > 0 ? `スキップまで ${seconds} 秒`
              : stacked && attempts === 0 ? '手前の広告を閉じる（残り2枚）'
              : '広告を閉じて続ける'}
          </button>
        </div>
      )}
    </Dialog>
  )
}

export function AdDetail({ ad }: { ad: Ad }) {
  const presentation = presentations[ad.id]
  const heading = useRef<HTMLHeadingElement>(null)
  const aboutHeading = useRef<HTMLHeadingElement>(null)
  const demoHeading = useRef<HTMLHeadingElement>(null)
  const [choice, setChoice] = useState<number | null>(null)
  const [issued, setIssued] = useState(false)
  const selected = choice === null ? undefined : ad.demo.options[choice]

  useEffect(() => {
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [])

  function selectDemo(index: number) {
    if (choice !== index) setIssued(false)
    setChoice(index)
  }

  return (
    <div className={`sponsor-site theme-${ad.color} format-${presentation.format}`} style={{ '--print': presentation.color } as CSSProperties}>
      <header className="sponsor-header">
        <div className="wrap sponsor-bar">
          <div className="sponsor-wordmark"><span aria-hidden="true">{ad.icon}</span><strong>{ad.brand}</strong></div>
          <nav className="sponsor-nav" aria-label="商品ページ内メニュー">
            <button type="button" onClick={() => aboutHeading.current?.focus()}>商品概要</button>
            <button type="button" onClick={() => demoHeading.current?.focus()}>デモ ↓</button>
          </nav>
        </div>
      </header>
      <main className="ad-page">
        <section className="sponsor-hero" aria-labelledby="sponsor-heading">
          <div className="wrap sponsor-hero-inner">
            <div className="sponsor-pitch">
              <h1 id="sponsor-heading" ref={heading} tabIndex={-1}>{ad.title}</h1>
              <p className="ad-page-copy">{ad.copy}</p>
              <button className="sponsor-cta ad-hero-cta" type="button" onClick={() => demoHeading.current?.focus()}>実際に試す <span aria-hidden="true">↓</span></button>
            </div>
            <figure className={`sponsor-art motion-${ad.motion}`}>
              <span className="poster-imprint">{presentation.imprint}</span>
              <span className="ad-hero-icon" aria-hidden="true">{ad.icon}</span>
              <strong className="poster-display">{presentation.display}</strong>
              {presentation.format === 'kiosk' && (
                <div className="kiosk-keys" role="group" aria-label={ad.demo.label}>
                  {ad.demo.options.map(([label], index) => (
                    <button key={label} type="button" aria-pressed={choice === index} onClick={() => {
                      selectDemo(index)
                      demoHeading.current?.focus()
                    }}>{label}</button>
                  ))}
                </div>
              )}
              <figcaption>{presentation.caption}</figcaption>
            </figure>
          </div>
        </section>
        <div className="wrap sponsor-content">
          <section className="ad-description" aria-labelledby="ad-overview">
            <div>
              <h2 id="ad-overview" ref={aboutHeading} tabIndex={-1}>{ad.brand}について</h2>
              <p>{ad.detail}</p>
            </div>
            <dl>
              {ad.facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </section>
          <section className="product-demo" aria-labelledby="product-demo-heading">
            <div className="demo-intro">
              <h2 id="product-demo-heading" ref={demoHeading} tabIndex={-1}>{ad.demo.label}</h2>
              <p>{ad.demo.intro}</p>
            </div>
            <div className="demo-options" role="group" aria-label="試す内容を選ぶ">
              {ad.demo.options.map(([label], index) => (
                <button key={label} type="button" aria-pressed={choice === index} onClick={() => selectDemo(index)}>
                  {label} <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <div className="demo-output" role="status">
              {!selected ? '上から試したい項目を選んでください。' : (
                <p key={choice}><span className="demo-icon" aria-hidden="true">{ad.icon}</span>{selected[1]}</p>
              )}
            </div>
            {selected && (
              <div className="demo-record">
                <button type="button" className="record-button" onClick={() => {
                  if (!issued) setIssued(true)
                }} aria-disabled={issued}>試用控えを発行</button>
                <div role="status">
                  {issued && (
                    <div className="record-sheet">
                      <strong>{ad.brand} / 試用控え</strong>
                      <p>{selected[0]}</p>
                      <span>受付番号 {ad.id.toUpperCase()}-{(choice ?? 0) + 1}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>
          <div className="sponsor-extras">
            <section className="product-guide" aria-labelledby="product-guide-title">
              <h2 id="product-guide-title">{presentation.guideTitle}</h2>
              <p>{presentation.guide}</p>
            </section>
            <section className="product-faq" aria-labelledby="product-faq-title">
              <h2 id="product-faq-title">よくある質問</h2>
              <details>
                <summary>{presentation.question}</summary>
                <p>{presentation.answer}</p>
              </details>
            </section>
          </div>
          {presentation.review && (
            <figure className="product-review">
              <blockquote>「{presentation.review[0]}」</blockquote>
              <figcaption>{presentation.review[1]}</figcaption>
            </figure>
          )}
        </div>
      </main>
      <footer className="wrap sponsor-footer"><strong>{ad.brand}</strong><span>この広告はフィクションです</span></footer>
    </div>
  )
}
