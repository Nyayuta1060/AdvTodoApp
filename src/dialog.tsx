import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

type DialogProps = {
  children: ReactNode
  onClose: () => void
  closeButton?: boolean
}

export function Dialog({ children, onClose, closeButton = true }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog ref={ref} onCancel={onClose} aria-labelledby="dialog-title">
      {closeButton && <button className="close" onClick={onClose} aria-label="閉じる" autoFocus>×</button>}
      {children}
    </dialog>
  )
}
