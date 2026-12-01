export interface Publication {
  title: string;
  venue: string;
  year: string;
  type: 'industry' | 'journal' | 'dataset' | 'conference' | 'preprint';
  url: string;
  doi?: string;
  summary?: string;
  bibtex?: string;
}

export interface OpenSourceTool {
  name: string;
  tagline: string;
  period: string;
  description: string;
  repos: { label: string; url: string }[];
  tags: string[];
  featured?: boolean;
}

export const INDUSTRY_ARTICLES: Publication[] = [
  {
    title: 'KGB RAT: A Fully Undetectable Windows Trojan Built to Spy, Steal, and Terrorize',
    venue: 'Group-IB Blog',
    year: 'Oct. 2026',
    type: 'industry',
    url: 'https://www.group-ib.com/blog/kgb-rat-windows-fud-trojan/',
    summary:
      'In-depth reverse engineering and behavioral analysis of KGB RAT, detailing its capabilities, evasion mechanics, surveillance routines, and C2 infrastructure.',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Sandbox Comparison and Resilience Evaluation',
    venue: 'Manuscript undergoing revision',
    year: 'Expected 2027',
    type: 'preprint',
    url: 'https://github.com/reverseame/malware-sandbox-comparison',
    summary:
      'Systematic benchmarking of malware sandbox environments against anti-analysis and evasion techniques.',
  },
  {
    title: 'A graph-based dynamic analysis system for behavior detection in Windows applications',
    venue: 'The Computer Journal',
    year: '2026',
    type: 'journal',
    url: 'https://doi.org/10.1093/comjnl/bxag056',
    doi: '10.1093/comjnl/bxag056',
    summary:
      'Models low-level Windows API execution traces as structured behavior graphs to formally detect composite and evasive malicious behaviors.',
    bibtex: `@article{raducu2026graph,
  author  = {Raducu, Razvan and others},
  title   = {A graph-based dynamic analysis system for behavior detection in Windows applications},
  journal = {The Computer Journal},
  year    = {2026},
  doi     = {10.1093/comjnl/bxag056}
}`,
  },
  {
    title: 'A dataset of Windows malware execution traces',
    venue: 'Data in Brief',
    year: '2025',
    type: 'journal',
    url: 'https://doi.org/10.1016/j.dib.2025.112273',
    doi: '10.1016/j.dib.2025.112273',
    summary:
      'Companion data paper documenting the methodology, structure, and curation of the public WinMET Windows malware execution trace dataset.',
    bibtex: `@article{raducu2025dataset,
  author  = {Raducu, Razvan and others},
  title   = {A dataset of Windows malware execution traces},
  journal = {Data in Brief},
  year    = {2025},
  doi     = {10.1016/j.dib.2025.112273}
}`,
  },
  {
    title: 'MalGraphIQ: A tool for generating behavior representations of malware execution traces',
    venue: 'SoftwareX',
    year: '2025',
    type: 'journal',
    url: 'https://doi.org/10.1016/j.softx.2025.102407',
    doi: '10.1016/j.softx.2025.102407',
    summary:
      'Open-source software architecture translating Windows execution traces into behavior graphs aligned with formal malicious behavior specifications.',
    bibtex: `@article{raducu2025malgraphiq,
  author  = {Raducu, Razvan and others},
  title   = {MalGraphIQ: A tool for generating behavior representations of malware execution traces},
  journal = {SoftwareX},
  year    = {2025},
  doi     = {10.1016/j.softx.2025.102407}
}`,
  },
  {
    title: 'WinMET (Windows Malware Execution Traces) Dataset',
    venue: 'Zenodo · 31,844 Execution Traces',
    year: '2025',
    type: 'dataset',
    url: 'https://doi.org/10.5281/zenodo.12647555',
    doi: '10.5281/zenodo.12647555',
    summary:
      'Open corpus of 31,844 Windows malware execution traces collected and filtered with the MALVADA / CAPEv2 custom-hook pipeline.',
    bibtex: `@dataset{raducu2025winmet,
  author    = {Raducu, Razvan and others},
  title     = {WinMET (Windows Malware Execution Traces) Dataset},
  publisher = {Zenodo},
  year      = {2025},
  doi       = {10.5281/zenodo.12647555}
}`,
  },
  {
    title: 'MALVADA: A framework for generating datasets of malware execution traces',
    venue: 'SoftwareX',
    year: '2025',
    type: 'journal',
    url: 'https://doi.org/10.1016/j.softx.2025.102082',
    doi: '10.1016/j.softx.2025.102082',
    summary:
      'Modular Python pipeline and modified CAPEv2 monitor framework enabling reproducible generation of clean Windows execution-trace datasets.',
    bibtex: `@article{raducu2025malvada,
  author  = {Raducu, Razvan and others},
  title   = {MALVADA: A framework for generating datasets of malware execution traces},
  journal = {SoftwareX},
  year    = {2025},
  doi     = {10.1016/j.softx.2025.102082}
}`,
  },
  {
    title: 'Malware Sandbox Comparison (Work in Progress)',
    venue: 'Intl. Conf. on Digital Forensic Analysis and Exploitation (DFex)',
    year: '2025',
    type: 'conference',
    url: 'https://github.com/reverseame/malware-sandbox-comparison',
    summary:
      'Preliminary evaluation comparing dynamic analysis sandboxes under anti-VM, anti-sandbox, and API evasion conditions.',
  },
  {
    title: 'Defense and Attack Techniques Against File-Based TOCTOU Vulnerabilities: A Systematic Review',
    venue: 'IEEE Access',
    year: '2022',
    type: 'journal',
    url: 'https://doi.org/10.1109/ACCESS.2022.3153064',
    doi: '10.1109/ACCESS.2022.3153064',
    summary:
      'Comprehensive systematic review of Time-of-Check to Time-of-Use (TOCTOU) filesystem race conditions, exploitation primitives, and mitigations.',
    bibtex: `@article{raducu2022toctou,
  author  = {Raducu, Razvan and others},
  title   = {Defense and Attack Techniques Against File-Based TOCTOU Vulnerabilities: A Systematic Review},
  journal = {IEEE Access},
  year    = {2022},
  doi     = {10.1109/ACCESS.2022.3153064}
}`,
  },
  {
    title: 'Collecting Vulnerable Source Code from Open-Source Repositories for Dataset Generation',
    venue: 'Applied Sciences',
    year: '2020',
    type: 'journal',
    url: 'https://doi.org/10.3390/app10041270',
    doi: '10.3390/app10041270',
    summary:
      'Automated collection and Clang/LLVM AST-assisted generation of labeled vulnerable source-code datasets from real open-source repositories.',
    bibtex: `@article{raducu2020collecting,
  author  = {Raducu, Razvan and others},
  title   = {Collecting Vulnerable Source Code from Open-Source Repositories for Dataset Generation},
  journal = {Applied Sciences},
  year    = {2020},
  doi     = {10.3390/app10041270}
}`,
  },
];

export const OPEN_SOURCE_TOOLS: OpenSourceTool[] = [
  {
    name: 'MalGraphIQ',
    tagline: 'Graph-Based Malware Behavior Detection System',
    period: '2025 - 2026',
    description:
      'Dynamic analysis system transforming Windows API execution traces into structured behavior graphs to detect evasive and composite malicious behaviors beyond brittle signature matching.',
    repos: [
      { label: 'GitHub', url: 'https://github.com/reverseame/MalGraphIQ' },
      { label: 'SoftwareX Paper', url: 'https://doi.org/10.1016/j.softx.2025.102407' },
    ],
    tags: ['Malware Analysis', 'Behavior Graphs', 'Windows', 'Python'],
    featured: true,
  },
  {
    name: 'MALVADA, capemon & CAPE Hook Generator',
    tagline: 'Sandbox Pipeline, Custom Monitor & Hook Tooling',
    period: '2025',
    description:
      'Modified CAPEv2 monitor (capemon), automated Windows API hook generator, and modular Python framework used to build reproducible execution-trace datasets including the 31,844-trace WinMET corpus.',
    repos: [
      { label: 'MALVADA', url: 'https://github.com/reverseame/MALVADA' },
      { label: 'capemon', url: 'https://github.com/reverseame/capemon' },
      { label: 'Hook Generator', url: 'https://github.com/reverseame/cape-hook-generator' },
      { label: 'WinMET Dataset', url: 'https://doi.org/10.5281/zenodo.12647555' },
    ],
    tags: ['CAPEv2', 'C', 'WinAPI Hooks', 'Dataset Pipeline'],
    featured: true,
  },
  {
    name: 'Windows Behavior Catalog (WBC) & WinAPI Categories',
    tagline: 'MITRE MBC-Aligned Behavioral Taxonomy',
    period: '2025',
    description:
      'Structured behavior catalog and Windows API / syscall categorization mapping low-level execution telemetry to high-level malware behaviors; accompanies my Ph.D. research repository.',
    repos: [
      { label: 'WBC', url: 'https://github.com/reverseame/windows-behavior-catalog' },
      { label: 'WinAPI Categories', url: 'https://github.com/reverseame/winapi-categories' },
      { label: 'Ph.D. Artifacts', url: 'https://github.com/RazviOverflow/PhD' },
    ],
    tags: ['MITRE MBC', 'Windows Internals', 'Syscalls', 'Taxonomy'],
    featured: true,
  },
  {
    name: 'Malware Sandbox Comparison & Upstream Contributions',
    tagline: 'Sandbox Resilience Benchmarks & Community PRs',
    period: '2023 - 2026',
    description:
      'Open-source evaluation suite benchmarking malware sandbox resilience against anti-analysis techniques, alongside upstream pull requests to CAPEv2 Sandbox, capemon, and MITRE MBC.',
    repos: [
      { label: 'Sandbox Comparison', url: 'https://github.com/reverseame/malware-sandbox-comparison' },
    ],
    tags: ['Anti-Analysis', 'Sandboxes', 'CAPEv2', 'MITRE MBC'],
    featured: true,
  },
];

export const COMMUNITY_REPOS: OpenSourceTool[] = [
  {
    name: 'Malware_Resources',
    tagline: 'Curated Malware Analysis, RE & Binary Exploitation Directory',
    period: 'Ongoing',
    description:
      'Community-maintained collection of malware analysis, reverse engineering, and binary exploitation references, blogs, tools, and learning materials.',
    repos: [{ label: 'GitHub', url: 'https://github.com/RazviOverflow/Malware_Resources' }],
    tags: ['Malware Analysis', 'Reverse Engineering', 'Resources'],
  },
  {
    name: 'advent-of-hacks',
    tagline: 'Free Cybersecurity Holiday Events, CTFs & Advent Challenges',
    period: 'Ongoing',
    description:
      'Actively updated index of free seasonal cybersecurity events, CTFs, and Advent hacking challenges to learn, practice skills, and win prizes.',
    repos: [{ label: 'GitHub', url: 'https://github.com/RazviOverflow/advent-of-hacks' }],
    tags: ['CTF', 'Advent Challenges', 'Community'],
  },
  {
    name: 'how2stack',
    tagline: 'Binary Exploitation (PWN) Companion Repository',
    period: '2022 - 2025',
    description:
      'Step-by-step materials and companion files for my How2Stack stack-based binary exploitation video tutorials and TryHackMe PWN101 walkthroughs.',
    repos: [
      { label: 'GitHub', url: 'https://github.com/RazviOverflow/how2stack' },
      { label: 'Video Course', url: '/how2stack' },
    ],
    tags: ['Binary Exploitation', 'PWN', 'Tutorials'],
  },
  {
    name: 'ctfs',
    tagline: 'Public Archive of CTF Competitions & Challenge Files',
    period: '2020 - 2025',
    description:
      'Public repository gathering challenges, scripts, and artifacts from Capture The Flag competitions I have participated in.',
    repos: [
      { label: 'GitHub', url: 'https://github.com/RazviOverflow/ctfs' },
      { label: 'Writeups', url: '/ctfwriteups' },
    ],
    tags: ['CTF', 'Exploits', 'Archive'],
  },
];

export const SIDE_PROJECTS: OpenSourceTool[] = [
  {
    name: 'libTTThwart',
    tagline: 'Linux Shared Library for TOCTOU Attack Prevention',
    period: '2019',
    description:
      "Shared library built for my Master's Thesis that hooks filesystem calls on Linux to detect and prevent Time-of-Check to Time-of-Use (TOCTOU) race-condition attacks.",
    repos: [
      { label: 'GitHub', url: 'https://github.com/RazviOverflow/libTTThwart' },
      { label: 'Thesis PDF', url: 'https://webdiis.unizar.es/~ricardo/files/TFMs/DeteccionTOCTOU_LibreriaLinux.pdf' },
    ],
    tags: ['C', 'Linux', 'TOCTOU', 'Hooking'],
  },
  {
    name: 'EvalMe',
    tagline: 'Evaluation & Benchmarking Framework',
    period: '2023',
    description:
      'Python evaluation and benchmarking suite developed within the reverseame group to automate performance and resource measurements.',
    repos: [{ label: 'GitHub', url: 'https://github.com/reverseame/EvalMe' }],
    tags: ['Python', 'Benchmarking', 'Research'],
  },
  {
    name: 'Secure_Socket',
    tagline: 'C++ Sockets with Hybrid Encryption',
    period: '2023',
    description:
      'C++ networking library implementing hybrid cryptographic sockets for secure communication experiments.',
    repos: [{ label: 'GitHub', url: 'https://github.com/reverseame/Secure_Socket' }],
    tags: ['C++', 'Cryptography', 'Networking'],
  },
];
