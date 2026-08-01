import { useEffect, useState } from 'react'
import { ArrowUpRight, Globe2, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import { navItems } from '../data/portfolioData'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12)

      const sections = navItems
        .map((item) => document.getElementById(item.id))
        .filter(Boolean)

      const current = sections.reduce((closest, section) => {
        const sectionTop = section.offsetTop - 140
        if (window.scrollY >= sectionTop) {
          return section
        }
        return closest
      }, sections[0])

      if (current) {
        setActiveSection(current.id)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'border-emerald-900/30 bg-[#030712]/85 backdrop-blur-xl shadow-lg shadow-[#030712]/60'
          : 'border-slate-800/40 bg-[#030712]/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-8">
        {/* Brand Logo */}
        <motion.a
          href="#home"
          whileTap={{ scale: 0.95 }}
          className="group flex items-center gap-3 text-sm font-bold tracking-[0.24em] text-white uppercase"
        >
          <span className="flex h-10 w-10 overflow-hidden items-center justify-center rounded-full border border-emerald-400/50 bg-emerald-500/10 shadow-inner group-hover:scale-105 group-hover:border-emerald-400 transition-all">
            <img src="/profile.png" alt="Sandeep V" className="h-full w-full object-cover object-top" />
          </span>
          <span className="hidden sm:inline font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors">
            Sandeep V
          </span>
        </motion.a>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                whileTap={{ scale: 0.92 }}
                className={`relative text-xs font-semibold uppercase tracking-wider transition-colors duration-200 py-1 ${
                  isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400"
                  />
                )}
              </motion.a>
            )
          })}
        </nav>

        {/* Quick Social & Contact CTA */}
        <div className="flex items-center gap-2">
          <motion.a
            href="https://github.com/mr-sandeep-offl"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            whileTap={{ scale: 0.9 }}
            className="rounded-full border border-slate-800 bg-slate-900/80 p-2 text-slate-400 transition hover:border-emerald-400/50 hover:text-emerald-300 hover:bg-slate-800"
          >
            <Globe2 size={16} />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            whileTap={{ scale: 0.9 }}
            className="rounded-full border border-slate-800 bg-slate-900/80 p-2 text-slate-400 transition hover:border-emerald-400/50 hover:text-emerald-300 hover:bg-slate-800"
          >
            <Globe2 size={16} />
          </motion.a>
          <motion.a
            href="mailto:ssandeep79154@gmail.com"
            aria-label="Email"
            whileTap={{ scale: 0.9 }}
            className="rounded-full border border-slate-800 bg-slate-900/80 p-2 text-slate-400 transition hover:border-emerald-400/50 hover:text-emerald-300 hover:bg-slate-800"
          >
            <Mail size={16} />
          </motion.a>
          <motion.a
            href="#contact"
            whileTap={{ scale: 0.94 }}
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md transition-all hover:bg-emerald-500/20 hover:border-emerald-400 hover:text-emerald-200"
          >
            Contact <ArrowUpRight size={14} />
          </motion.a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
