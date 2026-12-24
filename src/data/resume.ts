export interface ResumeEntry {
  role: string;
  company: string;
  period: string;
  startYear: number;
  endYear: number | 'Present';
  description: string;
  highlights: string[];
}

export const resumeData: ResumeEntry[] = [
  {
    role: 'Architect',
    company: 'Acuity Analytics',
    period: '2023 – Present',
    startYear: 2023,
    endYear: 'Present',
    description: 'Lead the UI/UX Practice and manage the Asset Management and Private Markets vertical in Colombo (AI, Data & Digital).',
    highlights: [
      'Direct UI/UX development for client-facing web applications.',
      'Modernize Microsoft Office tooling for financial research teams and supervisory analysts.',
      'Manage delivery for Asset Management and Private Markets in Colombo.',
      'Design marketing collateral for in-house products and services.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: "Acuity Knowledge Partners / Moody's Analytics Knowledge Services",
    period: '2012 – 2023',
    startYear: 2012,
    endYear: 2023,
    description: 'Built research tools and delivery templates for a European investment bank.',
    highlights: [
      'Improved tool performance by 10x through code optimization and refactoring.',
      'Built front-end interfaces for FX risk management workflows.',
      'Automated research workflows using VBA and VB.Net tools and templates.',
      'Created HTML templates for client research delivery.',
      'Supported analysts across the US, Europe, and the Philippines.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Amba Research',
    period: '2007 – 2013',
    startYear: 2007,
    endYear: 2013,
    description: 'Delivered data migrations, automation tools, and corporate media for financial research.',
    highlights: [
      'Migrated large-scale datasets from CSV files into Microsoft Access databases.',
      'Built VBA automation tools to streamline recurring research tasks.',
      'Developed C libraries for data processing and analysis.',
      'Produced print ads, graphics, and videos for corporate communications.',
    ],
  },
  {
    role: 'Intern',
    company: 'Department of Census and Statistics, Sri Lanka',
    period: '2006',
    startYear: 2006,
    endYear: 2006,
    description: 'Supported national survey design and data collection.',
    highlights: [
      'Developed data-entry surveys using CSPro.',
      'Assisted with large-scale national data management.',
    ],
  },
  {
    role: 'Enumerator',
    company: 'MG Consultants',
    period: '2005',
    startYear: 2005,
    endYear: 2005,
    description: 'Collected field data for the SLICTA IT Workforce Survey.',
    highlights: [
      'Interviewed IT leaders across Sri Lanka on industry workforce trends.',
    ],
  },
  {
    role: 'Full-Stack Developer',
    company: 'Crescent Gems',
    period: '2005 – 2007',
    startYear: 2005,
    endYear: 2007,
    description: 'Managed design and development of the company e-commerce site.',
    highlights: [
      'Maintained and updated the PHP backend and MySQL database.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Sc. (Hons) in Statistics with Computer Science',
    institution: 'University of Colombo',
    year: '2007',
    award: 'Awarded the Best Student in Statistics with Computer Science',
  },
];
