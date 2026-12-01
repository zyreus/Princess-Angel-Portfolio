import { ArrowRight, GraduationCap } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/shared/SectionHeading'
import { aboutContent, educationContent } from '../data/siteContent'

function About() {
  return (
    <section className="space-y-8 py-8 md:py-10">
      <div className="grid gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:items-start">
        <div>
          <SectionHeading
            align="left"
            eyebrow="About Me"
            title="About Me"
            subtitle="IT graduate supporting operations, people processes, and digital presence."
          />
          <div className="mt-5 space-y-3 text-sm leading-7 text-lilac-900/70">
            {aboutContent.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <Link to="/contact" className="mt-6 btn-primary">
            Get in touch
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-lilac-200/50 bg-lilac-50 shadow-card">
          <img
            src="/images/profile-photo.png"
            alt="Princess Angel R. Paslot"
            loading="lazy"
            className="aspect-[4/5] h-full w-full object-cover object-center"
          />
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {aboutContent.accentCards.map((card) => (
          <article key={card.title} className="compact-card">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-lilac-600">{card.title}</p>
            <p className="mt-2 text-sm leading-6 text-lilac-900/75">{card.copy}</p>
          </article>
        ))}
      </div>

      <div className="compact-card">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-lilac-600">
          <GraduationCap className="h-4 w-4" aria-hidden />
          Education
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-lilac-900">{educationContent.degree}</h3>
        <p className="mt-1 text-sm font-medium text-lilac-700">{educationContent.school}</p>
        <p className="text-xs text-lilac-900/55">
          {educationContent.location}
          {educationContent.years ? ` · ${educationContent.years}` : ''}
          {educationContent.status ? ` · ${educationContent.status}` : ''}
        </p>
        <p className="mt-2 text-sm leading-6 text-lilac-900/70">{educationContent.description}</p>
      </div>
    </section>
  )
}

export default About
