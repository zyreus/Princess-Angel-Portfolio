/**
 * SectionHeading — consistent section titles across all pages.
 */
function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const isLeft = align === 'left'

  return (
    <div className={`${isLeft ? '' : 'mx-auto text-center'} max-w-3xl`}>
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lilac-600">
          {eyebrow}
        </p>
      ) : null}

      <h2 className="mt-1.5 font-display text-[1.85rem] font-semibold leading-tight text-gradient sm:text-[2.15rem]">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-2.5 text-sm leading-7 text-lilac-900/60 sm:text-[0.92rem]">
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}

export default SectionHeading
