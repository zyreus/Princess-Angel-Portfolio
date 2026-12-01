import { useEffect, useId, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowRight, Code2, ExternalLink, Link as LinkIcon, Maximize2, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import ImageLightbox from './shared/ImageLightbox'

function formatCategoryLabel(category) {
  if (!category) return 'Featured Project'
  if (category === 'Pictures') return 'Multimedia Project'
  return category
}

function ProjectCard({
  title,
  role,
  description,
  stack = [],
  category,
  image,
  stats = [],
  liveUrl,
  liveLabel = 'Live Preview',
  githubUrl,
  reviewLinks = [],
  gallery = [],
}) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const titleId = useId()
  const hasLiveUrl = liveUrl && liveUrl !== '#'
  const hasGallery = gallery.length > 0
  const categoryLabel = formatCategoryLabel(category)
  const modalRoot = typeof document !== 'undefined' ? document.body : null
  const activeGalleryItem = hasGallery ? gallery[activeGalleryIndex] : null
  const previewImage = activeGalleryItem?.src || image

  const lightboxImages = useMemo(() => {
    if (hasGallery) {
      return gallery.map((item) => ({
        src: item.src,
        label: item.label,
        alt: item.label || `${title} screenshot`,
      }))
    }
    if (image) {
      return [{ src: image, label: title, alt: `${title} preview` }]
    }
    return []
  }, [gallery, hasGallery, image, title])

  const projectLinks = [
    ...(hasLiveUrl ? [{ href: liveUrl, icon: ExternalLink, label: liveLabel || 'Live Preview' }] : []),
    ...(githubUrl ? [{ href: githubUrl, icon: Code2, label: 'GitHub Repository' }] : []),
    ...reviewLinks.map((link) => ({
      href: link.url,
      icon: LinkIcon,
      label: link.label,
    })),
  ]

  useEffect(() => {
    if (!isModalOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !lightboxOpen) setIsModalOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isModalOpen, lightboxOpen])

  useEffect(() => {
    if (!isModalOpen) setActiveGalleryIndex(0)
  }, [isModalOpen])

  const openModal = (event) => {
    event?.stopPropagation?.()
    setIsModalOpen(true)
  }

  const openLightbox = (event, index = 0) => {
    event?.preventDefault?.()
    event?.stopPropagation?.()
    if (!lightboxImages.length) return
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <>
      <article
        role="button"
        tabIndex={0}
        onClick={openModal}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            openModal(event)
          }
        }}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-lilac-200/60 bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-lilac-300/70 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-lilac-300"
        aria-label={`View details for ${title}`}
      >
        <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-lilac-50">
          {image ? (
            <button
              type="button"
              onClick={(event) => {
                const coverIndex = hasGallery
                  ? Math.max(0, gallery.findIndex((item) => item.src === image))
                  : 0
                openLightbox(event, coverIndex)
              }}
              className="relative block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lilac-400"
              aria-label={`Open fullscreen preview of ${title}`}
            >
              <img
                src={image}
                alt={`${title} preview`}
                loading="lazy"
                className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.02]"
              />
              <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-white/40 bg-[#4C267F]/75 px-2 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Maximize2 className="h-3 w-3" aria-hidden />
                Fullscreen
              </span>
            </button>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-4 sm:p-[1.15rem]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lilac-600">
            {categoryLabel}
          </p>
          <h3 className="line-clamp-2 min-h-[2.6rem] font-display text-[1.15rem] font-semibold leading-snug text-lilac-900 sm:text-[1.2rem]">
            {title}
          </h3>
          <p className="line-clamp-2 text-[13px] leading-5 text-lilac-900/65">
            {description}
          </p>

          {stack.length > 0 ? (
            <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
              {stack.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-lilac-200/70 bg-lilac-50/80 px-2 py-0.5 text-[10px] font-medium text-lilac-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : (
            <div className="mt-auto" />
          )}

          <button
            type="button"
            onClick={openModal}
            className="inline-flex items-center gap-1 pt-0.5 text-[13px] font-semibold text-lilac-700 transition hover:text-lilac-800"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      </article>

      {modalRoot
        ? createPortal(
            <AnimatePresence>
              {isModalOpen ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="fixed inset-0 z-[9999] flex items-center justify-center bg-lilac-950/50 p-3 backdrop-blur-[2px] sm:p-4"
                  onClick={() => !lightboxOpen && setIsModalOpen(false)}
                  role="presentation"
                >
                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={titleId}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative flex max-h-[min(90vh,780px)] w-full flex-col overflow-hidden rounded-2xl border border-lilac-200/70 bg-white shadow-[0_18px_50px_rgba(61,35,112,0.2)] ${hasGallery ? 'max-w-2xl' : 'max-w-xl'}`}
                    onClick={(event) => event.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="absolute right-2.5 top-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-lilac-200/70 bg-white text-lilac-700 shadow-sm transition hover:bg-lilac-50"
                      aria-label="Close project details"
                    >
                      <X className="h-4 w-4" aria-hidden />
                    </button>

                    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                      {previewImage ? (
                        <div className="border-b border-lilac-100 bg-lilac-50/70 px-3 py-2.5 sm:px-4">
                          <button
                            type="button"
                            onClick={(event) => openLightbox(event, hasGallery ? activeGalleryIndex : 0)}
                            className="group/preview relative mx-auto flex max-h-[32vh] w-full items-center justify-center overflow-hidden rounded-xl border border-lilac-200/40 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-lilac-400"
                            aria-label="Open image in fullscreen viewer"
                          >
                            <img
                              src={previewImage}
                              alt={activeGalleryItem?.label || `${title} screenshot`}
                              className="max-h-[32vh] w-auto max-w-full object-contain object-center p-1.5"
                            />
                            <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-lilac-200/80 bg-white/90 px-2 py-1 text-[10px] font-semibold text-lilac-700 opacity-90 shadow-sm transition group-hover/preview:bg-lilac-50">
                              <Maximize2 className="h-3 w-3" aria-hidden />
                              Fullscreen
                            </span>
                          </button>
                          {activeGalleryItem?.label ? (
                            <p className="mt-2 text-center text-[11px] font-medium text-lilac-700">
                              {activeGalleryItem.label}
                            </p>
                          ) : null}
                        </div>
                      ) : null}

                      <div className="space-y-3 p-4 sm:p-[1.15rem]">
                        <div className="pr-7">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lilac-600">
                            {categoryLabel}
                          </p>
                          <h4 id={titleId} className="mt-1 font-display text-lg font-semibold text-gradient sm:text-xl">
                            {title}
                          </h4>
                          {role ? (
                            <p className="mt-0.5 text-[13px] font-medium text-lilac-700">{role}</p>
                          ) : null}
                        </div>

                        {description ? (
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lilac-600">Overview</p>
                            <p className="mt-1 text-[13px] leading-5 text-lilac-900/70">{description}</p>
                          </div>
                        ) : null}

                        {hasGallery ? (
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lilac-600">
                              Content Gallery
                            </p>
                            <div className="mt-1.5 grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                              {gallery.map((item, index) => {
                                const isActive = index === activeGalleryIndex
                                return (
                                  <button
                                    key={`${item.label}-${index}`}
                                    type="button"
                                    onClick={() => setActiveGalleryIndex(index)}
                                    onDoubleClick={(event) => openLightbox(event, index)}
                                    className={`overflow-hidden rounded-lg border transition duration-200 ${
                                      isActive
                                        ? 'border-lilac-500 ring-2 ring-lilac-200'
                                        : 'border-lilac-200/70 hover:border-lilac-300'
                                    }`}
                                    aria-label={`Select ${item.label}. Double-click for fullscreen.`}
                                    aria-pressed={isActive}
                                  >
                                    <img
                                      src={item.src}
                                      alt={item.label}
                                      loading="lazy"
                                      className="aspect-[4/3] h-full w-full object-cover"
                                    />
                                  </button>
                                )
                              })}
                            </div>
                            <p className="mt-1.5 text-[11px] text-lilac-900/50">
                              Click a thumbnail to preview · double-click or use Fullscreen to enlarge
                            </p>
                          </div>
                        ) : null}

                        {stats.length > 0 ? (
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lilac-600">Key Features</p>
                            <ul className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
                              {stats.map((item) => (
                                <li key={item} className="rounded-lg border border-lilac-100 bg-lilac-50/60 px-2.5 py-1.5 text-[12px] font-medium text-lilac-800">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}

                        {stack.length > 0 ? (
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lilac-600">
                              {hasGallery ? 'Tools & Skills' : 'Technologies'}
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {stack.map((tag) => (
                                <span
                                  key={`${title}-modal-${tag}`}
                                  className="rounded-md border border-lilac-200/70 bg-lilac-50 px-2 py-0.5 text-[10px] font-medium text-lilac-700"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {projectLinks.length > 0 ? (
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lilac-600">Links</p>
                            <div className="mt-1.5 flex flex-wrap gap-2">
                              {projectLinks.map((link) => {
                                const Icon = link.icon
                                return (
                                  <a
                                    key={`${title}-${link.label}`}
                                    href={link.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full border border-lilac-200 bg-white px-2.5 py-1 text-[12px] font-semibold text-lilac-700 transition hover:border-lilac-300 hover:bg-lilac-50"
                                  >
                                    <Icon className="h-3.5 w-3.5" aria-hidden />
                                    {link.label}
                                  </a>
                                )
                              })}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            modalRoot,
          )
        : null}

      <ImageLightbox
        open={lightboxOpen}
        images={lightboxImages}
        startIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onIndexChange={(nextIndex) => {
          setLightboxIndex(nextIndex)
          if (hasGallery) setActiveGalleryIndex(nextIndex)
        }}
      />
    </>
  )
}

export default ProjectCard
