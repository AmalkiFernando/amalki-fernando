export const profile = {
  name: "Amalki Fernando",
  email: "03crishani@gmail.com",
  github: "https://github.com/AmalkiFernando",
  linkedin: "https://www.linkedin.com/in/amalki-fernando",
  location: "Colombo, Sri Lanka",
  // Profile photo: replace public/profile.jpg (square works best), or change this path.
  photo: "/profile.jpg",
};

const gh = (repo) => `https://github.com/AmalkiFernando/${repo}`;

// kind: ml | web | mobile
// Optional: add `image: "/projects/name.png"` (file in /public) to show a real screenshot
// instead of the built-in illustration.
export const projects = [
  {
    id: "GrainWise",
    kind: "ml",
    title: "GrainWise",
    blurb: "Rice-variety classifier with a cost-tuned decision threshold.",
    detail:
      "Separates Cammeo from Osmancik rice for quality-control decisions. The decision threshold is tuned against the cost of each kind of mistake, then served through a REST API and a small web UI.",
    stack: ["Python", "scikit-learn", "FastAPI", "Vite"],
    links: [{ label: "Code", href: gh("GrainWise") }],
  },
  {
    id: "ASL-ResNet50",
    kind: "ml",
    title: "ASL Gesture Recognition",
    blurb: "Transfer learning on ResNet50 to read the sign-language alphabet.",
    detail:
      "A deep-learning pipeline that fine-tunes a pre-trained ResNet50 to classify American Sign Language alphabet gestures (A–Z) from images.",
    stack: ["Python", "TensorFlow", "ResNet50"],
    links: [{ label: "Code", href: gh("ASL_Gesture_Recognition_ResNet50") }],
  },
  {
    id: "Spam-Detector",
    kind: "ml",
    title: "AI Spam Detector",
    blurb: "NLP app that labels a message spam or ham in real time.",
    detail:
      "Paste a message and get an instant spam / not-spam verdict from a scikit-learn text classifier, wrapped in a Streamlit interface.",
    stack: ["Python", "scikit-learn", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://spamadetect.streamlit.app" },
      { label: "Code", href: gh("spam_detector") },
    ],
  },
  {
    id: "Segmentation",
    kind: "ml",
    title: "Customer Segmentation",
    blurb: "K-Means clustering that turns raw customers into marketing groups.",
    detail:
      "Feature scaling, K-Means clustering, cluster profiling and visualisation, finishing with plain-language marketing insights for each segment.",
    stack: ["Python", "K-Means", "Jupyter"],
    links: [{ label: "Code", href: gh("Customer_Segmentation") }],
  },
  {
    id: "AgriLink-Web",
    kind: "web",
    title: "AgriLink Sri Lanka",
    blurb: "AI-assisted marketplace connecting farmers and buyers. Group project.",
    detail:
      "A harvest marketplace with purchase requests and AI-agent integrations for smarter farming decisions, serving farmers, officers and buyers through a multilingual interface.",
    stack: ["React", "ASP.NET Core", "Neon", "Azure"],
    links: [
      { label: "Live demo", href: "https://green-glacier-04e1ebf00.1.azurestaticapps.net" },
      { label: "Code", href: gh("AgriLink_SriLanka") },
    ],
  },
  {
    id: "AgriLink-Mobile",
    kind: "mobile",
    title: "AgriLink Mobile",
    blurb: "Android companion for AgriLink, sharing its backend API.",
    detail:
      "The dedicated mobile app for the AgriLink platform, built in Flutter against the same API, with GitHub Actions handling builds.",
    stack: ["Flutter", "Dart", "GitHub Actions"],
    links: [{ label: "Code", href: gh("AgriLink_Mobile") }],
  },
  {
    id: "Hardware-MS",
    kind: "web",
    title: "Hardware Management System",
    blurb: "Inventory, suppliers, orders and sales reporting.",
    detail:
      "A full-stack system covering inventory, supplier and order handling and sales reports, secured with JWT authentication.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    links: [{ label: "Code", href: gh("Hardware-management-system") }],
  },
  {
    id: "Hardware-App",
    kind: "mobile",
    title: "Hardware Management App",
    blurb: "React Native app for live stock and order access.",
    detail:
      "The mobile side of the hardware system: real-time stock levels and orders from a phone, backed by the same Node.js and MongoDB services.",
    stack: ["React Native", "Node.js", "MongoDB"],
    links: [{ label: "Code", href: gh("Hardware-management_App") }],
  },
  {
    id: "Grocery-API",
    kind: "web",
    title: "Grocery Ordering System",
    blurb: "Secure REST backend for an online grocery store.",
    detail:
      "Authentication, product management, shopping cart and order processing, built with a layered architecture and Spring Security.",
    stack: ["Java", "Spring Boot", "MySQL", "Hibernate"],
    links: [{ label: "Code", href: gh("Grocery-Ordering-System") }],
  },
  {
    id: "Lost-Found",
    kind: "web",
    title: "Campus Lost & Found",
    blurb: "Hackathon app for reporting and browsing lost items on campus.",
    detail:
      "Built under hackathon time pressure: report a lost or found item and browse everything on campus, containerised with Docker.",
    stack: ["C#", "ASP.NET Core", "React", "Docker"],
    links: [{ label: "Code", href: gh("campus_lost_found") }],
  },
  {
    id: "Pacman-Search",
    kind: "ml",
    title: "Pac-Man Search",
    blurb: "Search algorithms playing Pac-Man. Group assignment.",
    detail:
      "SE3062 Intelligent Systems group assignment implementing classic search algorithms to navigate Pac-Man.",
    stack: ["Python", "Search algorithms"],
    links: [{ label: "Code", href: gh("pacman-search-group-04") }],
  },
];

export const kinds = [
  { key: "all", label: "All" },
  { key: "ml", label: "AI / ML" },
  { key: "web", label: "Web & API" },
  { key: "mobile", label: "Mobile" },
];

export const features = [
  { group: "Languages", items: ["Python", "Java", "C++", "C#", "JavaScript", "TypeScript", "Dart"] },
  {
    group: "AI & data",
    items: ["NumPy", "Pandas", "scikit-learn", "TensorFlow", "PyTorch", "Matplotlib", "Seaborn", "Jupyter", "Streamlit"],
  },
  { group: "Frontend", items: ["React", "Next.js", "Vite", "Tailwind CSS", "HTML5", "CSS3"] },
  { group: "Mobile", items: ["Flutter", "React Native"] },
  {
    group: "Backend",
    items: ["FastAPI", "Node.js", "Express", "Spring Boot", "ASP.NET Core", "Java Servlets"],
  },
  { group: "Data stores", items: ["MySQL", "PostgreSQL", "Neon", "MongoDB", "Hibernate", "EF Core"] },
  {
    group: "Cloud & tools",
    items: ["Docker", "GitHub Actions", "Azure", "Vercel", "Railway", "Render", "Git", "Postman", "Swagger"],
  },
];


// From the CV. Add or remove entries here to match the "Licenses & certifications" list on LinkedIn.
export const certifications = [
  {
    title: "AI/ML Engineer – Stage 1",
    issuer: "Centre for Open and Distance Education, Faculty of Computing, SLIIT",
  },
  {
    title: "AI/ML Engineer – Stage 2",
    issuer: "Centre for Open and Distance Education, Faculty of Computing, SLIIT",
  },
  {
    title: "AI/ML Engineer – Stage 3",
    issuer: "Centre for Open and Distance Education, Faculty of Computing, SLIIT",
  },
  {
    title: "Python Programming",
    issuer: "Center for Open & Distance Learning, University of Moratuwa",
  },
  {
    title: "Applied Data Science with Python",
    issuer: "Simplilearn | SkillUp",
  },
];

export const resumeFile = "/Amalki_Fernando_CV.pdf";

export const education = [
  {
    period: "2024 — Present",
    title: "B.Sc. (Hons) in Information Technology",
    place: "Sri Lanka Institute of Information Technology (SLIIT) · Malabe, Sri Lanka",
    text: "Specializing in Artificial Intelligence. Relevant coursework: OOP, Data Structures & Algorithms, Database Management Systems, Web Development, Software Engineering, AI, and Machine Learning Fundamentals.",
    tags: ["AI Specialization"],
  },
  {
    period: "2020 — 2022",
    title: "G.C.E. Advanced Level",
    place: "Ferguson High School, Ratnapura",
    tags: ["Physical Science"],
  },
  {
    period: "2019",
    title: "G.C.E. Ordinary Level",
    place: "Ferguson High School, Ratnapura",
  },
];
