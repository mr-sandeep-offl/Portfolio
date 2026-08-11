import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

const ProjectList = ({ projects, onSelectProject }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="mt-10 divide-y divide-slate-200 border-y border-slate-200"
    >
      {projects.map((project) => (
        <motion.div
          key={project.id || project.title}
          variants={itemVariants}
          onClick={() => onSelectProject(project)}
          className="group relative cursor-pointer py-7 px-4 sm:px-6 transition-all duration-300 hover:bg-slate-50 rounded-xl"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-6">
              <span className="text-sm font-extrabold tracking-widest text-slate-400 group-hover:text-blue-600 transition-colors duration-300 group-hover:translate-x-1 transform inline-block">
                {project.number || '01'}
              </span>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors duration-300 group-hover:translate-x-1 transform inline-block">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                      <Sparkles size={12} className="text-blue-600" /> Featured
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-slate-600 font-normal leading-relaxed">
                  {project.subtitle || project.summary}
                </p>

                {/* Tech Pills */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.slice(0, 4).map((techItem) => (
                    <span
                      key={techItem}
                      className="inline-block rounded-md border border-slate-200 bg-slate-100/70 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                    >
                      {techItem}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="inline-block rounded-md border border-slate-200 bg-slate-100/70 px-2.5 py-0.5 text-xs font-medium text-slate-500">
                      +{project.tech.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 group-hover:text-blue-600 transition-colors duration-300 self-end sm:self-center">
              <span>View Details</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-2 text-blue-600"
              />
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default ProjectList
