/**
 * Site-wide profile facts. Change these and every page, the metadata,
 * the social preview image and the structured data update together.
 */
export const site = {
  name: 'Salahudeen Matine',
  url: 'https://salahudeenmatine.vercel.app',
  role: 'Security analyst: SOC, detection and OSINT',
  /** Short specialism line shown above the name. */
  focus: ['SOC investigation', 'Detection engineering', 'OSINT'],
  location: 'London, UK',
  availability: 'Available now',
  email: 'salahmatine@gmail.com',
  linkedin: 'https://www.linkedin.com/in/salahudeen-matine-3587a6218/',
  github: 'https://github.com/salahudeenmatine',

  degree: {
    title: 'BSc (Hons) Cybersecurity',
    institution: 'University of West London',
    years: '2023–2026',
    result: 'First Class Honours',
  },

  /** Used for the page description, search results and link previews. */
  description:
    'London-based security analyst: a Microsoft Sentinel investigation and detection lab, client OSINT investigations at ISECOM, and a published five-finding security assessment. First Class BSc Cybersecurity, 2026.',

  /** Homepage introduction. */
  intro:
    "I investigate security activity and write up what the evidence proves, and what it doesn't. I've built and triaged a Microsoft Sentinel detection end to end, reproduced five vulnerabilities in a multi-language service, and worked on client OSINT investigations at ISECOM.",

  /** Shown in the contact block at the foot of every page. */
  contactNote:
    "I'm available now for SOC analyst and junior security roles in London. Email is the quickest way to reach me.",
} as const
