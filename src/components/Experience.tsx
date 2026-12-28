import { motion } from 'framer-motion'
import { Briefcase, Shield, Server, Cloud } from 'lucide-react'

const experiences = [
  {
    status: 'Current',
    role: 'DevOps Engineer',
    company: 'Innovatiview India Ltd.',
    department: 'Product Management Department',
    icon: Cloud,
    responsibilities: [
      'AWS cloud infrastructure design, management, and architecture',
      'Production application deployment and release management',
      'CI/CD pipeline design and management (GitHub Actions, Jenkins)',
      'Container platforms: ECS, EKS, ECR — build, deploy, and operate',
      'Infrastructure monitoring, observability, and optimization (CloudWatch, Prometheus, Grafana)',
      'Core AWS services: EC2, S3, RDS, VPC, IAM, ALB/NLB, CloudFront',
      'Security services: IAM policies, Secrets Manager, CloudTrail, security groups, least-privilege access',
      'Cloud cost optimization (Compute Optimizer, Trusted Advisor, right-sizing)',
      'Docker and Kubernetes implementation and cluster operations',
      'Infrastructure as Code and automation (Terraform, CloudFormation, shell scripting)',
      'High availability, disaster recovery planning, and backup strategies',
    ],
  },
  {
    status: 'Previous',
    role: 'Cloud DevOps Engineer',
    company: 'IBN Technologies Limited',
    department: 'Cloud & Infrastructure',
    icon: Server,
    responsibilities: [
      'Linux server administration (Red Hat, CentOS, Ubuntu) for production and development environments',
      'User/group management, permissions, disk management (partitions, LVM, filesystems)',
      'Package management, service configuration, system monitoring and performance tuning',
      'AWS services: EC2, S3, VPC, IAM, ELB (ALB/NLB/CLB), ECR, EKS, ECS',
      'Observability & messaging: CloudWatch, CloudTrail, SQS, SNS, SES',
      'Security: Secrets Manager, IAM hardening, security groups, CloudTrail auditing',
      'Content delivery & recovery: CloudFront, AWS DRS, backup strategies',
      'Infrastructure automation with CloudFormation, AWS CLI, and shell scripting',
      'High-availability application deployments and disaster recovery planning',
      'Cost and performance optimization using Compute Optimizer and Trusted Advisor',
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Hands-on cloud architecture, container platforms (ECS / EKS / ECR), security hardening, and production operations.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-indigo-500/40 to-transparent sm:-translate-x-px" />

          <div className="space-y-16 sm:space-y-20">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-10"
              >
                {/* Dot */}
                <div
                  className={`absolute left-4 sm:left-1/2 top-2 w-3.5 h-3.5 rounded-full shadow-[0_0_14px_rgba(34,211,238,0.55)] sm:-translate-x-[7px] z-10 ${
                    exp.status === 'Current' ? 'bg-cyan-400' : 'bg-indigo-400'
                  }`}
                />

                {/* Left meta */}
                <div className={`sm:pr-10 mb-4 sm:mb-0 ${idx % 2 === 1 ? 'sm:order-2 sm:pl-10 sm:pr-0 sm:text-left' : 'sm:text-right'}`}>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border mb-2 ${
                      exp.status === 'Current'
                        ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25'
                        : 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25'
                    }`}
                  >
                    {exp.status}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-slate-100">{exp.role}</h3>
                  <p className="text-cyan-400/90 font-medium mt-0.5">{exp.company}</p>
                  <p className="text-slate-500 text-sm mt-1">{exp.department}</p>
                </div>

                {/* Right card */}
                <div className={`glass rounded-2xl p-6 sm:p-7 hover:border-cyan-500/20 transition-all ${idx % 2 === 1 ? 'sm:order-1' : ''}`}>
                  <div className="flex items-center gap-2 mb-4 text-slate-400">
                    <Briefcase size={16} />
                    <span className="text-sm">Key Responsibilities</span>
                  </div>
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Highlight chips */}
                  <div className="mt-5 pt-4 border-t border-slate-700/50 flex flex-wrap gap-2">
                    {idx === 0 ? (
                      <>
                        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          <Server size={12} /> ECS · EKS · ECR
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                          <Shield size={12} /> Security · IAM · Secrets
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                          Architecture · IaC
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-orange-500/10 text-orange-300 border border-orange-500/20">
                          Linux Admin · LVM
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                          ELB · CloudFront · DRS
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-violet-500/10 text-violet-300 border border-violet-500/20">
                          CloudFormation · CLI
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
