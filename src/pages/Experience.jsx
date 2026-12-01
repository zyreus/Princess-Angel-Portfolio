import { Briefcase, Calendar, GraduationCap } from 'lucide-react'
import SectionHeading from '../components/shared/SectionHeading'
import { educationContent } from '../data/siteContent'
import { workExperience } from '../data/portfolio'

function Experience() {
  return (
    <section className="space-y-7 py-8 md:py-10">
      <SectionHeading
        eyebrow="Career"
        title="Work Experience"
        subtitle="Professional experience in HR assistance, administrative coordination, and social media management."
      />

      <div className="mx-auto max-w-5xl space-y-4">
        {workExperience.map((job) => (
          <article
            key={job.id}
            className="overflow-hidden rounded-2xl border border-lilac-200/60 bg-white shadow-card transition duration-200 hover:border-lilac-300/80 hover:shadow-card-hover"
          >
            <div className="border-b border-lilac-100/80 bg-gradient-to-r from-lilac-50/80 to-white px-5 py-4 sm:px-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-lilac-200/70 bg-white text-lilac-700 shadow-sm">
                    <Briefcase className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.25rem] font-semibold leading-snug text-lilac-900 sm:text-[1.35rem]">
                      {job.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-lilac-700">{job.company}</p>
                    {job.type ? (
                      <span className="mt-2 inline-flex rounded-md border border-lilac-200/70 bg-white px-2 py-0.5 text-[11px] font-medium text-lilac-700">
                        {job.type}
                      </span>
                    ) : null}
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-lilac-200/70 bg-white px-2.5 py-1 text-[11px] font-semibold text-lilac-700 shadow-sm">
                  <Calendar className="h-3.5 w-3.5" aria-hidden />
                  {job.period}
                </span>
              </div>
            </div>

            <div className="px-5 py-4 sm:px-6 sm:py-5">
              {job.description ? (
                <p className="text-sm leading-7 text-lilac-900/70">{job.description}</p>
              ) : null}

              <div className={`${job.description ? 'mt-4' : ''} border-t border-lilac-100 pt-4`}>
                <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac-600">
                  Responsibilities
                </p>
                <ul className="grid gap-x-6 gap-y-2 md:grid-cols-2">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-lilac-900/70">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac-500" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}

        <article className="overflow-hidden rounded-2xl border border-lilac-200/60 bg-white shadow-card">
          <div className="border-b border-lilac-100/80 bg-gradient-to-r from-lilac-50/80 to-white px-5 py-4 sm:px-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-lilac-200/70 bg-white text-lilac-700 shadow-sm">
                <GraduationCap className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac-600">Education</p>
                <h3 className="mt-1 font-display text-[1.25rem] font-semibold text-lilac-900 sm:text-[1.35rem]">
                  {educationContent.degree}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-lilac-700">{educationContent.school}</p>
                <p className="text-xs text-lilac-900/55">
                  {educationContent.location}
                  {educationContent.years ? ` · ${educationContent.years}` : ''}
                  {educationContent.status ? ` · ${educationContent.status}` : ''}
                </p>
              </div>
            </div>
          </div>
          <div className="px-5 py-4 sm:px-6">
            <p className="text-sm leading-7 text-lilac-900/70">{educationContent.description}</p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Experience
