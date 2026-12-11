/**
 * Project showcase data.
 *
 * `repo` and `demo` are intentionally null where no public link exists yet.
 * The UI renders a disabled "Not public yet" state instead of a broken link —
 * add a real URL string here and the button becomes active automatically.
 */

export const projectCategories = [
  "All",
  "AI / ML",
  "Full Stack",
  "Backend",
  "IoT",
  "Networking",
];

export const projects = [
  {
    slug: "project-team-task-management",
    title: "Project & Team Task Management Platform",
    category: "Full-Stack Web Application",
    filter: "Full Stack",
    year: "2026",
    featured: true,
    summary:
      "Role-based project and team task management platform with secure JWT authentication and a CI/CD pipeline.",
    description:
      "Developed a full-stack project and team task management platform with role-based access control for Administrators, Project Managers and Team Members. Implemented secure JWT authentication, project and task management, responsive user interfaces, RESTful APIs and database relationships following the MVC architecture.",
    highlights: [
      "Role-based access control for Administrators, Project Managers and Team Members",
      "Secure JWT authentication and protected REST endpoints",
      "Relational data modelling with Sequelize following the MVC architecture",
      "Automated build and deployment workflow with GitHub Actions",
    ],
    tech: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize",
      "JWT",
      "Tailwind CSS",
      "REST API",
      "GitHub Actions",
    ],
    repo: null,
    demo: null,
  },
  {
    slug: "hardware-recognition-system",
    title: "Hardware Recognition System",
    category: "Full-Stack & AI Project",
    filter: "Full Stack",
    year: "2026",
    featured: true,
    summary:
      "MERN application that recommends computer hardware configurations from user requirements using intelligent filtering.",
    description:
      "Developed a full-stack web application that recommends computer hardware configurations based on user requirements using intelligent filtering and recommendation logic. Implemented a responsive interface with dynamic product suggestions and user input handling.",
    highlights: [
      "Recommendation logic that maps user requirements to hardware configurations",
      "Dynamic product suggestions driven by user input",
      "Responsive React interface backed by an Express REST API",
      "MongoDB document modelling for the product catalogue",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    repo: null,
    demo: null,
  },
  {
    slug: "sms-spam-detection",
    title: "SMS Spam Detection System",
    category: "Natural Language Processing Project",
    filter: "AI / ML",
    year: "2026",
    featured: true,
    summary:
      "NLP text-classification model that separates spam from legitimate SMS messages using TF-IDF features.",
    description:
      "Developed a text classification model to detect spam SMS messages using Natural Language Processing techniques. Performed text preprocessing, feature extraction with TF-IDF, model training and evaluation to classify spam and legitimate messages.",
    highlights: [
      "Text preprocessing pipeline — cleaning, tokenisation and stop-word removal with NLTK",
      "TF-IDF feature extraction for message vectorisation",
      "Supervised classification with Scikit-learn",
      "Evaluation with accuracy, precision, recall and F1 metrics",
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "NLTK", "TF-IDF", "Jupyter Notebook"],
    repo: null,
    demo: null,
  },
  {
    slug: "house-price-prediction",
    title: "House Price Prediction System",
    category: "Machine Learning Project",
    filter: "AI / ML",
    year: "2026",
    summary:
      "Supervised regression model that estimates property prices from engineered housing features.",
    description:
      "Developed a house price prediction model using supervised machine learning techniques. Applied data preprocessing, feature engineering and regression algorithms to estimate property prices and evaluated model performance using standard regression metrics.",
    highlights: [
      "Data cleaning and preprocessing of the housing dataset",
      "Feature engineering to improve predictive signal",
      "Regression modelling with Scikit-learn",
      "Performance evaluation using standard regression metrics and Matplotlib visualisations",
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Jupyter Notebook"],
    repo: null,
    demo: null,
  },
  {
    slug: "asl-sign-language-recognition",
    title: "ASL Sign Language Recognition System",
    category: "AI & Deep Learning Project",
    filter: "AI / ML",
    year: "2025",
    featured: true,
    summary:
      "Real-time American Sign Language gesture recognition powered by a ResNet50 convolutional neural network.",
    description:
      "Developed a real-time ASL gesture recognition system using computer vision and deep learning. Trained a ResNet50-based Convolutional Neural Network model for classification of hand gestures.",
    highlights: [
      "ResNet50-based CNN trained for hand-gesture classification",
      "Real-time video capture and frame processing with OpenCV",
      "Deep learning pipeline built with TensorFlow",
      "Computer-vision preprocessing for consistent gesture input",
    ],
    tech: ["Python", "TensorFlow", "CNN (ResNet50)", "Deep Learning", "OpenCV"],
    repo: null,
    demo: null,
  },
  {
    slug: "online-grocery-ordering",
    title: "Online Grocery Ordering System",
    category: "Backend Development Project",
    filter: "Backend",
    year: "2025",
    summary:
      "Secure Spring Boot REST backend covering authentication, catalogue, cart and order workflow.",
    description:
      "Built a secure and scalable RESTful backend for an online grocery ordering platform, supporting user authentication, product catalog management, shopping cart functionality and order workflow. Applied layered architecture and object-oriented principles.",
    highlights: [
      "Authentication and authorisation with Spring Security",
      "Product catalogue, shopping cart and order workflow endpoints",
      "Layered architecture separating controller, service and repository concerns",
      "Hibernate ORM persistence over MySQL",
    ],
    tech: ["Java", "Spring Boot", "MySQL", "Spring Security", "Hibernate"],
    repo: null,
    demo: null,
  },
  {
    slug: "fitness-center-membership",
    title: "Fitness Center Membership System",
    category: "Full-Stack Web Development Project",
    filter: "Full Stack",
    year: "2025",
    summary:
      "Dynamic Java web application for managing gym memberships, registrations and member records.",
    description:
      "Developed a dynamic web application to manage fitness center memberships, including user registration, membership tracking and CRUD operations. Designed backend logic using Java Servlets and object-oriented programming principles.",
    highlights: [
      "Member registration and membership tracking",
      "Full CRUD operations over member records",
      "Server-side logic with Java Servlets and JSP views",
      "Object-oriented design applied across the request lifecycle",
    ],
    tech: ["Java", "Servlets", "JSP", "HTML", "CSS", "JavaScript"],
    repo: null,
    demo: null,
  },
  {
    slug: "automated-cloth-rack",
    title: "Automated Cloth Rack Protecting System",
    category: "IoT Project",
    filter: "IoT",
    year: "2024",
    summary:
      "ESP32-based system that detects rain and darkness and automatically extends a cover over drying clothes.",
    description:
      "Developed an IoT-based automated cloth rack protection system that detects rain and darkness using sensors and automatically extends a cover to protect drying clothes.",
    highlights: [
      "Rain sensor and LDR readings drive the protection logic",
      "Servo motor actuation to extend and retract the cover",
      "Embedded firmware written in C++ on the ESP32",
      "Low-power, always-on sensing loop",
    ],
    tech: ["ESP32", "Arduino IDE", "C++", "Rain Sensor", "Servo Motor", "LDR"],
    repo: null,
    demo: null,
  },
  {
    slug: "enterprise-network-design",
    title: "Enterprise Network Infrastructure Design",
    category: "CiscoNet Project",
    filter: "Networking",
    year: "2024",
    summary:
      "Secure, scalable three-floor network for an 80-user software company with VLANs, OSPF and ACLs.",
    description:
      "Designed a secure and scalable network for an 80-user software company across three floors using VLAN segmentation, inter-VLAN routing, OSPF, ACLs and WPA2 wireless networking.",
    highlights: [
      "VLAN segmentation with inter-VLAN routing across three floors",
      "OSPF dynamic routing and VLSM address planning",
      "Access control lists and FortiGate perimeter security",
      "WPA2-secured wireless coverage and site-to-site VPN connectivity",
    ],
    tech: ["Cisco Packet Tracer", "VLANs", "OSPF", "ACLs", "VLSM", "VPNs", "FortiGate"],
    repo: null,
    demo: null,
  },
];
