import { motion } from 'framer-motion'
import { ExternalLink, Server, GitBranch, Package, Camera, Database } from 'lucide-react'

const projects = [
  {
    title: 'UPESSC Production Infrastructure',
    description: 'End-to-end AWS infrastructure management for production applications including ECS, ECR, RDS, CloudFront, version-controlled releases, and comprehensive monitoring.',
    tech: ['AWS', 'ECS', 'ECR', 'RDS', 'CloudFront', 'IAM'],
    icon: Server,
    color: 'cyan',
  },
  {
    title: 'Kubernetes & GitOps Infrastructure',
    description: 'Kubernetes / K3s cluster setup with Git-based configuration management, Kustomize overlays for Dev/Staging/Production, and ArgoCD deployment workflows.',
    tech: ['Kubernetes', 'K3s', 'ArgoCD', 'Kustomize', 'GitOps'],
    icon: GitBranch,
    color: 'indigo',
  },
  {
    title: 'Automated ECR Image Promotion',
    description: 'Automated Docker image promotion pipelines from Public ECR to Private ECR with production image management and deployment automation.',
    tech: ['ECR', 'Docker', 'CI/CD', 'Automation'],
    icon: Package,
    color: 'violet',
  },
  {
    title: 'CCTV Infrastructure Monitoring',
    description: 'Camera and device availability monitoring system with online/offline status tracking and a real-time infrastructure monitoring dashboard.',
    tech: ['Monitoring', 'Dashboard', 'Alerting'],
    icon: Camera,
    color: 'emerald',
  },
  {
    title: 'PostgreSQL Database Replication',
    description: 'PostgreSQL primary-secondary replication setup with automated backup and recovery strategies for high availability.',
    tech: ['PostgreSQL', 'Replication', 'Backup', 'HA'],
    icon: Database,
    color: 'amber',
  },
]

const colorMap: Record<string, string> = {
  cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 hover:border-cyan-400/40',
  indigo: 'from-indigo-500/20 to-indigo-500/5 border-indigo-500/20 hover:border-indigo-400/40',
  violet: 'from-violet-500/20 to-violet-500/5 border-violet-500/20 hover:border-violet-400/40',
  emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 hover:border-emerald-400/40',
  amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/20 hover:border-amber-400/40',
}

const iconColor: Record<string, string> = {
  cyan: 'text-cyan-400 bg-cyan-500/10',
  indigo: 'text-indigo-400 bg-indigo-500/10',
  violet: 'text-violet-400 bg-violet-500/10',
  emerald: 'text-emerald-400 bg-emerald-500/10',
  amber: 'text-amber-400 bg-amber-500/10',
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Real-world engineering work focused on production reliability, automation, and scalable infrastructure.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className={`group relative glass rounded-2xl p-6 border bg-gradient-to-br ${colorMap[project.color]} transition-all duration-300`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${iconColor[project.color]}`}>
                <project.icon size={24} />
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-100 mb-3 group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-slate-800/70 text-slate-400 border border-slate-700/50">
                    {t}
                  </span>
                ))}
              </div>
              <button className="inline-flex items-center gap-1.5 text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                View Details <ExternalLink size={14} />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
