// ✏️  Sab kuch yahin se badlo — naam, kaam, skills, contact.
export const profile = {
  firstName: 'LAKSHMI NARAYAN',
  lastName: 'RAY',
  eyebrow: 'Java Developer / Software Tester',
  roles: 'Java Full-Stack Developer / Software Tester',
  tagline: 'Building solid Java back-ends and React front-ends — and testing them so they never break.',
  photo: import.meta.env.BASE_URL + 'me-suit.webp',     // hero photo (compressed WebP)
  cardPhoto: import.meta.env.BASE_URL + 'me-suit.webp',         // About section diamond photo — same coat photo
  cardCaption: 'Code by day, ships by night',
  email: 'lakshminarayanray@gmail.com',
  phone: '+91 83177 26728',
  phone2: '',                           // alternate number (optional)
  whatsapp: '+91 83177 26728',
}

export const stats = [
  { value: 15, suffix: '', label: 'Projects built', icon: '⌘' },
  { value: 15, suffix: '+', label: 'Technologies', icon: '</>' },
  { value: 7, suffix: '', label: 'Core services', icon: '✦' },
  { value: 2, suffix: '', label: 'Databases', icon: '◈' },
]

// ✏️  Developer projects — apne asli projects yahan likho.
// icon: users | cart | books | results | api | browser
// github / live: apne links daalo ('' rakho to button nahi dikhega)
export const projects = [
  {
    title: 'TestForge ERP – Enterprise QA Automation Framework',
    icon: 'qa',
    desc: 'Advanced, industry-level project · ERP dashboard (sales, purchases, stock, finance, reports) with an automated test framework · test-run dashboard with pass/fail analytics, execution trends & reports.',
    stack: ['Java', 'Software Testing', 'API Testing', 'React', 'PostgreSQL'],
    github: '',
    live: '',
  },
  {
    title: 'Enterprise ERP Management System',
    icon: 'erp',
    desc: 'Purchase, sales & inventory · BOM, production & stock management · GST, reports & user roles · QR code & barcode integration.',
    stack: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    github: '',
    live: '',
  },
  {
    title: 'Banking Management System',
    icon: 'bank',
    desc: 'Account management · money transfer · transaction history · JWT authentication · audit logs.',
    stack: ['Java', 'Spring Security', 'Hibernate', 'PostgreSQL'],
    github: '',
    live: '',
  },
  {
    title: 'HRMS Management System',
    icon: 'hrms',
    desc: 'Employee management · attendance & payroll · leave management · performance reports.',
    stack: ['Spring Boot', 'React', 'PostgreSQL'],
    github: '',
    live: '',
  },
  {
    title: 'Real-Time Chat Application',
    icon: 'chat',
    desc: 'One-to-one & group chat · online/offline status · notifications · file sharing.',
    stack: ['Spring Boot', 'WebSocket', 'React', 'PostgreSQL'],
    github: '',
    live: '',
  },
  {
    title: 'Employee Management System',
    icon: 'users',
    desc: 'CRUD app to add, update, search and delete employee records with login and role-based access.',
    stack: ['Java', 'JDBC', 'Servlets', 'JSP', 'PostgreSQL'],
    github: '',
    live: '',
  },
  {
    title: 'E-Commerce Web App',
    icon: 'cart',
    desc: 'Product listing, cart and checkout flow with a React front-end and a Java REST API back-end.',
    stack: ['React', 'Java', 'REST API', 'PostgreSQL'],
    github: '',
    live: '',
  },
  {
    title: 'Library Management System',
    icon: 'books',
    desc: 'Book issue / return tracking, fine calculation and member records built on clean OOPs design.',
    stack: ['Java', 'OOPs', 'SQL'],
    github: '',
    live: '',
  },
  {
    title: 'Student Result Portal',
    icon: 'results',
    desc: 'Students check results online; admins upload marks and generate grade reports.',
    stack: ['Advanced Java', 'JSP', 'SQL', 'CSS3'],
    github: '',
    live: '',
  },
  {
    title: 'REST API Test Suite',
    icon: 'api',
    desc: 'Postman collections with test scripts and environments to validate status codes, data and edge cases.',
    stack: ['Postman', 'API Testing', 'JavaScript'],
    github: '',
    live: '',
  },
  {
    title: 'Personal Portfolio',
    icon: 'browser',
    desc: 'This website — animated, responsive portfolio with 3D effects, built from scratch.',
    stack: ['React', 'JavaScript', 'HTML5', 'CSS3'],
    github: '',
    live: '',
  },
  {
    title: 'Hospital Appointment Booking',
    icon: 'calendar',
    desc: 'Patients book doctor slots online; admin manages doctors, schedules and appointments.',
    stack: ['JSP', 'Servlets', 'SQL', 'HTML5', 'CSS3'],
    github: '',
    live: '',
  },
  {
    title: 'Bug Tracker',
    icon: 'bug',
    desc: 'Log, assign and track bugs through their life cycle with priority, status and reports for testers.',
    stack: ['Java', 'PostgreSQL', 'React', 'Testing'],
    github: '',
    live: '',
  },
  {
    title: 'Weather Dashboard',
    icon: 'weather',
    desc: 'Search any city for live weather, 5-day forecast and charts using a public weather REST API.',
    stack: ['React', 'JavaScript', 'REST API', 'CSS3'],
    github: '',
    live: '',
  },
  {
    title: 'Online Quiz System',
    icon: 'quiz',
    desc: 'Timed MCQ quizzes with auto scoring, leaderboard and an admin panel to add questions.',
    stack: ['Java', 'JSP', 'SQL', 'JavaScript'],
    github: '',
    live: '',
  },
]

export const about = {
  text:
    "I'm Lakshmi Narayan Ray, a Java full-stack developer and software tester. I build back-ends with Java and Advanced Java using solid OOPs principles, design databases in SQL and PostgreSQL, and craft responsive front-ends with HTML5, CSS3, JavaScript and React. As a tester, I write test cases, find and report bugs, and test APIs with Postman so every release is reliable.",
  chipsTitle: 'What I bring to the table',
  chips: ['Java', 'Advanced Java', 'OOPs', 'SQL', 'PostgreSQL', 'Postman API', 'HTML5', 'CSS3', 'JavaScript', 'React', 'Software Testing'],
}

export const services = [
  { title: 'Java Backend Development', tag: 'Core', desc: 'Robust server-side apps with Java, Advanced Java and OOPs design.' },
  { title: 'REST API Development', desc: 'Clean, well-structured APIs, tested end to end with Postman.' },
  { title: 'Database Design', desc: 'Schemas, queries and optimisation in SQL and PostgreSQL.' },
  { title: 'Frontend Development', desc: 'Responsive pages with HTML5, CSS3 and JavaScript.' },
  { title: 'React Web Apps', desc: 'Fast, component-based single-page apps in React.' },
  { title: 'Full-Stack Projects', desc: 'Java back-end + database + React front-end, built end to end.' },
  { title: 'Software Testing', tag: 'QA', desc: 'Test cases, bug reports and API testing with Postman for reliable releases.' },
]

export const skills = [
  { name: 'Java & OOPs', sub: 'Core Java · Collections · OOPs', level: 'Advanced', pct: 88 },
  { name: 'Advanced Java', sub: 'JDBC · Servlets · JSP', level: 'Advanced', pct: 80 },
  { name: 'SQL & PostgreSQL', sub: 'Queries · Joins · Schema design', level: 'Advanced', pct: 82 },
  { name: 'Postman API', sub: 'REST API testing', level: 'Proficient', pct: 78 },
  { name: 'HTML5 · CSS3 · JavaScript', sub: 'Responsive web', level: 'Advanced', pct: 85 },
  { name: 'React', sub: 'Components · Hooks · State', level: 'Proficient', pct: 76 },
  { name: 'Software Testing', sub: 'Test cases · Bug reporting', level: 'Advanced', pct: 84 },
  { name: 'API Testing', sub: 'Postman · REST', level: 'Advanced', pct: 82 },
]

// [name, colour of its little icon]
export const toolkit = [
  ['Java', '#f89820'], ['Advanced Java', '#e76f00'], ['OOPs', '#c0392b'], ['SQL', '#00a3d9'],
  ['PostgreSQL', '#336791'], ['Postman API', '#ff6c37'], ['HTML5', '#e34f26'], ['CSS3', '#1572b6'],
  ['JavaScript', '#f7df1e'], ['React', '#61dafb'], ['Software Testing', '#22c55e'],
  ['Spring Boot', '#6db33f'], ['Spring Security', '#6db33f'], ['Hibernate', '#bcae79'], ['JWT', '#d63aff'], ['WebSocket', '#ff7a59'],
]

// Dashboard: learning journey — overall skill score (0–100) per quarter. Edit to your real timeline.
export const growth = [
  { label: 'Q1 2025', v: 32 }, { label: 'Q2 2025', v: 45 }, { label: 'Q3 2025', v: 58 },
  { label: 'Q4 2025', v: 66 }, { label: 'Q1 2026', v: 73 }, { label: 'Q2 2026', v: 79 },
  { label: 'Q3 2026', v: 84 }, { label: 'Q4 2026', v: 88 },
]

// Dashboard: skill areas → which skills (by name) feed each gauge
export const areas = [
  { name: 'Backend', from: ['Java & OOPs', 'Advanced Java'] },
  { name: 'Frontend', from: ['HTML5 · CSS3 · JavaScript', 'React'] },
  { name: 'Database', from: ['SQL & PostgreSQL'] },
  { name: 'Testing / QA', from: ['Software Testing', 'API Testing', 'Postman API'] },
]
