/**
 * Profile and Portfolio Data Configuration
 * Centralized personal information, navigation, and contact links.
 * Grounded in verified resume and project details.
 */

export const profileData = {
  // Brand & Identity
  brand: {
    name: "Rashed",
    fullName: "Rashedul Alam",
    title: "Full-Stack Web Developer",
    statusText: "Open to Full-Stack Developer roles",
    location: "Cumilla, Bangladesh",
  },

  // Hero Section Copy
  hero: {
    introLabel: "HELLO, I'M",
    fullName: "Rashedul Alam",
    role: "Full-Stack Web Developer",
    tagline: "End-to-End Web Applications",
    shortBio:
      "Full-Stack Developer with hands-on experience building responsive, reliable web applications using React, Next.js, TypeScript, Node.js, Express.js, and MongoDB—covering frontend interfaces, REST APIs, authentication, and payment integrations.",
    image: {
      src: "/images/profile.png",
      alt: "Portrait of Rashedul Alam",
    },
  },

  // About Section Data
  about: {
    title: "About Me",
    introduction:
      "I'm Rashedul Alam, a Full-Stack Web Developer from Cumilla, Bangladesh, focused on building complete, user-focused web applications from interface to database.",
    focus:
      "I work across the modern MERN and Next.js stack—developing responsive UIs with React, Next.js, TypeScript, and Tailwind CSS alongside RESTful backend APIs with Node.js, Express.js, and MongoDB.",
    longTermGoal:
      "From role-based dashboards and protected routes to authentication with Better Auth and online payments with Stripe, I enjoy engineering reliable end-to-end solutions that solve real-world problems.",
    details: [
      { label: "Name", value: "Rashedul Alam" },
      { label: "Role", value: "Full-Stack Web Developer" },
      { label: "Location", value: "Cumilla, Bangladesh" },
      { label: "Frontend", value: "React, Next.js, TypeScript, Tailwind CSS" },
      { label: "Backend & DB", value: "Node.js, Express.js, MongoDB, REST APIs" },
      { label: "Auth & Payments", value: "Better Auth, JWT, Stripe Checkout" },
    ],
  },

  // Primary Call-To-Action buttons
  cta: {
    primaryText: "Explore My Work",
    primaryHref: "#projects",
    secondaryText: "Download Resume",
    contactText: "Let's Talk",
    contactHref: "#contact",

    // Resume Configuration
    resume: {
      url: "https://drive.google.com/file/d/1gXNC6Qx2yu36rApWTc4xt8ABUnpxC9fh/view?usp=sharing",
      isAvailable: true,
      placeholderMessage:
        "My updated resume is currently being finalized. In the meantime, explore my projects below or get in touch!",
    },
  },

  // Navigation Links
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],

  // Social Links
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/rasheduldev",
      ariaLabel: "Visit Rashedul's GitHub profile",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/rashedul-alam-rashed/",
      ariaLabel: "Visit Rashedul's LinkedIn profile",
    },
  ],

  // Contact Information (email & social only as requested)
  contactInfo: {
    email: "rashedulalam2k04@gmail.com",
    phone: "",
    whatsapp: "",
    location: "Cumilla, Bangladesh",
  },
};
