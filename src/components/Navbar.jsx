import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data/portfolioData'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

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
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'border-slate-200/80 bg-white/90 backdrop-blur-md shadow-xs'
          : 'border-transparent bg-slate-50/70 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand Logo */}
        <motion.a
          href="#home"
          whileTap={{ scale: 0.96 }}
          className="group flex items-center gap-3 text-base font-extrabold tracking-widest text-slate-900 uppercase"
        >
          <span className="relative flex h-9 w-9 overflow-hidden items-center justify-center rounded-full border-2 border-blue-600 bg-blue-50 shadow-xs group-hover:border-blue-700 group-hover:scale-105 transition-all">
            <img
              src="/profile.png"
              alt="Sandeep V"
              className="h-full w-full object-cover object-top"
            />
          </span>
          <span className="font-extrabold text-slate-900 tracking-wider group-hover:text-blue-600 transition-colors">
            SANDEEP V
          </span>
        </motion.a>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${
                  isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-blue-600"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-xs hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden border-b border-slate-200 bg-white px-6 py-4 shadow-lg"
          >
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-2 text-sm font-bold uppercase tracking-wider border-b border-slate-100 last:border-none ${
                      isActive ? 'text-blue-600' : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-2 w-2 rounded-full bg-blue-600" />}
                  </a>
                )
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
