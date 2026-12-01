import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { heroContent } from '../../data/siteContent'

const PROFILE_PHOTO_SRC = '/images/profile-photo.png'

const stagger = (i) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 },
})

function ProfilePhoto() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] lg:max-w-[380px]">
      <div
        className="absolute -inset-4 -z-10 rounded-[28px] bg-gradient-to-br from-lilac-100 via-lilac-50/70 to-transparent blur-2xl"
        aria-hidden
      />
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-lilac-200/50 bg-lilac-50 shadow-[0_16px_44px_rgba(91,58,142,0.12)]">
        <img
          src={PROFILE_PHOTO_SRC}
          alt="Princess Angel R. Paslot"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/35" aria-hidden />
      </div>

      <div className="absolute -top-2.5 right-3 inline-flex items-center gap-1.5 rounded-full border border-lilac-200/60 bg-white/95 px-2.5 py-1 shadow-card backdrop-blur-sm">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        <span className="text-[10px] font-semibold text-lilac-800">Open to Work</span>
      </div>
    </div>
  )
}

function HeroSection() {
  return (
    <section
      id="home"
      className="grid items-center gap-8 py-6 md:grid-cols-2 md:gap-10 md:py-8 lg:gap-12"
      aria-label="Introduction"
    >
      <div className="space-y-3.5 md:pr-1">
        <motion.p {...stagger(0)} className="text-[11px] font-semibold uppercase tracking-[0.28em] text-lilac-600">
          {heroContent.label}
        </motion.p>

        <motion.h1
          {...stagger(1)}
          className="font-display text-[2.15rem] font-semibold leading-[1.08] sm:text-[2.55rem] lg:text-[2.85rem]"
        >
          <span className="text-gradient">Princess Angel</span>
          <br />
          <span className="text-lilac-400">R. Paslot</span>
        </motion.h1>

        <motion.p {...stagger(2)} className="text-sm font-semibold text-lilac-700 sm:text-[15px]">
          {heroContent.headline}
        </motion.p>

        <motion.div {...stagger(3)} className="max-w-[46ch] space-y-2 text-[0.9rem] leading-7 text-lilac-900/70">
          {heroContent.paragraphs.slice(0, 2).map((p) => (
            <p key={p.slice(0, 28)}>{p}</p>
          ))}
        </motion.div>

        <motion.div {...stagger(4)} className="flex flex-wrap gap-2.5 pt-1.5">
          <Link to="/projects" className="btn-primary">
            View My Work
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link to="/contact" className="btn-secondary">
            Contact Me
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="flex justify-center md:justify-end"
      >
        <ProfilePhoto />
      </motion.div>
    </section>
  )
}

export default HeroSection
