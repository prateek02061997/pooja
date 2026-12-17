export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  region: 'New Zealand' | 'India';
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  distinction?: string;
}

export interface ResearchDomain {
  id: string;
  index: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  timeframe: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  summary: string;
  problemStatement: string;
  methodology: string[];
  outcomes: string;
  tools: string[];
}

export interface TechnicalGroup {
  category: string;
  items: string[];
}

export interface TutoringRateItem {
  label: string;
  value: string;
  detail: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  context: string;
  rating: string;
  quote: string;
  reply?: string;
}

export interface RecommendationItem {
  id: string;
  author: string;
  role: string;
  quote: string;
}

export interface SocialChannel {
  id: 'linkedin' | 'instagram' | 'superprof' | 'mds';
  platform: string;
  handle: string;
  href: string;
  cta: string;
  description: string;
}

const base = import.meta.env.BASE_URL;

export const ASSETS = {
  portrait: `${base}assets/aistudio/1757998074917_c0cf1d16.jpg`,
  aucklandStudy: `${base}src/assets/images/hero_academic_study_1797391402382.jpg`,
  projectFakeJobs: `${base}src/assets/images/project_fake_jobs_1797391403545.jpg`,
  tutoringStudio: `${base}src/assets/images/tutoring_maths_studio_1797391404220.jpg`,
} as const;

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    handle: 'Dr. Pooja Dhiman',
    href: 'https://www.linkedin.com/in/dr-pooja-dhiman-a3360b142/',
    cta: 'Connect on LinkedIn',
    description:
      'Academic updates, university lecturing at Media Design School, data science insights, and professional collaborations.',
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@maths_universal_truth',
    href: 'https://www.instagram.com/maths_universal_truth/',
    cta: 'Follow on Instagram',
    description:
      'Visual mathematics concepts, study strategies, statistics tips, and updates from Universal Maths Truth.',
  },
  {
    id: 'superprof',
    platform: 'Superprof',
    handle: '4.8 / 5 Verified Tutor',
    href: 'https://www.superprof.co.nz/phd-mathematics-nzqa-level-the-highest-academic-qualification-new-zealand-with-over-years-teaching-experience.html',
    cta: 'Book on Superprof',
    description:
      'Private mathematics, statistics, and quantitative tuition in Auckland and online, with the first 30 minutes free.',
  },
  {
    id: 'mds',
    platform: 'Media Design School',
    handle: 'Software Engineering Faculty',
    href: 'https://www.mediadesignschool.com/about/our-people/dr-pooja-dhiman',
    cta: 'View Faculty Profile',
    description:
      'Official faculty page at Media Design School at Strayer, Wynyard Quarter, Central Auckland.',
  },
];

export const PROFILE_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dr-pooja-dhiman-a3360b142/',
    note: 'Professional profile',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/maths_universal_truth/',
    note: '@maths_universal_truth',
  },
  {
    label: 'Superprof',
    href: 'https://www.superprof.co.nz/phd-mathematics-nzqa-level-the-highest-academic-qualification-new-zealand-with-over-years-teaching-experience.html',
    note: '4.8 / 5 · Auckland & online',
  },
  {
    label: 'Media Design School',
    href: 'https://www.mediadesignschool.com/about/our-people/dr-pooja-dhiman',
    note: 'Faculty profile',
  },
  {
    label: 'Google Scholar',
    href: 'https://scholar.google.com/scholar?q=%22Pooja+Dhiman%22+reliability+fuzzy',
    note: '90+ citations · h-index 7',
  },
  {
    label: 'ResearchGate',
    href: 'https://www.researchgate.net/search/researcher?q=Pooja+Dhiman',
    note: 'Research index',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/search?q=Pooja+Dhiman&type=users',
    note: 'Code portfolio',
  },
] as const;

export const KEY_METRICS: MetricItem[] = [
  {
    value: '15+ Years',
    label: 'Teaching & Supervision',
    detail: 'University lecturing, tutoring, and dissertation mentorship across NZ and India',
  },
  {
    value: 'NZQA L10',
    label: 'PhD in Applied Mathematics',
    detail: 'Highest recognized academic qualification in New Zealand (A+ Grade)',
  },
  {
    value: '4.8 / 5',
    label: 'Superprof Tutor Rating',
    detail: 'Verified parent reviews, 12+ Superprof students, and 1 hour typical response',
  },
  {
    value: 'CDSAIP',
    label: 'Data Science & AI Certified',
    detail: 'Institute of Data credential accredited by Auckland University of Technology',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'mds-lecturer',
    role: 'Lecturer in Software Engineering & Learning Facilitator in AI',
    organization: 'Media Design School at Strayer',
    location: 'Wynyard Quarter, Auckland',
    region: 'New Zealand',
    period: 'Sep 2025 to Present',
    summary:
      'Teaching artificial intelligence, machine learning, and software engineering with an emphasis on hands on coding, analytical rigor, and real world problem solving.',
    highlights: [
      'Guide undergraduate students through core machine learning architectures, Python workflows, and applied data modeling.',
      'Provide structured assignment mentorship, constructive technical feedback, and conceptual clarity on complex mathematical foundations.',
      'Foster collaborative engineering practices and critical evaluation of modern computing tools to prepare graduates for industry and postgraduate study.',
    ],
  },
  {
    id: 'umt-founder',
    role: 'Founder & Lead Educator',
    organization: 'Universal Maths Truth',
    location: 'Auckland, New Zealand',
    region: 'New Zealand',
    period: '2023 to Present',
    summary:
      'Founded an independent mathematics and computing education practice supporting learners across New Zealand and Australia.',
    highlights: [
      'Deliver individualized tuition across Primary, Secondary (NCEA, Cambridge, IB), and Tertiary curricula.',
      'Teach pure and applied mathematics, probability, statistics, logic, further maths, Python, R, SQL, and foundational AI.',
    ],
  },
  {
    id: 'kumon-nz',
    role: 'Academic Tutor',
    organization: 'Kumon Australia & New Zealand',
    location: 'New Zealand',
    region: 'New Zealand',
    period: 'Jul 2025 to Present',
    summary:
      'Supporting structured mathematical fluency, analytical discipline, and self directed study habits for school age learners.',
    highlights: [
      'Track individual mastery milestones and tailor progression pacing to strengthen foundational numeracy and problem solving confidence.',
    ],
  },
  {
    id: 'cluey-learning',
    role: 'Online Mathematics & Statistics Tutor',
    organization: 'Cluey Learning',
    location: 'New Zealand & Australia',
    region: 'New Zealand',
    period: 'Nov 2023 to Present',
    summary:
      'Providing curriculum aligned live online instruction and exam preparation for students across Australia and New Zealand.',
    highlights: [
      'Adapt explanations to varied learning paces while building long term analytical reasoning skills.',
    ],
  },
  {
    id: 'chitkara-uni',
    role: 'Assistant Professor',
    organization: 'Chitkara University',
    location: 'Punjab, India',
    region: 'India',
    period: 'Mar 2022 to Oct 2022',
    summary:
      'Taught quantitative and foundational mathematics courses across Engineering, Bachelor of Computer Applications (BCA), and Pharmacy cohorts.',
    highlights: [
      'Delivered lectures and coursework in Engineering Mathematics, Calculus, Differential Equations, Discrete Mathematics, Statistical Analysis, and Hypothesis Testing.',
    ],
  },
  {
    id: 'chandigarh-uni',
    role: 'Assistant Professor',
    organization: 'Chandigarh University',
    location: 'Punjab, India',
    region: 'India',
    period: 'Aug 2021 to Mar 2022',
    summary:
      'Instructed undergraduate and postgraduate data science students in mathematical foundations and academic research design.',
    highlights: [
      'Taught Descriptive Statistics, Linear Algebra, and Research Methodology for Bachelor and Master of Data Science programs.',
    ],
  },
  {
    id: 'rimt-uni',
    role: 'Assistant Professor, Department of Mathematics',
    organization: 'RIMT University',
    location: 'Punjab, India',
    region: 'India',
    period: 'Mar 2021 to Aug 2021',
    summary:
      'Faculty member in the Department of Mathematics, delivering undergraduate mathematical coursework and student advising.',
    highlights: [
      'Led classroom instruction, assessment preparation, and academic mentorship within the mathematics faculty.',
    ],
  },
  {
    id: 'lpu-research',
    role: 'Doctoral Researcher & Teaching Fellow',
    organization: 'Lovely Professional University (Amit Kumar Lab)',
    location: 'Jalandhar, Punjab, India',
    region: 'India',
    period: 'Aug 2017 to Jan 2021',
    summary:
      'Conducted doctoral research in Applied Mathematics alongside university teaching and Research Coordinator responsibilities.',
    highlights: [
      'Worked within Amit Kumar Lab on fuzzy logic, reliability theory, and mathematical modeling.',
      'Coordinated departmental research activities and supervised undergraduate and postgraduate academic projects.',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'iod-aut',
    degree: 'Professional Certificate in Data Science & AI (CDSAIP)',
    institution: 'Institute of Data · Accredited by Auckland University of Technology',
    location: 'Auckland, New Zealand',
    period: '2024 to Apr 2025',
    distinction: 'Certified Data Science & Artificial Intelligence Professional',
  },
  {
    id: 'phd-lpu',
    degree: 'PhD in Applied Mathematics (NZQA Level 10)',
    institution: 'Lovely Professional University',
    location: 'Jalandhar, India',
    period: '2018 to 2021',
    distinction: 'A+ Grade · Highest Academic Qualification Recognized in New Zealand',
  },
  {
    id: 'msc-thapar',
    degree: 'M.Sc. in Mathematics and Computer Science',
    institution: 'Thapar Institute of Engineering and Technology',
    location: 'Patiala, India',
    period: '2014 to 2016',
  },
  {
    id: 'bsc-punjabi',
    degree: 'B.Sc. in Non Medical with Computer Applications',
    institution: 'Punjabi University',
    location: 'Patiala, India',
    period: '2011 to 2014',
  },
];

export const CERTIFICATIONS = [
  'Certified Data Science and Artificial Intelligence Professional (CDSAIP), Institute of Data / AUT, 2025',
  'Intermediate Python, DataCamp, 2024',
  'Statistical Thinking in Python, DataCamp, 2024',
  'Introduction to Python, DataCamp, 2024',
  'Introduction to SQL, DataCamp, 2024',
] as const;

export const RESEARCH_DOMAINS: ResearchDomain[] = [
  {
    id: 'fuzzy-reliability',
    index: '01',
    title: 'Reliability Theory & Fuzzy Logic',
    summary:
      'Mathematical modeling of complex systems under uncertainty, imprecise parameters, and real world operational constraints.',
    topics: ['Fuzzy Logic', 'Reliability Engineering', 'Risk Analysis'],
  },
  {
    id: 'statistical-modelling',
    index: '02',
    title: 'Statistical Modelling & Probability',
    summary:
      'Applied probability, stochastic reasoning, hypothesis testing, and quantitative methods for data rich decision making.',
    topics: ['Statistical Modelling', 'Probability', 'Differential Equations'],
  },
  {
    id: 'supervision-ai',
    index: '03',
    title: 'Dissertation Supervision & Applied AI',
    summary:
      'Mentoring undergraduate and postgraduate students across mathematics, statistics, and machine learning projects and dissertations.',
    topics: ['Research Coordination', 'Dissertation Mentorship', 'Machine Learning'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fake-job-postings',
    title: 'Leveraging Machine Learning to Identify Fake Job Postings',
    category: 'Capstone Project · Data Science & Analytics',
    timeframe: '2025',
    featured: true,
    image: ASSETS.projectFakeJobs,
    imageAlt: 'Archival hiring folders and statistical charts representing recruitment fraud detection analysis',
    summary:
      'End to end supervised machine learning and natural language processing pipeline engineered to detect fraudulent employment listings across imbalanced recruitment datasets.',
    problemStatement:
      'Online employment marketplaces face persistent exposure to fraudulent listings that harvest applicant personal data or solicit fees. Because fraudulent postings represent a small minority of total listings, standard classifiers often miss high risk cases.',
    methodology: [
      'Performed structured exploratory data analysis across metadata fields (company profile, salary range, telecommuting, verification flags) and unstructured job descriptions.',
      'Engineered TF IDF lexical representations alongside missing field behavioral indicators frequently correlated with deceptive listings.',
      'Evaluated multiple classification architectures with class imbalance mitigation, optimizing precision and recall trade offs rather than raw accuracy.',
      'Built interpretable feature importance diagnostics to explain high risk indicators to recruitment reviewers.',
    ],
    outcomes:
      'Delivered as the flagship Data Science & Analytics Capstone Project for the Institute of Data and AUT certification, demonstrating actionable fraud screening with strong recall on minority fraudulent listings.',
    tools: ['Python', 'Scikit learn', 'NLP', 'Pandas', 'NumPy', 'Predictive Modeling'],
  },
  {
    id: 'zomato-sentiment',
    title: 'Zomato Restaurant Reviews: Sentiment Analysis',
    category: 'Natural Language Processing · Applied Analytics',
    timeframe: '2024 to 2025',
    summary:
      'Text preprocessing and sentiment classification study extracting customer satisfaction drivers from large scale Zomato dining reviews.',
    problemStatement:
      'Star ratings alone obscure the operational reasons behind customer satisfaction or churn. Hospitality operators need structured sentiment signals tied to service speed, food quality, and pricing.',
    methodology: [
      'Cleaned noisy user generated text including tokenization, stop word filtering, normalization, and n gram extraction.',
      'Trained supervised sentiment classifiers and compared polarity scores against numerical reviewer ratings.',
      'Visualized recurring positive and negative aspect clusters across dining categories and price tiers.',
    ],
    outcomes:
      'Surfaced clear linguistic indicators separating high retention venues from underperforming listings, turning unstructured reviews into concise operational feedback.',
    tools: ['Python', 'NLP', 'Pandas', 'Scikit learn', 'Data Visualization'],
  },
  {
    id: 'iowa-liquor-sales',
    title: 'Iowa Liquor Sales: Commercial Exploratory Analysis',
    category: 'Statistical Analytics · Business Intelligence',
    timeframe: '2024',
    summary:
      'Multi year retail and wholesale transaction study examining seasonal demand, regional purchasing patterns, and margin concentration across Iowa counties.',
    problemStatement:
      'Large public retail ledgers contain millions of granular invoices that require disciplined aggregation, anomaly checks, and geographic segmentation to reveal commercial trends.',
    methodology: [
      'Structured SQL and Pandas aggregation pipelines to audit pricing consistency, volume distributions, and category shifts.',
      'Identified seasonal demand spikes, top performing vendor portfolios, and county level per capita purchasing patterns.',
      'Produced clear executive charts communicating inventory concentration and revenue elasticity.',
    ],
    outcomes:
      'Synthesized complex transactional records into clear regional demand profiles suitable for inventory planning and commercial forecasting.',
    tools: ['Python', 'SQL', 'Pandas', 'Excel', 'Data Visualization'],
  },
  {
    id: 'australia-covid-trends',
    title: 'COVID 19 Trends in Australia: Time Series Exploration',
    category: 'Time Series Analysis · Public Health Data',
    timeframe: '2024',
    summary:
      'Exploratory statistical study tracking temporal trajectories, regional wave dynamics, and growth rate inflection points across Australian states.',
    problemStatement:
      'Public epidemiological datasets exhibit reporting lags, weekend periodicity, and state level structural differences that can distort short term trend interpretation.',
    methodology: [
      'Applied rolling window smoothing, cumulative versus daily rate comparisons, and state by state normalization.',
      'Examined inflection points and wave symmetry using statistical summaries and clear longitudinal visualizations.',
    ],
    outcomes:
      'Produced an accessible statistical overview contrasting regional trajectories with transparent methodology and reproducible notebook workflows.',
    tools: ['Python', 'NumPy', 'Pandas', 'Statistical Analysis', 'Data Visualization'],
  },
];

export const TECHNICAL_CAPABILITIES: TechnicalGroup[] = [
  {
    category: 'Programming & Data Engineering',
    items: ['Python', 'SQL', 'R', 'MATLAB', 'Microsoft Excel'],
  },
  {
    category: 'Machine Learning & Artificial Intelligence',
    items: [
      'Scikit learn',
      'Predictive Modeling',
      'Natural Language Processing (NLP)',
      'Supervised & Unsupervised Learning',
      'Model Evaluation & Validation',
    ],
  },
  {
    category: 'Data Analysis & Visualization',
    items: [
      'NumPy',
      'Pandas',
      'Exploratory Data Analysis',
      'Data Visualization',
      'Hypothesis Testing',
      'Descriptive & Inferential Statistics',
    ],
  },
  {
    category: 'Mathematical Specializations',
    items: [
      'Applied Mathematics',
      'Fuzzy Logic',
      'Reliability Theory',
      'Probability & Statistical Modelling',
      'Linear Algebra',
      'Calculus & Differential Equations',
      'Discrete Mathematics & Quantitative Methods',
    ],
  },
];

export const TUTORING_TRACKS = [
  {
    level: 'Primary & Intermediate',
    curriculum: 'New Zealand & Australia Curricula',
    subjects:
      'Foundational numeracy, algebraic reasoning, structured problem solving, and study confidence.',
  },
  {
    level: 'Secondary School',
    curriculum: 'NCEA · Cambridge (IGCSE / A Level) · IB',
    subjects:
      'Maths, Further Maths, Statistics, Logic, Probability, Calculus, and targeted external exam preparation.',
  },
  {
    level: 'Tertiary & Postgraduate',
    curriculum: 'University Coursework & Dissertation Support',
    subjects:
      'Quantitative Methods, Engineering Maths, Differential Equations, Statistical Modelling, Python, R, SQL, and foundational AI.',
  },
] as const;

export const TUTORING_RATES: TutoringRateItem[] = [
  {
    label: 'Standard Hourly Lesson',
    value: 'NZ$70 / hr',
    detail: 'Online or in person in Auckland · All levels (English)',
  },
  {
    label: '5 Hour Lesson Pack',
    value: 'NZ$350',
    detail: 'Structured progression with follow up homework',
  },
  {
    label: '10 Hour Lesson Pack',
    value: 'NZ$700',
    detail: 'Full term or examination preparation series',
  },
  {
    label: 'Introductory Session',
    value: 'First 30 min free',
    detail: 'Skill assessment & tailored learning plan · ~1 hr response',
  },
];

export const STUDENT_REVIEWS: ReviewItem[] = [
  {
    id: 'anastasia-review',
    author: 'Anastasia',
    context: 'Parent of Statistics Student · Verified Superprof Review',
    rating: '5 / 5',
    quote:
      'Perfect! Emily enjoyed her lessons with Dr Pooja and found all explanations very clear.',
    reply:
      'Emily has shown excellent commitment and consistent improvement in Statistics, developing strong skills in data analysis, graph interpretation, and statistical reasoning.',
  },
  {
    id: 'samantha-review',
    author: 'Samantha',
    context: 'Parent of Year 13 Statistics Student · Verified Superprof Review',
    rating: '4 / 5',
    quote:
      'Excellent! Dr Pooja has been tutoring my daughter for her Year 13 statistics. She is patient, methodical and explains the concepts well. She also provides homework as a follow up to her lessons. My daughter enjoyed the sessions and found them helpful in preparing her for the exam.',
  },
];

export const PEER_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'swati-rec',
    author: 'Swati',
    role: 'Faculty Colleague & Class Mentor · Chitkara University',
    quote:
      'I know Dr. Pooja since she was working at Chitkara University, where she taught Engineering Mathematics to B.Tech. students. I was teaching the same class and served as the class mentor. Students were genuinely enthusiastic about her innovative teaching ideas and satisfied with their learning.',
  },
  {
    id: 'nitesh-rec',
    author: 'Nitesh',
    role: 'Academic Colleague Recommendation · Superprof',
    quote:
      'I wholeheartedly recommend Dr. Pooja for her exceptional ability to inspire and uplift students. She has a unique talent for creating a supportive learning environment where students feel valued, motivated, and confident, nurturing their strengths and instilling a growth mindset.',
  },
  {
    id: 'gagan-rec',
    author: 'Gagan',
    role: 'Faculty Peer Recommendation · Superprof',
    quote: 'She is one of the most dedicated faculty members I have met.',
  },
];
