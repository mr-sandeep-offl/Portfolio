import { Code, ExternalLink, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

const ProjectCard = ({ project }) => {
  const hasActions = Boolean(project.githubUrl || project.demoUrl)

  return (
    <motion.article
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-emerald-900/30 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/60 hover:bg-slate-900/60 hover:shadow-[0_15px_50px_rgba(16,185,129,0.2)] active:scale-[0.98]"
    >
      {/* Floating Ambient Glowing Blobs on Card Hover/Touch */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100 animate-pulse-glow" />
      <div className="pointer-events-none absolute -left-12 -bottom-12 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100 animate-pulse-glow" />

      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-emerald-400">
              {project.featured ? 'Featured Project' : 'Engineering System'}
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white group-hover:text-emerald-300 transition-colors">
              {project.title}
            </h3>
          </div>
          {project.featured && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md shadow-sm">
              <Sparkles size={12} className="text-cyan-400 animate-pulse" />
              Featured
            </span>
          )}
        </div>

        <p className="mt-4 text-sm font-semibold text-cyan-400">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

        {/* Tech Stack Tags with Touch Ripple Scaling */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <motion.span
              key={item}
              whileTap={{ scale: 0.93 }}
              className="cursor-pointer rounded-full border border-emerald-800/40 bg-slate-950/70 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md hover:border-emerald-400/50 hover:text-emerald-200 transition-colors"
            >
              {item}
            </motion.span>
          ))}
        </div>

        {/* Key Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="mt-6 border-t border-slate-800/80 pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2.5 text-xs text-slate-300">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {hasActions && (
        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
          {project.githubUrl && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-all hover:border-emerald-400 hover:text-emerald-300 hover:bg-slate-900 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]"
            >
              <Code size={14} className="text-emerald-400" /> GitHub Repository
            </motion.a>
          )}
          {project.demoUrl && (
            <motion.a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20 hover:border-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              <span>Live Demo</span>
              <ExternalLink size={14} />
            </motion.a>
          )}
        </div>
      )}
    </motion.article>
  )
}

export default ProjectCard
