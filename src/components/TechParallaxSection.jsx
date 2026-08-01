import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Cpu, Code2, Sparkles, Layers, ShieldCheck, Zap } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Architecture',
    description:
      'Crafting scalable web applications with modular frontend components, responsive layouts, and robust API logic.',
  },
  {
    icon: Sparkles,
    title: 'AI & Smart Applications',
    description:
      'Integrating machine learning workflows, automated classification pipelines, and intelligent assistant features.',
  },
  {
    icon: Layers,
    title: 'Java & Systems Engineering',
    description:
      'Applying strong object-oriented principles, data structures, and optimized backend processing algorithms.',
  },
  {
    icon: Cpu,
    title: 'IoT & Embedded Integration',
    description:
      'Leveraging ECE fundamentals to connect hardware sensors, microcontrollers, and real-time dashboard monitoring.',
  },
]

const stats = [
  { label: 'Full-Stack & AI Projects', value: '4+' },
  { label: 'Engineering CGPA', value: '7.58' },
  { label: 'Core Expertise', value: 'Java & MERN' },
  { label: 'Code Standard', value: 'Modern & Responsive' },
]

export default function TechParallaxSection() {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  // Parallax motion offset for the background image
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 0.78, 0.88])

  return (
    <div
      ref={containerRef}
      className="relative my-20 w-full overflow-hidden border-y border-emerald-900/30 bg-[#030712] py-24 sm:py-32"
    >
      {/* Parallax Background Layer with Blur */}
      <motion.div
        style={{ y: backgroundY }}
        className="pointer-events-none absolute inset-0 -top-[20%] -bottom-[20%] z-0"
      >
        <img
          src="/tech-bg.png"
          alt="Technology Parallax Background"
          className="h-full w-full object-cover object-center filter blur-[5px] scale-105 opacity-50"
        />
      </motion.div>

      {/* Dark Transparent Overlay for High Contrast & Text Readability */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#030712] via-[#030712]/90 to-[#030712]"
      />

      {/* Floating Radial Emerald & Cyan Ambient Glow Orbs */}
      <div className="pointer-events-none absolute left-1/3 top-1/2 z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-[140px] animate-float-slow" />
      <div className="pointer-events-none absolute right-1/3 top-1/2 z-10 h-[450px] w-[450px] -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[140px] animate-float-reverse" />

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300 backdrop-blur-md animate-float-slow">
            <Zap size={14} className="animate-pulse text-cyan-400" />
            <span>Engineering Capabilities</span>
          </div>

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Architecting Intelligent, Scalable & Future-Ready Systems
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base text-slate-300 sm:text-lg sm:leading-8">
            Combining core Electronics & Communication Engineering fundamentals with cutting-edge
            full-stack software development, Java systems, and AI integration.
          </p>
        </motion.div>

        {/* Feature Cards Grid (Glassmorphism + Touch Interactions) */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group relative rounded-3xl border border-slate-800/80 bg-slate-900/40 p-7 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/60 hover:bg-slate-900/60 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] active:scale-95"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 shadow-inner group-hover:scale-110 group-hover:border-emerald-400 group-hover:bg-emerald-500/20 transition-transform duration-300">
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-white group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {item.description}
                </p>

                <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-emerald-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span>Explore stack</span>
                  <ShieldCheck size={14} className="text-cyan-400" />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Metrics & Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 rounded-3xl border border-slate-800/80 bg-slate-900/50 p-8 shadow-xl backdrop-blur-md"
        >
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:divide-x md:divide-slate-800/80">
            {stats.map((stat, idx) => (
              <div key={stat.label} className={`flex flex-col items-center text-center ${idx !== 0 ? 'md:pl-6' : ''}`}>
                <span className="text-3xl font-extrabold sm:text-4xl lg:text-5xl bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="mt-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
