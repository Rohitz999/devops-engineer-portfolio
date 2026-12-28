import { motion } from 'framer-motion'
import { Target } from 'lucide-react'

const goals = [
  { title: 'Advanced RHCSA / Linux Hardening', progress: 80 },
  { title: 'Google Cloud Platform (GCP)', progress: 40 },
  { title: 'Advanced Kubernetes', progress: 65 },
  { title: 'Terraform & Infrastructure as Code', progress: 70 },
  { title: 'GitOps and ArgoCD', progress: 75 },
  { title: 'AIOps & Intelligent Observability', progress: 55 },
  { title: 'MLOps & Model Lifecycle', progress: 50 },
  { title: 'Multi-Cloud Engineering', progress: 35 },
  { title: 'Cloud Architecture', progress: 55 },
]

export function Learning() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-fuchsia-950/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Learning & <span className="text-gradient">Future Goals</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Continuously expanding expertise across cloud platforms, AIOps, MLOps, and modern infrastructure practices.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-5">
          {goals.map((goal, i) => (
            <motion.div
              key={goal.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="glass rounded-xl p-5 hover:border-cyan-500/20 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <Target size={16} className="text-cyan-400" />
                  <span className="text-slate-200 font-medium text-sm sm:text-base">{goal.title}</span>
                </div>
                <span className="text-xs text-slate-500">{goal.progress}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${goal.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.06, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
