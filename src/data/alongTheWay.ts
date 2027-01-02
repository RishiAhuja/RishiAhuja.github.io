// Organisations shown on /along-the-way, in the order they appear on the wall.
//
// One belongs here if I studied or worked there, finished public work with
// someone there, or presented, published, taught, mentored, organised or won
// something there. Attending, or reviewing for a workshop, is not enough.
// For something still to come, the note says only what is already true.
export interface Waypoint {
  id: string;
  name: string;
  // What is set in type on the tile when there is no logo, or beside a symbol.
  label?: string;
  logo?: { src: string; width: number; height: number };
  // A second logo for a group inside a larger institution.
  group?: { src: string; width: number; height: number; size: number };
  // Height of the logo in pixels, tuned by eye so the marks look equal in weight.
  size?: number;
  dark?: boolean;
  note: string;
  when: string;
  link: { label: string; href: string };
}

const logo = (file: string, width: number, height: number) => ({ src: `/images/along-the-way/${file}`, width, height });

export const waypoints: Waypoint[] = [
  { id: 'nitj', name: 'NIT Jalandhar', label: 'NIT Jalandhar', logo: logo('nitj.webp', 144, 144), size: 48,
    note: 'Where I am studying for a B.Tech. with Research in Information Technology.', when: '2024–2028', link: { label: 'Academics', href: '/#academics' } },
  { id: 'mhi', name: 'Machine and Hybrid Intelligence Lab', label: 'Machine & Hybrid Intelligence Lab', logo: logo('mhi.webp', 126, 144), size: 46,
    note: 'I am an undergraduate researcher in this medical imaging and AI lab.', when: 'Since October 2026', link: { label: 'The paper we wrote', href: '/pub/ahuja2027continuationanchoring' } },
  { id: 'cisco', name: 'Cisco', label: 'Cisco', logo: { src: '/images/logos/cisco.svg', width: 24, height: 7 }, size: 18,
    note: 'I have been selected as a summer intern and will join in 2027.', when: 'Summer 2027', link: { label: 'The interview story', href: '/blurb/cisco-interview' } },
  { id: 'ijcai', name: 'IJCAI–ECAI', logo: logo('ijcai.webp', 378, 144), size: 42,
    note: 'I presented ICFD-31k at the main conference in Bremen.', when: 'August 2026', link: { label: 'The Bremen story', href: '/blurb/my-ijcai-ecai-2026-and-germany-experience-in-bremen' } },
  { id: 'annam', name: 'Annam AI, IIT Ropar', label: 'Annam AI', logo: logo('annam.webp', 157, 144), size: 38,
    note: 'I was a research intern, then an entrepreneur in residence, at this agricultural AI centre at IIT Ropar.', when: 'May 2025 – March 2026', link: { label: 'Experience', href: '/#experience' } },
  { id: 'iiser', name: 'VisDom, IISER Bhopal', group: { ...logo('visdom.webp', 169, 168), size: 58 }, logo: logo('iiser-bhopal.webp', 560, 113), size: 38,
    note: 'I collaborate with the Visual Data Computing Group, and we have written two papers together.', when: '2026', link: { label: 'DoubtBench', href: '/pub/ahuja2027doubtbench' } },
  { id: 'aaai', name: 'AAAI', logo: logo('aaai.svg', 1000, 235), size: 40,
    note: 'ScamBranch was accepted as an AAAI-27 Student Abstract, and I received the Student Scholarship.', when: 'AAAI-27', link: { label: 'ScamBranch', href: '/pub/ahuja2027scambranch' } },
  { id: 'zenbase', name: 'Zenbase', label: 'Zenbase', logo: logo('zenbase.svg', 48, 48), size: 36,
    note: 'I was a part-time AI engineering intern, working remotely with the team in Singapore.', when: 'December 2025 – May 2026', link: { label: 'Experience', href: '/#experience' } },
  { id: 'iclr', name: 'ICLR', logo: logo('iclr.svg', 282, 84), size: 36,
    note: 'I presented a poster at the TSALM Workshop in Rio de Janeiro.', when: 'April 2026', link: { label: 'The Rio story', href: '/blurb/iclr-2026-rio-de-janeiro' } },
  { id: 'wsdm', name: 'WSDM', logo: logo('wsdm.svg', 374, 75), size: 32,
    note: 'Two short papers and one Findings paper of mine were accepted, and I am on the Program Committee for the Short Papers track.', when: 'WSDM 2027', link: { label: 'Research', href: '/research' } },
  { id: 'stack', name: 'Stack Wealth', logo: logo('stack.webp', 128, 128), size: 76,
    note: 'I was a Flutter intern, working remotely.', when: 'April – May 2025', link: { label: 'Experience', href: '/#experience' } },
  { id: 'gdgc', name: 'GDGC, NIT Jalandhar', label: 'GDGC NIT Jalandhar', logo: { src: '/images/logos/gdgc.svg', width: 210, height: 112 }, size: 24,
    note: 'I lead mobile development in this campus developer community, and taught its Flutter bootcamp.', when: 'Since November 2024', link: { label: 'Community', href: '/community#gdgc' } },
  { id: 'globalsouthai', name: 'GlobalSouthAI', label: 'GlobalSouthAI',
    note: 'I presented ScopeBench-PR at this IJCAI–ECAI workshop and received the Best Paper Presentation Award.', when: 'August 2026', link: { label: 'ScopeBench-PR', href: '/pub/ahuja2026scopebenchpr' } },
  { id: 'hackmol', name: 'HackMol', logo: logo('hackmol.webp', 525, 144), size: 42, dark: true,
    note: 'I helped organise HackMol 7.0 at NIT Jalandhar and coordinated its judges.', when: 'March 2026', link: { label: 'Community', href: '/community#hackmol' } },
  { id: 'thapar', name: 'Thapar University', logo: logo('thapar.webp', 560, 74), size: 32,
    note: 'I mentored more than 30 teams at the Bit N Build hackathon in Patiala.', when: 'September 2025', link: { label: 'Community', href: '/community#mentoring' } },
  { id: 'level', name: 'Level SuperMind', logo: logo('level.webp', 560, 140), size: 34,
    note: 'Our team placed second at its national hackathon in Mumbai, and I joined as a frontend intern.', when: 'January – February 2025', link: { label: 'Experience', href: '/#experience' } },
  { id: 'indoml', name: 'IndoML', logo: logo('indoml.webp', 496, 144), size: 42,
    note: 'I presented DoubtBench at the Undergraduate Forum in Kolkata.', when: 'December 2026', link: { label: 'Talks', href: '/talks' } },
  { id: 'sscbs', name: 'Shaheed Sukhdev College of Business Studies', label: 'SSCBS, Delhi', logo: logo('sscbs.webp', 159, 168), size: 56,
    note: 'Our team won the AWS and Qyrus tracks at HackCBS 8.0, the hackathon this Delhi University college hosts.', when: 'November 2025', link: { label: 'News', href: '/#updates' } },
  { id: 'plaksha', name: 'Plaksha University', logo: logo('plaksha.webp', 479, 144), size: 38,
    note: 'I gave a flash talk and presented a poster on ICFD-31k at ConfAI.', when: 'October – November 2026', link: { label: 'Talks', href: '/talks' } },
  { id: 'pec', name: 'Punjab Engineering College', logo: logo('pec.webp', 219, 144), size: 56,
    note: 'I placed third on my own at the PEC × Prajna AI Hackathon in Chandigarh.', when: 'October 2024', link: { label: 'News', href: '/#updates' } },
];
