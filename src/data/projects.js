/**
 * Projects Data Configuration
 * Centralized showcase for verified Full-Stack projects.
 * Display order: 1. Equiply, 2. ServeTogether, 3. Bazar-dor.
 */

export const projectsData = [
  {
    id: "equiply",
    slug: "equiply",
    title: "Equiply",
    subtitle: "Equipment Rental Platform",
    description:
      "A modern full-stack equipment rental platform that makes it easy for customers to find and rent equipment online, with owner listings and admin management.",
    fullDescription:
      "Equiply is a modern equipment rental platform that makes it easy for customers to find and rent equipment online. Equipment owners can list and manage their equipment, while administrators can manage users, equipment listings, and rental activities through a dedicated dashboard.",
    image: "/images/equiply.png",
    imageAlt: "Equiply equipment rental platform dashboard",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe",
    ],
    features: [
      "User Authentication: Secure sign-up and sign-in with email and Google authentication via Better Auth",
      "Role-Based Dashboard: Separate dashboards for Customers, Owners, and Admins",
      "Equipment Browsing: Explore available equipment with search, category filters, sorting, and price filters",
      "Equipment Management: Owners can add, update, and manage their equipment listings",
      "Rental Booking & Online Payment: Customers can book equipment, save favorites, and pay securely via Stripe Checkout",
      "Admin & Owner Analytics: Administrators manage users, equipment, and rentals while owners monitor their rental activities",
      "Responsive Design: User-friendly interface for desktop, tablet, and mobile devices",
    ],
    liveUrl: "https://equiply-nu.vercel.app/",
    clientGithubUrl: "https://github.com/rasheduldev/equiply-client",
    serverGithubUrl: "https://github.com/rasheduldev/equiply-server",
  },
  {
    id: "serve-together",
    slug: "serve-together",
    title: "ServeTogether",
    subtitle: "Community Event Management Platform",
    description:
      "A community-driven social development event management platform designed to connect passionate volunteers with local causes, charity drives, and community service initiatives.",
    fullDescription:
      "ServeTogether is a community-driven social development event management platform designed to connect passionate volunteers with local causes, charity drives, and community service initiatives. Whether it's winter clothing distributions, neighborhood clean-ups, or tree plantation drives, ServeTogether makes organizing and joining local impact effortless.",
    image: "/images/serve-together.png",
    imageAlt: "ServeTogether community event management platform",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    features: [
      "Community Event Management: Authenticated users can create, update, and delete their own local social development drives with future-date validation",
      "Interactive Discovery & Filtering: Browse upcoming community initiatives through a responsive grid layout with category filter tabs and keyword search",
      "Seamless Event Participation: Public visitors can view comprehensive event details, while logged-in volunteers can join drives with one click and track commitments",
      "Authentication & Protected Routes: Email/password and social login mechanisms with protected routes for Create, Manage, and Joined Events",
      "Dynamic Theme Customization: Switch between light and dark modes for a comfortable browsing experience across devices",
    ],
    liveUrl: "https://serve-together-frontend.vercel.app/",
    clientGithubUrl: "https://github.com/rasheduldev/serve-together-client",
    serverGithubUrl: "https://github.com/rasheduldev/serve-together-server",
  },
  {
    id: "bazar-dor",
    slug: "bazar-dor",
    title: "Bazar-dor",
    subtitle: "Daily Commodity & Market Price Tracker",
    description:
      "A project for displaying daily prices of everyday products and comparing prices across markets.",
    fullDescription:
      "Bazar-dor is a web application built to bring transparency to essential daily commodity rates in Bangladesh. The application organizes market essentials such as rice, lentils, edible oil, vegetables, fish, meat, dairy, and spices into a clean dashboard, highlighting daily price fluctuations and percentage changes so users can stay informed before shopping.",
    image: "/images/bazar-dor.png",
    imageAlt: "Bazar-dor daily commodity market price tracking dashboard",
    technologies: ["Next.js", "React", "JavaScript", "Tailwind CSS"],
    features: [
      "Categorized commodity navigation covering food staples (চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম-দুধ, মসলা)",
      "Daily price ticker highlighting real-time price updates and percentage changes",
      "Featured price movement section tracking items with notable daily price increases or decreases",
      "Clean, modern responsive UI tailored for both desktop displays and mobile smartphones",
      "Bengali localization with native numeral and currency formatting (টাকা/কেজি, টাকা/লিটার)",
    ],
    challenges: [
      "Structuring multi-category commodity listings to ensure smooth, responsive navigation on small screens.",
      "Designing an intuitive visual indicator system for price increases and decreases without overwhelming the user.",
    ],
    futureImprovements: [
      "Interactive market comparison allowing users to compare prices between different regional wholesale and retail bazaars.",
      "Historical price trend graphs displaying weekly and monthly price fluctuations.",
      "Community price reporting and crowd-sourced verification mechanisms.",
    ],

    liveUrl: "https://bazar-dor-hazel-two.vercel.app/",
    githubUrl: "https://github.com/rasheduldev/bazar-dor.git",
  },
];
