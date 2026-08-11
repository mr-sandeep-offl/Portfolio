import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Download,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  Briefcase,
  Award,
  CheckCircle2,
  X,
  Sparkles,
  ChevronRight,
  ExternalLink,
  FileText
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './components/Icons'
import emailjs from '@emailjs/browser'
import Navbar from './components/Navbar'
import ProjectList from './components/ProjectList'
import ProjectModal from './components/ProjectModal'
import SectionHeading from './components/SectionHeading'
import SectionWrapper from './components/SectionWrapper'
import {
  achievements,
  certifications,
  contactDetails,
  education,
  internship,
  projects,
  skillGroups,
} from './data/portfolioData'

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return

    setIsSubmitting(true)
    setSubmitted(false)
    setErrorMessage('')

    // If EmailJS credentials exist, send via EmailJS API
    if (SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY) {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_name: 'Sandeep V',
        message: formData.message,
      }

      try {
        const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
        console.log('EmailJS response status:', response.status, response.text)
        if (response.status === 200 || response.text === 'OK') {
          setSubmitted(true)
          setFormData({ name: '', email: '', message: '' })
        } else {
          setErrorMessage(`Email sending failed with status: ${response.status}`)
        }
      } catch (error) {
        console.error('EmailJS error details:', error)
        const detailedError =
          error?.text || error?.message || 'Failed to deliver message via EmailJS. Please check credentials and template setup.'
        setErrorMessage(detailedError)
      } finally {
        setIsSubmitting(false)
      }
    } else {
      // Fallback if EmailJS environment variables are not set yet:
      // Open mailto link prefilled with user message and display green success confirmation
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`)
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)
      window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`

      setTimeout(() => {
        setIsSubmitting(false)
        setSubmitted(true)
        setFormData({ name: '', email: '', message: '' })
      }, 300)
    }
  }

  // Hero staggered animation variants
  const heroContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const heroItemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-700 antialiased font-sans">
      <Navbar />

      <main id="home">
        {/* HERO SECTION */}
        <section className="relative mx-auto max-w-6xl px-6 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:px-8">
          <motion.div
            variants={heroContainerVariants}
            initial="hidden"
            animate="show"
            className="max-w-4xl"
          >
            {/* Availability Status Badge */}
            <motion.div variants={heroItemVariants} className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 shadow-xs mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Opportunities</span>
            </motion.div>

            {/* Main Editorial Hero Heading */}
            <motion.h1
              variants={heroItemVariants}
              className="text-5xl font-black tracking-tight text-slate-900 sm:text-7xl lg:text-8xl leading-none uppercase"
            >
              Software <br />
              <span className="text-blue-600">Developer</span>
            </motion.h1>

            {/* Subheading / Stack Focus */}
            <motion.p
              variants={heroItemVariants}
              className="mt-6 text-xl font-bold tracking-tight text-slate-800 sm:text-2xl"
            >
              Java · AI · IoT · Web Development
            </motion.p>

            {/* Introduction */}
            <motion.p
              variants={heroItemVariants}
              className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 font-normal"
            >
              Electronics and Communication Engineering student passionate about full-stack development,
              scalable Java backend systems, AI-powered applications, and real-time IoT solutions.
              Focused on writing clean code and building user-centric applications.
            </motion.p>

            {/* Action Buttons */}
            <motion.div variants={heroItemVariants} className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-md"
              >
                <span>View Projects</span>
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-100 hover:text-slate-900 hover:border-slate-400 shadow-xs"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Quick Links */}
            <motion.div variants={heroItemVariants} className="mt-10 flex flex-wrap items-center gap-3 pt-6 border-t border-slate-200/80">
              <a
                href={contactDetails.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors py-1 px-3 rounded-md bg-white border border-slate-200"
              >
                <GithubIcon size={14} /> GitHub Profile
              </a>
              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors py-1 px-3 rounded-md bg-white border border-slate-200"
              >
                <LinkedinIcon size={14} /> LinkedIn Profile
              </a>
              <a
                href={`mailto:${contactDetails.email}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors py-1 px-3 rounded-md bg-white border border-slate-200"
              >
                <Mail size={14} /> {contactDetails.email}
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* ABOUT SECTION */}
        <SectionWrapper id="about" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="About"
            title="Practical Engineering & Problem Solving"
            description="A dedicated software developer focused on system reliability, web platforms, and continuous technical growth."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-start">
            <div className="space-y-4 text-base leading-relaxed text-slate-600">
              <p className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                Currently pursuing a Bachelor of Engineering in Electronics and Communication Engineering at
                <strong className="text-slate-900 font-semibold"> V.S.B. Engineering College</strong> with a CGPA of <strong className="text-blue-600 font-semibold">7.58</strong>.
              </p>

              <p className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                My core expertise spans full-stack software development, object-oriented Java programming,
                real-time IoT embedded systems, and AI integration. I thrive on translating complex technical problems into clean, usable products.
              </p>

              <p className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                Whether developing real-time bus tracking platforms, high-G impact safety IoT sensors, or WebSocket-based multiplayer web applications, I prioritize clean logic and robust architecture.
              </p>
            </div>

            {/* Right Engineering Focus Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-4">
                Core Engineering Focus
              </h3>
              <ul className="space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>Full-stack web application development (React, Vite, Node.js)</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>Java backend development & Object-Oriented Architecture</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>AI-powered productivity platforms & real-time WebSocket apps</span>
                </li>
                <li className="flex items-start gap-3">
                  <ChevronRight size={18} className="text-blue-600 shrink-0 mt-0.5" />
                  <span>Embedded C IoT systems with accelerometer, GPS, and GSM sensors</span>
                </li>
              </ul>
            </div>
          </div>
        </SectionWrapper>

        {/* SKILLS SECTION */}
        <SectionWrapper id="skills" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Skills"
            title="Technical Competencies & Stack"
            description="Categorized tools and technologies I use to build scalable products."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-300 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold tracking-wider text-slate-900 group-hover:text-blue-600 transition-colors">
                    {group.title}
                  </h3>
                  <span className="text-xs font-bold text-slate-300 group-hover:text-blue-400">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition-colors group-hover:bg-blue-50/50 group-hover:border-blue-200 group-hover:text-blue-900"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Accent Expansion Line */}
                <div className="mt-5 h-[2px] w-0 bg-blue-600 transition-all duration-300 group-hover:w-full rounded-full" />
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* PROJECTS SECTION */}
        <SectionWrapper id="projects" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Projects"
            title="Featured Engineering Projects"
            description="Click on any project to explore detailed architectural specifications, problem statements, and technology stack."
          />

          <ProjectList projects={projects} onSelectProject={(project) => setSelectedProject(project)} />
        </SectionWrapper>

        {/* EXPERIENCE SECTION */}
        <SectionWrapper id="experience" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Experience"
            title="Industry Internships & Practical Training"
            description="Professional foundation built through structured developer internships and technical programs."
          />

          <div className="mt-10">
            <motion.div
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs transition-all duration-300 hover:border-blue-300 hover:shadow-md max-w-3xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 font-bold border border-blue-100">
                  <Briefcase size={20} />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    Virtual Internship
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">{internship.company}</h3>
                </div>
              </div>

              <p className="mt-4 text-base font-semibold text-slate-800">{internship.role}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {internship.learning.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </SectionWrapper>

        {/* EDUCATION SECTION */}
        <SectionWrapper id="education" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Education"
            title="Academic Timeline"
            description="Engineering studies and academic milestones."
          />

          <div className="mt-10 relative border-l-2 border-slate-200 ml-4 pl-6 space-y-10">
            {education.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative group"
              >
                {/* Node Bullet */}
                <span className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-blue-600 bg-white group-hover:bg-blue-600 transition-colors" />

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 group-hover:border-blue-300 max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                    {item.period}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm font-medium text-slate-700 mt-1">{item.subtitle}</p>
                  {item.institution && <p className="text-xs text-slate-500 mt-2">{item.institution}</p>}
                  <p className="text-xs font-bold text-blue-700 mt-3 inline-block bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* CERTIFICATIONS SECTION */}
        <SectionWrapper id="certifications" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Certifications"
            title="Verified Credentials & Certifications"
            description="Professional training credentials in Java, SAP, and Cybersecurity."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <motion.div
                key={cert.title}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                    <Award size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">{cert.title}</h3>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {cert.issuer} • {cert.date}
                    </p>
                  </div>
                </div>

                {cert.fileUrl && (
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-end">
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-2xs"
                    >
                      <FileText size={13} />
                      <span>View Certificate</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* ACHIEVEMENTS SECTION */}
        <SectionWrapper id="achievements" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionHeading
            eyebrow="Achievements"
            title="Recognitions & Research Publications"
            description="Notable competition rankings and publication milestones."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {achievements.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-300 hover:border-blue-300 hover:shadow-md"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Highlight
                </span>
                <h3 className="mt-2 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        {/* CONTACT SECTION */}
        <SectionWrapper id="contact" className="mx-auto max-w-6xl px-6 pb-28 pt-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
              <SectionHeading
                eyebrow="Contact"
                title="Let’s Connect"
                description="Open to software engineering roles, full-stack internships, and technical collaboration."
              />

              <div className="mt-8 space-y-5 text-sm text-slate-700">
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="flex items-center gap-3.5 transition-colors hover:text-blue-600 group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <Mail size={18} />
                  </div>
                  <span className="font-semibold">{contactDetails.email}</span>
                </a>

                <a
                  href={`tel:${contactDetails.phone}`}
                  className="flex items-center gap-3.5 transition-colors hover:text-blue-600 group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <Phone size={18} />
                  </div>
                  <span className="font-semibold">{contactDetails.phone}</span>
                </a>

                <div className="flex items-center gap-3.5 text-slate-700">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <MapPin size={18} />
                  </div>
                  <span className="font-semibold">{contactDetails.location}</span>
                </div>

                <a
                  href={contactDetails.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 transition-colors hover:text-blue-600 group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <GithubIcon size={18} />
                  </div>
                  <span className="font-semibold">GitHub Profile</span>
                </a>

                <a
                  href={contactDetails.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 transition-colors hover:text-blue-600 group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                    <LinkedinIcon size={18} />
                  </div>
                  <span className="font-semibold">LinkedIn Profile</span>
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-800 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <X size={18} className="text-red-600 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setErrorMessage('')}
                    aria-label="Dismiss error"
                    className="text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              )}

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 flex items-center justify-between gap-3 shadow-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                    <span>Thank you! Your message has been sent successfully.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    aria-label="Dismiss feedback"
                    className="text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              )}

              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    <span className="mb-2 block">Your Name</span>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600"
                      placeholder="Jane Doe"
                    />
                  </label>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    <span className="mb-2 block">Email Address</span>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600"
                      placeholder="jane@example.com"
                    />
                  </label>
                </div>

                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  <span className="mb-2 block">Message</span>
                  <textarea
                    rows="5"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-600"
                    placeholder="Describe your project or opportunity..."
                  />
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-blue-700 hover:shadow-md disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </SectionWrapper>
      </main>

      {/* Project Detail Modal Overlay */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-xs font-medium text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>Designed & Developed by Sandeep V</p>
          <p>© 2026 Sandeep V. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
