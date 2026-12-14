import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'

const responsibilities = [
  'AWS cloud infrastructure management',
  'Production application deployment and release management',
  'CI/CD pipeline management',
  'Infrastructure monitoring and optimization',
  'EC2, ECS, ECR, S3, RDS, VPC, and IAM management',
  'Cloud cost optimization',
  'Docker and Kubernetes implementation',
  'Infrastructure automation',
]

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-indigo-500/30 to-transparent sm:-translate-x-px" />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-10"
          >
            {/* Dot */}
            <div className="absolute left-4 sm:left-1/2 top-2 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)] sm:-translate-x-1.5 z-10" />

            <div className="sm:text-right sm:pr-10 mb-4 sm:mb-0">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-2">
                Current
              </span>
              <h3 className="font-display text-xl font-semibold text-slate-100">DevOps Engineer</h3>
              <p className="text-cyan-400/90 font-medium">Innovatiview India Ltd.</p>
              <p className="text-slate-500 text-sm mt-1">Product Management Department</p>
            </div>

            <div className="glass rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4 text-slate-400">
                <Briefcase size={16} />
                <span className="text-sm">Key Responsibilities</span>
              </div>
              <ul className="space-y-2.5">
                {responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
