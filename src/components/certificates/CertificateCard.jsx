import { ArrowRight, Maximize2 } from 'lucide-react'

function CertificateCard({ certificate, onPreview, onOpenImage }) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onPreview(certificate)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onPreview(certificate)
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-lilac-200/60 bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-lilac-300/80 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-lilac-300"
      aria-label={`View certificate: ${certificate.title}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-lilac-50">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onOpenImage?.(certificate)
          }}
          className="relative block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-lilac-400"
          aria-label={`Open fullscreen view of ${certificate.title}`}
        >
          <img
            src={certificate.image}
            alt={`${certificate.title} certificate preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-white/40 bg-[#4C267F]/75 px-2 py-1 text-[10px] font-semibold text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" aria-hidden />
            Fullscreen
          </span>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-lilac-600">
          {certificate.category}
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-display text-[1.15rem] font-semibold leading-snug text-lilac-900 sm:text-[1.2rem]">
          {certificate.title}
        </h3>
        <p className="mt-2 line-clamp-1 text-sm font-medium text-lilac-700">{certificate.issuer}</p>
        {certificate.date ? (
          <p className="mt-0.5 text-xs text-lilac-900/55">{certificate.date}</p>
        ) : null}

        <div className="mt-auto pt-3">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onPreview(certificate)
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-lilac-700 transition hover:text-lilac-800"
          >
            View Certificate
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  )
}

export default CertificateCard
