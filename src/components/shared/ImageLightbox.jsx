import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Minus, Plus, X } from 'lucide-react'

const MIN_ZOOM = 1
const MAX_ZOOM = 4
const ZOOM_STEP = 0.35

function normalizeImages(images) {
  return (images || [])
    .map((item) => {
      if (!item) return null
      if (typeof item === 'string') return { src: item, alt: 'Fullscreen image', label: '' }
      if (!item.src) return null
      return {
        src: item.src,
        alt: item.alt || item.label || 'Fullscreen image',
        label: item.label || '',
      }
    })
    .filter(Boolean)
}

function ImageLightbox({
  open,
  images = [],
  startIndex = 0,
  onClose,
  onIndexChange,
}) {
  const items = normalizeImages(images)
  const [index, setIndex] = useState(startIndex)
  const [zoom, setZoom] = useState(MIN_ZOOM)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const panStart = useRef({ x: 0, y: 0, ox: 0, oy: 0 })
  const stageRef = useRef(null)
  const modalRoot = typeof document !== 'undefined' ? document.body : null

  const count = items.length
  const safeIndex = count ? ((index % count) + count) % count : 0
  const current = count ? items[safeIndex] : null
  const canNavigate = count > 1
  const isZoomed = zoom > MIN_ZOOM + 0.01

  const resetView = useCallback(() => {
    setZoom(MIN_ZOOM)
    setOffset({ x: 0, y: 0 })
    setIsPanning(false)
  }, [])

  const goTo = useCallback(
    (nextIndex) => {
      if (!count) return
      const normalized = ((nextIndex % count) + count) % count
      setIndex(normalized)
      resetView()
      onIndexChange?.(normalized)
    },
    [count, onIndexChange, resetView],
  )

  const goPrev = useCallback(() => {
    if (!canNavigate) return
    goTo(safeIndex - 1)
  }, [canNavigate, goTo, safeIndex])

  const goNext = useCallback(() => {
    if (!canNavigate) return
    goTo(safeIndex + 1)
  }, [canNavigate, goTo, safeIndex])

  const zoomBy = useCallback((delta) => {
    setZoom((prev) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prev + delta).toFixed(2))))
      if (next <= MIN_ZOOM) setOffset({ x: 0, y: 0 })
      return next
    })
  }, [])

  useEffect(() => {
    if (!open) return
    setIndex(Math.min(Math.max(startIndex, 0), Math.max(count - 1, 0)))
    resetView()
  }, [open, startIndex, count, resetView])

  useEffect(() => {
    if (!open) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose?.()
        return
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
        return
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
        return
      }
      if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        zoomBy(ZOOM_STEP)
        return
      }
      if (event.key === '-' || event.key === '_') {
        event.preventDefault()
        zoomBy(-ZOOM_STEP)
        return
      }
      if (event.key === '0') {
        event.preventDefault()
        resetView()
      }
    }

    window.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown, true)
    }
  }, [open, onClose, goPrev, goNext, zoomBy, resetView])

  const onPointerDown = (event) => {
    if (!isZoomed) return
    event.preventDefault()
    event.currentTarget.setPointerCapture?.(event.pointerId)
    setIsPanning(true)
    panStart.current = {
      x: event.clientX,
      y: event.clientY,
      ox: offset.x,
      oy: offset.y,
    }
  }

  const onPointerMove = (event) => {
    if (!isPanning) return
    setOffset({
      x: panStart.current.ox + (event.clientX - panStart.current.x),
      y: panStart.current.oy + (event.clientY - panStart.current.y),
    })
  }

  const onPointerUp = (event) => {
    if (!isPanning) return
    event.currentTarget.releasePointerCapture?.(event.pointerId)
    setIsPanning(false)
  }

  const onWheel = (event) => {
    if (!open) return
    event.preventDefault()
    if (event.deltaY < 0) zoomBy(ZOOM_STEP * 0.6)
    else zoomBy(-ZOOM_STEP * 0.6)
  }

  if (!modalRoot || !open || !current) return null

  const controlBtn =
    'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#2A2435]/88 text-white shadow-lg backdrop-blur-md transition hover:border-[#A987D1]/70 hover:bg-[#7546A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A987D1]'

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="image-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[10050] flex flex-col bg-[#120e18]/96"
          role="dialog"
          aria-modal="true"
          aria-label={current.label || current.alt || 'Image viewer'}
        >
          {/* Top bar */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 sm:p-4">
            <div className="pointer-events-auto min-w-0 rounded-full border border-white/10 bg-[#2A2435]/75 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md sm:text-sm">
              {canNavigate ? (
                <span>
                  {safeIndex + 1} / {count}
                  {current.label ? <span className="text-white/55"> · {current.label}</span> : null}
                </span>
              ) : current.label ? (
                <span className="truncate">{current.label}</span>
              ) : (
                <span>Fullscreen preview</span>
              )}
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button type="button" className={controlBtn} onClick={() => zoomBy(-ZOOM_STEP)} aria-label="Zoom out">
                <Minus className="h-4 w-4" aria-hidden />
              </button>
              <button type="button" className={controlBtn} onClick={resetView} aria-label="Reset zoom">
                <Maximize2 className="h-4 w-4" aria-hidden />
              </button>
              <button type="button" className={controlBtn} onClick={() => zoomBy(ZOOM_STEP)} aria-label="Zoom in">
                <Plus className="h-4 w-4" aria-hidden />
              </button>
              <button
                type="button"
                className={`${controlBtn} border-[#A987D1]/40 bg-[#7546A6]`}
                onClick={onClose}
                aria-label="Close image viewer"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div
            ref={stageRef}
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 pb-4 pt-16 sm:px-12 sm:pb-6 sm:pt-20"
            onClick={(event) => {
              if (event.target === event.currentTarget && !isZoomed) onClose?.()
            }}
            onWheel={onWheel}
          >
            {canNavigate ? (
              <>
                <button
                  type="button"
                  className={`${controlBtn} absolute left-2 top-1/2 z-20 -translate-y-1/2 sm:left-4`}
                  onClick={(event) => {
                    event.stopPropagation()
                    goPrev()
                  }}
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  className={`${controlBtn} absolute right-2 top-1/2 z-20 -translate-y-1/2 sm:right-4`}
                  onClick={(event) => {
                    event.stopPropagation()
                    goNext()
                  }}
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </>
            ) : null}

            <motion.div
              key={current.src}
              initial={{ opacity: 0.65, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18 }}
              className="relative flex h-full w-full max-w-[min(96vw,1400px)] items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={current.src}
                alt={current.alt}
                draggable={false}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onDoubleClick={() => {
                  if (isZoomed) resetView()
                  else zoomBy(ZOOM_STEP * 2)
                }}
                className={`max-h-[min(82vh,900px)] max-w-full select-none object-contain transition-shadow duration-200 ${
                  isZoomed ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'
                }`}
                style={{
                  transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
                  transformOrigin: 'center center',
                  touchAction: isZoomed ? 'none' : 'manipulation',
                }}
              />
            </motion.div>
          </div>

          <p className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/10 bg-[#2A2435]/7 px-3 py-1 text-[11px] text-white/70 backdrop-blur-md sm:bottom-4">
            Scroll or +/- to zoom · Esc to close
            {canNavigate ? ' · ← → to navigate' : ''}
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    modalRoot,
  )
}

export default ImageLightbox
