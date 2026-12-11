export type ProjectFilter = 'all' | 'web' | 'systems' | 'security';

export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface TerminalStep {
  id: string;
  glyph: '$' | '›' | '✓' | '●';
  stage: string;
  detail: string;
  duration: string;
  progressKey?: string;
}

export interface MetricItem {
  id: string;
  prefix?: string;
  numericTarget: number;
  suffix?: string;
  displayFallback: string;
  caption: string;
  isHot?: boolean;
}

export interface SkillGroup {
  index: string;
  title: string;
  skills: string[];
}

export type KeyColorTone =
  | 'signal'
  | 'status'
  | 'cobalt'
  | 'amber'
  | 'violet'
  | 'teal'
  | 'crimson'
  | 'charcoal'
  | 'paper';

export interface SkillKeyItem {
  id: string;
  row: number;
  col: number;
  keyCode: string;
  keyLabel: string;
  shortTag: string;
  name: string;
  category: string;
  tone: KeyColorTone;
  summary: string;
  usage: string[];
  aliases: string[];
  related: string[];
}

export interface FocusSubItem {
  title: string;
  description: string;
  stack: string;
}

export interface FocusAreaItem {
  areaIndex: string;
  title: string;
  description: string;
  countLabel: string;
  isDark: boolean;
  iconName: 'shield' | 'terminal' | 'cloud' | 'code';
  items: FocusSubItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filterGroup: Exclude<ProjectFilter, 'all'>;
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
  backdropTone: 'signal' | 'charcoal' | 'status' | 'cobalt' | 'amber';
  terminalTitle: string;
  terminalLines: {
    prefix?: '$' | '✓' | '●' | '›' | 'GET' | 'POST';
    text: string;
    meta?: string;
    highlight?: 'signal' | 'status' | 'muted';
  }[];
  liveUrl?: string;
  repoUrl?: string;
  linkNote?: string;
}

export interface ExperienceItem {
  version: string;
  period: string;
  role: string;
  organization: string;
  locationOrMeta: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  noteLabel: string;
  noteValue: string;
}

export interface CertificationItem {
  number: string;
  year: string;
  issuer: string;
  title: string;
  detail: string;
}

export interface RecognitionCardItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  source: string;
  meta: string;
}

export interface ThemePreset {
  id: string;
  name: string;
  bone: string;
  ink: string;
  signal: string;
  status: string;
}

/**
 * CENTRALIZED PORTFOLIO DATA — MD. EMRUL HOSSAIN
 * -------------------------------------------------------------------------
 * All facts below are verified from https://6emrulhossain9.vercel.app/
 * (home, /work, /resume, /contact).
 *
 * Editable optional fields to verify/fill later if desired:
 * - IDENTITY.tryHackMeUrl (public TryHackMe profile handle URL)
 * - EDUCATION[0].noteValue (currently 'Aug 2027' graduation target; replace with CGPA if desired)
 * - PROJECTS[3].repoUrl (direct repo URL for Bus Ticket System if public on GitHub)
 */

export const IDENTITY = {
  fullName: 'Md. Emrul Hossain',
  firstNameLine: 'EMRUL',
  lastNameLine: 'HOSSAIN',
  brandMark: 'EMRUL',
  roleBadge: 'CYBERSECURITY · CLOUD · WEB',
  location: 'Dhaka, Bangladesh',
  intro:
    'Computer Science undergraduate in Dhaka focused on cybersecurity analysis, cloud telemetry, and modern web software. TryHackMe Top 5% practitioner building and hardening systems end to end.',
  email: '6emrulhossain9@gmail.com',
  phone: '+880 1753 990590',
  phoneHref: 'tel:+8801753990590',
  githubUrl: 'https://github.com/6emrulhossain9',
  linkedinUrl: 'https://www.linkedin.com/in/6emrulhossain9',
  instagramUrl: 'https://www.instagram.com/6emrulhossain9/',
  xUrl: 'https://x.com/6emrulhossain9',
  /** Optional: replace with your direct TryHackMe profile URL once confirmed */
  tryHackMeUrl: '',
  siteUrl: 'https://6emrulhossain9.vercel.app/',
  attribution: {
    prefix: 'Inspired by the portfolio design of Siam Parvez — ',
    linkLabel: 'ops.siamparvez.com',
    href: 'https://ops.siamparvez.com/',
  },
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Skills', href: '#skills', sectionId: 'skills' },
  { label: 'Focus', href: '#focus', sectionId: 'focus' },
  { label: 'Work', href: '#work', sectionId: 'work' },
  { label: 'Experience', href: '#experience', sectionId: 'experience' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

/**
 * Representational security lab & build pipeline sequence shown in the hero terminal.
 * Explicitly marked as a simulated lab walkthrough rather than a live production scan.
 */
export const HERO_TERMINAL_STEPS: readonly TerminalStep[] = [
  {
    id: 'cmd',
    glyph: '$',
    stage: 'lab-run',
    detail: './verify-stack.sh --profile=thm-lab',
    duration: '',
  },
  {
    id: 'recon',
    glyph: '›',
    stage: 'recon',
    detail: 'nmap -sV --top-ports 100 10.10.x.x',
    duration: '6s',
    progressKey: 'RECON',
  },
  {
    id: 'web',
    glyph: '✓',
    stage: 'owasp',
    detail: 'burp proxy · sqli & auth checks',
    duration: '14s',
    progressKey: 'OWASP',
  },
  {
    id: 'crypto',
    glyph: '✓',
    stage: 'crypto',
    detail: 'python3 xor_recover.py (5-byte key)',
    duration: '2s',
    progressKey: 'CRYPTO',
  },
  {
    id: 'cloud',
    glyph: '✓',
    stage: 'cloud',
    detail: 'aws cloudtrail + config baseline',
    duration: '9s',
    progressKey: 'CLOUD',
  },
  {
    id: 'ship',
    glyph: '●',
    stage: 'report',
    detail: 'findings documented · 0 regressions',
    duration: '48ms',
    progressKey: 'HARDEN',
  },
];

export const HERO_STAMP_WORDS = ['SCAN', 'AUDIT', 'HARDEN'] as const;

export const PRINCIPLE_BANNER = {
  index: '[00]',
  label: 'Security rule',
  lead: 'Break it in the lab before',
  accent: 'it breaks in prod.',
} as const;

export const TRACK_RECORD_METRICS: readonly MetricItem[] = [
  {
    id: 'thm-rank',
    prefix: 'TOP ',
    numericTarget: 5,
    suffix: '%',
    displayFallback: 'TOP 5%',
    caption: 'TryHackMe global ranking across hands-on offensive & defensive rooms',
    isHot: true,
  },
  {
    id: 'certs',
    numericTarget: 12,
    displayFallback: '12',
    caption: 'Verified certifications across Deloitte, Mastercard, EC-Council & LetsDefend',
  },
  {
    id: 'github-repos',
    numericTarget: 17,
    displayFallback: '17',
    caption: 'Public repositories published on GitHub across web, CLI & security practice',
  },
  {
    id: 'experience-yr',
    numericTarget: 1,
    suffix: '+ YR',
    displayFallback: '1+ YR',
    caption: 'Production CAD & IT services delivery at LevelUP Service Ltd. with zero missed schedules',
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    index: '01',
    title: 'Security & VAPT',
    skills: [
      'OWASP Top 10',
      'Web App Security',
      'SQL Injection',
      'Vulnerability Assessment',
      'Log Analysis',
      'Linux Enumeration',
      'Privilege Escalation',
      'XOR Cryptanalysis',
    ],
  },
  {
    index: '02',
    title: 'Security Tooling',
    skills: [
      'Nmap',
      'Burp Suite',
      'Nessus',
      'Wireshark',
      'Metasploit',
      'Hashcat',
      'John the Ripper',
      'Hydra',
      'Gobuster',
      'Shodan',
      'SpiderFoot',
      'CyberChef',
    ],
  },
  {
    index: '03',
    title: 'Cloud & Systems',
    skills: [
      'AWS CloudWatch',
      'AWS CloudTrail',
      'AWS Config',
      'Docker',
      'Linux Admin',
      'Windows',
      'TCP/IP & DNS',
      'Bash Scripting',
      'Git & GitHub',
    ],
  },
  {
    index: '04',
    title: 'Software & Web',
    skills: [
      'Python',
      'C / C++',
      'PHP',
      'TypeScript',
      'JavaScript',
      'Next.js',
      'HTML / CSS',
      'Assembly',
    ],
  },
  {
    index: '05',
    title: 'Operations & Delivery',
    skills: [
      'Bangla & English',
      'CAD Production',
      'Customer Support',
      'Troubleshooting',
      'Remote Collaboration',
    ],
  },
];

/**
 * 60-key 5×12 mechanical keyboard board mapping Emrul's verified tools,
 * security disciplines, cloud services, and engineering stack to physical keys.
 */
export const KEYBOARD_KEYS: readonly SkillKeyItem[] = [
  // Row 0 (12 keys: 1-0, -, =)
  {
    id: 'nmap',
    row: 0,
    col: 0,
    keyCode: 'Digit1',
    keyLabel: '1',
    shortTag: 'NMAP',
    name: 'Nmap',
    category: 'Security Tooling',
    tone: 'cobalt',
    summary: 'Host discovery, service fingerprinting, and NSE script enumeration during lab reconnaissance.',
    usage: [
      'Port and service version enumeration on TryHackMe Linux and web targets',
      'Pairing TCP/UDP discovery results with web directory fuzzing',
    ],
    aliases: ['Nmap'],
    related: ['Gobuster', 'Wireshark', 'TCP/IP & DNS'],
  },
  {
    id: 'burp',
    row: 0,
    col: 1,
    keyCode: 'Digit2',
    keyLabel: '2',
    shortTag: 'BURP',
    name: 'Burp Suite',
    category: 'Security Tooling',
    tone: 'signal',
    summary: 'HTTP/S proxy interception, Repeater payload crafting, and web app vulnerability verification.',
    usage: [
      'Intercepting auth, session, and parameter flows in PortSwigger Academy & DVWA',
      'Testing SQL injection and access control hypotheses manually via Repeater',
    ],
    aliases: ['Burp Suite'],
    related: ['OWASP Top 10', 'SQL Injection', 'Web App Security'],
  },
  {
    id: 'nessus',
    row: 0,
    col: 2,
    keyCode: 'Digit3',
    keyLabel: '3',
    shortTag: 'NESS',
    name: 'Nessus',
    category: 'Security Tooling',
    tone: 'teal',
    summary: 'Vulnerability scanning and structured triage of misconfigurations and outdated packages.',
    usage: [
      'Running baseline vulnerability assessments against lab hosts',
      'Prioritizing findings by severity and exploitability before remediation notes',
    ],
    aliases: ['Nessus'],
    related: ['Vulnerability Assessment', 'Nmap', 'Log Analysis'],
  },
  {
    id: 'wireshark',
    row: 0,
    col: 3,
    keyCode: 'Digit4',
    keyLabel: '4',
    shortTag: 'PCAP',
    name: 'Wireshark',
    category: 'Security Tooling',
    tone: 'cobalt',
    summary: 'Packet-level traffic inspection and protocol analysis for SOC and networking labs.',
    usage: [
      'Inspecting DNS queries, TCP handshakes, and cleartext HTTP payloads in PCAP captures',
      'Supporting LetsDefend SOC investigations and Network+ practice',
    ],
    aliases: ['Wireshark'],
    related: ['TCP/IP & DNS', 'Log Analysis', 'LetsDefend SOC'],
  },
  {
    id: 'metasploit',
    row: 0,
    col: 4,
    keyCode: 'Digit5',
    keyLabel: '5',
    shortTag: 'MSF',
    name: 'Metasploit',
    category: 'Security Tooling',
    tone: 'crimson',
    summary: 'Modular exploitation and post-exploitation verification inside isolated lab rooms.',
    usage: [
      'Validating known CVEs and post-exploitation enumeration in authorized TryHackMe labs',
      'Understanding payload staging and defensive detection signatures',
    ],
    aliases: ['Metasploit'],
    related: ['Linux Enumeration', 'Privilege Escalation', 'Nmap'],
  },
  {
    id: 'hashcat',
    row: 0,
    col: 5,
    keyCode: 'Digit6',
    keyLabel: '6',
    shortTag: 'HASH',
    name: 'Hashcat',
    category: 'Security Tooling',
    tone: 'charcoal',
    summary: 'Password hash auditing and wordlist/rule-based recovery during CTF challenges.',
    usage: [
      'Identifying hash formats and auditing weak credentials in lab environments',
      'Demonstrating why salted, memory-hard hashing matters in web auth',
    ],
    aliases: ['Hashcat'],
    related: ['John the Ripper', 'CyberChef', 'XOR Cryptanalysis'],
  },
  {
    id: 'john',
    row: 0,
    col: 6,
    keyCode: 'Digit7',
    keyLabel: '7',
    shortTag: 'JOHN',
    name: 'John the Ripper',
    category: 'Security Tooling',
    tone: 'amber',
    summary: 'Offline archive, SSH key, and Linux shadow hash auditing for privilege escalation practice.',
    usage: [
      'Converting protected archives and private keys for lab credential recovery',
      'Complementing Hashcat on CPU-bound CTF rooms',
    ],
    aliases: ['John the Ripper'],
    related: ['Hashcat', 'Linux Enumeration', 'Hydra'],
  },
  {
    id: 'hydra',
    row: 0,
    col: 7,
    keyCode: 'Digit8',
    keyLabel: '8',
    shortTag: 'HYDR',
    name: 'Hydra',
    category: 'Security Tooling',
    tone: 'violet',
    summary: 'Authentication stress testing against lab login services to study lockout & rate limiting.',
    usage: [
      'Evaluating weak login configurations in controlled TryHackMe rooms',
      'Informing defensive rate-limiting and brute-force mitigation checks',
    ],
    aliases: ['Hydra'],
    related: ['Burp Suite', 'Gobuster', 'Web App Security'],
  },
  {
    id: 'gobuster',
    row: 0,
    col: 8,
    keyCode: 'Digit9',
    keyLabel: '9',
    shortTag: 'GOBU',
    name: 'Gobuster',
    category: 'Security Tooling',
    tone: 'signal',
    summary: 'Fast content discovery for hidden routes, backup files, and virtual hosts.',
    usage: [
      'Discovering unlinked endpoints during Pickle Rick and web CTF challenges',
      'Mapping exposed admin panels and misconfigured web directories',
    ],
    aliases: ['Gobuster'],
    related: ['Nmap', 'Burp Suite', 'Web App Security'],
  },
  {
    id: 'shodan',
    row: 0,
    col: 9,
    keyCode: 'Digit0',
    keyLabel: '0',
    shortTag: 'SHOD',
    name: 'Shodan',
    category: 'Security Tooling',
    tone: 'crimson',
    summary: 'Passive internet-wide banner and exposed service intelligence for recon.',
    usage: [
      'Analyzing public attack surface footprints and exposed ports passively',
      'Combining banner queries with OSINT workflows',
    ],
    aliases: ['Shodan'],
    related: ['SpiderFoot', 'Google Dorking', 'Nmap'],
  },
  {
    id: 'spiderfoot',
    row: 0,
    col: 10,
    keyCode: 'Minus',
    keyLabel: '-',
    shortTag: 'OSNT',
    name: 'SpiderFoot',
    category: 'Security Tooling',
    tone: 'charcoal',
    summary: 'Automated OSINT correlation across domains, DNS records, and public metadata.',
    usage: [
      'Correlating domain intelligence and open-source indicators during recon labs',
      'Structuring passive reconnaissance reports before active testing',
    ],
    aliases: ['SpiderFoot'],
    related: ['Shodan', 'Google Dorking', 'TCP/IP & DNS'],
  },
  {
    id: 'cyberchef',
    row: 0,
    col: 11,
    keyCode: 'Equal',
    keyLabel: '=',
    shortTag: 'CHEF',
    name: 'CyberChef',
    category: 'Security Tooling',
    tone: 'status',
    summary: 'Rapid encoding, decoding, and XOR cipher transformation workbench.',
    usage: [
      'Used alongside Python to recover XOR cipher keys in TryHackMe W1seGuy',
      'Chaining Base64, hex, URL, and bitwise transforms during web & crypto labs',
    ],
    aliases: ['CyberChef'],
    related: ['XOR Cryptanalysis', 'Python', 'Hashcat'],
  },

  // Row 1 (12 keys: Q-P, [, ])
  {
    id: 'owasp',
    row: 1,
    col: 0,
    keyCode: 'KeyQ',
    keyLabel: 'Q',
    shortTag: 'OWSP',
    name: 'OWASP Top 10',
    category: 'Security & VAPT',
    tone: 'signal',
    summary: 'Systematic mental model for broken access control, injection, and web misconfigurations.',
    usage: [
      'Completed TryHackMe OWASP Top 10 2025 rooms and PortSwigger web labs',
      'Applying defensive input validation and auth checks in personal web projects',
    ],
    aliases: ['OWASP Top 10'],
    related: ['SQL Injection', 'Web App Security', 'Burp Suite'],
  },
  {
    id: 'sqli',
    row: 1,
    col: 1,
    keyCode: 'KeyW',
    keyLabel: 'W',
    shortTag: 'SQLI',
    name: 'SQL Injection',
    category: 'Security & VAPT',
    tone: 'crimson',
    summary: 'Detection, exploitation mechanics, and parameterized query remediation.',
    usage: [
      'EC-Council SQL Injection Attacks certification (Feb 2025)',
      'Hands-on union, error-based, and blind SQLi labs on DVWA & PortSwigger',
    ],
    aliases: ['SQL Injection'],
    related: ['OWASP Top 10', 'Burp Suite', 'PHP'],
  },
  {
    id: 'webapp',
    row: 1,
    col: 2,
    keyCode: 'KeyE',
    keyLabel: 'E',
    shortTag: 'APPX',
    name: 'Web App Security',
    category: 'Security & VAPT',
    tone: 'amber',
    summary: 'Assessing authentication flows, IDOR patterns, server-side rendering bugs, and session handling.',
    usage: [
      'Practiced IDOR and access-control exploitation in TryHackMe Neighbour & MD2PDF',
      'Reviewing request/response headers and cookie flags in modern apps',
    ],
    aliases: ['Web App Security'],
    related: ['OWASP Top 10', 'Burp Suite', 'Next.js'],
  },
  {
    id: 'vapt',
    row: 1,
    col: 3,
    keyCode: 'KeyR',
    keyLabel: 'R',
    shortTag: 'VAPT',
    name: 'Vulnerability Assessment',
    category: 'Security & VAPT',
    tone: 'charcoal',
    summary: 'Structured scoping, discovery, validation, and remediation documentation.',
    usage: [
      'End-to-end lab assessments combining Nmap, Nessus, and manual verification',
      'Completed Ethical Hacking certification via eShikhon.com (Jun 2025)',
    ],
    aliases: ['Vulnerability Assessment'],
    related: ['Nessus', 'Nmap', 'OWASP Top 10'],
  },
  {
    id: 'logs',
    row: 1,
    col: 4,
    keyCode: 'KeyT',
    keyLabel: 'T',
    shortTag: 'LOGS',
    name: 'Log Analysis',
    category: 'Security & VAPT',
    tone: 'status',
    summary: 'Correlating host, web server, and cloud audit logs to reconstruct suspicious activity.',
    usage: [
      'Triaging alerts and log artifacts in LetsDefend SOC Member training',
      'Reviewing AWS CloudWatch & CloudTrail event histories',
    ],
    aliases: ['Log Analysis'],
    related: ['AWS CloudWatch', 'AWS CloudTrail', 'LetsDefend SOC'],
  },
  {
    id: 'linenum',
    row: 1,
    col: 5,
    keyCode: 'KeyY',
    keyLabel: 'Y',
    shortTag: 'ENUM',
    name: 'Linux Enumeration',
    category: 'Security & VAPT',
    tone: 'teal',
    summary: 'Inspecting permissions, SUID binaries, cron jobs, services, and sudoers configurations.',
    usage: [
      'Used across TryHackMe Pickle Rick and Neighbour Linux labs',
      'Writing quick Bash one-liners to audit host configuration state',
    ],
    aliases: ['Linux Enumeration'],
    related: ['Privilege Escalation', 'Linux Admin', 'Bash Scripting'],
  },
  {
    id: 'privesc',
    row: 1,
    col: 6,
    keyCode: 'KeyU',
    keyLabel: 'U',
    shortTag: 'ROOT',
    name: 'Privilege Escalation',
    category: 'Security & VAPT',
    tone: 'violet',
    summary: 'Identifying least-privilege gaps and local escalation paths on Linux systems.',
    usage: [
      'Auditing sudo permissions, writable paths, and misconfigured service scripts',
      'Documenting remediation steps to enforce strict least privilege',
    ],
    aliases: ['Privilege Escalation'],
    related: ['Linux Enumeration', 'Linux Admin', 'Bash Scripting'],
  },
  {
    id: 'xor',
    row: 1,
    col: 7,
    keyCode: 'KeyI',
    keyLabel: 'I',
    shortTag: 'XOR',
    name: 'XOR Cryptanalysis',
    category: 'Security & VAPT',
    tone: 'cobalt',
    summary: 'Known-plaintext key recovery and repeating-key XOR analysis.',
    usage: [
      'Recovered repeating XOR keys in TryHackMe W1seGuy using Python and CyberChef',
      'Studying why stream/XOR key reuse leaks plaintext structure',
    ],
    aliases: ['XOR Cryptanalysis'],
    related: ['Python', 'CyberChef', 'TryHackMe Labs'],
  },
  {
    id: 'dorking',
    row: 1,
    col: 8,
    keyCode: 'KeyO',
    keyLabel: 'O',
    shortTag: 'DORK',
    name: 'Google Dorking',
    category: 'Security & VAPT',
    tone: 'paper',
    summary: 'Search-operator reconnaissance to detect accidentally indexed sensitive files.',
    usage: [
      'Practiced passive exposure discovery in TryHackMe Google Dorking labs',
      'Verifying robots.txt and indexing hygiene on web deployments',
    ],
    aliases: ['Google Dorking'],
    related: ['Shodan', 'SpiderFoot', 'Web App Security'],
  },
  {
    id: 'soc',
    row: 1,
    col: 9,
    keyCode: 'KeyP',
    keyLabel: 'P',
    shortTag: 'SOC',
    name: 'LetsDefend SOC',
    category: 'Cloud & Systems',
    tone: 'status',
    summary: 'Defensive alert triage, playbook execution, and incident escalation workflows.',
    usage: [
      'Earned LetsDefend SOC Member & Network Cable certificates (Feb 2025)',
      'Practiced distinguishing true positives from benign noise in SOC dashboards',
    ],
    aliases: ['SOC', 'LetsDefend'],
    related: ['Log Analysis', 'Wireshark', 'AWS CloudTrail'],
  },
  {
    id: 'portswigger',
    row: 1,
    col: 10,
    keyCode: 'BracketLeft',
    keyLabel: '[',
    shortTag: 'PSWG',
    name: 'PortSwigger Labs',
    category: 'Security & VAPT',
    tone: 'signal',
    summary: 'Continuous practical web vulnerability labs covering injection, auth, and HTTP mechanics.',
    usage: [
      'Practicing manual exploitation and root-cause analysis alongside Burp Suite',
      'Paired with DVWA to test defensive code patches directly',
    ],
    aliases: ['PortSwigger'],
    related: ['Burp Suite', 'OWASP Top 10', 'SQL Injection'],
  },
  {
    id: 'dvwa',
    row: 1,
    col: 11,
    keyCode: 'BracketRight',
    keyLabel: ']',
    shortTag: 'DVWA',
    name: 'DVWA Practice',
    category: 'Security & VAPT',
    tone: 'charcoal',
    summary: 'Comparing low, medium, and high defense tiers against common PHP/web attacks.',
    usage: [
      'Testing SQLi, XSS, and command injection patches locally inside Docker',
      'Inspecting source-level PHP hardening differences across security levels',
    ],
    aliases: ['DVWA'],
    related: ['PHP', 'Docker', 'SQL Injection'],
  },

  // Row 2 (12 keys: A-L, ;, ')
  {
    id: 'cloudwatch',
    row: 2,
    col: 0,
    keyCode: 'KeyA',
    keyLabel: 'A',
    shortTag: 'CWCH',
    name: 'AWS CloudWatch',
    category: 'Cloud & Systems',
    tone: 'amber',
    summary: 'Metrics, log groups, and alarm rules for operational and security visibility in AWS.',
    usage: [
      'Configuring log collection and threshold alerts in AWS cloud security labs',
      'Monitoring application health and anomalous traffic spikes',
    ],
    aliases: ['AWS CloudWatch', 'CloudWatch'],
    related: ['AWS CloudTrail', 'AWS Config', 'Log Analysis'],
  },
  {
    id: 'cloudtrail',
    row: 2,
    col: 1,
    keyCode: 'KeyS',
    keyLabel: 'S',
    shortTag: 'CTRL',
    name: 'AWS CloudTrail',
    category: 'Cloud & Systems',
    tone: 'signal',
    summary: 'API-level audit logging across IAM, S3, and account-wide AWS activity.',
    usage: [
      'Tracing who invoked what AWS API call and when during cloud defense practice',
      'Pairing CloudTrail trails with CloudWatch alarms for IAM change visibility',
    ],
    aliases: ['AWS CloudTrail', 'CloudTrail'],
    related: ['AWS CloudWatch', 'AWS Config', 'Log Analysis'],
  },
  {
    id: 'awsconfig',
    row: 2,
    col: 2,
    keyCode: 'KeyD',
    keyLabel: 'D',
    shortTag: 'ACFG',
    name: 'AWS Config',
    category: 'Cloud & Systems',
    tone: 'teal',
    summary: 'Continuous configuration compliance and drift tracking across cloud resources.',
    usage: [
      'Studying managed rules to flag public buckets and unencrypted resources',
      'Maintaining auditable resource configuration timelines',
    ],
    aliases: ['AWS Config'],
    related: ['AWS CloudTrail', 'AWS CloudWatch', 'Docker'],
  },
  {
    id: 'docker',
    row: 2,
    col: 3,
    keyCode: 'KeyF',
    keyLabel: 'F',
    shortTag: 'DOCK',
    name: 'Docker',
    category: 'Cloud & Systems',
    tone: 'cobalt',
    summary: 'Containerized local security labs, reproducible environments, and service isolation.',
    usage: [
      'Running isolated DVWA and vulnerable web labs safely on local Linux hosts',
      'Packaging application services cleanly with repeatable container images',
    ],
    aliases: ['Docker'],
    related: ['Linux Admin', 'DVWA Practice', 'Bash Scripting'],
  },
  {
    id: 'linux',
    row: 2,
    col: 4,
    keyCode: 'KeyG',
    keyLabel: 'G',
    shortTag: 'LNX',
    name: 'Linux Admin',
    category: 'Cloud & Systems',
    tone: 'amber',
    summary: 'Daily driver OS administration, users/permissions, systemd services, and shell workflows.',
    usage: [
      'Managing services, permissions, SSH configs, and networking from the terminal',
      'Core foundation for TryHackMe Linux enumeration and privesc rooms',
    ],
    aliases: ['Linux Admin', 'Linux Administration', 'Linux'],
    related: ['Bash Scripting', 'Linux Enumeration', 'Docker'],
  },
  {
    id: 'windows',
    row: 2,
    col: 5,
    keyCode: 'KeyH',
    keyLabel: 'H',
    shortTag: 'WIN',
    name: 'Windows',
    category: 'Cloud & Systems',
    tone: 'cobalt',
    summary: 'Desktop and workstation administration, event logs, and cross-platform troubleshooting.',
    usage: [
      'Troubleshooting workstation environments and system permissions',
      'Analyzing Windows security fundamentals in cybersecurity coursework',
    ],
    aliases: ['Windows'],
    related: ['Linux Admin', 'Troubleshooting', 'TCP/IP & DNS'],
  },
  {
    id: 'tcpip',
    row: 2,
    col: 6,
    keyCode: 'KeyJ',
    keyLabel: 'J',
    shortTag: 'DNS',
    name: 'TCP/IP & DNS',
    category: 'Cloud & Systems',
    tone: 'status',
    summary: 'Subnetting, routing fundamentals, DNS resolution mechanics, and Network+ foundations.',
    usage: [
      'Applied daily across Nmap discovery, Wireshark analysis, and Cloudflare/Vercel deploys',
      'Reinforced through Network+ practice and LetsDefend Network Cable training',
    ],
    aliases: ['TCP/IP & DNS', 'TCP/IP', 'DNS'],
    related: ['Wireshark', 'Nmap', 'Cloudflare Workers'],
  },
  {
    id: 'bash',
    row: 2,
    col: 7,
    keyCode: 'KeyK',
    keyLabel: 'K',
    shortTag: 'BASH',
    name: 'Bash Scripting',
    category: 'Cloud & Systems',
    tone: 'charcoal',
    summary: 'Automating repetitive enumeration, text parsing, and Linux system workflows.',
    usage: [
      'Writing quick shell scripts to parse logs, grep artifacts, and chain CLI tools',
      'Automating lab setup and file checks on Linux',
    ],
    aliases: ['Bash Scripting', 'Bash'],
    related: ['Linux Admin', 'Python', 'Git & GitHub'],
  },
  {
    id: 'git',
    row: 2,
    col: 8,
    keyCode: 'KeyL',
    keyLabel: 'L',
    shortTag: 'GIT',
    name: 'Git & GitHub',
    category: 'Cloud & Systems',
    tone: 'signal',
    summary: 'Version control, branch hygiene, and publishing 17 public repositories.',
    usage: [
      'Maintaining 17 public GitHub repos including OnlineVoting and web apps',
      'Collaborating cleanly with structured commits and issue tracking',
    ],
    aliases: ['Git & GitHub', 'Git', 'GitHub'],
    related: ['TypeScript', 'Next.js', 'Cloudflare Workers'],
  },
  {
    id: 'workers',
    row: 2,
    col: 9,
    keyCode: 'Semicolon',
    keyLabel: ';',
    shortTag: 'CFW',
    name: 'Cloudflare Workers',
    category: 'Cloud & Systems',
    tone: 'amber',
    summary: 'Edge serverless runtime powering fast, globally distributed TypeScript web apps.',
    usage: [
      'Built and deployed Aster (aster.knowfriend.workers.dev) on Cloudflare Workers',
      'Handling edge routing and lightweight API responses with low latency',
    ],
    aliases: ['Cloudflare Workers'],
    related: ['TypeScript', 'TCP/IP & DNS', 'Next.js'],
  },
  {
    id: 'vercel',
    row: 2,
    col: 10,
    keyCode: 'Quote',
    keyLabel: "'",
    shortTag: 'VRCL',
    name: 'Vercel',
    category: 'Cloud & Systems',
    tone: 'charcoal',
    summary: 'Production hosting and continuous Git-based deployments for Next.js web apps.',
    usage: [
      'Hosting personal portfolio at 6emrulhossain9.vercel.app',
      'Using preview builds to verify responsive UI before production promotion',
    ],
    aliases: ['Vercel'],
    related: ['Next.js', 'Git & GitHub', 'TypeScript'],
  },
  {
    id: 'thm',
    row: 2,
    col: 11,
    keyCode: 'Enter',
    keyLabel: '↵',
    shortTag: 'THM',
    name: 'TryHackMe Top 5%',
    category: 'Security & VAPT',
    tone: 'crimson',
    summary: 'Consistent hands-on offensive and defensive lab progression since Nov 2024.',
    usage: [
      'Ranked in the global Top 5% through practical rooms and CTF write-ups',
      'Completed W1seGuy, Pickle Rick, Neighbour, MD2PDF, and OWASP Top 10 2025',
    ],
    aliases: ['TryHackMe', 'TryHackMe Labs'],
    related: ['XOR Cryptanalysis', 'Linux Enumeration', 'OWASP Top 10'],
  },

  // Row 3 (12 keys: Z-/, Shift, Up)
  {
    id: 'python',
    row: 3,
    col: 0,
    keyCode: 'KeyZ',
    keyLabel: 'Z',
    shortTag: 'PY',
    name: 'Python',
    category: 'Software & Web',
    tone: 'cobalt',
    summary: 'Primary scripting language for cryptanalysis, automation, and security tooling.',
    usage: [
      'Wrote XOR key recovery scripts for TryHackMe W1seGuy',
      'Automating HTTP probes, log parsing, and CTF payload generation',
    ],
    aliases: ['Python'],
    related: ['XOR Cryptanalysis', 'CyberChef', 'Bash Scripting'],
  },
  {
    id: 'cpp',
    row: 3,
    col: 1,
    keyCode: 'KeyX',
    keyLabel: 'X',
    shortTag: 'C/C++',
    name: 'C / C++',
    category: 'Software & Web',
    tone: 'teal',
    summary: 'Systems programming, memory fundamentals, and file-backed CLI applications.',
    usage: [
      'Built the file-backed CLI Bus Ticket Reservation System in C (2025)',
      'Earned 10 Minute School C Programming certificate (Feb 2025)',
    ],
    aliases: ['C / C++', 'C', 'C++'],
    related: ['Assembly', 'Linux Admin', 'Troubleshooting'],
  },
  {
    id: 'php',
    row: 3,
    col: 2,
    keyCode: 'KeyC',
    keyLabel: 'C',
    shortTag: 'PHP',
    name: 'PHP',
    category: 'Software & Web',
    tone: 'violet',
    summary: 'Server-side web engineering and secure form/database request handling.',
    usage: [
      'Built the University Online Voting & Ballot Platform (github.com/6emrulhossain9/OnlineVoting)',
      'Auditing classic PHP injection vectors via DVWA labs',
    ],
    aliases: ['PHP'],
    related: ['SQL Injection', 'HTML / CSS', 'JavaScript'],
  },
  {
    id: 'typescript',
    row: 3,
    col: 3,
    keyCode: 'KeyV',
    keyLabel: 'V',
    shortTag: 'TS',
    name: 'TypeScript',
    category: 'Software & Web',
    tone: 'cobalt',
    summary: 'Strict type-safe application development across edge workers and Next.js frontends.',
    usage: [
      'Powering both Aster (Cloudflare Workers) and QuietPages (Next.js)',
      'Enforcing clean data contracts and catching UI bugs at compile time',
    ],
    aliases: ['TypeScript'],
    related: ['JavaScript', 'Next.js', 'Cloudflare Workers'],
  },
  {
    id: 'javascript',
    row: 3,
    col: 4,
    keyCode: 'KeyB',
    keyLabel: 'B',
    shortTag: 'JS',
    name: 'JavaScript',
    category: 'Software & Web',
    tone: 'amber',
    summary: 'Interactive browser scripting, DOM state, and full-stack web logic.',
    usage: [
      'Client-side validation and ballot UX in the University Voting platform',
      'Understanding DOM-based XSS and client security boundaries',
    ],
    aliases: ['JavaScript'],
    related: ['TypeScript', 'HTML / CSS', 'Next.js'],
  },
  {
    id: 'nextjs',
    row: 3,
    col: 5,
    keyCode: 'KeyN',
    keyLabel: 'N',
    shortTag: 'NEXT',
    name: 'Next.js',
    category: 'Software & Web',
    tone: 'charcoal',
    summary: 'Modern App Router React framework for fast, SEO-ready web applications.',
    usage: [
      'Built QuietPages (quietpages.ai.studio) personal daybook journal',
      'Powering this portfolio deployed on Vercel',
    ],
    aliases: ['Next.js', 'React'],
    related: ['TypeScript', 'Vercel', 'HTML / CSS'],
  },
  {
    id: 'htmlcss',
    row: 3,
    col: 6,
    keyCode: 'KeyM',
    keyLabel: 'M',
    shortTag: 'CSS',
    name: 'HTML / CSS',
    category: 'Software & Web',
    tone: 'signal',
    summary: 'Semantic markup, responsive layouts, and design-system styling.',
    usage: [
      'Crafting accessible, responsive web layouts across all shipped web projects',
      'Translating visual design systems cleanly with Tailwind and semantic CSS',
    ],
    aliases: ['HTML / CSS', 'HTML', 'CSS'],
    related: ['Next.js', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'assembly',
    row: 3,
    col: 7,
    keyCode: 'Comma',
    keyLabel: ',',
    shortTag: 'ASM',
    name: 'Assembly',
    category: 'Software & Web',
    tone: 'paper',
    summary: 'Low-level architecture, registers, stack frames, and execution flow comprehension.',
    usage: [
      'CSE coursework in computer architecture and instruction-level debugging',
      'Foundational mental model for binary analysis and memory safety',
    ],
    aliases: ['Assembly'],
    related: ['C / C++', 'Linux Admin', 'Troubleshooting'],
  },
  {
    id: 'debug',
    row: 3,
    col: 8,
    keyCode: 'Period',
    keyLabel: '.',
    shortTag: 'DBG',
    name: 'Troubleshooting',
    category: 'Operations & Delivery',
    tone: 'status',
    summary: 'Methodical root-cause isolation across code, networks, and production files.',
    usage: [
      'Reproducing defects cleanly before applying targeted fixes',
      'Testing edge cases across web apps, CLI tools, and security labs',
    ],
    aliases: ['Troubleshooting', 'Testing & Debugging', 'Debugging'],
    related: ['Log Analysis', 'C / C++', 'TypeScript'],
  },
  {
    id: 'ai-builds',
    row: 3,
    col: 9,
    keyCode: 'Slash',
    keyLabel: '/',
    shortTag: 'PROTO',
    name: 'Rapid Prototyping',
    category: 'Software & Web',
    tone: 'violet',
    summary: 'Shipping clean, functional prototypes rapidly while verifying code quality.',
    usage: [
      'Iterating from concept to live URLs like Aster and QuietPages',
      'Pairing AI-assisted prototyping with manual code and security reviews',
    ],
    aliases: ['AI-Assisted Builds', 'Rapid Prototyping'],
    related: ['Next.js', 'TypeScript', 'Cloudflare Workers'],
  },
  {
    id: 'deloitte',
    row: 3,
    col: 10,
    keyCode: 'ShiftRight',
    keyLabel: '⇧',
    shortTag: 'DELO',
    name: 'Deloitte Cyber Sim',
    category: 'Certifications',
    tone: 'status',
    summary: 'Deloitte Australia (Forage) Cyber Job Simulation completed Aug 2026.',
    usage: [
      'Practiced real-world incident response triage and security log analysis scenarios',
      'Translated technical security findings into concise stakeholder summaries',
    ],
    aliases: ['Deloitte', 'Deloitte Australia'],
    related: ['Mastercard Cyber Sim', 'Log Analysis', 'LetsDefend SOC'],
  },
  {
    id: 'mastercard',
    row: 3,
    col: 11,
    keyCode: 'ArrowUp',
    keyLabel: '↑',
    shortTag: 'MC',
    name: 'Mastercard Cyber Sim',
    category: 'Certifications',
    tone: 'signal',
    summary: 'Mastercard (Forage) Cybersecurity Job Simulation completed Jul 2026.',
    usage: [
      'Analyzed phishing indicators and security awareness gaps across business teams',
      'Designed targeted defensive awareness recommendations',
    ],
    aliases: ['Mastercard'],
    related: ['Deloitte Cyber Sim', 'OWASP Top 10', 'Web App Security'],
  },

  // Row 4 (12 keys: bottom operational & credential row)
  {
    id: 'cad',
    row: 4,
    col: 0,
    keyCode: 'ControlLeft',
    keyLabel: 'CTL',
    shortTag: 'CAD',
    name: 'CAD Production',
    category: 'Operations & Delivery',
    tone: 'amber',
    summary: '13 months of precision rhinestone CAD production at LevelUP Service Ltd.',
    usage: [
      'Delivered production-ready CAD design files from Jun 2025 to Jul 2026',
      'Maintained strict dimensional accuracy with zero missed deadlines',
    ],
    aliases: ['CAD Production'],
    related: ['Remote Collaboration', 'Customer Support', 'Troubleshooting'],
  },
  {
    id: 'support',
    row: 4,
    col: 1,
    keyCode: 'MetaLeft',
    keyLabel: 'CMD',
    shortTag: 'SUPP',
    name: 'Customer Support',
    category: 'Operations & Delivery',
    tone: 'teal',
    summary: 'Clear technical communication, revisions, and dependable client follow-through.',
    usage: [
      'Collaborated directly with stakeholders and leadership at LevelUP Service Ltd.',
      'Documenting issues clearly for non-technical and technical audiences',
    ],
    aliases: ['Customer Support'],
    related: ['Remote Collaboration', 'Bangla & English', 'CAD Production'],
  },
  {
    id: 'remote',
    row: 4,
    col: 2,
    keyCode: 'AltLeft',
    keyLabel: 'ALT',
    shortTag: 'SYNC',
    name: 'Remote Collaboration',
    category: 'Operations & Delivery',
    tone: 'cobalt',
    summary: 'Async delivery discipline across distributed IT and citizen science teams.',
    usage: [
      'Remote production delivery at LevelUP Service Ltd. and Zooniverse',
      'Clear written handoffs, versioned deliverables, and reliable turnaround',
    ],
    aliases: ['Remote Collaboration'],
    related: ['Git & GitHub', 'Customer Support', 'Bangla & English'],
  },
  {
    id: 'bilingual',
    row: 4,
    col: 3,
    keyCode: 'Space',
    keyLabel: 'SPC',
    shortTag: 'BN/EN',
    name: 'Bangla & English',
    category: 'Operations & Delivery',
    tone: 'paper',
    summary: 'Bilingual technical writing, documentation, and client communication.',
    usage: [
      'Writing clear security write-ups, READMEs, and technical briefs in English',
      'Seamless communication with local and international collaborators',
    ],
    aliases: ['Bangla & English'],
    related: ['Remote Collaboration', 'Customer Support'],
  },
  {
    id: 'zooniverse',
    row: 4,
    col: 4,
    keyCode: 'KeyF1',
    keyLabel: 'F1',
    shortTag: 'ZOON',
    name: 'Zooniverse Volunteer',
    category: 'Operations & Delivery',
    tone: 'violet',
    summary: 'Citizen Science Volunteer contributing to astrophysics, planetary & wildlife datasets.',
    usage: [
      'Active remote volunteer since Jul 2025 classifying real scientific imagery',
      'High-attention pattern recognition across large research datasets',
    ],
    aliases: ['Zooniverse'],
    related: ['Remote Collaboration', 'Log Analysis'],
  },
  {
    id: 'eccouncil',
    row: 4,
    col: 5,
    keyCode: 'KeyF2',
    keyLabel: 'F2',
    shortTag: 'ECC',
    name: 'EC-Council Certs',
    category: 'Certifications',
    tone: 'crimson',
    summary: 'Verified certificates in SQL Injection Attacks & Dark Web, Anonymity & Crypto.',
    usage: [
      'SQL Injection Attacks (Feb 2025)',
      'Dark Web, Anonymity & Crypto (Dec 2024)',
    ],
    aliases: ['EC-Council'],
    related: ['SQL Injection', 'XOR Cryptanalysis', 'OWASP Top 10'],
  },
  {
    id: 'eshikhon',
    row: 4,
    col: 6,
    keyCode: 'KeyF3',
    keyLabel: 'F3',
    shortTag: 'EH',
    name: 'Ethical Hacking',
    category: 'Certifications',
    tone: 'signal',
    summary: 'Structured Ethical Hacking certification earned via eShikhon.com (Jun 2025).',
    usage: [
      'Covered reconnaissance, scanning, web vulnerabilities, and reporting fundamentals',
      'Directly reinforced through TryHackMe hands-on lab rooms',
    ],
    aliases: ['Ethical Hacking'],
    related: ['Vulnerability Assessment', 'Nmap', 'Burp Suite'],
  },
  {
    id: 'darkweb',
    row: 4,
    col: 7,
    keyCode: 'KeyF4',
    keyLabel: 'F4',
    shortTag: 'ANON',
    name: 'Anonymity & Crypto',
    category: 'Security & VAPT',
    tone: 'charcoal',
    summary: 'Operational security, anonymity networks, and cryptographic hygiene.',
    usage: [
      'EC-Council Dark Web, Anonymity & Crypto (Dec 2024)',
      'Understanding threat intelligence sources and privacy-preserving protocols',
    ],
    aliases: ['Dark Web, Anonymity & Crypto'],
    related: ['XOR Cryptanalysis', 'Shodan', 'SpiderFoot'],
  },
  {
    id: 'photo',
    row: 4,
    col: 8,
    keyCode: 'KeyF5',
    keyLabel: 'F5',
    shortTag: '35MM',
    name: 'Documentary Photo',
    category: 'Creative Craft',
    tone: 'amber',
    summary: 'Visual storytelling and composition across Dhaka and Bangladesh.',
    usage: [
      '10 Minute School Mobile Photography & Videography certificate (Dec 2022)',
      'Sharpens visual attention to framing, contrast, and light in UI work',
    ],
    aliases: ['Photography', 'Documentary Photo'],
    related: ['HTML / CSS', 'CAD Production'],
  },
  {
    id: 'nub',
    row: 4,
    col: 9,
    keyCode: 'ArrowLeft',
    keyLabel: '←',
    shortTag: 'CSE',
    name: 'B.Sc. CSE (NUB)',
    category: 'Education',
    tone: 'status',
    summary: 'B.Sc. in Computer Science & Engineering at Northern University Bangladesh (2023–2027).',
    usage: [
      'Core foundations in algorithms, operating systems, C/C++, networks, and databases',
      'Expected graduation August 2027 in Dhaka, Bangladesh',
    ],
    aliases: ['B.Sc. CSE', 'Northern University Bangladesh'],
    related: ['C / C++', 'Assembly', 'TCP/IP & DNS'],
  },
  {
    id: 'aster',
    row: 4,
    col: 10,
    keyCode: 'ArrowDown',
    keyLabel: '↓',
    shortTag: 'ASTR',
    name: 'Aster Web App',
    category: 'Shipped Work',
    tone: 'cobalt',
    summary: 'Edge-deployed TypeScript application live on Cloudflare Workers.',
    usage: [
      'Live at aster.knowfriend.workers.dev — "Your people, in orbit."',
      'Built with TypeScript on Cloudflare Workers edge runtime',
    ],
    aliases: ['Aster'],
    related: ['Cloudflare Workers', 'TypeScript', 'HTML / CSS'],
  },
  {
    id: 'quietpages',
    row: 4,
    col: 11,
    keyCode: 'ArrowRight',
    keyLabel: '→',
    shortTag: 'QPGS',
    name: 'QuietPages',
    category: 'Shipped Work',
    tone: 'signal',
    summary: 'Minimal personal daybook journal built with Next.js and TypeScript.',
    usage: [
      'Live at quietpages.ai.studio — "Personal daybook journal, anywhere."',
      'Focused reading/writing UX engineered with Next.js & TypeScript',
    ],
    aliases: ['QuietPages'],
    related: ['Next.js', 'TypeScript', 'Vercel'],
  },
];

export const FOCUS_AREAS: readonly FocusAreaItem[] = [
  {
    areaIndex: 'Area 01 / 04',
    title: 'Application & Web Security',
    description:
      'Studying how web apps fail under real inputs — from SQL injection to broken access control — and hardening them cleanly.',
    countLabel: '04 focus areas',
    isDark: false,
    iconName: 'shield',
    items: [
      {
        title: 'OWASP Top 10 analysis',
        description:
          'Hands-on testing of injection, broken authentication, and access control flaws across PortSwigger & TryHackMe labs.',
        stack: 'Burp Suite, OWASP Top 10, PortSwigger',
      },
      {
        title: 'SQL injection auditing',
        description:
          'Manual payload verification and parameterized query defense grounded in EC-Council coursework and DVWA.',
        stack: 'SQLi, PHP, DVWA, Burp Repeater',
      },
      {
        title: 'Endpoint & content discovery',
        description:
          'Mapping hidden directories, misconfigured routes, and exposed parameters before deployment.',
        stack: 'Gobuster, Nmap, HTTP Headers',
      },
      {
        title: 'Vulnerability assessment notes',
        description:
          'Structured lab reporting that pairs reproducible proof-of-concept steps with clear fixes.',
        stack: 'Nessus, Markdown, Risk Triage',
      },
    ],
  },
  {
    areaIndex: 'Area 02 / 04',
    title: 'Cryptanalysis & CTF Labs',
    description:
      'Methodical problem solving across TryHackMe Top 5% rooms — combining Python scripting, Linux internals, and OSINT.',
    countLabel: '04 focus areas',
    isDark: true,
    iconName: 'terminal',
    items: [
      {
        title: 'XOR key recovery',
        description:
          'Recovering repeating cipher keys through known-plaintext analysis in TryHackMe W1seGuy.',
        stack: 'Python, CyberChef, Bitwise Logic',
      },
      {
        title: 'Linux enumeration & privesc',
        description:
          'Auditing permissions, services, and sudoers misconfigurations across Pickle Rick & Neighbour.',
        stack: 'Linux, Bash, SUID/Sudo Audits',
      },
      {
        title: 'Document & SSRF lab patterns',
        description:
          'Investigating server-side rendering flaws like MD2PDF and local file exposure pathways.',
        stack: 'TryHackMe, HTTP, HTML-to-PDF',
      },
      {
        title: 'Passive recon & OSINT',
        description:
          'Mapping public attack surfaces cleanly using search operators and passive intelligence tools.',
        stack: 'Google Dorking, Shodan, SpiderFoot',
      },
    ],
  },
  {
    areaIndex: 'Area 03 / 04',
    title: 'Cloud Security & SOC',
    description:
      'Visibility first: logging, audit trails, compliance rules, and packet-level inspection across AWS and SOC labs.',
    countLabel: '04 focus areas',
    isDark: false,
    iconName: 'cloud',
    items: [
      {
        title: 'AWS telemetry & trails',
        description:
          'Practicing log aggregation and API activity tracking with CloudWatch and CloudTrail.',
        stack: 'AWS CloudWatch, AWS CloudTrail',
      },
      {
        title: 'Configuration compliance',
        description:
          'Evaluating resource drift and security posture baselines using AWS Config rules.',
        stack: 'AWS Config, IAM Hygiene',
      },
      {
        title: 'SOC alert triage',
        description:
          'Working structured defensive playbooks and log investigations in LetsDefend SOC labs.',
        stack: 'LetsDefend, Log Analysis, Playbooks',
      },
      {
        title: 'Packet & network inspection',
        description:
          'Reading TCP/IP flows, DNS queries, and container networking with clarity.',
        stack: 'Wireshark, TCP/IP, DNS, Docker',
      },
    ],
  },
  {
    areaIndex: 'Area 04 / 04',
    title: 'Web Apps & Systems',
    description:
      'Building real software keeps my security thinking grounded — from edge TypeScript apps to file-backed C utilities.',
    countLabel: '04 focus areas',
    isDark: true,
    iconName: 'code',
    items: [
      {
        title: 'Edge web applications',
        description:
          'Shipping fast, lightweight TypeScript applications deployed directly to Cloudflare Workers.',
        stack: 'Cloudflare Workers, TypeScript, Web',
      },
      {
        title: 'Modern React & Next.js',
        description:
          'Clean, responsive App Router interfaces with strong typography and predictable state.',
        stack: 'Next.js, React, TypeScript, Vercel',
      },
      {
        title: 'Full-stack web platforms',
        description:
          'Database-backed PHP and JavaScript systems such as the University Online Voting platform.',
        stack: 'PHP, JavaScript, HTML, CSS',
      },
      {
        title: 'Systems & CLI programming',
        description:
          'Low-level file handling, deterministic state, and memory discipline in C and Assembly.',
        stack: 'C / C++, File I/O, CLI, Assembly',
      },
    ],
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'aster',
    title: 'Aster',
    subtitle: 'Your people, in orbit.',
    categoryLabel: 'Edge Web App · 2026',
    filterGroup: 'web',
    year: '2026',
    description:
      'A lightweight, edge-deployed web application built with TypeScript on Cloudflare Workers. Designed for fast global loads, crisp interaction rhythm, and minimal client overhead.',
    highlights: [
      'Deployed live on Cloudflare Workers edge runtime',
      'Written end-to-end in strict TypeScript',
      'Zero heavy server infrastructure to maintain',
    ],
    stack: ['Cloudflare Workers', 'TypeScript', 'Web'],
    featured: true,
    backdropTone: 'signal',
    terminalTitle: 'wrangler.log · aster',
    terminalLines: [
      { prefix: '$', text: 'wrangler deploy --env production', highlight: 'signal' },
      { prefix: '✓', text: 'compiled TypeScript bundle', meta: '1.4s', highlight: 'status' },
      { prefix: '✓', text: 'published aster.knowfriend.workers.dev', highlight: 'status' },
      { prefix: '●', text: 'edge status 200 OK · global', highlight: 'status' },
    ],
    liveUrl: 'https://aster.knowfriend.workers.dev/',
  },
  {
    id: 'quietpages',
    title: 'QuietPages',
    subtitle: 'Personal daybook journal, anywhere.',
    categoryLabel: 'Next.js App · 2026',
    filterGroup: 'web',
    year: '2026',
    description:
      'A calm, focused personal daybook journaling application built with Next.js and TypeScript, prioritizing distraction-free writing, clear typographic pacing, and instant access.',
    highlights: [
      'Built on Next.js & TypeScript for snappy client interactions',
      'Minimalist reading & writing layout free of visual clutter',
      'Published live for everyday browser access',
    ],
    stack: ['Next.js', 'TypeScript', 'Web'],
    backdropTone: 'charcoal',
    terminalTitle: 'next-build.log · quietpages',
    terminalLines: [
      { prefix: '$', text: 'next build --turbopack', highlight: 'signal' },
      { prefix: '✓', text: 'type-check passed (0 errors)', highlight: 'status' },
      { prefix: '✓', text: 'static & dynamic routes ready', highlight: 'status' },
      { prefix: '●', text: 'live · quietpages.ai.studio', highlight: 'status' },
    ],
    liveUrl: 'https://quietpages.ai.studio/',
  },
  {
    id: 'university-voting',
    title: 'University Voting',
    subtitle: 'University election & ballot platform.',
    categoryLabel: 'Full-Stack · 2025',
    filterGroup: 'web',
    year: '2025',
    description:
      'A web-based election and ballot management platform engineered for university student voting workflows — covering voter authentication, ballot submission, and structured result tallying.',
    highlights: [
      'End-to-end ballot casting & tallying workflow',
      'Server-side PHP logic paired with interactive JavaScript UI',
      'Open-source repository published on GitHub',
    ],
    stack: ['PHP', 'JavaScript', 'HTML', 'CSS'],
    backdropTone: 'status',
    terminalTitle: 'http.log · OnlineVoting',
    terminalLines: [
      { prefix: 'GET', text: '/ballot.php', meta: '200 OK', highlight: 'signal' },
      { prefix: 'POST', text: '/cast-vote.php', meta: 'verified', highlight: 'status' },
      { prefix: '✓', text: 'duplicate ballot guard active', highlight: 'status' },
      { prefix: '●', text: 'repo · 6emrulhossain9/OnlineVoting', highlight: 'muted' },
    ],
    repoUrl: 'https://github.com/6emrulhossain9/OnlineVoting',
  },
  {
    id: 'bus-ticket-system',
    title: 'Bus Ticket System',
    subtitle: 'File-backed CLI seat reservation.',
    categoryLabel: 'Systems CLI · 2025',
    filterGroup: 'systems',
    year: '2025',
    description:
      'A command-line bus seat reservation system written in C using persistent file handling. Manages route schedules, seat allocation states, booking records, and deterministic terminal I/O.',
    highlights: [
      'Persistent seat & booking storage via structured C file I/O',
      'Clean terminal menu workflows with input validation',
      'Built from scratch without external runtime frameworks',
    ],
    stack: ['C', 'File Handling', 'CLI'],
    backdropTone: 'cobalt',
    terminalTitle: 'gcc.log · bus-ticket-cli',
    terminalLines: [
      { prefix: '$', text: 'gcc -Wall -O2 main.c -o bus_cli', highlight: 'signal' },
      { prefix: '✓', text: '0 warnings · binary compiled', highlight: 'status' },
      { prefix: '›', text: 'loaded seats.dat (40 seats)', highlight: 'muted' },
      { prefix: '✓', text: 'reservation persisted to disk', highlight: 'status' },
    ],
    repoUrl: 'https://github.com/6emrulhossain9',
    linkNote: 'View GitHub profile',
  },
  {
    id: 'security-labs',
    title: 'Security Labs & CTF',
    subtitle: 'XOR recovery, Linux privesc & OWASP.',
    categoryLabel: 'TryHackMe Top 5% · 2026',
    filterGroup: 'security',
    year: '2026',
    description:
      'Ongoing practical cybersecurity research spanning TryHackMe Top 5% rooms, PortSwigger Academy, LetsDefend SOC, and DVWA — focused on cryptanalysis, Linux enumeration, and web security.',
    highlights: [
      'W1seGuy repeating-key XOR recovery via Python & CyberChef',
      'Pickle Rick & Neighbour Linux enumeration and privilege escalation',
      'MD2PDF, Google Dorking, OWASP Top 10 2025 & AWS CloudTrail labs',
    ],
    stack: ['Python', 'CyberChef', 'Burp Suite', 'Nmap'],
    backdropTone: 'amber',
    terminalTitle: 'thm-lab.log · w1seguy',
    terminalLines: [
      { prefix: '$', text: 'python3 recover_xor.py --crib THM{', highlight: 'signal' },
      { prefix: '✓', text: '5-byte key recovered cleanly', highlight: 'status' },
      { prefix: '✓', text: 'privesc & OWASP Top 10 verified', highlight: 'status' },
      { prefix: '●', text: 'TryHackMe rank · Top 5% global', highlight: 'status' },
    ],
    repoUrl: 'https://github.com/6emrulhossain9',
    linkNote: 'GitHub & Notes',
  },
];

export const EXPERIENCE_TIMELINE: readonly ExperienceItem[] = [
  {
    version: 'v3.0',
    period: 'Jul 2025 — Present',
    role: 'Citizen Science Volunteer',
    organization: 'Zooniverse',
    locationOrMeta: 'Remote',
    isCurrent: true,
    bullets: [
      'Contribute structured annotations to astrophysics, planetary science, and wildlife datasets',
      'Maintain high visual classification consistency across distributed remote research projects',
    ],
  },
  {
    version: 'v2.0',
    period: 'Jun 2025 — Jul 2026',
    role: 'Graphics Designer (Rhinestone)',
    organization: 'LevelUP Service Ltd.',
    locationOrMeta: 'IT Services · Dhaka',
    isCurrent: false,
    bullets: [
      'Produced precision CAD rhinestone design files over 13 months of active production',
      'Delivered independent turnaround with strict accuracy and zero missed production schedules',
      'Collaborated remotely on revisions, technical file checks, and customer support workflows',
    ],
  },
  {
    version: 'v1.0',
    period: 'Nov 2024 — Present',
    role: 'Hands-On Security Practitioner',
    organization: 'TryHackMe · PortSwigger · LetsDefend',
    locationOrMeta: 'Top 5% Profile · Self-Directed Labs',
    isCurrent: false,
    bullets: [
      'Reached Top 5% global profile on TryHackMe through practical offensive and defensive rooms',
      'Completed W1seGuy XOR key recovery, Pickle Rick, Neighbour, MD2PDF, and OWASP Top 10 2025',
      'Practiced AWS CloudWatch, CloudTrail, AWS Config, LetsDefend SOC, and DVWA web security',
    ],
  },
];

export const EDUCATION_LIST: readonly EducationItem[] = [
  {
    period: 'Sep 2023 → Aug 2027',
    degree: 'B.Sc. in Computer Science and Engineering',
    institution: 'Northern University Bangladesh · Dhaka',
    noteLabel: 'EXPECTED',
    /** Editable: replace 'Aug 2027' with your verified CGPA if you prefer displaying CGPA */
    noteValue: 'Aug 2027',
  },
  {
    period: '2020 → 2022',
    degree: 'Higher Secondary Certificate (HSC), Science',
    institution: 'Bera Govt. College',
    noteLabel: 'TRACK',
    noteValue: 'Science',
  },
];

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    number: '01',
    year: 'Aug 2026',
    issuer: 'Deloitte Australia (Forage)',
    title: 'Cyber Job Simulation',
    detail: 'Practical incident response triage, log investigation, and security reporting simulation.',
  },
  {
    number: '02',
    year: 'Jul 2026',
    issuer: 'Mastercard (Forage)',
    title: 'Cybersecurity Job Simulation',
    detail: 'Phishing threat analysis and targeted enterprise security awareness design.',
  },
  {
    number: '03',
    year: 'Jun 2025',
    issuer: 'eShikhon.com',
    title: 'Ethical Hacking Certification',
    detail: 'Structured training across reconnaissance, web vulnerability testing, and system hardening.',
  },
  {
    number: '04',
    year: 'Feb 2025',
    issuer: 'EC-Council',
    title: 'SQL Injection Attacks',
    detail: 'Deep dive into SQL injection attack vectors, manual verification, and query defense.',
  },
  {
    number: '05',
    year: 'Feb 2025',
    issuer: 'LetsDefend',
    title: 'SOC Member',
    detail: 'Hands-on Security Operations Center alert triage, log correlation, and playbook workflows.',
  },
  {
    number: '06',
    year: 'Feb 2025',
    issuer: 'LinkedIn Learning',
    title: 'Cybersecurity Foundations',
    detail: 'Core security controls, risk assessment, and defense-in-depth principles.',
  },
  {
    number: '07',
    year: 'Feb 2025',
    issuer: 'HP LIFE',
    title: 'Cybersecurity Awareness',
    detail: 'Operational hygiene, social engineering resilience, and data protection fundamentals.',
  },
  {
    number: '08',
    year: 'Feb 2025',
    issuer: 'LetsDefend',
    title: 'Network Cable & Fundamentals',
    detail: 'Physical & transport layer networking concepts supporting packet analysis.',
  },
  {
    number: '09',
    year: 'Feb 2025',
    issuer: '10 Minute School',
    title: 'C Programming',
    detail: 'Procedural programming, pointers, memory fundamentals, and file handling in C.',
  },
  {
    number: '10',
    year: 'Dec 2024',
    issuer: 'EC-Council',
    title: 'Dark Web, Anonymity & Crypto',
    detail: 'Operational security, anonymity architectures, and cryptographic fundamentals.',
  },
  {
    number: '11',
    year: '2025',
    issuer: 'Zooniverse',
    title: 'Citizen Science Volunteer',
    detail: 'Verified volunteer participation across astrophysics, planetary, and wildlife research.',
  },
  {
    number: '12',
    year: 'Dec 2022',
    issuer: '10 Minute School',
    title: 'Mobile Photography & Videography',
    detail: 'Visual composition, lighting control, and documentary framing craft.',
  },
];

export const VERIFIED_ENDORSEMENT = {
  quote: 'Independent delivery, strict accuracy, zero missed schedules.',
  author: 'Siam Parvez',
  role: 'Managing Director, LevelUP Service Ltd.',
  context: 'Direct manager across 13 months of CAD & IT services delivery (Jun 2025 – Jul 2026).',
} as const;

export const VERIFIED_RECOGNITION_CARDS: readonly RecognitionCardItem[] = [
  {
    id: 'rec-thm',
    eyebrow: '01 · CRYPTANALYSIS & CTF',
    title: 'TryHackMe Top 5% Global',
    summary:
      '“W1seGuy XOR cipher key recovery via Python & CyberChef, paired with Pickle Rick, Neighbour, and OWASP Top 10 2025 labs.”',
    source: 'TryHackMe · Top 5%',
    meta: 'Active since Nov 2024',
  },
  {
    id: 'rec-forage',
    eyebrow: '02 · INDUSTRY SIMULATIONS',
    title: 'Deloitte & Mastercard Cyber Sims',
    summary:
      '“Completed practical cybersecurity job simulations covering incident log analysis, phishing triage, and defensive reporting.”',
    source: 'Forage · Deloitte & Mastercard',
    meta: 'Jul – Aug 2026',
  },
  {
    id: 'rec-cloud',
    eyebrow: '03 · CLOUD & SOC PRACTICE',
    title: 'AWS Telemetry & LetsDefend SOC',
    summary:
      '“Hands-on defense practice spanning AWS CloudWatch, CloudTrail, AWS Config, Docker labs, PortSwigger Academy, and DVWA.”',
    source: 'AWS · LetsDefend · PortSwigger',
    meta: '2025 – 2026 Practice',
  },
];

export const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: 'default-paper',
    name: 'Ops: paper + signal orange',
    bone: '#f5f5f0',
    ink: '#111110',
    signal: '#ff4a1c',
    status: '#2ead33',
  },
  {
    id: 'bone-red',
    name: 'Bone + terminal red',
    bone: '#f3f0e8',
    ink: '#121210',
    signal: '#e11d48',
    status: '#16a34a',
  },
  {
    id: 'paper-cobalt',
    name: 'Paper + electric blue',
    bone: '#f4f6fa',
    ink: '#10141c',
    signal: '#2563eb',
    status: '#059669',
  },
  {
    id: 'steel-orange',
    name: 'Steel + signal orange',
    bone: '#e7eaee',
    ink: '#111317',
    signal: '#ff4a1c',
    status: '#1d4ed8',
  },
  {
    id: 'concrete-amber',
    name: 'Concrete + amber',
    bone: '#ecebe6',
    ink: '#151513',
    signal: '#d97706',
    status: '#15803d',
  },
  {
    id: 'sand-teal',
    name: 'Sand + teal',
    bone: '#f2ece1',
    ink: '#141716',
    signal: '#0f766e',
    status: '#ca8a04',
  },
  {
    id: 'mint-magenta',
    name: 'Mint + crimson',
    bone: '#edf7f2',
    ink: '#0f1613',
    signal: '#db2777',
    status: '#0284c7',
  },
  {
    id: 'lilac-lime',
    name: 'Lilac + acid lime',
    bone: '#f1eef8',
    ink: '#14121b',
    signal: '#65a30d',
    status: '#7c3aed',
  },
];
