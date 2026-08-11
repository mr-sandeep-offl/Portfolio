import { useEffect, useState } from 'react'
import { Mail } from 'lucide-react'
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

        {/* Single Contact Icon Button */}
        <div className="flex items-center gap-2">
          <motion.a
            href="#contact"
            aria-label="Contact Me"
            title="Contact Me"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/10 text-emerald-300 backdrop-blur-md transition-all duration-300 hover:border-emerald-400 hover:bg-emerald-500/20 hover:text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
          >
            <Mail size={18} />
          </motion.a>
        </div>
      </div>
    </header>
  )
}

export default Navbar
