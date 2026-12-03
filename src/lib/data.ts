export type Career = {
  id: string;
  title: string;
  section: 'recommended' | 'future';
  tags: string[];
  skills: string[];
  description: string;
  baseMatch: number;
};

export type Course = {
  id: string;
  title: string;
  category: string;
  lessons: number;
  description: string;
  accent: string;
};

export type Quiz = {
  id: string;
  title: string;
  category: string;
  questions: { q: string; options: string[]; answer: number }[];
};

export type RoadmapStep = { id: string; title: string; courseId?: string };

export function assessmentForStep(step: RoadmapStep): string {
  const topic = step.title.toLowerCase();
  if (step.courseId === 'cloud-fundamentals' || topic.includes('cloud') || topic.includes('networking')) return 'cloud-essentials';
  if (topic.includes('data wrangling') || topic.includes('statistics') || topic.includes('database')) return 'sql-fundamentals';
  return 'python-basics';
}

export const INTERESTS = ['Data', 'AI', 'Cloud', 'Backend', 'Frontend', 'Design', 'Business', 'Security', 'Sustainability', 'Writing'];

export const CAREERS: Career[] = [
  { id: 'data-scientist', title: 'Data Scientist', section: 'recommended', tags: ['Data', 'AI'], skills: ['Python', 'Machine Learning'], baseMatch: 74, description: 'Analyze complex data sets to help companies make strategic decisions and build predictive models.' },
  { id: 'cloud-architect', title: 'Cloud Architect', section: 'recommended', tags: ['Cloud', 'Backend'], skills: ['AWS/Azure', 'System Design'], baseMatch: 68, description: 'Design, deploy, and manage scalable and secure cloud infrastructure for enterprise applications.' },
  { id: 'backend-developer', title: 'Backend Developer', section: 'recommended', tags: ['Backend'], skills: ['Node.js', 'APIs'], baseMatch: 65, description: 'Build the core logic, databases, and APIs that power modern web and mobile applications.' },
  { id: 'frontend-developer', title: 'Frontend Developer', section: 'recommended', tags: ['Frontend', 'Design'], skills: ['React', 'CSS'], baseMatch: 55, description: 'Craft the interfaces students and users interact with directly — fast, accessible, and delightful.' },
  { id: 'product-manager', title: 'Product Manager', section: 'recommended', tags: ['Business', 'Design'], skills: ['Roadmapping', 'Stakeholder Comms'], baseMatch: 48, description: 'Define what gets built next by balancing user needs, business goals, and engineering reality.' },
  { id: 'cybersecurity-analyst', title: 'Cybersecurity Analyst', section: 'recommended', tags: ['Security', 'Backend'], skills: ['Threat Modeling', 'Networking'], baseMatch: 50, description: 'Protect systems and data by finding vulnerabilities before attackers do, and responding when they strike.' },
  { id: 'sustainability-specialist', title: 'Sustainability Specialist', section: 'future', tags: ['Sustainability', 'Data'], skills: ['ESG Reporting', 'Data Analysis'], baseMatch: 40, description: 'Guide organizations in implementing sustainable practices and reducing environmental impact through data-driven strategies.' },
  { id: 'ai-ethics-consultant', title: 'AI Ethics Consultant', section: 'future', tags: ['AI', 'Writing'], skills: ['Policy', 'Responsible AI'], baseMatch: 42, description: 'Ensure AI systems are developed and deployed fairly, transparently, and aligned with human values.' },
];

export const COURSES: Course[] = [
  { id: 'python-data-science', title: 'Python for Data Science', category: 'Data', lessons: 12, accent: '#d8eadb', description: 'From variables to pandas DataFrames — the foundation for every data role.' },
  { id: 'cloud-fundamentals', title: 'Cloud Fundamentals', category: 'Cloud', lessons: 10, accent: '#dedcf1', description: 'Core cloud concepts: compute, storage, networking, and identity.' },
  { id: 'nodejs-apis', title: 'Node.js & API Design', category: 'Backend', lessons: 9, accent: '#f0dfb8', description: 'Build robust REST APIs with Node.js, Express, and good design habits.' },
  { id: 'intro-ml', title: 'Intro to Machine Learning', category: 'AI', lessons: 14, accent: '#dce9e5', description: 'Supervised learning, model evaluation, and your first trained model.' },
  { id: 'ux-design-basics', title: 'UX Design Basics', category: 'Design', lessons: 8, accent: '#eee0da', description: 'User research, wireframing, and the principles behind interfaces people love.' },
];

export const QUIZZES: Quiz[] = [
  { id: 'python-basics', title: 'Python Basics', category: 'Data', questions: [
    { q: 'What does len([1, 2, 3]) evaluate to?', options: ['2', '3', 'Error', 'None'], answer: 1 },
    { q: 'Which keyword defines a function in Python?', options: ['func', 'def', 'function', 'lambda only'], answer: 1 },
    { q: "What data type is returned by {'a': 1}?", options: ['list', 'tuple', 'dict', 'set'], answer: 2 },
    { q: 'Which of these creates an empty list?', options: ['list()', '[]', 'Both A and B', '{}'], answer: 2 },
    { q: 'What is the output of 3 // 2 in Python?', options: ['1.5', '1', '2', 'Error'], answer: 1 },
  ] },
  { id: 'sql-fundamentals', title: 'SQL Fundamentals', category: 'Data', questions: [
    { q: 'Which clause filters rows before grouping?', options: ['HAVING', 'WHERE', 'ORDER BY', 'GROUP BY'], answer: 1 },
    { q: 'What does JOIN combine?', options: ['Two databases', 'Rows from two or more tables', 'Two columns only', 'Two queries'], answer: 1 },
    { q: 'Which keyword removes duplicate rows?', options: ['UNIQUE', 'DISTINCT', 'FILTER', 'ONLY'], answer: 1 },
    { q: 'Which clause is used to sort results?', options: ['SORT BY', 'ORDER BY', 'GROUP BY', 'ARRANGE BY'], answer: 1 },
  ] },
  { id: 'cloud-essentials', title: 'Cloud Essentials', category: 'Cloud', questions: [
    { q: 'What does IaaS stand for?', options: ['Internet as a Service', 'Infrastructure as a Service', 'Interface as a Service', 'Instance as a Service'], answer: 1 },
    { q: 'Which of these is a compute service, not storage?', options: ['Object storage', 'Virtual machines', 'Block volumes', 'Archival storage'], answer: 1 },
    { q: 'What is horizontal scaling?', options: ['Adding more RAM', 'Adding more machines to share load', 'Reducing machine count', 'Increasing disk size'], answer: 1 },
  ] },
];

export const ROADMAPS: Record<string, RoadmapStep[]> = {
  'data-scientist': [
    { id: 'ds-1', title: 'Learn Python fundamentals', courseId: 'python-data-science' },
    { id: 'ds-2', title: 'Master data wrangling with pandas', courseId: 'python-data-science' },
    { id: 'ds-3', title: 'Study statistics & probability' },
    { id: 'ds-4', title: 'Build a machine learning model', courseId: 'intro-ml' },
    { id: 'ds-5', title: 'Ship a portfolio project' },
  ],
  'cloud-architect': [
    { id: 'ca-1', title: 'Understand cloud fundamentals', courseId: 'cloud-fundamentals' },
    { id: 'ca-2', title: 'Get comfortable with networking & security' },
    { id: 'ca-3', title: 'Design a scalable system' },
    { id: 'ca-4', title: 'Earn an associate cloud certification', courseId: 'cloud-fundamentals' },
    { id: 'ca-5', title: 'Deploy a production-grade architecture' },
  ],
  'backend-developer': [
    { id: 'bd-1', title: 'Learn server-side JavaScript', courseId: 'nodejs-apis' },
    { id: 'bd-2', title: 'Design a REST API', courseId: 'nodejs-apis' },
    { id: 'bd-3', title: 'Model a relational database' },
    { id: 'bd-4', title: 'Add authentication & testing' },
    { id: 'bd-5', title: 'Deploy your first API' },
  ],
  'frontend-developer': [
    { id: 'fd-1', title: 'Learn HTML, CSS & accessibility basics' },
    { id: 'fd-2', title: 'Build interactive UI with React', courseId: 'ux-design-basics' },
    { id: 'fd-3', title: 'Study responsive & component design', courseId: 'ux-design-basics' },
    { id: 'fd-4', title: 'Optimize performance' },
    { id: 'fd-5', title: 'Ship a polished portfolio site' },
  ],
  'product-manager': [
    { id: 'pm-1', title: 'Learn product discovery basics' }, { id: 'pm-2', title: 'Practice writing PRDs' }, { id: 'pm-3', title: 'Run a mock stakeholder review' }, { id: 'pm-4', title: 'Analyze a product metric', courseId: 'python-data-science' }, { id: 'pm-5', title: 'Ship a case study' },
  ],
  'cybersecurity-analyst': [
    { id: 'cy-1', title: 'Learn networking fundamentals' }, { id: 'cy-2', title: 'Study common attack patterns' }, { id: 'cy-3', title: 'Practice threat modeling' }, { id: 'cy-4', title: 'Try a capture-the-flag challenge' }, { id: 'cy-5', title: 'Earn a security fundamentals badge' },
  ],
  'sustainability-specialist': [
    { id: 'ss-1', title: 'Learn ESG reporting basics' }, { id: 'ss-2', title: 'Study environmental data analysis', courseId: 'python-data-science' }, { id: 'ss-3', title: 'Explore a sustainability case study' }, { id: 'ss-4', title: 'Draft a sustainability proposal' }, { id: 'ss-5', title: 'Present your findings' },
  ],
  'ai-ethics-consultant': [
    { id: 'ae-1', title: 'Study responsible AI principles' }, { id: 'ae-2', title: 'Review an AI policy framework' }, { id: 'ae-3', title: 'Audit a model for bias', courseId: 'intro-ml' }, { id: 'ae-4', title: 'Write an ethics review' }, { id: 'ae-5', title: 'Present recommendations' },
  ],
};

export const MENTOR_TIPS: Record<string, { message: string; why: string }> = {
  dashboard: { message: 'You do not need the whole map today. One thoughtful next step is enough.', why: 'Aarambh keeps your daily focus small so your bigger direction stays energising, not overwhelming.' },
  roadmap: { message: 'The next milestone is close. A small, finished thing will move the whole path forward.', why: 'Your roadmap is ordered so each step builds confidence for the one after it.' },
  practice: { message: 'Two minutes of practice can tell us more than another hour of passive reading.', why: 'Quiz results help Aarambh tune your recommendations around what you already know.' },
};