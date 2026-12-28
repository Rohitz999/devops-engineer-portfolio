import { motion } from 'framer-motion'
import { ExternalLink, Github, GitBranch, Package, Camera, Database, Brain, Activity, Rocket, Boxes } from 'lucide-react'

const projects = [
  {
    title: 'DevOps Mega App — End-to-End CI/CD',
    description:
      'Spring Boot app with a fully automated pipeline: git push → Jenkins (build, tests, SonarQube quality gate) → Docker multi-stage image → Trivy scan → DockerHub → GitOps → ArgoCD → K3s. Live HTTPS in ~2 minutes with zero-downtime rolling updates and email notifications.',
    tech: ['Jenkins', 'SonarQube', 'Docker', 'Trivy', 'ArgoCD', 'K3s', 'Maven', 'Spring Boot', 'cert-manager'],
    icon: Rocket,
    color: 'cyan',
    liveUrl: 'https://app.mechnomax.co.in',
    githubUrl: 'https://github.com/Rohitz999/devops-cicd-app',
    githubGitops: 'https://github.com/Rohitz999/devops-mega-gitops',
    featured: true,
  },
  {
    title: 'Terraform Mega Project — ECS on AWS',
    description:
      'Modular Infrastructure as Code deploying a containerized app on AWS ECS (Fargate) with ALB, VPC networking, IAM roles, multi-AZ public subnets, security groups, and CloudWatch logging. Reusable modules for VPC, ALB, and IAM.',
    tech: ['Terraform', 'AWS ECS', 'Fargate', 'ALB', 'VPC', 'IAM', 'CloudWatch', 'IaC'],
    icon: Boxes,
    color: 'violet',
    githubUrl: 'https://github.com/Rohitz999/terraform-mega-project',
  },
  {
    title: 'Kubernetes & GitOps Infrastructure',
    description:
      'Kubernetes / K3s cluster setup with Git-based configuration management, Kustomize overlays for Dev/Staging/Production, and ArgoCD deployment workflows.',
    tech: ['Kubernetes', 'K3s', 'ArgoCD', 'Kustomize', 'GitOps'],
    icon: GitBranch,
    color: 'indigo',
  },
  {
    title: 'Automated ECR Image Promotion',
    description:
      'Automated Docker image promotion pipelines from Public ECR to Private ECR with production image management and deployment automation.',
    tech: ['ECR', 'Docker', 'CI/CD', 'Automation'],
    icon: Package,
    color: 'violet',
  },
  {
    title: 'CCTV Infrastructure Monitoring',
    description:
      'Camera and device availability monitoring system with online/offline status tracking and a real-time infrastructure monitoring dashboard.',
    tech: ['Monitoring', 'Dashboard', 'Alerting'],
    icon: Camera,
    color: 'emerald',
  },
  {
    title: 'PostgreSQL Database Replication',
    description:
      'PostgreSQL primary-secondary replication setup with automated backup and recovery strategies for high availability.',
    tech: ['PostgreSQL', 'Replication', 'Backup', 'HA'],
    icon: Database,
    color: 'amber',
  },
  {
    title: 'AIOps Anomaly Detection Pipeline',
    description:
      'Intelligent operations layer on top of Prometheus/Grafana — anomaly detection on metrics, alert noise reduction, and automated incident correlation for faster MTTR.',
    tech: ['AIOps', 'Prometheus', 'Grafana', 'Python', 'Anomaly Detection'],
    icon: Activity,
    color: 'rose',
  },
  {
    title: 'MLOps Model Serving Platform',
    description:
      'End-to-end MLOps pipeline: experiment tracking, model registry, containerized model serving on Kubernetes, and continuous model performance monitoring in production.',
    tech: ['MLOps', 'Kubernetes', 'MLflow', 'Docker', 'Model Monitoring'],
    icon: Brain,
    color: 'fuchsia',
  },
]

const colorMap: Record<string, string> = {
  cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 hover:border-cyan-400/40',
  indigo: 'from-indigo-500/20 to-indigo-500/5 border-indigo-500/20 hover:border-indigo-400/40',
  violet: 'from-violet-500/20 to-violet-500/5 border-violet-500/20 hover:border-violet-400/40',
  emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 hover:border-emerald-400/40',
  amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/20 hover:border-amber-400/40',
  rose: 'from-rose-500/20 to-rose-500/5 border-rose-500/20 hover:border-rose-400/40',
  fuchsia: 'from-fuchsia-500/20 to-fuchsia-500/5 border-fuchsia-500/20 hover:border-fuchsia-400/40',
}

const iconColor: Record<string, string> = {
  cyan: 'text-cyan-400 bg-cyan-500/10',
  indigo: 'text-indigo-400 bg-indigo-500/10',
  violet: 'text-violet-400 bg-violet-500/10',
  emerald: 'text-emerald-400 bg-emerald-500/10',
  amber: 'text-amber-400 bg-amber-500/10',
  rose: 'text-rose-400 bg-rose-500/10',
  fuchsia: 'text-fuchsia-400 bg-fuchsia-500/10',
}

type Project = (typeof projects)[number]

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
            Production infrastructure, full CI/CD GitOps pipelines, Terraform IaC, observability, AIOps, and MLOps platforms.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const featured = 'featured' in project && project.featured

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -8 }}
      className={`group relative glass rounded-2xl p-6 border bg-gradient-to-br ${colorMap[project.color]} transition-all duration-300 ${
        featured ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {featured && (
        <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-semibold">
          Featured · Live
        </span>
      )}

      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${iconColor[project.color]}`}>
        <project.icon size={24} />
      </div>

      <h3 className="font-display text-lg font-semibold text-slate-100 mb-3 group-hover:text-cyan-300 transition-colors pr-16">
        {project.title}
      </h3>

      <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-md bg-slate-800/70 text-slate-400 border border-slate-700/50"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 mt-auto">
        {'liveUrl' in project && project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <ExternalLink size={14} />
            Live Demo
          </a>
        )}
        {'githubUrl' in project && project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <Github size={14} />
            {'githubGitops' in project && project.githubGitops ? 'App Repo' : 'GitHub'}
          </a>
        )}
        {'githubGitops' in project && project.githubGitops && (
          <a
            href={project.githubGitops}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <Github size={14} />
            GitOps Repo
          </a>
        )}
        {!('liveUrl' in project) && !('githubUrl' in project) && (
          <span className="inline-flex items-center gap-1.5 text-sm text-cyan-400/80">
            View Details <ExternalLink size={14} />
          </span>
        )}
      </div>
    </motion.article>
  )
}
