import { motion } from 'framer-motion'
import { Cloud, Rocket, Cog, BookOpen } from 'lucide-react'

const stats = [
  { icon: Cloud, label: 'Cloud & DevOps Engineering', value: 'AWS + Multi-Cloud' },
  { icon: Rocket, label: 'Production Deployments', value: 'Reliable Releases' },
  { icon: Cog, label: 'Infrastructure Automation', value: 'IaC & Pipelines' },
  { icon: BookOpen, label: 'Continuous Learning', value: 'Always Leveling Up' },
]

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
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
            <p className="text-slate-400 leading-relaxed">
              My focus is on automation, scalability, high availability, monitoring, and continuous improvement. I believe great infrastructure should be invisible to users and empowering to developers.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass rounded-xl p-6 hover:border-cyan-500/30 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                  <stat.icon className="text-cyan-400" size={24} />
                </div>
                <h3 className="font-semibold text-slate-200 mb-1">{stat.label}</h3>
                <p className="text-sm text-slate-500">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
