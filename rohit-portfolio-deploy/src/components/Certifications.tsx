import { motion } from 'framer-motion'
import { Award, CheckCircle2 } from 'lucide-react'

export function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ rotateY: 6, rotateX: -4, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative max-w-md w-full glass-strong rounded-2xl p-8 border border-orange-500/20 shadow-xl shadow-orange-500/5"
          >
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center shadow-lg">
              <Award className="text-white" size={28} />
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-xl bg-orange-500/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-orange-400">AWS</span>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  AWS Certified Solutions Architect
                </h3>
                <p className="text-sm text-slate-500">Amazon Web Services</p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Validates expertise in designing distributed systems on AWS, covering high availability, cost optimization, security, and operational excellence.
            </p>

            <div className="flex items-center gap-2 text-emerald-400 text-sm">
              <CheckCircle2 size={16} />
              <span>Verified Certification</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
