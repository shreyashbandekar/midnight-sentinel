export interface NavItem {
  id: string;
  label: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
  badge?: string;
  dotOpacityClass: string;
}

export type SkillAccent =
  | 'electric-blue'
  | 'soft-violet'
  | 'cyan-accent'
  | 'champagne-gold'
  | 'emerald-status'
  | 'pale-gold';

export interface SkillCategory {
  id: string;
  title: string;
  iconName:
    | 'ShieldCheck'
    | 'Activity'
    | 'Network'
    | 'Scale'
    | 'Terminal'
    | 'Shield';
  accent: SkillAccent;
  skills: string[];
}

export type ProjectStatus = 'Work in Progress' | 'Completed' | 'Built';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  description: string;
  capabilities: string[];
  stack: string;
  githubUrl?: string;
  iconName: 'Network' | 'ShieldCheck' | 'Radar' | 'Lock' | 'MailWarning' | 'Wifi';
  accent: 'electric-blue' | 'champagne-gold' | 'cyan-accent' | 'emerald-status' | 'rose-pink' | 'soft-violet';
  highlights: string[];
}

export interface ExperienceItem {
  organization: string;
  period?: string;
  role: string;
  bullets: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  status: 'Completed' | 'Currently Preparing';
  iconName: 'Award' | 'BadgeCheck' | 'Terminal' | 'Network' | 'BookOpen' | 'Layers' | 'Clock';
  spanTwoOnLg?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  initials: 'SB',
  name: 'Shreyash Bandekar',
  roleHeadline: 'Aspiring SOC Analyst',
  roleDomain: 'Blue-Team Cybersecurity',
  availability: 'Open to Entry-Level SOC Analyst Opportunities',
  location: 'Mysuru, Karnataka, India',
  locationFull: 'Mysuru, Karnataka, India | Open to Relocation',
  phone: '+91 9481722624',
  phoneHref: 'tel:+919481722624',
  email: 'shreyash.bandekar2015@gmail.com',
  linkedinLabel: 'linkedin.com/in/shreyash-bandekar',
  linkedinUrl: 'https://www.linkedin.com/in/shreyash-bandekar',
  githubLabel: 'github.com/shreyashbandekar',
  githubUrl: 'https://github.com/shreyashbandekar',
  resumeFileName: 'Shreyash_Bandekar_SOC_Analyst_Resume_2026.pdf',
  heroSummary:
    'Computer Science and Engineering graduate passionate about cybersecurity, security monitoring, threat detection and incident response. I enjoy building practical defensive security projects and continuously strengthening my blue-team skills through hands-on learning.',
};

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a Computer Science and Engineering graduate from JSS Science and Technology University, Mysuru, with a growing focus on defensive cybersecurity and Security Operations Centre operations.',
  'I am particularly interested in security monitoring, SIEM technologies, log analysis, alert triage, threat detection and incident investigation.',
  'My learning combines practical cybersecurity projects, internships, security simulations and hands-on technical exercises. I enjoy understanding how security events occur, investigating suspicious activity and building tools that support defensive security.',
  'My current goal is to begin my career as a SOC Analyst or Security Analyst and continue developing practical blue-team capabilities.',
];

export const LANGUAGES: string[] = ['English', 'Hindi', 'Kannada', 'Konkani'];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'JSS Science and Technology University',
    year: '2025',
    score: 'CGPA 7.19/10',
    dotOpacityClass: 'bg-champagne-gold',
  },
  {
    degree: 'Pre-University Course (PUC)',
    institution: 'S.D.M. Independent Residential PU College, Ujire',
    year: '2021',
    score: '85.17%',
    badge: 'Distinction',
    dotOpacityClass: 'bg-champagne-gold/85',
  },
  {
    degree: 'Class 10 (CBSE)',
    institution: 'Vimla Convent Higher Secondary School, Sanawad',
    year: '2019',
    score: '78%',
    dotOpacityClass: 'bg-champagne-gold/65',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'secops',
    title: 'Security Operations',
    iconName: 'ShieldCheck',
    accent: 'electric-blue',
    skills: [
      'SIEM Fundamentals',
      'Security Alert Triage',
      'Log Analysis',
      'Threat Detection',
      'Threat Hunting',
      'IOC Analysis',
      'Phishing Analysis',
      'Incident Investigation',
      'Incident Response Fundamentals',
    ],
  },
  {
    id: 'siem',
    title: 'SIEM and Security Monitoring',
    iconName: 'Activity',
    accent: 'soft-violet',
    skills: [
      'Splunk',
      'Google Chronicle',
      'Microsoft Sentinel (Practical Learning)',
      'Kusto Query Language (KQL) (Practical Learning)',
      'Windows Event Logs',
    ],
  },
  {
    id: 'tools',
    title: 'Security Tools',
    iconName: 'Network',
    accent: 'cyan-accent',
    skills: ['Wireshark', 'Scapy', 'tcpdump', 'Docker', 'Git'],
  },
  {
    id: 'frameworks',
    title: 'Security Frameworks and Concepts',
    iconName: 'Scale',
    accent: 'champagne-gold',
    skills: [
      'MITRE ATT&CK',
      'NIST Cybersecurity Framework 2.0 (Currently Learning)',
      'Network Security',
      'Endpoint Security',
      'Identity and Access Management',
      'Cryptography Fundamentals',
    ],
  },
  {
    id: 'programming',
    title: 'Programming and Technologies',
    iconName: 'Terminal',
    accent: 'emerald-status',
    skills: [
      'Python',
      'SQL',
      'Linux',
      'PostgreSQL',
      'JavaScript (Basic)',
      'C (Basic)',
      'Node.js',
      'REST APIs',
    ],
  },
  {
    id: 'additional',
    title: 'Additional Practical Skills',
    iconName: 'Shield',
    accent: 'pale-gold',
    skills: [
      'Windows Security Auditing',
      'Firewall Rule Management',
      'Network Traffic Analysis',
      'Phishing URL and Email Analysis',
      'Endpoint Monitoring Concepts',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'soc-analyst-assistant',
    title: 'SOC Analyst Assistant',
    subtitle: 'AI-Powered SOC Platform',
    status: 'Work in Progress',
    description:
      'AI-assisted Security Operations platform featuring alert ingestion, IOC extraction, threat intelligence enrichment, MITRE ATT&CK mapping, alert correlation, Sigma rule generation, case management, RBAC, security reporting and Docker-based deployment.',
    capabilities: [
      'Alert ingestion & AI analysis',
      'IOC & threat intel',
      'MITRE ATT&CK',
      'Sigma & correlation',
      'Case management & RBAC',
    ],
    stack: 'React · TypeScript · Node.js · Express · PostgreSQL · Prisma · Docker',
    githubUrl: 'https://github.com/shreyashbandekar/soc-analyst-assistant',
    iconName: 'Network',
    accent: 'electric-blue',
    highlights: [
      'Unified alert ingestion workflow with automated IOC extraction and enrichment',
      'Technique mapping against the MITRE ATT&CK framework and Sigma rule drafting',
      'Alert correlation engine paired with role-based case management (RBAC)',
      'Structured security reporting and containerised Docker-based deployment',
    ],
  },
  {
    id: 'sentineltrace',
    title: 'SentinelTrace',
    subtitle: 'Windows Endpoint State Monitoring & Integrity Auditing',
    status: 'Completed',
    description:
      'Windows endpoint auditing utility for endpoint state collection, system baseline creation, snapshot comparison, configuration change detection, SHA-256 integrity checks and JSON & human-readable audit reporting.',
    capabilities: [
      'Baseline & snapshot diff',
      'SHA-256 integrity checks',
      '50 tests passing',
      'GitHub Actions CI',
    ],
    stack: 'Python · Windows Security · Endpoint Auditing',
    githubUrl: 'https://github.com/shreyashbandekar/sentineltrace',
    iconName: 'ShieldCheck',
    accent: 'champagne-gold',
    highlights: [
      'Captures repeatable Windows endpoint baselines and compares subsequent snapshots',
      'Detects configuration drift and unauthorized modifications via SHA-256 hashing',
      'Generates both machine-readable JSON output and human-readable audit reports',
      'Verified by 50 automated tests running inside GitHub Actions CI',
    ],
  },
  {
    id: 'net-scout',
    title: 'Net-Scout',
    subtitle: 'Network Reconnaissance and Port Scanner',
    status: 'Completed',
    description:
      'Python network reconnaissance utility supporting host discovery, concurrent scanning across IPv4 and IPv6, TCP service identification, configurable scan settings, input validation and JSON reporting.',
    capabilities: [
      'Host discovery',
      'IPv4 & IPv6 support',
      '27 tests passing',
      'GitHub Actions CI',
    ],
    stack: 'Python · TCP/IP · Networking · Pytest',
    githubUrl: 'https://github.com/shreyashbandekar/Net-scout',
    iconName: 'Radar',
    accent: 'cyan-accent',
    highlights: [
      'Performs host discovery and concurrent TCP port scanning across IPv4 and IPv6',
      'Includes strict input validation and configurable timeouts and concurrency settings',
      'Outputs structured JSON scan reports ready for downstream analyst review',
      'Backed by 27 Pytest unit tests verified automatically via GitHub Actions CI',
    ],
  },
  {
    id: 'python-firewall',
    title: 'Python Firewall',
    subtitle: 'Windows Defender Firewall Manager',
    status: 'Completed',
    description:
      'Windows Defender Firewall manager in Python with IP address validation, rule management, duplicate-rule protection, firewall status checks, managed rule listing and CSV event logging.',
    capabilities: [
      'IP validation & rules',
      'Duplicate-rule guard',
      'CSV event logging',
      'Automated tests & CI',
    ],
    stack: 'Python · Windows Defender Firewall · Administration',
    githubUrl: 'https://github.com/shreyashbandekar/python-firewall',
    iconName: 'Lock',
    accent: 'emerald-status',
    highlights: [
      'Validates IP addresses before creating or modifying Windows Defender Firewall rules',
      'Prevents conflicting configurations using built-in duplicate-rule protection',
      'Inspects active firewall profile status and lists all managed rules clearly',
      'Logs administrative rule actions in CSV format for traceability and auditing',
    ],
  },
  {
    id: 'phishlens',
    title: 'PhishLens',
    subtitle: 'Phishing URL and Email Analysis',
    status: 'Built',
    description:
      'Python-based phishing analysis project built with URL analysis, email analysis, a structured finding model and automated unit tests to support analyst triage of suspicious messages.',
    capabilities: [
      'URL analysis',
      'Email analysis',
      'Finding model',
      'Automated unit tests',
    ],
    stack: 'Python · Phishing Analysis',
    iconName: 'MailWarning',
    accent: 'rose-pink',
    highlights: [
      'Inspects suspicious URLs and email attributes to surface common phishing indicators',
      'Normalises triage output into a structured finding model for consistent review',
      'Validated with automated unit tests across representative analysis cases',
      'Built as a focused internal utility (private / no public repository link)',
    ],
  },
  {
    id: 'wi-fi-profile-auditor',
    title: 'Wi-Fi Profile Auditor',
    subtitle: 'Windows Wi-Fi Security Auditing Utility',
    status: 'Completed',
    description:
      'Windows Wi-Fi security auditing utility for saved profile listing, authentication and cipher configuration inspection, interactive terminal navigation and explicit confirmation before displaying stored credentials.',
    capabilities: [
      'Saved profile listing',
      'Auth & cipher inspection',
      'Credential confirmation',
      'Automated tests & CI',
    ],
    stack: 'Python · Windows · Network Security',
    githubUrl: 'https://github.com/shreyashbandekar/Wi-Fi-Profile-Auditor',
    iconName: 'Wifi',
    accent: 'soft-violet',
    highlights: [
      'Enumerates saved Windows wireless profiles through interactive terminal navigation',
      'Audits authentication and cipher settings to spot weak or legacy configurations',
      'Requires explicit user confirmation before revealing any stored credentials',
      'Covered by automated tests integrated with continuous integration checks',
    ],
  },
];

export const INTERNSHIPS: ExperienceItem[] = [
  {
    organization: 'Prodigy InfoTech',
    period: '10 May 2023 – 10 July 2023',
    role: 'Cybersecurity Intern',
    bullets: [
      'Caesar Cipher encryption & decryption tool (Python)',
      'Image encryption via pixel manipulation (Python)',
      'Regex-based password complexity checker (Python)',
      'Controlled keylogger demonstration (Python & pynput)',
      'Network packet analyser (Python & Scapy)',
    ],
  },
  {
    organization: 'Acmegrade',
    role: 'Internship',
    bullets: [],
  },
];

export const FORAGE_SIMULATIONS: ExperienceItem[] = [
  {
    organization: 'Deloitte Australia',
    period: 'Cyber Job Simulation — September 2025',
    role: 'Cyber Job Simulation',
    bullets: [
      'Analysed web activity logs to identify suspicious patterns and potential data exfiltration',
      'Supported incident investigation and security response recommendations',
      'Reviewed authentication and access logs for anomalous behaviour',
      'Documented findings in structured security reporting format',
    ],
  },
  {
    organization: 'TCS',
    period: 'Cybersecurity Analyst Job Simulation — September 2025',
    role: 'Cybersecurity Analyst Job Simulation',
    bullets: [
      'Completed Identity and Access Management (IAM) fundamentals and assessment tasks',
      'Aligned IAM concepts with enterprise business security objectives',
      'Prepared clear technical documentation and security recommendations',
      'Evaluated access control gaps and mitigation strategies',
    ],
  },
  {
    organization: 'Mastercard',
    period: 'Cybersecurity Job Simulation — November 2024',
    role: 'Cybersecurity Job Simulation',
    bullets: [
      'Served as an analyst on the Security Awareness Team identifying phishing threats',
      'Analysed business areas requiring targeted security awareness training',
      'Designed training recommendations to strengthen human-layer defence',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google Coursera · November 2024',
    status: 'Completed',
    iconName: 'Award',
  },
  {
    title: 'Sound the Alarm: Detection and Response',
    issuer: 'Google · October 2024',
    status: 'Completed',
    iconName: 'BadgeCheck',
  },
  {
    title: 'Assets, Threats, and Vulnerabilities',
    issuer: 'Google · October 2024',
    status: 'Completed',
    iconName: 'BadgeCheck',
  },
  {
    title: 'Tools of the Trade: Linux and SQL',
    issuer: 'Google · September 2024',
    status: 'Completed',
    iconName: 'Terminal',
  },
  {
    title: 'Connect and Protect: Networks and Network Security',
    issuer: 'Google · August 2024',
    status: 'Completed',
    iconName: 'Network',
  },
  {
    title: 'The Cybersecurity Threat Landscape',
    issuer: 'LinkedIn Learning · July 2024',
    status: 'Completed',
    iconName: 'BookOpen',
  },
  {
    title: 'IBM Prompt Engineering Credential',
    issuer: 'IBM · Completed',
    status: 'Completed',
    iconName: 'Layers',
  },
  {
    title: 'CompTIA Security+ SY0-701',
    issuer:
      'Certification Preparation — Security Operations, Threat Analysis & Risk Management',
    status: 'Currently Preparing',
    iconName: 'Clock',
    spanTwoOnLg: true,
  },
];

export const PRACTICAL_LEARNING = {
  title: 'TryHackMe — Advent of Cyber 2025',
  subtitle: '24 challenges completed',
  badge: '24 / 24 Completed',
};
