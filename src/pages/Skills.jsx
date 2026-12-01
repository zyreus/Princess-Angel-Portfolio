import { CheckCircle2, LayoutGrid, Wrench } from 'lucide-react'
import SectionHeading from '../components/shared/SectionHeading'
import { skillGroups, toolGroups } from '../data/siteContent'

function Skills() {
  return (
    <section className="space-y-8 py-8 md:py-10">
      <SectionHeading
        eyebrow="Capabilities"
        title="Skills"
        subtitle="Organized by the work I do every day — administration, social media, HR support, and digital fluency."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <article key={group.id} className="compact-card">
            <div className="mb-3 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-lilac-50 text-lilac-700">
                <LayoutGrid className="h-4 w-4" aria-hidden />
              </span>
              <h3 className="font-display text-xl font-semibold text-lilac-900">{group.title}</h3>
            </div>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[12.5px] leading-5 text-lilac-900/70">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lilac-500" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div>
        <SectionHeading
          eyebrow="Toolkit"
          title="Tools & Platforms"
          subtitle="Platforms I use for communication, content, collaboration, and productivity."
        />
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {toolGroups.map((group) => (
            <article key={group.title} className="compact-card">
              <div className="mb-2.5 flex items-center gap-2">
                <Wrench className="h-4 w-4 text-lilac-600" aria-hidden />
                <h3 className="text-sm font-semibold text-lilac-900">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span key={item} className="rounded-md border border-lilac-200/70 bg-lilac-50/80 px-2 py-1 text-[11px] font-medium text-lilac-800">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
