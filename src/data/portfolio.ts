import { syncLegacySocialFields, type SocialLink } from '../lib/socials';
import { safeMediaSrc } from '../lib/sanitize';
import { DEFAULT_BLOG_POSTS } from './blog-seed';

export type { SocialLink };

export type ContainerColor = 'navy' | 'rust' | 'teal' | 'gold' | 'purple' | 'cobalt' | 'olive' | 'crimson';
export type ProjectStatus = 'In Development' | 'Running' | 'Maintaining' | 'Done' | 'Paused' | 'Archived';
export type PortStatus = 'past' | 'current' | 'planned';

export const PROJECT_STATUS_OPTIONS: ProjectStatus[] = [
  'Running',
  'In Development',
  'Maintaining',
  'Done',
  'Paused',
  'Archived',
];

export function getProjectStatusMeta(status: ProjectStatus): { tone: string; color: string } {
  switch (status) {
    case 'Running':
      return { tone: 'running', color: '#1C5A4C' };
    case 'In Development':
      return { tone: 'dev', color: '#8A3120' };
    case 'Maintaining':
      return { tone: 'maintaining', color: '#1D4466' };
    case 'Done':
      return { tone: 'done', color: '#5C4600' };
    case 'Paused':
      return { tone: 'paused', color: '#3E4951' };
    case 'Archived':
      return { tone: 'archived', color: '#4C555C' };
  }
}

export interface ContainerPalette {
  id: ContainerColor;
  label: string;
  bg: string;
  dark: string;
  ink: string;
}

export const CONTAINER_PALETTE: Record<ContainerColor, ContainerPalette> = {
  navy: { id: 'navy', label: 'Harbor Navy', bg: '#24527A', dark: '#14334F', ink: '#FFFFFF' },
  rust: { id: 'rust', label: 'Oxide Rust', bg: '#A6402B', dark: '#6E2A1C', ink: '#FFFFFF' },
  teal: { id: 'teal', label: 'Yard Teal', bg: '#2F6B5E', dark: '#1C443B', ink: '#FFFFFF' },
  gold: { id: 'gold', label: 'Crane Gold', bg: '#C99700', dark: '#8C6A00', ink: '#1B232B' },
  purple: { id: 'purple', label: 'Telemetry Plum', bg: '#6E4B7E', dark: '#45304F', ink: '#FFFFFF' },
  cobalt: { id: 'cobalt', label: 'Ocean Cobalt', bg: '#1E6091', dark: '#123C5C', ink: '#FFFFFF' },
  olive: { id: 'olive', label: 'Cargo Olive', bg: '#4F6D3A', dark: '#324624', ink: '#FFFFFF' },
  crimson: { id: 'crimson', label: 'Signal Crimson', bg: '#8F2D46', dark: '#5C1B2C', ink: '#FFFFFF' },
};

export const CONTAINER_COLORS: ContainerColor[] = ['navy', 'rust', 'teal', 'gold', 'purple', 'cobalt', 'olive', 'crimson'];

export interface Identity {
  name: string;
  role: string;
  location: string;
  email: string;
  yearsExperience: string;
  homePort: string;
  sealNumber: string;
  sealText: string;
  shipName: string;
  heroTagline: string;
  bio: string;
  contactIntro: string;
  resumeUrl?: string;
  resumeLabel?: string;
  resumeUpdatedAt?: string;
  avatar?: string;
  avatarUpdatedAt?: string;
  avatarPosX?: number;
  avatarPosY?: number;
  avatarZoom?: number;
  linkedin: { handle: string; url: string };
  github: { handle: string; url: string };
  youtube?: { handle: string; url: string };
  socials?: SocialLink[];
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  color?: ContainerColor;
  status?: 'ACTIVE' | 'SYNCING';
  tag?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate?: string;
  year: string;
  credentialId?: string;
  credentialUrl?: string;
  badge?: string;
}

export interface ImageFrame {
  x: number;
  y: number;
  zoom: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  startDate?: string;
  endDate?: string;
  period: string;
  isCurrent?: boolean;
  portStatus: PortStatus;
  bullets: string[];
  tags?: string[];
  companyLogo?: string;
  companyLogoFrame?: ImageFrame;
  companyUrl?: string;
  companyAbout?: string;
  location?: string;
  media?: ProjectMedia[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  startYear: string;
  endYear: string;
  startDate?: string;
  endDate?: string;
  period?: string;
  description?: string;
  logo?: string;
  logoFrame?: ImageFrame;
  badge?: string;
}

export interface ProjectMedia {
  src: string;
  caption?: string;
  posX?: number;
  posY?: number;
  zoom?: number;
}

export interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  color: ContainerColor;
  featuredInHero: boolean;
  containerCode: string;
  shortDesc: string;
  description: string;
  features: string[];
  tags: string[];
  link: string;
  websiteUrl?: string;
  icon?: string;
  iconFrame?: ImageFrame;
  thumbnail?: string;
  thumbnailFrame?: ImageFrame;
  media: ProjectMedia[];
  videoUrl?: string;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  pubDate: string;
  updatedDate?: string;
  category: string;
  tags: string[];
  draft?: boolean;
  pinned?: boolean;
  coverImage?: string;
  coverFrame?: ImageFrame;
  containerCode?: string;
  projectRepo?: string;
  content: string;
  source?: 'repo' | 'cms';
}

export interface ActivityLogItem {
  id: string;
  text: string;
  when: string;
  color: ContainerColor;
}

export interface CaseStudy {
  id: string;
  code: string;
  title: string;
  domain: string;
  color: ContainerColor;
  summary: string;
  challenge: string;
  architecture: string;
  diagram?: string;
  impact: string[];
  tags: string[];
}

export type ShowcaseKind = 'Video Demo' | 'Tech Talk' | 'Mentoring' | 'Workshop';

export interface ShowcaseItem {
  id: string;
  title: string;
  kind: ShowcaseKind;
  color: ContainerColor;
  date?: string;
  summary: string;
  videoUrl?: string;
  poster?: string;
  linkUrl?: string;
  linkLabel?: string;
  tags: string[];
}

export interface InfraEntry {
  name: string;
  role: string;
  detail: string;
  url?: string;
}

export interface InfraGroup {
  id: string;
  title: string;
  color: ContainerColor;
  description?: string;
  items: InfraEntry[];
}

export type HighlightKind = 'Helm Chart' | 'GitHub Org' | 'Open Source' | 'Honor' | 'Award';

export interface OpenSourceHighlight {
  id: string;
  title: string;
  kind: HighlightKind;
  org: string;
  year: string;
  summary: string;
  url?: string;
  badge?: string;
}

export interface PortfolioData {
  identity: Identity;
  skills: Skill[];
  certifications: Certification[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: Project[];
  caseStudies: CaseStudy[];
  showcases: ShowcaseItem[];
  portInfra: InfraGroup[];
  highlights: OpenSourceHighlight[];
  blog: BlogPostItem[];
  recentActivity: ActivityLogItem[];
}

export function normalizeContainerColor(raw: unknown, fallback: ContainerColor = 'navy'): ContainerColor {
  const s = String(raw ?? '').trim().toLowerCase();
  if (
    s === 'navy' ||
    s === 'rust' ||
    s === 'teal' ||
    s === 'gold' ||
    s === 'purple' ||
    s === 'cobalt' ||
    s === 'olive' ||
    s === 'crimson'
  ) {
    return s;
  }
  if (s === 'blue') return 'navy';
  if (s === 'emerald' || s === 'green') return 'teal';
  if (s === 'orange' || s === 'red') return 'rust';
  if (s === 'yellow' || s === 'amber') return 'gold';
  return fallback;
}

const CARGO_SPREAD_ORDER: ContainerColor[] = ['navy', 'teal', 'rust', 'gold', 'purple', 'cobalt', 'olive', 'crimson'];

/**
 * Resolves display colors for each Cargo skill item.
 * Honors explicit per-tool color variety, while automatically spreading contrasting
 * container paint colors when a category (or the entire manifest) uses a single uniform color.
 */
export function resolveCargoSkillColors(skills: Skill[]): ContainerColor[] {
  const resolved = new Array<ContainerColor>(skills.length);
  const groups = new Map<string, number[]>();

  skills.forEach((s, idx) => {
    const cat = String(s.category || 'Infrastructure').trim();
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat)!.push(idx);
  });

  const explicitColors = skills.map((s) => (s.color ? normalizeContainerColor(s.color) : null));
  const nonNullExplicit = explicitColors.filter((c): c is ContainerColor => Boolean(c));
  const globalAllUniform = nonNullExplicit.length > 0 && new Set(nonNullExplicit).size === 1;

  let groupIdx = 0;
  for (const [, indices] of groups.entries()) {
    const groupColors = indices.map((i) => explicitColors[i]);
    const definedGroupColors = groupColors.filter((c): c is ContainerColor => Boolean(c));
    const categoryUniform =
      indices.length >= 2 &&
      (definedGroupColors.length === 0 || new Set(definedGroupColors).size === 1) &&
      definedGroupColors.length <= indices.length;

    if (categoryUniform) {
      const firstColor = definedGroupColors[0] ?? null;
      const anchorIdx = firstColor
        ? Math.max(0, CARGO_SPREAD_ORDER.indexOf(firstColor))
        : (groupIdx * 2) % CARGO_SPREAD_ORDER.length;
      const groupShift = groupIdx > 0 && (!firstColor || globalAllUniform) ? groupIdx * 2 : 0;

      indices.forEach((skillIdx, localIdx) => {
        resolved[skillIdx] =
          CARGO_SPREAD_ORDER[(anchorIdx + localIdx + groupShift) % CARGO_SPREAD_ORDER.length];
      });
    } else if (indices.length === 1) {
      const skillIdx = indices[0];
      const explicit = explicitColors[skillIdx];
      if (globalAllUniform && groups.size >= 2) {
        const anchorIdx = explicit ? Math.max(0, CARGO_SPREAD_ORDER.indexOf(explicit)) : 0;
        resolved[skillIdx] = CARGO_SPREAD_ORDER[(anchorIdx + groupIdx) % CARGO_SPREAD_ORDER.length];
      } else {
        resolved[skillIdx] = explicit ?? CARGO_SPREAD_ORDER[groupIdx % CARGO_SPREAD_ORDER.length];
      }
    } else {
      indices.forEach((skillIdx, localIdx) => {
        const explicit = explicitColors[skillIdx];
        resolved[skillIdx] =
          explicit ?? CARGO_SPREAD_ORDER[(groupIdx * 2 + localIdx) % CARGO_SPREAD_ORDER.length];
      });
    }
    groupIdx++;
  }

  return resolved;
}

export function normalizeProjectStatus(raw: unknown): ProjectStatus {
  const s = String(raw ?? '').trim().toLowerCase();
  if (s === 'running' || s === 'online' || s === 'live' || s === 'đang chạy') return 'Running';
  if (s === 'maintaining' || s === 'active maintenance' || s === 'đang bảo trì') return 'Maintaining';
  if (s === 'done' || s === 'completed' || s === 'finished' || s === 'hoàn thành') return 'Done';
  if (s === 'archived' || s === 'archive' || s === 'deprecated' || s === 'lưu trữ') return 'Archived';
  if (s === 'paused' || s === 'maintenance' || s === 'tạm dừng') return 'Paused';
  if (s === 'in development' || s === 'dev' || s === 'đang phát triển') return 'In Development';
  return 'Running';
}

function clampFiniteNumber(val: unknown, min: number, max: number, fallback: number): number {
  const n = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function normalizeImageFrame(raw?: Partial<ImageFrame> | null): ImageFrame | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  return {
    x: Math.round(clampFiniteNumber(raw.x, 0, 100, 50)),
    y: Math.round(clampFiniteNumber(raw.y, 0, 100, 50)),
    zoom: Number(clampFiniteNumber(raw.zoom, 1, 2.5, 1).toFixed(2)),
  };
}

export function getImageFrameStyle(
  frame?: Partial<ImageFrame> | null,
  fit: 'cover' | 'contain' = 'cover',
): string {
  const x = clampFiniteNumber(frame?.x, 0, 100, 50);
  const y = clampFiniteNumber(frame?.y, 0, 100, 50);
  const zoom = clampFiniteNumber(frame?.zoom, 1, 2.5, 1);
  if (fit === 'contain') {
    if (x === 50 && y === 50 && zoom === 1) {
      return 'object-fit: contain; object-position: 50% 50%;';
    }
    const tx = Number(((50 - x) * 0.8).toFixed(2));
    const ty = Number(((50 - y) * 0.8).toFixed(2));
    return `object-fit: contain; object-position: 50% 50%; transform: translate(${tx}%, ${ty}%) scale(${zoom}); transform-origin: 50% 50%;`;
  }
  return `object-fit: cover; object-position: ${x}% ${y}%; transform: scale(${zoom}); transform-origin: ${x}% ${y}%;`;
}

export function getAvatarImageStyle(identity?: Partial<Identity> | null): string {
  const x = clampFiniteNumber(identity?.avatarPosX, 0, 100, 50);
  const y = clampFiniteNumber(identity?.avatarPosY, 0, 100, 50);
  const zoom = clampFiniteNumber(identity?.avatarZoom, 1, 2.5, 1);
  return `object-position: ${x}% ${y}%; transform: scale(${zoom}); transform-origin: ${x}% ${y}%;`;
}

export function generateIsoContainerCode(prefix: 'TQDU' | 'TQGU' | 'TQBU', seed: string, checkDigit?: number): string {
  let hash = 0;
  const clean = String(seed || 'container');
  for (let i = 0; i < clean.length; i++) {
    hash = ((hash << 5) - hash + clean.charCodeAt(i)) | 0;
  }
  const abs = Math.abs(hash);
  if (prefix === 'TQBU') {
    const hex = (abs >>> 0).toString(16).toUpperCase().padStart(6, '0').slice(0, 6);
    return `TQBU ${hex}`;
  }
  const num = String((abs % 899999) + 100000);
  const digit = checkDigit ?? (abs % 9) + 1;
  return `${prefix} ${num} ${digit}`;
}

export function resolveAvatarUrl(data?: Partial<PortfolioData> | null): string {
  const raw = String(data?.identity?.avatar ?? '').trim();
  const safe = safeMediaSrc(raw);
  if (!safe) return '';
  const rev = data?.identity?.avatarUpdatedAt ? String(data.identity.avatarUpdatedAt).trim() : '';
  if (!rev || /^data:/i.test(safe)) return safe;
  const sep = safe.includes('?') ? '&' : '?';
  return `${safe}${sep}v=${encodeURIComponent(rev)}`;
}

const DEFAULT_CATEGORY_COLORS: Record<string, ContainerColor> = {
  orchestration: 'navy',
  'cloud & infrastructure': 'navy',
  packaging: 'teal',
  'ci/cd': 'rust',
  'ci/cd & automation': 'rust',
  observability: 'purple',
  'observability & monitoring': 'purple',
  data: 'gold',
  'linux & networking': 'teal',
};

export function resolveCategoryColor(category: string, index = 0): ContainerColor {
  const key = String(category || '').trim().toLowerCase();
  if (DEFAULT_CATEGORY_COLORS[key]) return DEFAULT_CATEGORY_COLORS[key];
  return CONTAINER_COLORS[index % CONTAINER_COLORS.length];
}

export const defaultPortfolioData: PortfolioData = {
  identity: {
    name: 'Ritesh Sharma', role: 'DevOps Engineer', location: 'Faridabad, Haryana, India',
    email: 's.ritesh1326@gmail.com', yearsExperience: 'Since 2026', homePort: 'sharmaritesh-01.github.io',
    sealNumber: '28', sealText: 'AWS · CI/CD · OBSERVABILITY · AUTOMATION', shipName: 'MV RITESH SHARMA',
    heroTagline: 'DevOps Engineer managing production and QA infrastructure across four client projects and 28 servers. Focused on reliable AWS operations, Jenkins automation, containerized deployments, monitoring, and incident response.',
    bio: 'I work as a DevOps Engineer at Techybex Pvt. Ltd., supporting production and QA environments across multiple client projects. My day-to-day work includes AWS infrastructure, Linux and Windows servers, CI/CD pipelines, Docker operations, monitoring, backup and recovery, and troubleshooting production issues.\\n\\nI have built Jenkins pipelines to reduce manual deployment effort, migrated a production Neo4j database to a dedicated Docker Compose host with data validation, deployed multi-tier QA environments, and implemented monitoring with Prometheus, Grafana, Nagios and CloudWatch. I also work on AWS cost optimization, endpoint patch management, and infrastructure automation.\\n\\nI enjoy learning by building practical projects and documenting the decisions, commands, and operational steps behind them.',
    contactIntro: 'For DevOps, cloud infrastructure, automation, or engineering opportunities, feel free to get in touch.',
    resumeUrl: 'https://github.com/sharmaritesh-01/portfolio/raw/refs/heads/main/resume/Ritesh_Sharma_DevOps.pdf', resumeLabel: 'Download Resume',
    github: { handle: '@sharmaritesh-01', url: 'https://github.com/sharmaritesh-01' },
    linkedin: { handle: 'ritesh-sharma-b1449b23a', url: 'https://linkedin.com/in/ritesh-sharma-b1449b23a' },
  },
  skills: [
    { id:'aws',name:'AWS (EC2, S3, VPC, IAM, RDS)',category:'Cloud & Infrastructure',color:'navy' },
    { id:'alb-asg',name:'ALB & Auto Scaling',category:'Cloud & Infrastructure',color:'cobalt' },
    { id:'route53',name:'Route 53 & CloudFront',category:'Cloud & Infrastructure',color:'teal' },
    { id:'eventbridge',name:'EventBridge & Lambda',category:'Cloud & Infrastructure',color:'gold' },
    { id:'jenkins',name:'Jenkins CI/CD',category:'CI/CD & Containers',color:'rust' },
    { id:'git',name:'Git & GitHub',category:'CI/CD & Containers',color:'navy' },
    { id:'docker',name:'Docker & Docker Compose',category:'CI/CD & Containers',color:'cobalt' },
    { id:'terraform',name:'Terraform',category:'Automation & IaC',color:'purple' },
    { id:'ansible',name:'Ansible',category:'Automation & IaC',color:'rust' },
    { id:'bash',name:'Bash Scripting',category:'Automation & IaC',color:'olive' },
    { id:'prometheus',name:'Prometheus',category:'Monitoring & Reliability',color:'rust' },
    { id:'grafana',name:'Grafana',category:'Monitoring & Reliability',color:'gold' },
    { id:'cloudwatch',name:'AWS CloudWatch',category:'Monitoring & Reliability',color:'navy' },
    { id:'nagios',name:'Nagios / NRPE',category:'Monitoring & Reliability',color:'teal' },
    { id:'linux',name:'Linux (Ubuntu)',category:'Operating Systems & Data',color:'olive' },
    { id:'windows',name:'Windows Server',category:'Operating Systems & Data',color:'cobalt' },
    { id:'mysql',name:'MySQL',category:'Operating Systems & Data',color:'purple' },
    { id:'network',name:'VPC, VPN, WAF & Network Firewall',category:'Networking & Security',color:'crimson' },
    { id:'ssl',name:'SSL/TLS & Security Groups',category:'Networking & Security',color:'rust' },
    { id:'endpoint',name:'ManageEngine Endpoint Central',category:'Networking & Security',color:'teal' },
    { id:'k8s',name:'Kubernetes Fundamentals',category:'Automation & IaC',color:'navy',tag:'Fundamentals' },
  ],
  certifications: [
    {id:'aws-saa',name:'AWS Certified Solutions Architect – Associate',issuer:'Amazon Web Services',year:'2026',badge:'AWS SAA'},
    {id:'aws-ccp',name:'AWS Certified Cloud Practitioner',issuer:'Amazon Web Services',year:'2025',badge:'AWS CCP'},
  ],
  experience: [{
    id:'techybex-devops',role:'DevOps Engineer',company:'Techybex Pvt. Ltd.',location:'India',
    startDate:'2026-01',period:'January 2026 — Present',isCurrent:true,portStatus:'current',
    bullets:[
      'Operate production and QA environments across four client projects, supporting 28 servers (25 Linux and 3 Windows) across two production AWS accounts and one QA account.',
      'Manage AWS infrastructure including EC2, VPC, IAM, S3, EBS, Route 53, CloudFront, ALB and Auto Scaling; configure security groups, NACLs, VPN, WAF, Network Firewall and TLS.',
      'Build and maintain 10+ Jenkins CI/CD pipelines integrated with Git and GitHub webhooks, reducing manual deployment steps; typical pipeline completion is about one minute or less.',
      'Migrated a production Neo4j database to a dedicated Docker Compose host using cold backups, SHA-256 checksums, rehearsal, and post-migration validation of nodes, relationships, constraints and indexes.',
      'Deployed a three-tier QA environment (frontend, backend and MySQL) using Docker Compose, with access restricted to approved IP addresses and end-to-end client validation.',
      'Reduced AWS costs by approximately $80 against earlier bills through EventBridge and Lambda start/stop schedules and instance rightsizing.',
      'Resolved a production outage caused by Docker Snap auto-refresh by configuring container restart policies and validating service recovery.',
      'Implement monitoring with Prometheus, Grafana, Nagios/NRPE, Windows Exporter, Bash and CloudWatch; investigate incidents using application logs, service status and system resource metrics.',
      'Support MySQL operations including connection troubleshooting, query analysis, metadata lock investigation, replication, binary logs, backup and disaster-recovery monitoring.',
      'Manage employee endpoint patching with ManageEngine Endpoint Central and configure email notifications for missing Critical and Important updates.'
    ],tags:['AWS','Jenkins','Docker','Prometheus','Grafana','Linux','MySQL','Incident Response'],media:[]
  }],
  education:[
    {id:'mca-ignou',school:'Indira Gandhi National Open University (IGNOU)',degree:'Master of Computer Applications (MCA)',startYear:'2023',endYear:'2025',period:'2023 — 2025',badge:'MCA'},
    {id:'ba-du',school:'University of Delhi',degree:'Bachelor of Arts (B.A.)',startYear:'2019',endYear:'2022',period:'2019 — 2022',badge:'B.A.'}
  ],
  projects:[
    {id:'aws-wordpress-ha',title:'AWS WordPress — High Availability & Auto Scaling',status:'Done',color:'navy',featuredInHero:true,containerCode:'AWS HA-01',shortDesc:'A highly available WordPress deployment using EC2, Application Load Balancer, Auto Scaling and Amazon RDS MySQL.',description:'Designed and deployed a scalable WordPress hosting environment on AWS. Application instances run behind an Application Load Balancer, with Auto Scaling for compute capacity and Amazon RDS MySQL for managed database storage.',features:['VPC networking with controlled public and private access','Application Load Balancer with target groups and health checks','EC2 Auto Scaling for application availability','Amazon RDS MySQL as the managed database tier','Security groups and network-level access controls'],tags:['AWS','EC2','ALB','Auto Scaling','RDS MySQL','VPC'],link:'https://github.com/sharmaritesh-01/aws-wordpress-HA-autoscaling',media:[]},
    {id:'self-healing-devops',title:'AWS Self-Healing DevOps Platform',status:'In Development',color:'teal',featuredInHero:true,containerCode:'AUTO-02',shortDesc:'A learning project exploring infrastructure as code and automated recovery workflows on AWS.',description:'An evolving project to build a self-healing DevOps platform using Terraform and AWS. The repository documents implementation in phases, from infrastructure provisioning through automation and recovery workflows.',features:['Terraform-based infrastructure organized by environment','Reusable configuration and version constraints','Step-by-step implementation documentation','Planned AWS monitoring and automated remediation stages'],tags:['AWS','Terraform','Linux','Bash','DevOps Automation'],link:'https://github.com/sharmaritesh-01/aws-self-healing-devops-platform',media:[]},
    {id:'observability',title:'Infrastructure Monitoring & Alerting',status:'Running',color:'purple',featuredInHero:true,containerCode:'OBS-03',shortDesc:'Prometheus, Grafana and Loki monitoring with infrastructure dashboards and actionable alerts.',description:'Implemented infrastructure observability using Prometheus, Grafana, Loki and exporters. Configured dashboards and alert rules for CPU, memory, disk, disk I/O, HTTP response time and service availability.',features:['Prometheus metrics collection with Node Exporter and Windows Exporter','Grafana dashboards for Linux and Windows infrastructure','CPU, memory, disk and HTTP blackbox alerting','Loki log monitoring and alerting for application logs'],tags:['Prometheus','Grafana','Loki','Node Exporter','Windows Exporter'],link:'https://github.com/sharmaritesh-01',media:[]},
    {id:'jenkins-cicd',title:'Jenkins CI/CD Pipeline Automation',status:'Running',color:'rust',featuredInHero:false,containerCode:'CICD-04',shortDesc:'Automated build and deployment workflows using Jenkins, Git and GitHub webhooks.',description:'Built and maintained more than ten Jenkins pipelines to standardize application delivery and reduce manual deployment work across client environments.',features:['Git and GitHub webhook integration','Automated build and deployment stages','Pipeline troubleshooting and operational support','Typical pipeline completion in around one minute or less'],tags:['Jenkins','Git','GitHub','CI/CD','Automation'],link:'https://github.com/sharmaritesh-01',media:[]},
    {id:'neo4j-migration',title:'Production Neo4j Docker Migration',status:'Done',color:'gold',featuredInHero:false,containerCode:'DATA-05',shortDesc:'Migrated a production Neo4j database to a dedicated Docker Compose host with verified data integrity.',description:'Planned and executed a production migration using cold backups, SHA-256 checksums and a rehearsal run. Validated graph counts, constraints and indexes after the move to confirm data integrity.',features:['Cold backup and SHA-256 checksum verification','Migration rehearsal before production cutover','Docker Compose deployment on a dedicated host','Post-migration validation of nodes, relationships, constraints and indexes'],tags:['Docker','Docker Compose','Neo4j','Backup','Migration'],link:'https://github.com/sharmaritesh-01',media:[]}
  ],
  caseStudies:[
    {id:'case-ha',code:'AWS-01',title:'Highly Available WordPress on AWS',domain:'Cloud Architecture',color:'navy',summary:'A scalable WordPress architecture using EC2, ALB, Auto Scaling and RDS MySQL.',challenge:'Provide a resilient web hosting platform while separating application compute from managed database storage.',architecture:'VPC networking with EC2 application instances registered behind an Application Load Balancer, Auto Scaling for capacity, and Amazon RDS MySQL for persistent data.',impact:['Application and database tiers are separated','Health checks and Auto Scaling support availability','Network access is controlled through security groups'],tags:['AWS','EC2','ALB','ASG','RDS']},
    {id:'case-observability',code:'OBS-02',title:'Infrastructure Monitoring & Alerting',domain:'Observability · SRE',color:'purple',summary:'Centralized metrics and logs with dashboards and alert rules.',challenge:'Identify infrastructure issues before they become prolonged service interruptions.',architecture:'Prometheus scrapes exporters, Grafana presents dashboards and alert rules, and Loki collects application logs for investigation.',impact:['CPU, memory, disk and HTTP monitoring','Linux and Windows metrics collection','Log-based alerting for application services'],tags:['Prometheus','Grafana','Loki','Exporters']},
    {id:'case-cicd',code:'CICD-03',title:'Jenkins Pipeline Standardization',domain:'CI/CD & Automation',color:'rust',summary:'Repeatable build and deployment pipelines integrated with GitHub.',challenge:'Reduce repeated manual deployment steps and make delivery more consistent.',architecture:'GitHub webhooks trigger Jenkins pipelines that execute application build and deployment stages.',impact:['10+ pipelines maintained','Reduced manual deployment effort','Faster repeatable deployments'],tags:['Jenkins','Git','GitHub']}
  ],
  showcases:[],
  portInfra:[
    {id:'infra-cloud',title:'Cloud & Network Infrastructure',color:'navy',description:'AWS services and network controls used to operate application environments.',items:[{name:'Amazon EC2',role:'Compute',detail:'Linux and Windows workloads across production and QA.'},{name:'VPC, ALB & Auto Scaling',role:'Networking',detail:'Public/private networking, load balancing and scalable application capacity.'},{name:'S3, RDS & Route 53',role:'Storage & DNS',detail:'Object storage, managed MySQL and DNS routing.'}]},
    {id:'infra-delivery',title:'CI/CD & Container Operations',color:'rust',description:'Build, release and runtime operations.',items:[{name:'Jenkins',role:'CI/CD',detail:'Pipeline automation integrated with Git and GitHub webhooks.'},{name:'Docker Compose',role:'Containers',detail:'Application deployments, service recovery and database migration workflows.'},{name:'Terraform & Ansible',role:'Infrastructure as Code',detail:'Infrastructure provisioning and configuration management.'}]},
    {id:'infra-monitoring',title:'Monitoring & Reliability',color:'purple',description:'Metrics, logs, alerts and incident response.',items:[{name:'Prometheus & Grafana',role:'Metrics & Dashboards',detail:'Infrastructure metrics, dashboards and alert rules.'},{name:'Loki & CloudWatch',role:'Logs & Cloud Monitoring',detail:'Application log monitoring and AWS resource visibility.'},{name:'Nagios / NRPE',role:'Host Monitoring',detail:'Host and service checks for infrastructure operations.'}]}
  ],
  highlights:[
    {id:'cert-saa',title:'AWS Certified Solutions Architect – Associate',kind:'Honor',org:'Amazon Web Services',year:'—',summary:'AWS associate-level architecture certification.'},
    {id:'cert-ccp',title:'AWS Certified Cloud Practitioner',kind:'Honor',org:'Amazon Web Services',year:'—',summary:'AWS foundational cloud certification.'}
  ],
  blog:DEFAULT_BLOG_POSTS,
  recentActivity:[
    {id:'act-1',text:'Built Jenkins CI/CD pipelines for repeatable deployments',when:'2026',color:'rust'},
    {id:'act-2',text:'Migrated production Neo4j workload using Docker Compose',when:'2026',color:'teal'},
    {id:'act-3',text:'Expanded Prometheus and Grafana infrastructure monitoring',when:'2026',color:'purple'}
  ]
};

function parseYearFromText(val?: string): string {
  const m = String(val ?? '').match(/((?:19|20)\d{2})/);
  return m ? m[1] : '';
}

function normalizeIdentity(base: Identity, incoming?: Partial<Identity>): Identity {
  const raw = { ...base, ...(incoming ?? {}) } as Identity & {
    heroTagline?: string;
    yearsExperience?: string;
    homePort?: string;
    sealNumber?: string;
    sealText?: string;
    shipName?: string;
    contactIntro?: string;
  };

  if (Array.isArray(raw.socials)) {
    syncLegacySocialFields(raw);
  }

  const rawShip = String(raw.shipName || '').trim();
  const shipName = !rawShip || /^quan\s*0?3$/i.test(rawShip) ? base.shipName : rawShip;

  return {
    name: String(raw.name || base.name),
    role: String(raw.role || base.role),
    location: String(raw.location || base.location),
    email: String(raw.email || base.email),
    yearsExperience: String(raw.yearsExperience || base.yearsExperience),
    homePort: String(raw.homePort || base.homePort),
    sealNumber: String(raw.sealNumber || base.sealNumber),
    sealText: String(raw.sealText || base.sealText),
    shipName,
    heroTagline: String(raw.heroTagline || base.heroTagline),
    bio: String(raw.bio || base.bio),
    contactIntro: String(raw.contactIntro || base.contactIntro),
    resumeUrl: String(raw.resumeUrl ?? base.resumeUrl ?? '').trim() || undefined,
    resumeLabel: String(raw.resumeLabel ?? base.resumeLabel ?? '').trim() || undefined,
    resumeUpdatedAt: raw.resumeUpdatedAt ? String(raw.resumeUpdatedAt) : undefined,
    avatar: String(raw.avatar || ''),
    avatarUpdatedAt: raw.avatarUpdatedAt ? String(raw.avatarUpdatedAt) : undefined,
    avatarPosX: clampFiniteNumber(raw.avatarPosX, 0, 100, 50),
    avatarPosY: clampFiniteNumber(raw.avatarPosY, 0, 100, 50),
    avatarZoom: clampFiniteNumber(raw.avatarZoom, 1, 2.5, 1),
    github: raw.github ?? base.github,
    linkedin: raw.linkedin ?? base.linkedin,
    youtube: raw.youtube ?? base.youtube,
    socials: Array.isArray(raw.socials) ? raw.socials : undefined,
  };
}

function normalizeMediaItem(raw: unknown): ProjectMedia | null {
  const m = (raw ?? {}) as Partial<ProjectMedia>;
  const src = String(m.src || '').trim();
  if (!src) return null;
  const out: ProjectMedia = {
    src,
    caption: m.caption ? String(m.caption) : undefined,
  };
  if (typeof m.posX === 'number' && Number.isFinite(m.posX)) {
    out.posX = Math.round(clampFiniteNumber(m.posX, 0, 100, 50));
  }
  if (typeof m.posY === 'number' && Number.isFinite(m.posY)) {
    out.posY = Math.round(clampFiniteNumber(m.posY, 0, 100, 50));
  }
  if (typeof m.zoom === 'number' && Number.isFinite(m.zoom)) {
    out.zoom = Number(clampFiniteNumber(m.zoom, 1, 2.5, 1).toFixed(2));
  }
  return out;
}

function normalizeExperienceList(list: unknown[], fallback: ExperienceItem[]): ExperienceItem[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<ExperienceItem>;
    let portStatus: PortStatus = 'past';
    if (item.portStatus === 'past' || item.portStatus === 'current' || item.portStatus === 'planned') {
      portStatus = item.portStatus;
    } else if (item.isCurrent) {
      portStatus = 'current';
    } else if (/upcoming|sắp tới|planned|next/i.test(`${item.period ?? ''} ${item.role ?? ''}`)) {
      portStatus = 'planned';
    }
    const rawMedia = Array.isArray(item.media) ? item.media : [];
    const media: ProjectMedia[] = rawMedia
      .map(normalizeMediaItem)
      .filter((m): m is ProjectMedia => Boolean(m));

    return {
      id: String(item.id || `exp-${i + 1}`),
      role: String(item.role || 'Engineer'),
      company: String(item.company || ''),
      startDate: item.startDate ? String(item.startDate) : undefined,
      endDate: item.endDate ? String(item.endDate) : undefined,
      period: String(item.period || (portStatus === 'current' ? 'Present' : portStatus === 'planned' ? 'Upcoming' : '')),
      isCurrent: portStatus === 'current',
      portStatus,
      bullets: Array.isArray(item.bullets) ? item.bullets.map((b) => String(b)).filter(Boolean) : [],
      tags: Array.isArray(item.tags) ? item.tags.map((t) => String(t)).filter(Boolean) : [],
      companyLogo: item.companyLogo ? String(item.companyLogo) : undefined,
      companyLogoFrame: normalizeImageFrame(item.companyLogoFrame),
      companyUrl: item.companyUrl ? String(item.companyUrl) : undefined,
      companyAbout: item.companyAbout ? String(item.companyAbout) : undefined,
      location: item.location ? String(item.location) : undefined,
      media: media.length > 0 ? media : [],
    };
  });
}

function normalizeEducationList(list: unknown[], fallback: EducationItem[]): EducationItem[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<EducationItem>;
    const startYear = String(item.startYear || parseYearFromText(item.startDate) || parseYearFromText(item.period?.split(/[-─–]/)[0]) || '');
    const endYear = String(item.endYear || parseYearFromText(item.endDate) || parseYearFromText(item.period?.split(/[-─–]/)[1]) || '');

    return {
      id: String(item.id || `edu-${i + 1}`),
      school: String(item.school || 'University'),
      degree: String(item.degree || 'Degree'),
      startYear,
      endYear,
      startDate: item.startDate ? String(item.startDate) : undefined,
      endDate: item.endDate ? String(item.endDate) : undefined,
      period: String(item.period || (startYear && endYear ? `${startYear} ─ ${endYear}` : startYear || endYear || '')),
      description: item.description ? String(item.description) : undefined,
      logo: item.logo ? String(item.logo) : undefined,
      logoFrame: normalizeImageFrame(item.logoFrame),
      badge: item.badge ? String(item.badge) : undefined,
    };
  });
}

function normalizeCertList(list: unknown[], fallback: Certification[]): Certification[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<Certification>;
    const year = String(item.year || parseYearFromText(item.issueDate) || '');
    return {
      id: String(item.id || `cert-${i + 1}`),
      name: String(item.name || 'Certification'),
      issuer: String(item.issuer || ''),
      issueDate: item.issueDate ? String(item.issueDate) : undefined,
      year,
      credentialId: item.credentialId ? String(item.credentialId) : undefined,
      credentialUrl: item.credentialUrl ? String(item.credentialUrl) : undefined,
      badge: item.badge ? String(item.badge) : undefined,
    };
  });
}

function normalizeSkillList(list: unknown[], fallback: Skill[]): Skill[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<Skill>;
    const cat = String(item.category || 'Infrastructure');
    return {
      id: String(item.id || `skill-${i + 1}`),
      name: String(item.name || 'Tool'),
      category: cat,
      color: item.color ? normalizeContainerColor(item.color) : resolveCategoryColor(cat, i),
      status: item.status === 'SYNCING' ? 'SYNCING' : 'ACTIVE',
      tag: item.tag ? String(item.tag) : undefined,
    };
  });
}

function normalizeProjectList(list: unknown[], fallback: Project[]): Project[] {
  if (!Array.isArray(list)) return fallback;
  const fallbackPalette: ContainerColor[] = ['rust', 'teal', 'navy', 'gold', 'purple'];
  const anyExplicitHero = list.some((p) => typeof (p as Partial<Project>)?.featuredInHero === 'boolean');
  let autoPinned = 0;

  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<Project>;
    const id = String(item.id || `proj-${i + 1}`);
    const featured = typeof item.featuredInHero === 'boolean'
      ? item.featuredInHero && autoPinned < 3
      : !anyExplicitHero && i < 3;
    if (featured) autoPinned++;

    const media: ProjectMedia[] = Array.isArray(item.media)
      ? item.media.map(normalizeMediaItem).filter((m): m is ProjectMedia => Boolean(m))
      : [];

    const features = Array.isArray(item.features)
      ? item.features.map((f) => String(f)).filter(Boolean)
      : [];

    const rawItem = item as Record<string, unknown>;
    const rawWebsite =
      item.websiteUrl ?? rawItem.website ?? rawItem.liveUrl ?? rawItem.demoUrl ?? rawItem.homepage ?? '';

    return {
      id,
      title: String(item.title || 'Project'),
      status: normalizeProjectStatus(item.status),
      color: normalizeContainerColor(item.color, fallbackPalette[i % fallbackPalette.length]),
      featuredInHero: featured,
      containerCode: String(item.containerCode || generateIsoContainerCode(i % 2 === 0 ? 'TQDU' : 'TQGU', id)),
      shortDesc: String(item.shortDesc || ''),
      description: String(item.description || item.shortDesc || ''),
      features,
      tags: Array.isArray(item.tags) ? item.tags.map((t) => String(t)).filter(Boolean) : [],
      link: String(item.link || ''),
      websiteUrl: String(rawWebsite || '').trim() || undefined,
      icon: item.icon ? String(item.icon) : undefined,
      iconFrame: normalizeImageFrame(item.iconFrame),
      thumbnail: item.thumbnail ? String(item.thumbnail) : undefined,
      thumbnailFrame: normalizeImageFrame(item.thumbnailFrame),
      media,
      videoUrl: item.videoUrl ? String(item.videoUrl) : undefined,
    };
  });
}

function normalizeBlogList(list: unknown[], fallback: BlogPostItem[]): BlogPostItem[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<BlogPostItem>;
    const rawSlug = String(item.slug || item.id || `post-${i + 1}`).trim();
    const slug =
      rawSlug
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '') || `post-${i + 1}`;
    return {
      id: String(item.id || slug),
      slug,
      title: String(item.title || 'Untitled Post'),
      description: String(item.description || ''),
      pubDate: String(item.pubDate || new Date().toISOString().slice(0, 10)),
      updatedDate: item.updatedDate ? String(item.updatedDate) : undefined,
      category: String(item.category || 'Kubernetes'),
      tags: Array.isArray(item.tags) ? item.tags.map((t) => String(t)).filter(Boolean) : [],
      draft: Boolean(item.draft),
      pinned: Boolean(item.pinned),
      coverImage: item.coverImage ? String(item.coverImage) : undefined,
      coverFrame: normalizeImageFrame(item.coverFrame),
      containerCode: item.containerCode ? String(item.containerCode) : generateIsoContainerCode('TQBU', slug),
      projectRepo: item.projectRepo ? String(item.projectRepo) : undefined,
      content: String(item.content || ''),
      source: item.source === 'repo' ? 'repo' : 'cms',
    };
  });
}

function normalizeCaseStudyList(list: unknown[], fallback: CaseStudy[]): CaseStudy[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<CaseStudy>;
    return {
      id: String(item.id || `bp-${i + 1}`),
      code: String(item.code || `BP-${String(i + 1).padStart(2, '0')}`),
      title: String(item.title || 'Architecture Blueprint'),
      domain: String(item.domain || 'Infrastructure'),
      color: normalizeContainerColor(item.color, CONTAINER_COLORS[i % CONTAINER_COLORS.length]),
      summary: String(item.summary || ''),
      challenge: String(item.challenge || ''),
      architecture: String(item.architecture || ''),
      diagram: item.diagram ? String(item.diagram) : undefined,
      impact: Array.isArray(item.impact) ? item.impact.map((x) => String(x)).filter(Boolean) : [],
      tags: Array.isArray(item.tags) ? item.tags.map((t) => String(t)).filter(Boolean) : [],
    };
  });
}

function normalizeShowcaseKind(raw: unknown): ShowcaseKind {
  const s = String(raw ?? '').trim().toLowerCase();
  if (s === 'tech talk' || s === 'talk') return 'Tech Talk';
  if (s === 'mentoring' || s === 'training') return 'Mentoring';
  if (s === 'workshop') return 'Workshop';
  return 'Video Demo';
}

function normalizeShowcaseList(list: unknown[], fallback: ShowcaseItem[]): ShowcaseItem[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<ShowcaseItem>;
    return {
      id: String(item.id || `deck-${i + 1}`),
      title: String(item.title || 'Showcase Item'),
      kind: normalizeShowcaseKind(item.kind),
      color: normalizeContainerColor(item.color, CONTAINER_COLORS[i % CONTAINER_COLORS.length]),
      date: item.date ? String(item.date) : undefined,
      summary: String(item.summary || ''),
      videoUrl: item.videoUrl ? String(item.videoUrl).trim() : undefined,
      poster: item.poster ? String(item.poster).trim() : undefined,
      linkUrl: item.linkUrl ? String(item.linkUrl).trim() : undefined,
      linkLabel: item.linkLabel ? String(item.linkLabel).trim() : undefined,
      tags: Array.isArray(item.tags) ? item.tags.map((t) => String(t)).filter(Boolean) : [],
    };
  });
}

function normalizePortInfraList(list: unknown[], fallback: InfraGroup[]): InfraGroup[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<InfraGroup>;
    const items: InfraEntry[] = Array.isArray(item.items)
      ? item.items
          .map((e): InfraEntry | null => {
            const entry = (e ?? {}) as Partial<InfraEntry>;
            const name = String(entry.name || '').trim();
            if (!name) return null;
            return {
              name,
              role: String(entry.role || 'Tool'),
              detail: String(entry.detail || ''),
              url: entry.url ? String(entry.url).trim() : undefined,
            };
          })
          .filter((x): x is InfraEntry => Boolean(x))
      : [];
    return {
      id: String(item.id || `infra-${i + 1}`),
      title: String(item.title || 'Infrastructure Group'),
      color: normalizeContainerColor(item.color, CONTAINER_COLORS[i % CONTAINER_COLORS.length]),
      description: item.description ? String(item.description) : undefined,
      items,
    };
  });
}

function normalizeHighlightKind(raw: unknown): HighlightKind {
  const s = String(raw ?? '').trim().toLowerCase();
  if (s === 'helm chart' || s === 'helm') return 'Helm Chart';
  if (s === 'github org' || s === 'org') return 'GitHub Org';
  if (s === 'honor') return 'Honor';
  if (s === 'award') return 'Award';
  return 'Open Source';
}

function normalizeHighlightList(list: unknown[], fallback: OpenSourceHighlight[]): OpenSourceHighlight[] {
  if (!Array.isArray(list)) return fallback;
  return list.map((raw, i) => {
    const item = (raw ?? {}) as Partial<OpenSourceHighlight>;
    return {
      id: String(item.id || `hl-${i + 1}`),
      title: String(item.title || 'Open-Source Highlight'),
      kind: normalizeHighlightKind(item.kind),
      org: String(item.org || ''),
      year: String(item.year || ''),
      summary: String(item.summary || ''),
      url: item.url ? String(item.url).trim() : undefined,
      badge: item.badge ? String(item.badge).trim() : undefined,
    };
  });
}

export function normalizePortfolioData(raw?: Partial<PortfolioData> | null): PortfolioData {
  const src = raw ?? {};
  return {
    identity: normalizeIdentity(defaultPortfolioData.identity, src.identity),
    skills: normalizeSkillList(src.skills as unknown[], defaultPortfolioData.skills),
    experience: normalizeExperienceList(src.experience as unknown[], defaultPortfolioData.experience),
    education: normalizeEducationList(src.education as unknown[], defaultPortfolioData.education),
    certifications: normalizeCertList(src.certifications as unknown[], defaultPortfolioData.certifications),
    projects: normalizeProjectList(src.projects as unknown[], defaultPortfolioData.projects),
    caseStudies: normalizeCaseStudyList(src.caseStudies as unknown[], defaultPortfolioData.caseStudies),
    showcases: normalizeShowcaseList(src.showcases as unknown[], defaultPortfolioData.showcases),
    portInfra: normalizePortInfraList(src.portInfra as unknown[], defaultPortfolioData.portInfra),
    highlights: normalizeHighlightList(src.highlights as unknown[], defaultPortfolioData.highlights),
    blog: normalizeBlogList(src.blog as unknown[], defaultPortfolioData.blog),
    recentActivity: Array.isArray(src.recentActivity)
      ? src.recentActivity.slice(0, 12).map((a, idx) => ({
          id: String(a?.id || `act-${idx}`),
          text: String(a?.text || ''),
          when: String(a?.when || ''),
          color: normalizeContainerColor(a?.color, 'navy'),
        }))
      : defaultPortfolioData.recentActivity,
  };
}

const buildOverrides = import.meta.glob<Partial<PortfolioData>>('./content.json', {
  eager: true,
  import: 'default',
});

export function mergePortfolioData(
  base: PortfolioData,
  override?: Partial<PortfolioData> | null,
): PortfolioData {
  if (!override) return normalizePortfolioData(base);
  const pickList = <T>(ov: T[] | undefined, bs: T[]): T[] => (Array.isArray(ov) ? ov : bs);
  return normalizePortfolioData({
    identity: { ...base.identity, ...(override.identity ?? {}) },
    skills: pickList(override.skills, base.skills),
    experience: pickList(override.experience, base.experience),
    education: pickList(override.education, base.education),
    certifications: pickList(override.certifications, base.certifications),
    projects: pickList(override.projects, base.projects),
    caseStudies: pickList(override.caseStudies, base.caseStudies),
    showcases: pickList(override.showcases, base.showcases),
    portInfra: pickList(override.portInfra, base.portInfra),
    highlights: pickList(override.highlights, base.highlights),
    blog: pickList(override.blog, base.blog),
    recentActivity: pickList(override.recentActivity, base.recentActivity),
  });
}

export const portfolioData: PortfolioData = mergePortfolioData(
  defaultPortfolioData,
  Object.values(buildOverrides)[0] ?? null,
);
