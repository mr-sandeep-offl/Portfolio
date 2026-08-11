import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Code, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react'

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    if (project) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 md:p-10 my-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close detail modal"
            className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900"
          >
            <X size={18} />
          </button>

          {/* Header */}
          <div className="pr-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                {project.number || '01'} • {project.featured ? 'Featured Project' : 'Engineering Solution'}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                  <Sparkles size={12} className="text-blue-600" /> Featured
                </span>
              )}
            </div>

            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-2 text-sm font-semibold text-blue-600">{project.subtitle}</p>
          </div>

          {/* Problem Statement */}
          {project.problemSolved && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-xs sm:text-sm text-slate-700">
              <span className="font-bold uppercase tracking-wider text-slate-900 block mb-1">
                Problem Solved
              </span>
              <p className="leading-relaxed text-slate-600">{project.problemSolved}</p>
            </div>
          )}

          {/* Overview Description */}
          <div className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>{project.description}</p>
          </div>

          {/* Key Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-6 border-t border-slate-100 pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Key Features & Engineering Deliverables
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm text-slate-600">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="mt-0.5 text-blue-600 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Technology Stack
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((techItem) => (
                <span
                  key={techItem}
                  className="rounded-lg border border-slate-200 bg-slate-100/80 px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {techItem}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-900 bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-blue-600 hover:border-blue-600 shadow-sm"
              >
                <Code size={16} /> GitHub Repository
              </a>
            ) : (
              <span className="text-xs text-slate-400 font-medium italic">
                Source repository private / internal project
              </span>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-blue-600 bg-blue-50 px-5 py-2.5 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-100"
              >
                <span>Live Demo</span>
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export default ProjectModal
