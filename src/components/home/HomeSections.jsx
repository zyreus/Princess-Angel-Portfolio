import {
  BriefcaseBusiness,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react'
import SectionHeading from '../shared/SectionHeading'
import { servicesOffered, strengths } from '../../data/siteContent'

const serviceIcons = {
  'Administrative Support': BriefcaseBusiness,
  'Social Media Management': MessageCircle,
  'HR Support': Users,
}

const strengthIcons = [Sparkles, Sparkles, Sparkles, Sparkles, Sparkles, Sparkles, Sparkles]

function ServicesBlock() {
  return (
    <section className="section-block border-t border-lilac-100/80" id="services">
      <SectionHeading
        eyebrow="Offerings"
        title="Services I Offer"
        subtitle="Practical support for operations, social presence, and HR coordination."
      />
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {servicesOffered.map((service) => {
          const Icon = serviceIcons[service.title] || BriefcaseBusiness
          return (
            <article key={service.id} className="compact-card flex h-full flex-col">
              <div className="mb-2.5 flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-lilac-50 text-lilac-700">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="font-display text-xl font-semibold text-lilac-900">{service.title}</h3>
              </div>
              <p className="text-sm leading-6 text-lilac-900/65">{service.description}</p>
              <ul className="mt-3 space-y-1.5 border-t border-lilac-100 pt-3">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-5 text-lilac-900/70">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lilac-500" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function WhyMeBlock() {
  return (
    <section className="section-block border-t border-lilac-100/80" id="why-me">
      <SectionHeading
        eyebrow="Strengths"
        title="Why Work With Me?"
        subtitle="Reliable qualities I bring to every collaboration."
      />
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {strengths.map((item, index) => {
          const Icon = strengthIcons[index % strengthIcons.length]
          return (
            <article key={item.title} className="compact-card">
              <div className="mb-2 flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-lilac-50 text-lilac-600">
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                </span>
                <h3 className="text-sm font-semibold text-lilac-900">{item.title}</h3>
              </div>
              <p className="text-xs leading-5 text-lilac-900/65">{item.copy}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default function HomeSections() {
  return (
    <>
      <ServicesBlock />
      <WhyMeBlock />
    </>
  )
}
