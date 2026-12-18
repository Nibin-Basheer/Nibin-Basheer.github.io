/**
 * Single source of truth for all portfolio content.
 * Every fact here comes from the resume in public/resume/.
 * Update this file (not the components) when the resume changes.
 */

export interface Profile {
  name: string;
  firstName: string;
  title: string;
  headline: string;
  intro: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  linkedin: string;
  /**
   * GitHub username. Leave empty to have it filled in automatically from the
   * repository owner during the GitHub Pages build (see scripts/postbuild.mjs),
   * or set it explicitly, e.g. 'octocat'.
   */
  github: string;
  resumePath: string;
  resumeFileName: string;
  languages: string[];
}

export interface SkillGroup {
  title: string;
  icon: 'layout' | 'server' | 'database' | 'layers' | 'plug' | 'wrench';
  summary: string;
  items: string[];
}

export interface ResponsibilityGroup {
  title: string;
  points: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  kind: 'engineering' | 'internship' | 'other';
  summary: string;
  groups: ResponsibilityGroup[];
  tech: string[];
}

export interface Project {
  id: 'clinical' | 'finance';
  name: string;
  domain: string;
  summary: string;
  role: string[];
  features: string[];
  tech: string[];
  note: string;
}

export interface Education {
  degree: string;
  short: string;
  institution: string;
  location: string;
  year: string;
}

export const PROFILE: Profile = {
  name: 'Nibin Basheer E',
  firstName: 'Nibin',
  title: 'Full Stack Developer',
  headline: 'Angular · ASP.NET Core · SQL Server',
  intro:
    'I build enterprise web applications end to end: responsive, data-driven Angular interfaces, ASP.NET Core services and well-tuned SQL Server databases. I currently deliver software for the healthcare and finance domains.',
  location: 'Vadakara, Calicut, Kerala, India',
  email: 'nibinerikkil@gmail.com',
  phone: '+91 81297 71156',
  phoneHref: 'tel:+918129771156',
  linkedin: 'https://www.linkedin.com/in/nibinbasheer',
  github: 'Nibin-Basheer',
  resumePath: 'resume/Nibin-Basheer-E-Resume.pdf',
  resumeFileName: 'Nibin-Basheer-E-Full-Stack-Developer-Resume.pdf',
  languages: ['English', 'Malayalam', 'Hindi', 'Arabic'],
};

export const ABOUT = {
  lead:
    'Full Stack Developer with nearly three years of experience building enterprise web applications with Angular, TypeScript, ASP.NET Core, ASP.NET MVC, C# and SQL Server.',
  paragraphs: [
    'At Renazent IT I work across the whole stack on healthcare and finance products. That includes a regulatory-compliant clinical costing platform used to allocate costs at the patient level. My day-to-day spans data grids and reporting screens in Angular, REST APIs in ASP.NET, and the T-SQL and stored procedures behind them.',
    'Much of my work deals with large volumes of data: XML and bulk Excel imports, server-side pagination, and Excel report generation that users trigger from the browser. I like making that kind of data fast to load, easy to filter and dependable to export.',
    'My grounding comes from a Master of Computer Applications and hands-on full stack training in ASP.NET MVC. Before moving into development I maintained records at the National Health Mission, where I learned to handle sensitive data accurately and confidentially.',
  ],
  approach: [
    {
      title: 'Reliable by default',
      text: 'Secure, maintainable code that holds up in regulated environments.',
    },
    {
      title: 'Performance-minded',
      text: 'Pagination, efficient queries and lean UI keep large data sets responsive.',
    },
    {
      title: 'Debugs the whole stack',
      text: 'Traces issues from the Angular UI through the API down to the database.',
    },
  ],
  focus:
    'I am focused on growing as an Angular and .NET full stack engineer, building data-intensive enterprise products where clean interfaces and dependable back ends matter.',
};

export const HIGHLIGHTS = [
  { value: '~3', unit: 'yrs', label: 'Years of experience' },
  { value: '2', unit: '', label: 'Industry domains' },
  { value: '4', unit: '', label: 'Spoken languages' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend Development',
    icon: 'layout',
    summary: 'Responsive, data-driven interfaces',
    items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Responsive Web Design'],
  },
  {
    title: 'Backend Development',
    icon: 'server',
    summary: 'Services and business logic in .NET',
    items: ['ASP.NET Core', 'ASP.NET MVC', 'C#', 'XML Data Import', 'Excel Import & Report Generation'],
  },
  {
    title: 'Database',
    icon: 'database',
    summary: 'Data processing, allocation and reporting',
    items: ['Microsoft SQL Server', 'T-SQL', 'Stored Procedures', 'Query Optimization'],
  },
  {
    title: 'UI Frameworks & Libraries',
    icon: 'layers',
    summary: 'Enterprise-grade component libraries',
    items: ['DevExtreme / DevExpress', 'Angular Material', 'PrimeNG', 'Bootstrap'],
  },
  {
    title: 'API Integration',
    icon: 'plug',
    summary: 'Connecting front end and back end end to end',
    items: ['RESTful API Development', 'REST API Integration', 'API Testing with Postman', 'Server-side Pagination'],
  },
  {
    title: 'Tools & Technologies',
    icon: 'wrench',
    summary: 'Version control, testing and deployment',
    items: ['Git', 'Postman', 'IIS', 'Web Hosting', 'FTP (FileZilla)'],
  },
];

export const COMPETENCIES = [
  'Full Stack Web Development',
  'Dynamic UI Development',
  'Data Import (XML, Excel)',
  'Excel Report Generation',
  'Pagination',
  'Debugging',
  'Performance Optimization',
];

export const EXPERIENCE: Experience[] = [
  {
    role: 'Full Stack Developer (ASP.NET + Angular)',
    company: 'Renazent IT Private Limited',
    location: 'Calicut, Kerala',
    period: 'Jan 2024 – Present',
    current: true,
    kind: 'engineering',
    summary:
      'Develop and maintain enterprise web applications for the healthcare and finance domains using Angular, TypeScript, ASP.NET Core, ASP.NET MVC and SQL Server.',
    groups: [
      {
        title: 'Interfaces',
        points: [
          'Build dynamic, data-driven UIs with Angular, DevExtreme and Angular Material, including data grids, advanced filtering and reporting screens.',
          'Implemented pagination across Angular grids and ASP.NET APIs so large data sets load and display efficiently.',
        ],
      },
      {
        title: 'Data & back end',
        points: [
          'Developed XML file reading and import features in ASP.NET that parse external data and load it into SQL Server.',
          'Built bulk Excel import for large volumes of records, with paginated screens to review and manage the imported data.',
          'Implemented Excel report generation in the ASP.NET back end, triggered from Angular through REST API calls for users to download.',
          'Write and optimize T-SQL queries and stored procedures that support data processing, cost allocation and reporting.',
        ],
      },
      {
        title: 'Integration & delivery',
        points: [
          'Integrate RESTful APIs between Angular front-end modules and ASP.NET back-end services to deliver complete features.',
          'Debug and resolve issues across front end, back end and database, improving application performance and responsiveness.',
          'Deploy and configure applications on IIS and web hosting environments, and collaborate with the team through Git.',
        ],
      },
    ],
    tech: ['Angular', 'TypeScript', 'ASP.NET Core', 'ASP.NET MVC', 'C#', 'SQL Server', 'DevExtreme', 'Angular Material', 'REST APIs', 'IIS', 'Git'],
  },
  {
    role: 'ASP.NET Full Stack Developer Intern',
    company: 'Luminar Technolab',
    location: 'Kochi, Kerala',
    period: 'Apr 2023 – Aug 2023',
    current: false,
    kind: 'internship',
    summary:
      'Gained hands-on experience in full stack web development with ASP.NET MVC, C#, SQL Server, HTML, CSS and JavaScript.',
    groups: [],
    tech: ['ASP.NET MVC', 'C#', 'SQL Server', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    role: 'Data Entry Clerk',
    company: 'National Health Mission',
    location: 'Kannur, Kerala',
    period: 'Aug 2020 – Sep 2022',
    current: false,
    kind: 'other',
    summary:
      'Entered, verified and maintained records accurately, handling sensitive information with strict confidentiality.',
    groups: [],
    tech: [],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'clinical',
    name: 'Clinical Costing Solution',
    domain: 'Healthcare',
    summary:
      'An enterprise application that helps healthcare providers comply with Abu Dhabi’s Clinical Costing Standards. It allocates costs at the patient level, giving organizations the financial insight to decide where to expand or optimize their services.',
    role: [
      'Contributed to full stack development of the application.',
      'Built user interface modules in Angular with DevExtreme.',
      'Integrated REST APIs between the Angular front end and ASP.NET services.',
      'Handled SQL Server data for the application.',
    ],
    features: [
      'Compliance with Abu Dhabi’s Clinical Costing Standards',
      'Accurate patient-level cost allocation',
      'Financial insights to support service expansion and optimization decisions',
      'On-premise deployment that keeps patient and financial data confidential',
    ],
    tech: ['Angular', 'TypeScript', 'ASP.NET', 'C#', 'SQL Server', 'DevExtreme', 'IIS'],
    note: 'Client work under confidentiality: screenshots and data are not shown.',
  },
  {
    id: 'finance',
    name: 'Finance Application',
    domain: 'Finance',
    summary:
      'A financial management application that streamlines financial workflows. Advanced data handling, reporting and filtering let organizations monitor their financial activity efficiently.',
    role: [
      'Developed the application across the Angular front end, ASP.NET back end and SQL Server.',
      'Implemented data handling, reporting and filtering features.',
    ],
    features: [
      'Streamlined financial workflows',
      'Advanced data handling, reporting and filtering',
      'Efficient monitoring of financial activity',
      'Secure, scalable and high-performance data processing',
    ],
    tech: ['Angular', 'TypeScript', 'ASP.NET', 'C#', 'SQL Server'],
    note: 'Client work under confidentiality: screenshots and data are not shown.',
  },
];

export const EDUCATION: Education[] = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    institution: 'Kannur University',
    location: 'Kerala',
    year: '2020',
  },
  {
    degree: 'Bachelor of Computer Science',
    short: 'B.Sc. CS',
    institution: 'Calicut University',
    location: 'Kerala',
    year: '2016',
  },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
