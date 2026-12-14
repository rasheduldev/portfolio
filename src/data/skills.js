/**
 * Technical Skills Data
 * Organized directly from verified resume skills into Full-Stack categories.
 */

export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Building interactive, type-safe, and responsive client applications.",
    skills: [
      { name: "HTML5", tag: "Markup", icon: "Code2" },
      { name: "CSS3", tag: "Styles", icon: "Palette" },
      { name: "JavaScript (ES6+)", tag: "Core", icon: "FileCode2" },
      { name: "TypeScript", tag: "Typed JS", icon: "Terminal" },
      { name: "React.js", tag: "Library", icon: "Layers" },
      { name: "Next.js", tag: "Framework", icon: "Globe" },
    ],
  },
  {
    id: "ui-styling",
    title: "UI & Styling",
    description: "Modern component libraries and responsive utility-first design systems.",
    skills: [
      { name: "Tailwind CSS", tag: "Utility CSS", icon: "Sparkles" },
      { name: "DaisyUI", tag: "UI Kit", icon: "LayoutGrid" },
      { name: "shadcn/ui", tag: "Components", icon: "Component" },
      { name: "Responsive Design", tag: "Mobile-First", icon: "Smartphone" },
    ],
  },
  {
    id: "backend-database",
    title: "Backend & Database",
    description: "Server-side logic, RESTful APIs, data persistence, and validation.",
    skills: [
      { name: "Node.js", tag: "Runtime", icon: "Server" },
      { name: "Express.js", tag: "API Server", icon: "Webhook" },
      { name: "MongoDB", tag: "NoSQL DB", icon: "Database" },
      { name: "REST APIs", tag: "Architecture", icon: "Share2" },
      { name: "CRUD Operations", tag: "Data Flow", icon: "Layers" },
      { name: "Server-Side Validation", tag: "Security", icon: "ShieldCheck" },
    ],
  },
  {
    id: "auth-integrations",
    title: "Authentication & Integrations",
    description: "Secure user sessions, role-based access, and third-party payments.",
    skills: [
      { name: "Better Auth", tag: "Auth", icon: "KeyRound" },
      { name: "JWT", tag: "Tokens", icon: "Lock" },
      { name: "Stripe", tag: "Payments", icon: "CreditCard" },
      { name: "Protected Routes", tag: "Access Control", icon: "Shield" },
      { name: "Role-Based UI", tag: "Dashboards", icon: "Users" },
    ],
  },
  {
    id: "data-handling",
    title: "Forms & Data Handling",
    description: "Client-server data fetching, filtering, search, and error resilience.",
    skills: [
      { name: "Fetch API", tag: "Networking", icon: "ArrowLeftRight" },
      { name: "Pagination", tag: "Queries", icon: "ListFilter" },
      { name: "Filtering & Search", tag: "Discovery", icon: "Search" },
      { name: "Error Handling", tag: "Reliability", icon: "AlertTriangle" },
    ],
  },
  {
    id: "tools-deployment",
    title: "Tools & Deployment",
    description: "Version control, cloud hosting, debugging, and AI-assisted workflows.",
    skills: [
      { name: "Git & GitHub", tag: "VCS", icon: "GitBranch" },
      { name: "Vercel", tag: "Deployment", icon: "Rocket" },
      { name: "Netlify", tag: "Hosting", icon: "Cloud" },
      { name: "npm", tag: "Packages", icon: "Package" },
      { name: "Chrome DevTools", tag: "Debugging", icon: "Wrench" },
      { name: "VS Code & Prettier", tag: "Editor", icon: "FolderGit2" },
    ],
  },
];
