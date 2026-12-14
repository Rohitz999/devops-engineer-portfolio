import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

const categories = [
  {
    title: 'Cloud',
    color: 'from-orange-400 to-amber-500',
    skills: ['AWS', 'GCP', 'EC2', 'S3', 'RDS', 'VPC', 'IAM', 'CloudWatch', 'ECR', 'ECS'],
  },
  {
    title: 'DevOps',
    color: 'from-cyan-400 to-blue-500',
    skills: ['Docker', 'Kubernetes', 'K3s', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions', 'ArgoCD', 'CI/CD'],
  },
  {
    title: 'Monitoring',
    color: 'from-emerald-400 to-teal-500',
    skills: ['Prometheus', 'Grafana', 'AWS CloudWatch'],
  },
  {
    title: 'Programming & Scripting',
    color: 'from-violet-400 to-purple-500',
    skills: ['Python', 'Bash', 'YAML', 'Linux', 'Git'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Technologies I use to design, automate, and operate modern cloud infrastructure.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl p-6 sm:p-8 hover:border-cyan-500/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={cn('w-1.5 h-8 rounded-full bg-gradient-to-b', cat.color)} />
                <h3 className="font-display text-xl font-semibold text-slate-100">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="px-3.5 py-1.5 rounded-lg text-sm font-medium bg-slate-800/80 text-slate-300 border border-slate-700/60 hover:border-cyan-500/40 hover:text-cyan-300 hover:bg-cyan-500/5 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
