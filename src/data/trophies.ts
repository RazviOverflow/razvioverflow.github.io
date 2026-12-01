export type TrophyCategory = 'award' | 'swag' | 'diploma';

export interface TrophyImage {
  src: string;
  caption: string;
}

export interface TrophyItem {
  id: string;
  title: string;
  placement: string;
  issuer: string;
  date: string;
  year: number;
  categories: TrophyCategory[];
  description: string;
  images: TrophyImage[];
  link?: { label: string; url: string };
}

export const TROPHIES: TrophyItem[] = [
  {
    id: 'cyber-arena-2025',
    title: 'Hackathon Cyber Arena 2025',
    placement: '1st Place Winner',
    issuer: 'Escuela Politécnica de Teruel (Universidad de Zaragoza)',
    date: 'Dec 2025',
    year: 2025,
    categories: ['award', 'diploma'],
    description:
      '1st Place Winner as part of team jodeRME. Built "Parecidómetro" in under 8 hours, a high-performance, zero-dependency standalone application using multiple similarity hashing algorithms to detect file overlaps with speed and privacy in mind.',
    images: [
      {
        src: '/images/trophies/cyber-arena-2025-diploma.webp',
        caption: '1st Place Winner Diploma (Hackathon Cyber Arena 2025)',
      },
      {
        src: '/images/trophies/cyber-arena-2025-participation.webp',
        caption: 'Participation Certificate (Hackathon Cyber Arena 2025)',
      },
    ],
    link: {
      label: 'Parecidómetro on GitHub',
      url: 'https://github.com/Str1ien/parecidometro',
    },
  },
  {
    id: 'huntress-ctf-2025',
    title: 'Huntress CTF 2025',
    placement: '86th / 6,869 Teams (Top 1.25% · 96.9% Solved)',
    issuer: 'Huntress',
    date: 'Oct 2025',
    year: 2025,
    categories: ['award', 'diploma'],
    description:
      'Ranked 86th out of 6,869 teams (9,791 players) with team ISwearIGoogledIt, solving 63 out of 65 challenges (96.9% completion). Published a full YouTube video walkthrough solving all 8 malware analysis challenges.',
    images: [
      {
        src: '/images/trophies/huntress-ctf-2025.webp',
        caption: 'Huntress CTF 2025 Top 1.25% Certificate (63/65 challenges solved)',
      },
    ],
    link: {
      label: 'Malware Walkthrough & Video',
      url: '/ctfwriteups/huntress-ctf-2025',
    },
  },
  {
    id: 'huntress-ctf-2024',
    title: 'Huntress CTF 2024',
    placement: '97th / 3,445 Teams (Top 2.8%)',
    issuer: 'Huntress',
    date: 'Oct 2024',
    year: 2024,
    categories: ['award', 'diploma'],
    description:
      'Finished 97th out of 3,445 teams (7,363 players) in the month-long Huntress CTF 2024 with 7,828 points and 64 out of 71 challenges solved (91% completion).',
    images: [
      {
        src: '/images/trophies/huntress-ctf.webp',
        caption: 'Huntress CTF 2024 Top 2.8% Certificate (64/71 challenges solved)',
      },
    ],
  },
  {
    id: 'dfrws-eu-2024',
    title: 'DFRWS EU 2024: Rodeo CTF',
    placement: 'Co-Creator & Chair',
    issuer: 'Digital Forensics Research Conference Europe (Zaragoza)',
    date: 'Mar 2024',
    year: 2024,
    categories: ['award', 'diploma'],
    description:
      'Co-created and chaired the Rodeo CTF at the 11th Annual Digital Forensics Research Conference Europe (DFRWS EU 2024) in Zaragoza, Spain, designing forensic and technical challenges for researchers and practitioners.',
    images: [
      {
        src: '/images/trophies/dfrws-eu-2024-cochair.webp',
        caption: 'Certificate of Appreciation: Digital Forensics Rodeo Creator & Co-Chair (DFRWS EU 2024)',
      },
      {
        src: '/images/trophies/dfrws-eu-2024-certificate.webp',
        caption: 'DFRWS Europe 2024 Certificate of Attendance (Zaragoza, Spain)',
      },
    ],
  },
  {
    id: 'sh3llcon-2024',
    title: 'VII Sh3llCON Conference CTF',
    placement: '1st Place Winner',
    issuer: 'Sh3llCON (Security Hell Conference)',
    date: 'Jan 2024',
    year: 2024,
    categories: ['award', 'diploma'],
    description:
      '1st Place Winner at the VII Sh3llCON Security Conference CTF competition in Spain.',
    images: [
      {
        src: '/images/trophies/sh3llcon-2024-winner.webp',
        caption: 'VII Sh3llCON CTF 1st Place Winner Certificate',
      },
    ],
  },
  {
    id: 'ncl-v-2023',
    title: 'V National CyberLeague (NCL) 2023',
    placement: 'National Finalist',
    issuer: 'Guardia Civil (Spain)',
    date: 'Nov 2023',
    year: 2023,
    categories: ['award', 'swag', 'diploma'],
    description:
      "Reached the national finals of the V National CyberLeague organized by Spain's Guardia Civil alongside team Solid Zero Points, bringing home the finalist diploma and event swag.",
    images: [
      {
        src: '/images/trophies/ncl-v-2023-swag.webp',
        caption: 'V National CyberLeague 2023 Event Swag & Loot',
      },
      {
        src: '/images/trophies/ncl-v-2023-diploma.webp',
        caption: 'V National CyberLeague 2023 Finalist Diploma',
      },
    ],
  },
  {
    id: 'jnic-2023-cff',
    title: 'JNIC 2023 Call For Flags (CFF)',
    placement: '1st Prize: Best Challenge & Writeup',
    issuer: 'Jornadas Nacionales de Investigación en Ciberseguridad (JNIC)',
    date: 'Jun 2023',
    year: 2023,
    categories: ['award', 'diploma'],
    description:
      '1st Prize winner (alongside Manuel Sánchez Paniagua) for developing and documenting "Full Stack Tester", a multi-stage academic CTF challenge combining OSINT, Web Exploitation, and Reverse Engineering.',
    images: [
      {
        src: '/images/trophies/jnic-2023-cff-winner.webp',
        caption: 'JNIC 2023 Call For Flags 1st Prize Certificate',
      },
    ],
    link: {
      label: 'JNIC 2023 Call For Flags',
      url: 'https://2023.jnic.es/call-for-flags/',
    },
  },
  {
    id: 'locked-shields',
    title: "NATO Locked Shields Partners' Run",
    placement: 'Blue Team Member (2022, 2023, 2025)',
    issuer: 'NATO CCDCOE (Universidad de Zaragoza Blue Team)',
    date: '2022 - 2025',
    year: 2023,
    categories: ['award', 'swag'],
    description:
      "Participated across three editions (2022, 2023, and 2025) as a Blue Team defender representing Universidad de Zaragoza in NATO CCDCOE's Locked Shields Partners' Run cyber defense exercise.",
    images: [
      {
        src: '/images/trophies/locked-shields-2023-badge.webp',
        caption: 'NATO Locked Shields 2023 Challenge Coin & Badge',
      },
    ],
  },
  {
    id: 'ncl-iv-2022',
    title: 'IV National CyberLeague (NCL) 2022',
    placement: 'National Finalist',
    issuer: 'Guardia Civil (Spain)',
    date: 'Nov 2022',
    year: 2022,
    categories: ['award', 'swag', 'diploma'],
    description:
      'National finalist in the IV National CyberLeague organized by Guardia Civil with team Solid Zero Points.',
    images: [
      {
        src: '/images/trophies/ncl-iv-2022-swag.webp',
        caption: 'IV National CyberLeague 2022 Event Swag & Loot',
      },
      {
        src: '/images/trophies/ncl-iv-2022-diploma.webp',
        caption: 'IV National CyberLeague 2022 Finalist Diploma',
      },
    ],
  },
  {
    id: 'nahamcon-2022-osint',
    title: 'NahamCon CTF 2022 (Top 1.2% & Project Circuit Breaker)',
    placement: '25th / 2,047 Teams · Top-4 OSINT',
    issuer: 'NahamCon & Intel Project Circuit Breaker',
    date: '2022',
    year: 2022,
    categories: ['award', 'swag', 'diploma'],
    description:
      "Placed 25th out of 2,047 teams (Top 1.2%) at NahamCon EU 2022 CTF with team ISwearIGoogledIt, and finished in the Top 4 teams to solve Intel Project Circuit Breaker's OSINT challenge, earning custom pins and patches.",
    images: [
      {
        src: '/images/trophies/nahamcon-2022-pcb-swag.webp',
        caption: 'Intel Project Circuit Breaker Pins, Patches & Swag',
      },
      {
        src: '/images/trophies/nahamcon-2022-certificate.webp',
        caption: 'NahamCon EU 2022 CTF Certificate (25th / 2,047 Teams)',
      },
    ],
    link: {
      label: 'Project Circuit Breaker',
      url: 'https://www.projectcircuitbreaker.com/nahamconeu-2022/',
    },
  },
  {
    id: 'htb-cyber-apocalypse-2021',
    title: 'Hack The Box: Cyber Apocalypse CTF 2021',
    placement: '139th / 4,740 Teams (Top 2.9%)',
    issuer: 'Hack The Box',
    date: 'Apr 2021',
    year: 2021,
    categories: ['award', 'diploma'],
    description:
      "Ranked 139th out of 4,740 teams worldwide (Top 2.9%) in Hack The Box's Cyber Apocalypse CTF 2021 with team ISwearIGoogledIt (8,825 points, 30/62 challenges solved).",
    images: [
      {
        src: '/images/trophies/htb-cyber-apocalypse-2021.webp',
        caption: 'Hack The Box Cyber Apocalypse CTF 2021 Certificate (139/4,740 teams)',
      },
    ],
  },
  {
    id: 'nahamcon-2021',
    title: 'NahamCon CTF 2021',
    placement: '47th / 6,491 Players (Top 0.7%)',
    issuer: 'NahamCon',
    date: 'Mar 2021',
    year: 2021,
    categories: ['award', 'diploma'],
    description:
      'Finished 47th out of 6,491 players (Top 0.7%) with 9,532 points alongside team ISwearIGoogledIt at NahamCon 2021 CTF.',
    images: [
      {
        src: '/images/trophies/nahamcon-2021-certificate.webp',
        caption: 'NahamCon 2021 CTF Certificate (47th / 6,491 Players)',
      },
    ],
  },
];
