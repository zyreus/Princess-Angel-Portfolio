import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Building2, CalendarDays, Download, Maximize2, X } from 'lucide-react'
import ImageLightbox from '../shared/ImageLightbox'

function CertificateModal({ certificate, gallery = [], onClose }) {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const modalRoot = typeof document !== 'undefined' ? document.body : null

  const lightboxImages = useMemo(() => {
    if (gallery.length > 0) {
      return gallery.map((item) => ({
        src: item.image || item.src,
        label: item.title || item.label || '',
        alt: `${item.title || item.label || 'Certificate'} certificate`,
      }))
    }
    if (certificate?.image) {
      return [{
        src: certificate.image,
        label: certificate.title,
        alt: `${certificate.title} certificate`,
      }]
    }
    return []
  }, [certificate, gallery])

  useEffect(() => {
    if (!certificate) {
      setLightboxOpen(false)
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !lightboxOpen) onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [certificate, onClose, lightboxOpen])

  const openLightbox = (event) => {
    event?.preventDefault?.()
    event?.stopPropagation?.()
    if (!certificate || !lightboxImages.length) return

    const index = gallery.length
      ? Math.max(0, gallery.findIndex((item) => item.id === certificate.id || item.image === certificate.image))
      : 0

    setLightboxIndex(index === -1 ? 0 : index)
    setLightboxOpen(true)
  }

  if (!modalRoot) return null

  return (
    <>
      {createPortal(
        <AnimatePresence>
          {certificate ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-lilac-950/55 p-3 backdrop-blur-sm sm:p-5"
              onClick={() => !lightboxOpen && onClose()}
              role="presentation"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={certificate.title}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex max-h-[min(92vh,820px)] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-lilac-200/70 bg-white shadow-[0_20px_60px_rgba(61,35,112,0.22)]"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-lilac-200/70 bg-white/95 text-lilac-700 shadow-sm transition hover:bg-lilac-50"
                  aria-label="Close certificate details"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>

                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                  <div className="border-b border-lilac-100 bg-lilac-50/80 px-4 py-3 sm:px-5">
                    <button
                      type="button"
                      onClick={openLightbox}
                      className="group/preview relative mx-auto flex max-h-[38vh] w-full items-center justify-center overflow-hidden rounded-xl border border-lilac-200/50 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-lilac-400"
                      aria-label="Open certificate in fullscreen viewer"
                    >
                      <img
                        src={certificate.image}
                        alt={`${certificate.title} certificate`}
                        className="max-h-[38vh] w-full object-contain object-center p-2"
                      />
                      <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-lilac-200/80 bg-white/90 px-2 py-1 text-[10px] font-semibold text-lilac-700 opacity-90 shadow-sm transition group-hover/preview:bg-lilac-50">
                        <Maximize2 className="h-3 w-3" aria-hidden />
                        Fullscreen
                      </span>
                    </button>
                  </div>

                  <div className="space-y-3.5 p-4 sm:p-5">
                    <div className="pr-8">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-lilac-600">
                        {certificate.category}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-gradient sm:text-2xl">
                        {certificate.title}
                      </h3>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2">
                      <p className="flex items-center gap-2 rounded-xl border border-lilac-100 bg-lilac-50/60 px-3 py-2 text-sm text-lilac-800">
                        <Building2 className="h-4 w-4 shrink-0 text-lilac-500" aria-hidden />
                        <span className="min-w-0 truncate">{certificate.issuer}</span>
                      </p>
                      {certificate.date ? (
                        <p className="flex items-center gap-2 rounded-xl border border-lilac-100 bg-lilac-50/60 px-3 py-2 text-sm text-lilac-800">
                          <CalendarDays className="h-4 w-4 shrink-0 text-lilac-500" aria-hidden />
                          {certificate.date}
                        </p>
                      ) : null}
                    </div>

                    {certificate.description ? (
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac-600">Overview</p>
                        <p className="mt-1 text-sm leading-6 text-lilac-900/70">{certificate.description}</p>
                      </div>
                    ) : null}

                    {certificate.details?.length ? (
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac-600">Details</p>
                        <ul className="mt-1.5 space-y-1.5">
                          {certificate.details.map((detail) => (
                            <li key={`${certificate.id}-${detail}`} className="flex gap-2 text-sm leading-6 text-lilac-900/70">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac-500" aria-hidden />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {certificate.skills?.length ? (
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac-600">Skills</p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {certificate.skills.map((skill) => (
                            <span
                              key={`${certificate.id}-modal-${skill}`}
                              className="rounded-md border border-lilac-200/70 bg-lilac-50 px-2 py-0.5 text-[11px] font-medium text-lilac-700"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <a href={certificate.image} download className="btn-secondary inline-flex">
                      <Download className="h-4 w-4" aria-hidden />
                      Download Certificate
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>,
        modalRoot,
      )}

      <ImageLightbox
        open={lightboxOpen}
        images={lightboxImages}
        startIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  )
}

export default CertificateModal
