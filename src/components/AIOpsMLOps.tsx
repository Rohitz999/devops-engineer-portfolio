import { motion } from 'framer-motion'
import { Activity, Brain, LineChart, Workflow, Shield, Cpu } from 'lucide-react'

const pillars = [
  {
    icon: Activity,
    title: 'AIOps',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    points: [
      'Anomaly detection on metrics & logs',
      'Alert noise reduction & correlation',
      'Automated incident response paths',
      'Root-cause suggestions from telemetry',
    ],
  },
  {
    icon: Brain,
    title: 'MLOps',
    color: 'text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20',
    points: [
      'Reproducible ML training pipelines',
      'Model registry & versioning',
      'Containerized model serving on K8s',
      'Production model performance monitoring',
    ],
  },
]

const capabilities = [
  { icon: LineChart, label: 'Observability-first design' },
  { icon: Workflow, label: 'CI/CD for models & infra' },
  { icon: Shield, label: 'Reliable production guardrails' },
  { icon: Cpu, label: 'Scalable inference workloads' },
]

export function AIOpsMLOps() {
  return (
    <section id="aiops-mlops" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/10 to-fuchsia-950/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">AIOps</span> &amp;{' '}
            <span className="text-gradient">MLOps</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Bridging intelligent operations with production machine learning — from telemetry to models that stay reliable in the real world.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-emerald-400 via-cyan-400 to-fuchsia-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-7 sm:p-8 border hover:border-cyan-500/20 transition-all"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${pillar.color}`}>
                <pillar.icon size={24} />
              </div>
              <h3 className="font-display text-2xl font-semibold text-slate-100 mb-4">{pillar.title}</h3>
              <ul className="space-y-3">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/80 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
              className="glass rounded-xl p-4 flex items-center gap-3 hover:border-cyan-500/25 transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-slate-800/80 flex items-center justify-center shrink-0">
                <cap.icon size={18} className="text-cyan-400" />
              </div>
              <span className="text-sm text-slate-300 font-medium">{cap.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
