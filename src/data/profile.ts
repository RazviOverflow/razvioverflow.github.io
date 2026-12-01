export interface SocialLink {
  name: string;
  label: string;
  url: string;
  icon: 'linkedin' | 'github' | 'youtube' | 'twitter' | 'scholar' | 'orcid' | 'globe' | 'mail';
  handle?: string;
}

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  current?: boolean;
  bullets: string[];
  links?: { label: string; url: string }[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  year: string;
  detail?: string;
  detailUrl?: string;
  links?: { label: string; url: string }[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const SITE = {
  title: 'Razvan Raducu (RazviOverflow)',
  shortTitle: 'RazviOverflow',
  fullName: 'Razvan Raducu Teodorescu',
  handle: 'RazviOverflow',
  nickname: 'Razvi',
  tagline: 'Exploit code, not people.',
  role: 'Malware Analyst · Ph.D. in Cybersecurity · Security Researcher',
  location: 'Spain (EU)',
  url: 'https://razvioverflow.github.io',
  avatar: '/images/profile.webp',
  description:
    'Razvan Raducu Teodorescu (Razvi / RazviOverflow): Malware Analyst at Group-IB, Ph.D. in Cybersecurity, open-source malware analysis tool builder, and reverse engineering & binary exploitation educator.',
  bioShort:
    "I'm Razvan (Razvi / RazviOverflow), a Malware Analyst at Group-IB and Ph.D. in Cybersecurity driven by curiosity. I enjoy taking binaries apart to see how they work under the hood and how they break.",
  bioFull:
    "I'm a malware analyst and security researcher driven by curiosity. I enjoy taking binaries apart to see how they work under the hood and how they break. That curiosity led me first to CTFs and binary exploitation, and eventually to a Ph.D. in Windows behavioral malware detection. Today, I reverse Windows malware, write detections and config extractors, build open-source analysis tools, and share what I learn with the community. Above all, my priority is learning by doing.",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/razvioverflow/',
    icon: 'linkedin',
    handle: 'in/razvioverflow',
  },
  {
    name: 'GitHub',
    label: 'GitHub',
    url: 'https://github.com/RazviOverflow',
    icon: 'github',
    handle: '@RazviOverflow',
  },
  {
    name: 'YouTube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@RazviOverflow',
    icon: 'youtube',
    handle: '@RazviOverflow',
  },
  {
    name: 'X (Twitter)',
    label: 'X / Twitter',
    url: 'https://twitter.com/Razvieu',
    icon: 'twitter',
    handle: '@Razvieu',
  },
  {
    name: 'Google Scholar',
    label: 'Google Scholar',
    url: 'https://scholar.google.com/citations?user=b5WlLegAAAAJ&hl=en&oi=ao',
    icon: 'scholar',
    handle: 'Scholar Profile',
  },
  {
    name: 'ORCID',
    label: 'ORCID',
    url: 'https://orcid.org/0000-0002-8938-755X',
    icon: 'orcid',
    handle: '0000-0002-8938-755X',
  },
  {
    name: 'Group-IB',
    label: 'Group-IB Author',
    url: 'https://www.group-ib.com/author/razvan-raducu/',
    icon: 'globe',
    handle: 'Group-IB Blog',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Group-IB',
    location: 'Remote',
    role: 'Malware Analyst',
    period: 'Dec. 2025 - Present',
    current: true,
    bullets: [
      'Perform static reverse engineering and dynamic behavioral analysis of Windows malware samples to identify TTPs, defense evasion techniques, and C2 infrastructure supporting MXDR and Threat Intelligence teams.',
      'Design, test, and maintain detection rules (YARA, Sigma) to improve automated identification and classification across sandbox and EDR telemetry.',
      'Develop automated malware configuration extractors and analyze low-level execution traces and API/syscall telemetry to streamline sample triage and behavioral profiling.',
    ],
    links: [
      { label: 'Group-IB Author Page', url: 'https://www.group-ib.com/author/razvan-raducu/' },
    ],
  },
  {
    company: 'Universidad de Zaragoza',
    location: 'Zaragoza, Spain',
    role: 'Postdoctoral & Ph.D. Security Researcher',
    period: 'Sept. 2020 - Dec. 2025',
    bullets: [
      'Designed and implemented MalGraphIQ, a graph-based dynamic analysis system that models low-level Windows API execution traces to detect malicious behaviors with formal behavior definitions.',
      'Built MALVADA, capemon extensions, and cape-hook-generator, a modified CAPEv2 sandbox pipeline and hook-generation suite used to collect, filter, and publish the WinMET Windows malware dataset (31,844 execution traces).',
      'Authored the Windows Behavior Catalog (WBC) and Windows API & syscall taxonomy aligned with MITRE MBC; contributed upstream to CAPEv2, capemon, and MITRE MBC.',
      'Completed international research stays at the Systems Security Laboratory, University of Piraeus, Greece (2023, 2024), collaborating on malware sandbox comparison and resilience evaluation.',
      'Researched file-based TOCTOU race-condition vulnerabilities, Clang AST static vulnerability detection, and C++ cryptographic library resource consumption on constrained devices.',
      'Conducted application penetration tests; taught security courses, co-supervised 3 B.S. cybersecurity theses, and authored reverse engineering, binary exploitation (pwn), and OSINT CTF challenges.',
    ],
    links: [
      { label: 'Ph.D. Artifacts', url: 'https://github.com/RazviOverflow/PhD' },
      { label: 'reverseame GitHub', url: 'https://github.com/reverseame' },
    ],
  },
  {
    company: 'Universidad de León',
    location: 'León, Spain',
    role: 'Security Researcher (RIASC & SCAYLE)',
    period: 'Feb. 2018 - Aug. 2020',
    bullets: [
      'Deployed, configured, and maintained Elastic Stack (Elasticsearch, Logstash, Kibana, Beats) and Graylog with custom alerting mechanisms to centralize security telemetry at SCAYLE (Supercomputing Center of Castile and León).',
      'Conducted an internal security audit of SCAYLE infrastructure, including footprinting and assessing Internet-exposed services and running an internal phishing simulation to measure employee security awareness.',
      'Researched automated source-code vulnerability detection and dataset generation using Clang/LLVM Abstract Syntax Trees (ASTs) and Control Flow Graphs (CFGs) at RIASC (Research Institute of Applied Sciences in Cybersecurity).',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Universidad de Zaragoza',
    location: 'Zaragoza, Spain',
    degree: 'Ph.D. in Cybersecurity',
    year: '2025',
    detail: 'Dissertation: Behavior Analysis for Vulnerability and Malware Detection',
    links: [{ label: 'Dissertation & Artifacts', url: 'https://github.com/RazviOverflow/PhD' }],
  },
  {
    institution: 'Universidad de León',
    location: 'León, Spain',
    degree: 'M.S. in Research in Cybersecurity',
    year: '2019',
    detail: "Master's Thesis: TOCTOU Detection Library for Linux (libTTThwart)",
    links: [
      { label: 'Thesis PDF', url: 'https://webdiis.unizar.es/~ricardo/files/TFMs/DeteccionTOCTOU_LibreriaLinux.pdf' },
      { label: 'libTTThwart', url: 'https://github.com/RazviOverflow/libTTThwart' },
    ],
  },
  {
    institution: 'Universidad de León',
    location: 'León, Spain',
    degree: 'B.S. in Computer Science',
    year: '2017',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    category: 'Reverse Engineering',
    items: [
      'IDA Pro',
      'Ghidra',
      'x64dbg',
      'WinDbg',
      'GDB / pwndbg',
      'dnSpy / ILSpy',
      'radare2 / Cutter',
      'Unpacking & Deobfuscation',
      'Windows Internals (WinAPI, Syscalls, PE)',
    ],
  },
  {
    category: 'Malware Analysis & Detection',
    items: [
      'YARA',
      'Sigma',
      'CAPEv2 Sandbox (Custom API Hooks)',
      'Automated Config Extractors',
      'EDR & Sandbox Telemetry',
      'MITRE ATT&CK / MBC',
    ],
  },
  {
    category: 'Languages & Security Engineering',
    items: [
      'Python',
      'C / C++',
      'x86 / x64 Assembly',
      'Binary Exploitation (Stack-Based)',
      'Clang / LLVM (AST, CFG)',
      'Elastic Stack (ELK)',
      'Graylog',
    ],
  },
];

export const ACADEMIC_SERVICE = [
  {
    role: 'Technical Program Committee (TPC) Member',
    venue: 'Jornadas Nacionales de Investigación en Ciberseguridad (JNIC 2025)',
    period: '2025',
  },
  {
    role: 'Peer Reviewer',
    venue: 'The Computer Journal (Oxford Academic) & IEEE ETFA',
    period: '2021 - 2025',
  },
  {
    role: 'Rodeo CTF Co-Creator & Chair',
    venue: 'DFRWS EU 2024 (Digital Forensics Research Conference Europe)',
    period: '2024',
  },
  {
    role: 'International Research Stays',
    venue: 'Systems Security Laboratory, University of Piraeus, Greece',
    period: '2023 & 2024',
  },
];
