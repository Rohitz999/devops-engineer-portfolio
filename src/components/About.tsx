import { motion } from 'framer-motion'
import { Cloud, Rocket, Cog, BookOpen, Brain, Activity } from 'lucide-react'

const stats = [
  { icon: Cloud, label: 'Cloud & DevOps Engineering', value: 'AWS + Multi-Cloud' },
  { icon: Rocket, label: 'Production Deployments', value: 'Reliable Releases' },
  { icon: Cog, label: 'Infrastructure Automation', value: 'IaC & Pipelines' },
  { icon: Activity, label: 'AIOps & Observability', value: 'Intelligent Ops' },
  { icon: Brain, label: 'MLOps Pipelines', value: 'Model Lifecycle' },
  { icon: BookOpen, label: 'Continuous Learning', value: 'Always Leveling Up' },
]

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8 sm:p-10"
          >
            <p className="text-slate-300 leading-relaxed text-lg mb-6">
              I'm a DevOps Engineer passionate about cloud infrastructure, automation, deployment strategies, and building reliable production environments. I work on designing, managing, and optimizing cloud-based systems using AWS and modern DevOps tools.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              My focus is on automation, scalability, high availability, monitoring, and continuous improvement — extended into <span className="text-cyan-400/90">AIOps</span> for intelligent operations and <span className="text-fuchsia-400/90">MLOps</span> for production ML systems.
            </p>
            <p className="text-slate-500 text-sm leading-relaxed">
              I believe great infrastructure should be invisible to users, empowering to developers, and self-healing where possible.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass rounded-xl p-5 hover:border-cyan-500/30 transition-all group"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="w-11 h-11 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-3 group-hover:bg-cyan-500/20 transition-colors">
                  <stat.icon className="text-cyan-400" size={22} />
                </div>
                <h3 className="font-semibold text-slate-200 mb-1 text-sm">{stat.label}</h3>
                <p className="text-xs text-slate-500">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
