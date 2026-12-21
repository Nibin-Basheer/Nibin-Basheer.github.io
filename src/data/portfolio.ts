/**
 * All portfolio content lives in this file.
 * Source of truth: Nibin_Basheer_E_Resume.pdf (public/resume/Nibin-Basheer-E-Resume.pdf)
 * plus the technology/project areas supplied by Nibin.
 *
 * Professional projects are described generically: no customer names,
 * internal URLs, credentials or database structures.
 */
import type { PortfolioData } from './types';

const base = import.meta.env.BASE_URL;

export const portfolio: PortfolioData = {
  person: {
    name: 'Nibin Basheer',
    fullName: 'Nibin Basheer E',
    initials: 'NB',
    title: 'Full Stack Developer',
    subtitle: 'Angular · ASP.NET Core · SQL Server',
    location: 'Vadakara, Calicut, Kerala, India',
    email: 'nibinerikkil@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nibinbasheer',
    linkedinLabel: 'linkedin.com/in/nibinbasheer',
    github: 'https://github.com/Nibin-Basheer',
    githubLabel: 'github.com/Nibin-Basheer',
    resumeUrl: `${base}resume/Nibin-Basheer-E-Resume.pdf`,
    resumeFileName: 'Nibin-Basheer-E-Resume.pdf',
  },

  hero: {
    intro:
      'From responsive Angular interfaces to ASP.NET Core APIs and the SQL Server queries behind them, I own enterprise features end to end. Most of my work is healthcare and finance software, where the data has to be right and kept private.',
    rotatingWords: [
      'enterprise web apps.',
      'data-driven dashboards.',
      'healthcare software.',
      'REST-connected UIs.',
    ],
    floatingBadges: ['TypeScript', 'C#', 'REST APIs', 'T-SQL', 'DevExtreme', 'Angular Material'],
  },

  about: {
    paragraphs: [
      'I am a full stack developer at Renazent IT in Calicut, where I have built enterprise web applications for the healthcare and finance domains since January 2024. I work across the whole stack: Angular and TypeScript on the front end, ASP.NET Core, ASP.NET MVC and C# on the back end, and SQL Server underneath.',
      'A lot of my day-to-day is data-heavy UI: DevExtreme and Angular Material grids with advanced filtering, paginated views over large data sets, bulk Excel and XML imports, and Excel reports generated on the server and downloaded through REST calls. I write and tune the T-SQL and stored procedures that feed those screens, including the cost-allocation logic behind a clinical costing platform.',
      'I came to software through healthcare data. After my MCA, I spent two years at the National Health Mission entering and verifying sensitive health records. That taught me why accuracy and confidentiality matter, and I bring the same care to the systems I build now.',
    ],
    highlights: [
      { label: 'Enterprise apps', text: 'Healthcare & finance platforms used in production' },
      { label: 'Front end', text: 'Angular, TypeScript, DevExtreme, Angular Material' },
      { label: 'Back end & data', text: 'ASP.NET Core, C#, SQL Server, stored procedures' },
      { label: 'Delivery', text: 'REST integration, debugging, IIS deployment, Git' },
    ],
    stats: [
      { value: 'Since 2024', label: 'Full stack developer at Renazent IT' },
      { value: '2 domains', label: 'Healthcare and finance' },
      { value: 'MCA', label: 'Master of Computer Applications' },
    ],
    languages: ['English', 'Malayalam', 'Hindi', 'Arabic'],
  },

  skills: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: 'layout',
      description: 'Responsive, component-driven interfaces with strong typing and clean state flow.',
      items: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Responsive UI'],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: 'server',
      description: 'APIs and server-side features in the .NET ecosystem, from imports to report generation.',
      items: ['ASP.NET Core', 'ASP.NET MVC', 'C#', 'ADO.NET'],
    },
    {
      id: 'database',
      title: 'Database',
      icon: 'database',
      description: 'Queries and procedures that power processing, cost allocation and reporting.',
      items: ['Microsoft SQL Server', 'T-SQL', 'Stored Procedures', 'Query Optimization'],
    },
    {
      id: 'ui',
      title: 'UI Frameworks',
      icon: 'components',
      description: 'Enterprise component libraries for data grids, filtering and reporting screens.',
      items: ['DevExtreme / DevExpress', 'Angular Material', 'PrimeNG', 'Bootstrap'],
    },
    {
      id: 'tools',
      title: 'Development Tools',
      icon: 'wrench',
      description: 'Version control, testing and deployment tooling used every day.',
      items: ['Git', 'GitHub', 'Visual Studio', 'VS Code', 'IIS', 'Postman', 'FTP (FileZilla)'],
    },
    {
      id: 'api',
      title: 'API Integration',
      icon: 'plug',
      description: 'Connecting front-end modules to back-end services, and moving data in and out.',
      items: ['RESTful APIs', 'Angular ↔ ASP.NET', 'XML Import', 'Excel Import & Export', 'Server-side Pagination', 'Postman Testing'],
    },
  ],

  experience: [
    {
      company: 'Renazent IT Private Limited',
      role: 'Full Stack Developer (ASP.NET + Angular)',
      period: 'January 2024 – Present',
      location: 'Calicut, Kerala',
      current: true,
      summary:
        'Develop and maintain enterprise web applications for the healthcare and finance domains, owning features from the Angular screen through the ASP.NET API to the SQL Server procedure.',
      contributions: [
        'Built data-driven Angular interfaces with DevExtreme and Angular Material: data grids, advanced filtering and reporting screens.',
        'Developed XML file reading and import in ASP.NET to parse external data and load it into SQL Server.',
        'Built bulk Excel import for large volumes of records, with paginated review of the imported data.',
        'Implemented server-side Excel report generation, triggered from Angular through REST API calls for download.',
        'Added pagination across Angular grids and ASP.NET APIs so large data sets load quickly.',
        'Wrote and optimised T-SQL queries and stored procedures for data processing, cost allocation and reporting.',
        'Debugged issues across front end, back end and database, and improved performance and responsiveness.',
        'Deployed and configured applications on IIS and web hosting; collaborated through Git.',
      ],
      tech: ['Angular', 'TypeScript', 'ASP.NET Core', 'ASP.NET MVC', 'C#', 'SQL Server', 'DevExtreme', 'Angular Material', 'IIS', 'Git'],
    },
    {
      company: 'Luminar Technolab',
      role: 'ASP.NET Full Stack Developer Intern',
      period: 'April 2023 – August 2023',
      location: 'Kochi, Kerala',
      current: false,
      summary:
        'Hands-on full stack training building web applications with ASP.NET MVC, C#, SQL Server, HTML, CSS and JavaScript.',
      contributions: [],
      tech: ['ASP.NET MVC', 'C#', 'SQL Server', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      company: 'National Health Mission',
      role: 'Data Entry Clerk',
      period: 'August 2020 – September 2022',
      location: 'Kannur, Kerala',
      current: false,
      summary:
        'Entered, verified and maintained records accurately, handling sensitive health information with confidentiality.',
      contributions: [],
      tech: [],
    },
  ],

  projects: [
    {
      id: 'clinical-costing',
      title: 'Clinical Costing Solution',
      domain: 'Healthcare',
      context: 'Professional work · Renazent IT',
      overview:
        'An enterprise application that helps healthcare providers comply with Abu Dhabi’s Clinical Costing Standards and allocate costs down to the patient level.',
      problem:
        'Providers need to know what each service really costs to decide where to expand or optimise, and they must report it in a regulator-defined way.',
      implementation:
        'Angular and DevExtreme screens over ASP.NET APIs, with SQL Server stored procedures handling department-wise costing, cost classification and allocation. Deployed on-premise so patient and financial data never leaves the provider.',
      contribution:
        'Full stack development of user interface modules, REST API integration and SQL Server data handling.',
      features: ['Patient-level cost allocation', 'Department-wise costing', 'Cost classification', 'Financial reporting', 'On-premise deployment'],
      tech: ['Angular', 'TypeScript', 'ASP.NET', 'C#', 'SQL Server', 'DevExtreme', 'IIS'],
      mockup: 'costing',
    },
    {
      id: 'claims',
      title: 'Healthcare Claims Processing',
      domain: 'Healthcare',
      context: 'Professional work · anonymised',
      overview:
        'A claims platform that turns clinical activity into payer-ready claims, from data import to XML generation, batch submission and reporting.',
      problem:
        'Claims have to be coded, mapped and formatted exactly to each payer’s rules. Done by hand, that is slow and rejections are costly.',
      implementation:
        'Clinical data imports, activity and diagnosis mapping, XML claim generation and batch processing, integrated with insurance and payer systems through APIs, with financial dashboards on top.',
      contribution:
        'Worked on claim processing features, XML generation and batching, data imports, mapping, API integrations and reporting dashboards.',
      features: ['XML claim generation', 'Batch processing', 'Payer integrations', 'Activity & diagnosis mapping', 'Financial dashboards'],
      tech: ['Angular', 'TypeScript', 'ASP.NET Core', 'C#', 'SQL Server', 'REST APIs', 'XML'],
      mockup: 'claims',
    },
    {
      id: 'finance',
      title: 'Finance Application',
      domain: 'Finance',
      context: 'Professional work · Renazent IT',
      overview:
        'A financial management application that streamlines financial workflows through advanced data handling, reporting and filtering.',
      problem:
        'Finance teams need to monitor activity across large data sets without waiting on slow screens or exporting everything to spreadsheets.',
      implementation:
        'Angular grids with advanced filtering and server-side pagination, backed by ASP.NET services and optimised SQL Server queries, with Excel report generation.',
      contribution:
        'Developed data handling, reporting and filtering features across the Angular front end, ASP.NET back end and SQL Server.',
      features: ['Advanced filtering', 'Server-side pagination', 'Excel reports', 'Secure, scalable data processing'],
      tech: ['Angular', 'TypeScript', 'ASP.NET', 'C#', 'SQL Server'],
      mockup: 'finance',
    },
    {
      id: 'licensing',
      title: 'Licensing & Access Management',
      domain: 'Enterprise',
      context: 'Professional work · anonymised',
      overview:
        'Enterprise building blocks shared across applications: licence management, authentication and role-based access.',
      problem:
        'Each deployment needs to control who can sign in, what each role can see, and which features a licence unlocks.',
      implementation:
        'User authentication with session management, role-based security, licence management screens and admin dashboards, plus data import and export.',
      contribution:
        'Worked on authentication and session handling, role-based security, licensing management and dashboard features.',
      features: ['Licence management', 'Authentication & sessions', 'Role-based security', 'Admin dashboards', 'Data import / export'],
      tech: ['Angular', 'ASP.NET Core', 'C#', 'SQL Server'],
      mockup: 'licensing',
    },
  ],

  education: [
    { degree: 'Master of Computer Applications (MCA)', institution: 'Kannur University, Kerala', year: '2020' },
    { degree: 'Bachelor of Computer Science', institution: 'Calicut University, Kerala', year: '2016' },
  ],

  nav: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ],
};
