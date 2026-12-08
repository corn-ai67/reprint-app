import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { cx } from '../lib/format'

/**
 * In-device bottom sheet. Rendered inside the phone screen (absolute), so it
 * stays clipped to the device rather than escaping to the page top layer.
 */
export default function Sheet({ open, onClose, title, subtitle, children, full = false, dismissible = true, className, id }) {
  const [mounted, setMounted] = useState(open)
  const [visible, setVisible] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    if (open) {
      setMounted(true)
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))
      return () => cancelAnimationFrame(r)
    }
    setVisible(false)
    const t = setTimeout(() => setMounted(false), 380)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && dismissible && onClose?.()
    window.addEventListener('keydown', onKey)
    panelRef.current?.focus({ preventScroll: true })
    return () => window.removeEventListener('keydown', onKey)
  }, [open, dismissible, onClose])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 z-[80]" role="dialog" aria-modal="true" aria-label={title} id={id}>
      <div
        onClick={() => dismissible && onClose?.()}
        className={cx('absolute inset-0 bg-black/60 backdrop-blur-[3px] transition-opacity duration-300', visible ? 'opacity-100' : 'opacity-0')}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={cx(
          'absolute inset-x-0 bottom-0 flex flex-col overflow-hidden rounded-t-[32px] border-t border-white/10 bg-ink-900 shadow-[0_-20px_60px_rgba(0,0,0,0.6)] outline-none transition-[translate] duration-[420ms] ease-ios',
          full ? 'top-[50px]' : 'max-h-[88%]',
          visible ? 'translate-y-0' : 'translate-y-full',
          className,
        )}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-eco/[0.07] to-transparent" />
        <div className="relative mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-white/20" />
        {(title || dismissible) && (
          <div className="relative flex shrink-0 items-start justify-between gap-3 px-5 pb-2 pt-3">
            <div>
              {title && <h3 className="font-display text-[19px] font-semibold tracking-tight text-white">{title}</h3>}
              {subtitle && <p className="mt-0.5 text-[12.5px] text-mist-400">{subtitle}</p>}
            </div>
            {dismissible && (
              <button
                onClick={onClose}
                aria-label="Close"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-white/[0.07] text-mist-300 transition hover:bg-white/15 hover:text-white"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        )}
        <div className="no-scrollbar relative flex-1 overflow-y-auto overscroll-contain px-5 pb-10">{children}</div>
      </div>
    </div>
  )
}
