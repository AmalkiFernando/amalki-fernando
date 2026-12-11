/**
 * Central profile + site-wide configuration.
 * Edit this file to update contact details, links and navigation.
 */

export const site = {
  name: "Amalki Fernando",
  firstName: "Amalki",
  title: "Artificial Intelligence Undergraduate",
  tagline: "AI Undergraduate & Full-Stack Developer",
  location: "Colombo, Sri Lanka",
  email: "03crishani@gmail.com",
  phone: "+94 77 422 9349",
  phoneHref: "+94774229349",
  github: "https://github.com/AmalkiFernando",
  linkedin: "https://www.linkedin.com/in/amalki-fernando",

  /**
   * Path to the CV inside /public. Drop your PDF at public/cv/Amalki-Fernando-CV.pdf
   * (or change this path) and the "Download CV" button picks it up automatically.
   */
  cvPath: "/cv/Amalki-Fernando-CV.pdf",

  /**
   * Optional profile photo. Add an image at public/profile.jpg and set
   * `profileImage: "/profile.jpg"` — the hero swaps the monogram for your photo.
   */
  profileImage: null,

  heroDescription:
    "I'm an Artificial Intelligence undergraduate passionate about building intelligent applications, full-stack web solutions and practical technology projects.",

  summary:
    "I'm an enthusiastic third-year undergraduate specializing in Artificial Intelligence at SLIIT, with a strong desire to keep learning new technologies. I enjoy turning ideas into working software — from machine learning models and deep learning experiments to full-stack web applications and IoT systems.",

  summarySecondary:
    "I'm looking for opportunities to apply my technical skills, gain hands-on industry experience and keep growing through practical work. I'm a dedicated team player with strong communication, problem-solving and learning abilities, ready to contribute to meaningful projects.",

  seo: {
    title: "Amalki Fernando | AI Undergraduate & Full-Stack Developer",
    description:
      "Portfolio of Amalki Fernando, an Artificial Intelligence undergraduate interested in AI, machine learning, full-stack development and software engineering.",
    keywords: [
      "Amalki Fernando",
      "AI Undergraduate",
      "Machine Learning",
      "Full-Stack Developer",
      "SLIIT",
      "Sri Lanka",
      "Portfolio",
      "Next.js",
      "Python",
    ],
  },
};

/** Navbar links — each `href` must match a section `id` in the page. */
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

/** Highlight stats shown in the About section. */
export const stats = [
  { value: 3, suffix: "rd", label: "Year AI Undergraduate" },
  { value: 9, suffix: "+", label: "Academic & Personal Projects" },
  { value: 4, suffix: "", label: "Certifications Earned" },
  { value: 3.78, suffix: "", label: "GPA / 4.00", decimals: 2 },
];

/** Short focus areas rendered as chips in the About section. */
export const focusAreas = [
  "Artificial Intelligence",
  "Machine Learning",
  "Full-Stack Development",
  "Software Engineering",
  "Problem Solving",
  "Continuous Learning",
];
