import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Download, Mail, ArrowRight } from 'lucide-react'
import { HeroScene } from './3d/HeroScene'

const roles = [
  'DevOps Engineer',
  'AWS Cloud Engineer',
  'Kubernetes Enthusiast',
  'Infrastructure Automation Engineer',
  'AIOps Engineer',
  'MLOps Engineer',
]

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [display, setDisplay] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && display === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && display === '') {
      setIsDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    } else {
      timeout = setTimeout(() => {
        setDisplay((prev) =>
          isDeleting ? current.substring(0, prev.length - 1) : current.substring(0, prev.length + 1)
        )
      }, isDeleting ? 40 : 70)
    }
    return () => clearTimeout(timeout)
  }, [display, isDeleting, roleIndex])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Full 3D Background */}
      <HeroScene />

      {/* Gradient overlays for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080B12]/70 via-transparent to-[#080B12] z-[1] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080B12]/85 via-transparent to-[#080B12]/50 z-[1] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-cyan-400 font-medium mb-4 tracking-wide text-sm uppercase">
              Cloud · DevOps · AIOps · MLOps
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-3">
              Hi, I'm <span className="text-gradient">Rohit</span>
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl text-slate-300 font-medium mb-2">
              DevOps Engineer | Cloud Infrastructure Engineer
            </h2>
            <div className="h-8 sm:h-10 mb-6">
              <span className="text-lg sm:text-xl text-cyan-300 font-medium">
                {display}
                <span className="animate-pulse text-cyan-400">|</span>
              </span>
            </div>
            <p className="text-slate-400 text-base sm:text-lg max-w-xl mb-8 leading-relaxed">
              Building scalable cloud infrastructure, automating deployments, engineering reliable systems, and applying AIOps &amp; MLOps for intelligent operations and ML lifecycle automation.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 text-slate-900 font-semibold hover:bg-cyan-400 transition-all glow-cyan group"
              >
                Explore My Work
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/10 transition-all"
              >
                <Download size={18} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass text-slate-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <Mail size={18} />
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </motion.a>
    </section>
  )
}
