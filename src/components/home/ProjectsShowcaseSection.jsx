import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProjectCard from '../ProjectCard'
import MotionSection from '../shared/MotionSection'
import SectionHeading from '../shared/SectionHeading'
import { projectCategories, projects } from '../../data/portfolio'

function ProjectsShowcaseSection({ compact = false }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const visibleProjects = useMemo(() => {
    const filtered =
      activeCategory === 'All' ? projects : projects.filter((project) => project.category === activeCategory)
    return compact ? filtered.slice(0, 3) : filtered
  }, [activeCategory, compact])

  return (
    <MotionSection id="projects" className="space-y-5 sm:space-y-6">
      <div className="mx-auto max-w-[720px] text-center">
        <SectionHeading
          eyebrow="My Work"
          title="My Work"
          subtitle="A collection of projects and work samples that showcase skills in administrative support, social media management, content creation, organization, and digital tools."
        />
      </div>

      <div className="flex justify-center">
        <div className="inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-xl border border-lilac-200/60 bg-white p-1.5 shadow-card">
          {projectCategories.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition duration-200 sm:text-[13px] ${isActive
                  ? 'bg-lilac-700 text-white shadow-soft'
                  : 'text-lilac-900/60 hover:bg-lilac-50 hover:text-lilac-700'
                  }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>
      <motion.div
        layout
        className="mx-auto grid w-full max-w-4xl auto-rows-fr grid-cols-1 items-stretch gap-4 sm:grid-cols-2 md:gap-5"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="flex h-full min-w-0"
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {compact ? (
        <div className="text-center">
          <Link to="/projects" className="btn-secondary">
            View all projects
          </Link>
        </div>
      ) : null}
    </MotionSection>
  )
}

export default ProjectsShowcaseSection
