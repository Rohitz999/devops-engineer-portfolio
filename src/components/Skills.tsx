import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

const categories = [
  {
    title: 'Linux & System Engineering',
    color: 'from-red-400 to-orange-500',
    skills: [
      'RHCSA',
      'RHEL / CentOS / Ubuntu',
      'User & Group Management',
      'Permissions & ACLs',
      'SELinux',
      'LVM & Disk Management',
      'fdisk / parted',
      'systemd & Services',
      'Cron & Job Control',
      'Shell Scripting (Bash)',
      'Process Management',
      'Networking (ip, DNS, routes)',
      'SSH Hardening',
      'Package Mgmt (yum/dnf/rpm)',
      'Backup & Rsync',
      'Troubleshooting & Rescue',
    ],
  },
  {
    title: 'Linux Infrastructure Services',
    color: 'from-amber-400 to-yellow-500',
    skills: [
      'NFS / Samba / FTP / SFTP',
      'DNS',
      'DHCP',
      'Apache / Nginx',
      'HAProxy',
      'Firewall / iptables / firewalld',
      'MySQL / MongoDB',
      'Postfix',
      'RAID',
      'OS Hardening',
      'Nagios / Zabbix',
      'Ethernet Bonding',
      'OpenVPN',
      'SAN / NAS Concepts',
    ],
  },
  {
    title: 'Cloud — AWS',
    color: 'from-orange-400 to-amber-500',
    skills: [
      'EC2',
      'VPC (Subnets, IGW, NAT, Peering)',
      'S3 / EBS / EFS',
      'IAM (Users, Roles, Policies, MFA)',
      'ECS / EKS / ECR / Fargate',
      'ALB / NLB',
      'Auto Scaling',
      'RDS / DynamoDB',
      'Route 53',
      'CloudFront',
      'CloudWatch / CloudTrail',
      'AWS Config',
      'Secrets Manager / KMS',
      'CloudFormation',
      'SQS / SNS',
      'Lambda',
      'WAF',
      'Trusted Advisor',
      '3-Tier Architecture',
    ],
  },
  {
    title: 'DevOps & Automation',
    color: 'from-cyan-400 to-blue-500',
    skills: [
      'Docker',
      'Kubernetes',
      'Terraform',
      'Ansible',
      'Jenkins',
      'GitHub Actions',
      'GitLab CI',
      'Git / GitHub / GitLab',
      'Maven / Gradle / npm',
      'Nginx / Tomcat',
      'JFrog / Nexus',
      'SonarQube',
      'Helm',
      'CI/CD Pipelines',
      'Infrastructure as Code',
    ],
  },
  {
    title: 'Monitoring, Logging & AIOps',
    color: 'from-emerald-400 to-teal-500',
    skills: [
      'Prometheus',
      'Grafana',
      'AlertManager',
      'Loki / Promtail',
      'ELK Stack',
      'AWS CloudWatch',
      'Node Exporter',
      'AIOps Concepts',
      'Anomaly Detection',
      'Incident Correlation',
    ],
  },
  {
    title: 'MLOps',
    color: 'from-fuchsia-400 to-pink-500',
    skills: [
      'ML Pipelines',
      'Model Serving',
      'MLflow',
      'Model Monitoring',
      'Evidently AI',
      'Experiment Tracking',
      'Feature Stores',
      'Kubeflow Basics',
    ],
  },
  {
    title: 'Security & Multi-Cloud',
    color: 'from-violet-400 to-purple-500',
    skills: [
      'IAM Hardening',
      'Secrets Management',
      'SSH Key Management',
      'Least Privilege',
      'SELinux Policies',
      'WAF / Security Groups / NACL',
      'GCP Basics',
      'Azure Basics (VM, VNet, Blob, AD)',
      'Trivy / Image Scanning',
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(34,211,238,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.5) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />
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
            RHCSA-level Linux · Infrastructure services · AWS architecture · DevOps automation · Monitoring · MLOps
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              whileHover={{ y: -5, scale: 1.01 }}
              className="glass rounded-2xl p-6 hover:border-cyan-500/25 transition-all duration-300 group"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={cn('w-1.5 h-8 rounded-full bg-gradient-to-b shrink-0', cat.color)} />
                <h3 className="font-display text-lg font-semibold text-slate-100 group-hover:text-white transition-colors leading-snug">
                  {cat.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className="px-2.5 py-1 rounded-lg text-xs sm:text-sm font-medium bg-slate-800/80 text-slate-300 border border-slate-700/60 hover:border-cyan-500/40 hover:text-cyan-300 hover:bg-cyan-500/5 transition-all cursor-default"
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
