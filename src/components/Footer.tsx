import { Github, Linkedin, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-slate-800/60 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <p className="font-display font-semibold text-slate-200">
              <span className="text-gradient">Rohit</span>
            </p>
            <p className="text-sm text-slate-500 mt-1">
              DevOps & Cloud Infrastructure Engineer
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Rohitz999"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/30 transition-all"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/rohitkumarvishwakarma"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/30 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="mailto:rohitvishwa.tech@gmail.com"
              className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/40 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Rohit. Built with React, Three.js & Tailwind CSS.
        </div>
      </div>
    </footer>
  )
}
