import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Download,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  BookOpen,
  Briefcase,
  Award,
  Send,
  CheckCircle2,
  X
} from 'lucide-react'
import Navbar from './components/Navbar'
import ProjectCard from './components/ProjectCard'
import SectionHeading from './components/SectionHeading'
import SectionWrapper from './components/SectionWrapper'
import TechParallaxSection from './components/TechParallaxSection'
import {
  achievements,
  certifications,
  contactDetails,
  education,
  internship,
  projects,
  skillGroups,
} from './data/portfolioData'

const socialLinks = [
  { label: 'GitHub', href: contactDetails.github || 'https://github.com/mr-sandeep-offl', icon: Globe2 },
  { label: 'LinkedIn', href: contactDetails.linkedin || 'https://www.linkedin.com/', icon: Globe2 },
  { label: 'Email', href: `mailto:${contactDetails.email}`, icon: Mail },
]

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
    }, 600)
  }

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-emerald-500/35 selection:text-white overflow-x-hidden">
      {/* Floating Animated Background Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-emerald-500/15 blur-[140px] animate-float-slow" />
        <div className="absolute right-0 top-1/3 h-[550px] w-[550px] rounded-full bg-cyan-500/15 blur-[160px] animate-float-reverse" />
        <div className="absolute bottom-10 left-1/4 h-[600px] w-[600px] rounded-full bg-teal-500/15 blur-[150px] animate-float-delayed" />
      </div>

      <Navbar />

      <main id="home" className="relative z-10">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24 lg:px-8 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300 backdrop-blur-md animate-float-slow">
                <Sparkles size={14} className="text-cyan-400 animate-pulse" />
                Software Developer
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Sandeep V
              </h1>

              <p className="mt-4 text-xl font-semibold bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent sm:text-2xl">
                Electronics & Communication Engineering Student
              </p>

              <p className="mt-3 text-base font-medium text-slate-300 sm:text-lg">
                Full Stack Developer • Java Developer • MERN Stack Enthusiast
              </p>

              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Motivated Electronics and Communication Engineering student passionate about
                full-stack development, Java programming, AI-powered applications, and IoT
                solutions. I enjoy building scalable software that solves real-world problems
                and continuously learning modern technologies.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <motion.a
                  href="#projects"
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-gradient-to-r from-emerald-600/25 to-cyan-500/25 px-6 py-3.5 text-sm font-semibold text-emerald-200 backdrop-blur-md transition-all duration-300 hover:border-emerald-400 hover:text-white hover:shadow-[0_0_30px_rgba(16,185,129,0.35)]"
                >
                  <span>View Projects</span>
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-cyan-400" />
                </motion.a>
                <motion.a
                  href="/resume.pdf"
                  download
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-emerald-400 hover:text-emerald-300 hover:bg-slate-800 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                >
                  <Download size={18} /> Download Resume
                </motion.a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    whileTap={{ scale: 0.93 }}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-4 py-2 text-xs font-semibold text-slate-300 backdrop-blur-md transition-all hover:border-emerald-400/50 hover:text-emerald-200 hover:bg-slate-800"
                  >
                    <Icon size={15} className="text-emerald-400" /> {label}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Right Card Profile Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5, ease: 'easeOut' }}
              className="relative animate-float-slow"
            >
              <div className="relative rounded-[32px] border border-emerald-900/40 bg-slate-900/40 p-6 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-emerald-400/40 hover:shadow-[0_0_35px_rgba(16,185,129,0.25)]">
                <div className="aspect-[4/5] overflow-hidden rounded-[24px] border border-slate-800 bg-slate-950/80 p-6">
                  <div className="flex h-full flex-col justify-between rounded-[20px] border border-slate-800/80 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),_transparent_60%)] p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-400">
                      Developer Profile
                    </p>
                    <div className="flex flex-col items-center gap-5 text-center">
                      <div className="relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 border-emerald-400/60 p-1 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 shadow-[0_0_30px_rgba(16,185,129,0.35)]">
                        <img
                          src="/profile.png"
                          alt="Sandeep V"
                          className="h-full w-full rounded-full object-cover object-top"
                        />
                        <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-slate-950 bg-emerald-400" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white">Sandeep V</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                          Building practical software with modern tools, clean code logic, and user-centric design.
                        </p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-left text-xs text-slate-300 backdrop-blur-md">
                      <p className="font-semibold text-emerald-400">Currently focused on</p>
                      <p className="mt-1 leading-relaxed text-slate-300">
                        Full-stack systems, AI-enabled tools, and embedded IoT applications.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FULL-WIDTH PARALLAX BACKGROUND TECHNOLOGY SECTION */}
        <TechParallaxSection />

        {/* ABOUT SECTION */}
        <SectionWrapper id="about" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl sm:p-10 lg:p-12">
            <SectionHeading
              eyebrow="About"
              title="About Me"
              description="A reflective, practical engineer focused on building reliable software and continuous learning."
            />
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-start">
              <div className="space-y-5 text-base leading-8 text-slate-300 sm:text-lg">
                <p>
                  I am currently pursuing a Bachelor of Engineering in Electronics and
                  Communication Engineering at V.S.B. Engineering College with a CGPA of 7.58.
                </p>
                <p>
                  My interests extend beyond academics into software engineering, full-stack
                  development, artificial intelligence, and embedded systems.
                </p>
                <p>
                  I enjoy transforming ideas into practical applications, whether it&apos;s
                  developing AI-powered productivity tools, multiplayer web applications, or IoT
                  systems.
                </p>
              </div>

              <div className="rounded-[24px] border border-slate-800/90 bg-slate-950/70 p-6 text-sm leading-7 text-slate-300 backdrop-blur-md shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
                  Engineering Focus
                </p>
                <ul className="mt-4 space-y-3.5">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                    <span>Full-stack web application development</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                    <span>Java backend systems and object-oriented design</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                    <span>AI-powered tools and real-time interactive apps</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                    <span>Embedded systems and practical hardware-software solutions</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* SKILLS SECTION */}
        <SectionWrapper id="skills" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Skills"
            title="Modern Toolkit & Technical Foundations"
            description="The stack I use to build reliable products and iterate quickly."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {skillGroups.map((group) => (
              <motion.div
                key={group.title}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="rounded-[28px] border border-slate-800/80 bg-slate-900/40 p-7 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/40 hover:bg-slate-900/60 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)]"
              >
                <h3 className="text-lg font-bold text-white">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileTap={{ scale: 0.92 }}
                      className="cursor-pointer rounded-full border border-slate-700/70 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md hover:border-emerald-400/50 hover:text-emerald-200 transition-colors"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* PROJECTS SECTION */}
        <SectionWrapper id="projects" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Projects"
            title="Selected Work & Engineering Projects"
            description="A mix of full-stack applications, real-time systems, and embedded solutions."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </SectionWrapper>

        {/* EDUCATION SECTION */}
        <SectionWrapper id="education" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Education"
            title="Academic Foundation"
            description="Focused on engineering principles, systems thinking, and practical implementation."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {education.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-[28px] border border-slate-800/80 bg-slate-900/40 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/40 hover:shadow-[0_10px_30px_rgba(16,185,129,0.15)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                    <BookOpen size={20} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
                    {item.period || 'Education'}
                  </p>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm font-semibold text-slate-300">{item.subtitle}</p>
                {item.institution && <p className="mt-3 text-xs text-slate-400">{item.institution}</p>}
                <p className="mt-3 text-xs leading-relaxed text-slate-400">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* EXPERIENCE SECTION */}
        <SectionWrapper id="experience" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Experience"
            title="Internship & Industry Training"
            description="Building depth through structured training and self-directed technical work."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-[28px] border border-slate-800/80 bg-slate-900/40 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                  <Briefcase size={20} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
                  Internship
                </p>
              </div>
              <h3 className="mt-4 text-2xl font-bold text-white">{internship.company}</h3>
              <p className="mt-2 text-base font-semibold text-slate-300">{internship.role}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {internship.learning.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-700/70 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-[28px] border border-slate-800/80 bg-slate-900/40 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                  <Award size={20} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
                  Certifications
                </p>
              </div>
              <div className="mt-5 space-y-3">
                {certifications.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-800/90 bg-slate-950/70 p-4 text-xs font-medium text-slate-300 backdrop-blur-md hover:border-emerald-400/40 transition-colors"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </SectionWrapper>

        {/* ACHIEVEMENTS SECTION */}
        <SectionWrapper id="achievements" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Achievements"
            title="Recognitions & Milestones"
            description="Selected recognition and participation highlights."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {achievements.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-[28px] border border-slate-800/80 bg-slate-900/40 p-8 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-400/40"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-400">
                  {item.subtitle}
                </p>
                <h3 className="mt-3 text-2xl font-bold text-white">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* CONTACT SECTION */}
        <SectionWrapper id="contact" className="mx-auto max-w-6xl px-6 pb-28 pt-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
              <SectionHeading
                eyebrow="Contact"
                title="Let’s Connect"
                description="Open to internships, full-time engineering roles, and technical collaborations."
              />
              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-emerald-300"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                    <Mail size={16} />
                  </div>
                  <span>{contactDetails.email}</span>
                </a>
                <a
                  href={`tel:${contactDetails.phone}`}
                  className="flex items-center gap-3 transition-colors hover:text-emerald-300"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                    <Phone size={16} />
                  </div>
                  <span>{contactDetails.phone}</span>
                </a>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                    <MapPin size={16} />
                  </div>
                  <span>{contactDetails.location}</span>
                </div>
                {contactDetails.github && (
                  <a
                    href={contactDetails.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 transition-colors hover:text-emerald-300"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                      <Globe2 size={16} />
                    </div>
                    <span>GitHub Profile</span>
                  </a>
                )}
                {contactDetails.linkedin && (
                  <a
                    href={contactDetails.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 transition-colors hover:text-emerald-300"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/10 text-emerald-400">
                      <Globe2 size={16} />
                    </div>
                    <span>LinkedIn Profile</span>
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-800/80 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl sm:p-10">
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 rounded-2xl border border-emerald-400/50 bg-emerald-500/15 p-4 text-xs font-semibold text-emerald-200 backdrop-blur-md flex items-center justify-between gap-3 shadow-lg"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
                    <span>Thanks for your visit! Your message has been sent successfully.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              )}

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <span className="mb-2 block">Name</span>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                      placeholder="Your Name"
                    />
                  </label>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <span className="mb-2 block">Email</span>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                      placeholder="your@email.com"
                    />
                  </label>
                </div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <span className="mb-2 block">Message</span>
                  <textarea
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3.5 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                    placeholder="Tell me about your opportunity or project..."
                  />
                </label>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-gradient-to-r from-emerald-600/25 to-cyan-500/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-emerald-200 backdrop-blur-md transition-all hover:border-emerald-400 hover:text-white hover:shadow-[0_0_30px_rgba(16,185,129,0.35)] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} className="text-cyan-400" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>
        </SectionWrapper>
      </main>

      <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-xs font-medium text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>Designed & Developed by Sandeep V</p>
          <p>© 2026 Sandeep V. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
