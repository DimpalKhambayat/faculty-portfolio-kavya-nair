export type NavSectionId =
  | 'home'
  | 'about'
  | 'teaching'
  | 'expertise'
  | 'projects'
  | 'mentoring'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  institution: string;
  summary: string;
}

export interface Qualification {
  degree: string;
  field: string;
  institution: string;
  year: string;
  note: string;
}

export interface TeachingSubject {
  id: string;
  index: string;
  title: string;
  semester: string;
  focus: string;
  description: string;
  iconName: 'code' | 'network' | 'database' | 'globe' | 'layers' | 'sparkles';
  topics: string[];
  labActivity: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  surface: 'white' | 'sage' | 'cream';
  skills: string[];
}

export type ProjectCategory = 'all' | 'projects' | 'workshops' | 'activities';

export interface ContributionItem {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  type: string;
  title: string;
  summary: string;
  detail: string;
  outcomes: string[];
  tools: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface MentoringPillar {
  index: string;
  title: string;
  description: string;
}

export interface PublicationNote {
  year: string;
  title: string;
  venue: string;
  note: string;
}

export const IMAGES = {
  portrait: '/src/assets/images/kavya_nair_hero_portrait_1798359021298.jpg',
  mentoringDesk: '/src/assets/images/mentoring_study_workspace_1798359018911.jpg',
  campusProject: '/src/assets/images/project_campus_showcase_1798359020062.jpg',
  seminarRoom: '/src/assets/images/academic_seminar_room_1798359022573.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'mentoring', label: 'Mentoring' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_HIGHLIGHTS = [
  { value: '8+ Years', label: 'Teaching Experience (Illustrative)' },
  { value: '6 Subjects', label: 'Core Computer Engineering Courses' },
  { value: '45+ Projects', label: 'Student Mini Projects Guided (Illustrative)' },
  { value: 'Room B-204', label: 'Asterion Institute of Technology' },
];

export const SPECIALIZATIONS = [
  'Programming and Software Development',
  'Data Structures and Algorithms',
  'Database Management Systems',
  'Web Development',
  'Artificial Intelligence Fundamentals',
  'Student Mentoring and Project Guidance',
];

export const QUALIFICATIONS: Qualification[] = [
  {
    degree: 'M.Tech.',
    field: 'Computer Engineering',
    institution: 'Southwind State University of Engineering (Fictional)',
    year: '2016 – 2018',
    note: 'Illustrative postgraduate focus in intelligent systems and database optimization.',
  },
  {
    degree: 'B.E.',
    field: 'Computer Science & Engineering',
    institution: 'Deccan Valley College of Technology (Fictional)',
    year: '2012 – 2016',
    note: 'Illustrative undergraduate distinction with project work in educational web platforms.',
  },
  {
    degree: 'Academic Credential',
    field: 'Faculty Development & Pedagogy Certification',
    institution: 'National Teaching Excellence Forum (Illustrative)',
    year: '2021',
    note: 'Outcome-based curriculum design, rubric crafting, and active lab instruction.',
  },
];

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    period: '2021 – Present',
    role: 'Assistant Professor – Computer Engineering',
    institution: 'Asterion Institute of Technology (Fictional)',
    summary:
      'Leading core undergraduate courses in Data Structures, DBMS, Web Technologies, and AI Fundamentals while coordinating student mini-project reviews and coding workshops.',
  },
  {
    period: '2018 – 2021',
    role: 'Lecturer – Department of Computer Engineering',
    institution: 'Crestview Polytechnic Institute (Fictional)',
    summary:
      'Taught Programming Fundamentals in C and Python, designed structured practical laboratory manuals, and mentored first-year cohorts in collaborative problem solving.',
  },
  {
    period: '2017 – 2018',
    role: 'Graduate Teaching Assistant',
    institution: 'Southwind State University of Engineering (Fictional)',
    summary:
      'Facilitated weekly algorithm problem-solving tutorials, assisted with grading guidelines, and supported undergraduate database design labs.',
  },
];

export const ILLUSTRATIVE_PUBLICATIONS: PublicationNote[] = [
  {
    year: '2025',
    title: 'Guided Peer Code Reviews in Introductory Data Structures Laboratories',
    venue: 'Journal of Undergraduate Computing Pedagogy (Illustrative)',
    note: 'Fictional paper examining structured walkthrough sessions to build debugging confidence.',
  },
  {
    year: '2023',
    title: 'Project-First Database Normalization: Bridging ER Diagrams and Real Applications',
    venue: 'National Conference on Engineering Education (Illustrative)',
    note: 'Fictional case note detailing student-built campus inventory schemas.',
  },
  {
    year: '2021',
    title: 'Visualizing Recursion and Search Trees for Second-Year Engineering Learners',
    venue: 'Regional Academic Workshop Proceedings (Illustrative)',
    note: 'Fictional instructional paper presenting low-barrier paper-to-code exercises.',
  },
];

export const TEACHING_SUBJECTS: TeachingSubject[] = [
  {
    id: 'programming-fundamentals',
    index: '01',
    title: 'Programming Fundamentals',
    semester: 'First Year · Core Lab & Theory',
    focus: 'C & Python Foundations',
    description:
      'Helping new engineering students transition from logical thinking to clean, readable programs using structured problem decomposition and patient lab debugging.',
    iconName: 'code',
    topics: [
      'Algorithmic thinking, flowcharts, and modular problem breakdown',
      'Control structures, functions, recursion, and memory basics in C',
      'Python scripting, file handling, and clean coding conventions',
      'Systematic tracing, debugging habits, and edge-case testing',
    ],
    labActivity: 'Weekly guided coding studio pairing pen-and-paper logic checks with small console utilities.',
  },
  {
    id: 'data-structures',
    index: '02',
    title: 'Data Structures',
    semester: 'Second Year · Core Subject',
    focus: 'Algorithms & Complexity',
    description:
      'Building strong intuition for how data is organized, retrieved, and optimized—connecting abstract structures like trees and graphs to everyday software.',
    iconName: 'network',
    topics: [
      'Linear structures: arrays, linked lists, stacks, and queues',
      'Trees, binary search trees, heaps, and balanced traversal patterns',
      'Graph representations, BFS/DFS, and shortest-path reasoning',
      'Sorting strategies, hashing, and asymptotic complexity intuition',
    ],
    labActivity: 'Interactive dry-run workshops where students sketch pointer updates before implementing in code.',
  },
  {
    id: 'database-management',
    index: '03',
    title: 'Database Management',
    semester: 'Second Year · Core Lab & Theory',
    focus: 'Relational Design & SQL',
    description:
      'Teaching learners to design reliable, normalized relational schemas and express thoughtful queries that power real-world web and institutional software.',
    iconName: 'database',
    topics: [
      'Entity-Relationship modeling and mapping to relational schemas',
      'Functional dependencies and practical normalization (1NF to BCNF)',
      'Structured Query Language: joins, subqueries, views, and indexing',
      'Transactions, ACID properties, and concurrency fundamentals',
    ],
    labActivity: 'End-to-end mini database design for fictional library, hostel, or clinic workflows.',
  },
  {
    id: 'web-technologies',
    index: '04',
    title: 'Web Technologies',
    semester: 'Third Year · Elective & Studio',
    focus: 'Frontend Architecture',
    description:
      'Guiding students to craft accessible, responsive, standards-compliant websites that balance semantic HTML, thoughtful layout, and interactive JavaScript.',
    iconName: 'globe',
    topics: [
      'Semantic HTML5 structure and accessible document outlines',
      'Responsive CSS layouts, Flexbox, Grid, and typography systems',
      'Modern JavaScript DOM manipulation, events, and asynchronous APIs',
      'Client-side form validation, usability testing, and static deployment',
    ],
    labActivity: 'Portfolio and department microsite studio culminating in peer usability feedback reviews.',
  },
  {
    id: 'software-engineering',
    index: '05',
    title: 'Software Engineering',
    semester: 'Third Year · Core Subject',
    focus: 'Lifecycle & Collaboration',
    description:
      'Preparing student teams to move from solo assignments to maintainable group projects through clear requirements, version control, and iterative reviews.',
    iconName: 'layers',
    topics: [
      'Software development life cycles and agile milestone planning',
      'Requirement elicitation, user stories, and clear documentation',
      'Version control workflows, code reviews, and modular architecture',
      'Unit testing, black-box test planning, and maintainability practices',
    ],
    labActivity: 'Simulated 6-week team sprint with milestone demos and peer documentation audits.',
  },
  {
    id: 'ai-fundamentals',
    index: '06',
    title: 'Artificial Intelligence Fundamentals',
    semester: 'Final Year · Introductory Track',
    focus: 'Search, Logic & Responsible AI',
    description:
      'Demystifying core AI ideas—from state-space search and knowledge representation to introductory machine learning concepts and ethical engineering.',
    iconName: 'sparkles',
    topics: [
      'Problem formulation, uninformed and heuristic search strategies',
      'Knowledge representation, propositional logic, and rule systems',
      'Introductory supervised learning concepts and dataset preparation',
      'Model evaluation basics, bias awareness, and responsible design',
    ],
    labActivity: 'Guided Python notebook explorations comparing classic search heuristics on small puzzles.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'technical',
    index: '01',
    title: 'Technical Skills',
    subtitle: 'Languages and web foundations used across lectures and student labs.',
    surface: 'sage',
    skills: [
      'C Programming',
      'Python',
      'Java',
      'SQL',
      'HTML and CSS',
      'JavaScript',
    ],
  },
  {
    id: 'academic',
    index: '02',
    title: 'Academic Skills',
    subtitle: 'Structured course planning rooted in clarity and hands-on practice.',
    surface: 'cream',
    skills: [
      'Curriculum Development',
      'Technical Teaching',
      'Practical Learning',
      'Academic Assessment',
    ],
  },
  {
    id: 'mentoring',
    index: '03',
    title: 'Mentoring Skills',
    subtitle: 'Warm, consistent support that nurtures student confidence and teamwork.',
    surface: 'white',
    skills: [
      'Student Guidance',
      'Project Mentoring',
      'Career Awareness',
      'Team Collaboration',
    ],
  },
];

export const CONTRIBUTIONS: ContributionItem[] = [
  {
    id: 'web-development-projects',
    index: '01',
    category: 'projects',
    categoryLabel: 'Student Projects',
    type: 'Illustrative Example',
    title: 'Web Development Projects',
    summary:
      'Guided undergraduate teams in building responsive campus portals, study planners, and accessible department resource hubs from wireframe to deployment.',
    detail:
      'Students worked in groups of three across a 10-week studio cycle. Starting from paper sketches and semantic HTML, teams implemented responsive interfaces, client-side validation, and clean component architecture suitable for real academic portfolios.',
    outcomes: [
      'Practiced accessible typography, contrast checking, and mobile-first layout testing',
      'Learned iterative milestone check-ins modeled on realistic design reviews',
      'Documented architecture decisions and deployed live static demonstrations',
    ],
    tools: 'HTML · CSS · JavaScript · Responsive Design',
    image: IMAGES.campusProject,
    imageAlt: 'Student software engineering workstation displaying a calm web application dashboard beside UX wireframes',
    featured: true,
  },
  {
    id: 'academic-workshops',
    index: '02',
    category: 'workshops',
    categoryLabel: 'Workshops & Events',
    type: 'Illustrative Example',
    title: 'Academic Workshops',
    summary:
      'Weekend hands-on workshops covering Git collaboration, introductory Python automation, SQL query tuning, and clear technical presentation skills.',
    detail:
      'Designed as welcoming, low-pressure learning sessions for mixed-experience cohorts. Each workshop combined concise live walkthroughs with guided exercises so students left with a working reference notebook or mini-repository.',
    outcomes: [
      'Helped first- and second-year learners adopt version control early in their degree',
      'Encouraged peer troubleshooting in small mixed-ability table groups',
      'Provided curated practice sheets for independent follow-up study',
    ],
    tools: 'Git · Python · SQL · Live Code Walkthroughs',
    image: IMAGES.seminarRoom,
    imageAlt: 'Modern sunlit university seminar room with wooden tables, glass whiteboard diagrams, and students collaborating',
    featured: true,
  },
  {
    id: 'student-mini-projects',
    index: '03',
    category: 'projects',
    categoryLabel: 'Student Projects',
    type: 'Illustrative Example',
    title: 'Student Mini Projects',
    summary:
      'Supervised illustrative mini-projects such as hostel maintenance trackers, smart timetable organizers, and lightweight library lending catalogs.',
    detail:
      'Teams translated everyday campus needs into scoped software specifications, relational database tables, and testable console or web prototypes—focusing on clarity and usability over unnecessary complexity.',
    outcomes: [
      'Strengthened end-to-end thinking from requirement writing to final demo',
      'Built comfort presenting technical choices to faculty review panels',
      'Developed normalized ER diagrams aligned with real relational queries',
    ],
    tools: 'Java · Python · SQL · ER Modeling',
  },
  {
    id: 'programming-assignments',
    index: '04',
    category: 'activities',
    categoryLabel: 'Learning Activities',
    type: 'Illustrative Example',
    title: 'Programming Assignments',
    summary:
      'Tiered problem sets in C, Python, and Java that progress smoothly from core syntax drills to multi-step algorithmic puzzles and edge-case reasoning.',
    detail:
      'Assignments pair clear rubrics with optional stretch questions so students who are still building fundamentals feel supported while eager learners have room to explore deeper optimizations.',
    outcomes: [
      'Reduced common syntax and logic anxiety through annotated sample walkthroughs',
      'Promoted readable variable naming, modular functions, and inline clarity',
      'Connected classroom theory directly to practical test cases',
    ],
    tools: 'C Programming · Python · Java · Unit Testing',
  },
  {
    id: 'technical-events',
    index: '05',
    category: 'workshops',
    categoryLabel: 'Workshops & Events',
    type: 'Illustrative Example',
    title: 'Technical Events',
    summary:
      'Coordinated department coding sprints, student poster showcases, and debugging relays celebrating curiosity, fairness, and teamwork.',
    detail:
      'Focused on inclusive participation where beginners and experienced coders collaborated side by side, judged on thoughtful problem-solving, clean documentation, and creative framing rather than speed alone.',
    outcomes: [
      'Created welcoming entry points for first-year students attending their first event',
      'Fostered cross-semester mentorship between senior volunteers and juniors',
      'Highlighted clear communication alongside working software prototypes',
    ],
    tools: 'Poster Showcases · Coding Relays · Peer Reviews',
  },
  {
    id: 'collaborative-learning',
    index: '06',
    category: 'activities',
    categoryLabel: 'Learning Activities',
    type: 'Illustrative Example',
    title: 'Collaborative Learning Activities',
    summary:
      'Structured pair-programming labs, whiteboard algorithm walkthroughs, and reading circles that turn quiet classrooms into active learning studios.',
    detail:
      'By alternating driver and navigator roles and inviting students to explain concepts in their own words, classes cultivate listening skills, technical empathy, and stronger long-term retention.',
    outcomes: [
      'Improved conceptual recall of recursion, joins, and graph traversal patterns',
      'Normalized asking thoughtful questions when encountering unfamiliar bugs',
      'Strengthened communication skills vital for engineering internships',
    ],
    tools: 'Pair Programming · Whiteboard Studios · Peer Teaching',
  },
];

export const MENTORING_PILLARS: MentoringPillar[] = [
  {
    index: '01',
    title: 'Individual Student Guidance',
    description:
      'Regular one-on-one office conversations tailored to each student’s pace, academic goals, study habits, and career curiosity.',
  },
  {
    index: '02',
    title: 'Programming Support',
    description:
      'Patient debugging walkthroughs and foundational practice plans designed to turn intimidating concepts into approachable milestones.',
  },
  {
    index: '03',
    title: 'Project Supervision',
    description:
      'Structured guidance from problem selection and schema planning through testing, clear documentation, and confident project demonstrations.',
  },
  {
    index: '04',
    title: 'Encouraging Innovation',
    description:
      'Inviting students to look closely at everyday campus and community challenges and imagine thoughtful, human-centered digital solutions.',
  },
  {
    index: '05',
    title: 'Problem-Solving Skills',
    description:
      'Helping learners break unfamiliar questions into calm, logical steps—building resilience that extends well beyond any single language or exam.',
  },
];

export const CONTACT_INFO = {
  email: 'kavya.nair@asterion-tech.edu.example',
  office: 'Cabin B-204, Second Floor, Department of Computer Engineering',
  institution: 'Asterion Institute of Technology (Fictional Institution)',
  hours: 'Monday – Friday · 10:00 AM – 4:30 PM',
  location: 'Illustrative Academic Campus, India',
};
