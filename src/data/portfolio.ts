
 // ============================================
 // PORTFOLIO DATA - Edit this file to update content
 // ============================================

export const personalInfo = {
  name: "Shraddha Sahu",
  nameHindi: "श्रद्धा साहू",
  title: "B.Tech (Honours) Graduate · Computer Science & Engineering",
  institution: "Indian Institute of Information Technology, Bhagalpur",
  tagline:
    "Currently working as a Teaching Fellow (Research) at Plaksha University, Mohali.",
  email: "shraddhasahu1558@gmail.com",
  linkedin: "https://linkedin.com/in/shraddha1558",
  googleScholar: "https://scholar.google.com/citations?user=XXXX",
  github: "https://github.com/shraddha1558",
  resumePath: "/Shraddha_Sahu_Resume_Long.pdf",
};

// ============================================
// EXPERIENCE
// ============================================

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

export const experiences: Experience[] = [
  {
    id: "plaksha",
    role: "Teaching Fellow (Research)",
    organization: "Plaksha University",
    location: "Mohali, India",
    period: "Jul 2026 – Present",
    bullets: [
      "Supporting undergraduate and postgraduate teaching across Fundamentals of Computational Thinking, Search Methods in AI, and Python Programming.",
      "Assisting with coursework and academic activities for Program Analysis and Modern Software Tools.",
    ],
  },
  {
    id: "wd",
    role: "Data Science Intern",
    organization: "Western Digital Corporation",
    location: "Bengaluru, India",
    period: "Oct 2025 – Jun 2026",
    bullets: [
      "Worked with the Global Operations Big Data & IoT team on industrial data analytics, predictive modelling, and operational insights.",
      "Developed data pipelines and machine learning models for HDD analysis, including survival analysis and feature engineering across large-scale drive datasets.",
      "Explored LLM-based diagnostic workflows and data analysis using enterprise tools and cloud infrastructure.",
    ],
  },
  {
    id: "iisc",
    role: "Machine Learning Research Intern",
    organization: "Indian Institute of Science",
    location: "Bengaluru, India",
    period: "May 2025 – Jul 2025",
    bullets: [
      "Investigated class-imbalance handling in cybersecurity datasets using Random Forest, XGBoost, and resampling techniques.",
      "Evaluated model improvements through statistical testing, including paired t-tests and Shapiro–Wilk analysis, and explored explainable AI.",
    ],
  },
  {
    id: "iiit",
    role: "Undergraduate Researcher",
    organization: "Indian Institute of Information Technology, Bhagalpur",
    location: "Bhagalpur, India",
    period: "2025 – 2026",
    bullets: [
      "Worked on AeroVision, an aerial surveillance system integrating YOLOv8-based human detection, camera-motion compensation, and Kalman-filter-based tracking.",
      "Conducted research on motion-compensated human behaviour analysis and crowd monitoring using drone imagery.",
    ],
  },
  {
    id: "iitp",
    role: "Research Intern",
    organization: "Indian Institute of Technology Patna",
    location: "Patna, India",
    period: "May 2024 – Jul 2024",
    bullets: [
      "Developed Wi-Fi RSSI-based approaches for device-free human activity recognition and indoor tracking.",
      "Collected and analysed more than 10,000 samples for posture and movement classification, including sitting, standing, and walking.",
    ],
  },
];

// ============================================
// PUBLICATIONS
// ============================================

export interface Publication {
  id: string;
  code: string;
  title: string;
  venue: string;
  year: number;
  status?: string;
  award?: string;
  link?: string;
}

export const publications: Publication[] = [
  {
    id: "w1",
    code: "W.1",
    title:
      "E-Care: Camera-Free Elderly Activity Monitoring via WiFi RSSI, Audio Sensing, and Context-Aware AI Feedback",
    venue: "AAAI EGSAI Workshop, Singapore",
    year: 2026,
    status: "Presented",
    award: "Best Undergraduate Student Poster Award",
  },
  {
    id: "c3",
    code: "C.3",
    title:
      "AeroVision: An Intelligent Aerial Surveillance for Motion-Compensated Human Behavior and Crowd Monitoring",
    venue: "IEEE ICIIS 2026",
    year: 2026,
    status: "Accepted",
  },
  {
    id: "c2",
    code: "C.2",
    title:
      "IntelliSense: A Vision-Driven Sensor Framework with Modeling for Indoor CO Emission Detection",
    venue: "IEEE International Conference on Computing, Communication and Intelligent Systems (CICT)",
    year: 2025,
    status: "Published",
  },
  {
    id: "c1",
    code: "C.1",
    title:
      "When You Come In, You Sit, Stand, or Walk: Leveraging RSSI for Tracking and Control in Ubiquitous Systems",
    venue: "21st IEEE INDICON, IIT Kharagpur",
    year: 2024,
    status: "Published",
    award: "M. V. Chauhan Best Paper Award · IEEE India Council",
  },
];

// ============================================
// PROJECTS
// ============================================

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  period: string;
}

export const projects: Project[] = [
  {
    id: "aerovision",
    title: "AeroVision: Aerial Surveillance and Crowd Monitoring",
    description:
      "An intelligent aerial surveillance system combining human detection, camera-motion compensation, and multi-object tracking for behaviour analysis and crowd monitoring using drone imagery.",
    techStack: ["YOLOv8", "OpenCV", "Python", "Kalman Filter"],
    period: "2025 – 2026",
  },
  {
    id: "finance",
    title: "Agentic AI Finance Assistant",
    description:
      "A multi-agent system for retrieving financial information, analysing market indicators, and coordinating AI-assisted financial workflows through an interactive application.",
    techStack: ["LangChain", "FastAPI", "Python", "React.js"],
    period: "Jan – Mar 2025",
  },
  {
    id: "ecowatch",
    title: "EcoWatch: AI Cleanliness Monitoring",
    description:
      "A computer vision-based monitoring platform for waste detection, alert logging, and video analytics.",
    techStack: ["YOLOv5", "Firebase", "PostgreSQL", "React.js", "OpenCV"],
    period: "Sep – Dec 2024",
  },
];

// ============================================
// ACHIEVEMENTS
// ============================================

export interface Achievement {
  id: string;
  title: string;
  description: string;
  year: string;
}

export const achievements: Achievement[] = [
  {
    id: "a1",
    title: "$1,000 Student Travel Grant",
    description: "N2Women Workshop · ACM MobiSys 2026",
    year: "2026",
  },
  {
    id: "a2",
    title: "Best Undergraduate Student Poster Award",
    description: "AAAI EGSAI Workshop, Singapore",
    year: "2026",
  },
  {
    id: "a3",
    title: "HPAIR Delegate",
    description:
      "Harvard Project for Asian and International Relations, Tokyo",
    year: "2025",
  },
  {
    id: "a4",
    title: "Focus Area Science and Technology (FAST) Fellowship",
    description: "Indian Academy of Sciences · INSA · NASI",
    year: "2025",
  },
  {
    id: "a5",
    title: "Best Paper Award",
    description: "M. V. Chauhan All India Student Paper Contest · IEEE India Council",
    year: "2024",
  },
  {
    id: "a6",
    title: "Smart India Hackathon Winner",
    description: "National Grand Finale · Software Edition",
    year: "2024",
  },
  {
    id: "a7",
    title: "Top 0.1% in CBSE Class X",
    description: "CBSE Board Examination",
    year: "2020",
  },
];

// ============================================
// NEWS
// ============================================

export interface NewsItem {
  id: string;
  date: string;
  text: string;
  current?: boolean;
}

export const news: NewsItem[] = [
  {
    id: "news1",
    date: "September 2026",
    text: "Graduated with a B.Tech (Honours) in Computer Science and Engineering from IIIT Bhagalpur.",
  },
  {
    id: "news2",
    date: "July 2026",
    text: "Joined Plaksha University, Mohali, as a Teaching Fellow (Research).",
    current: true,
  },
  {
    id: "news3",
    date: "June 2026",
    text: "Completed a Data Science Internship with Western Digital's Global Operations Big Data & IoT team in Bengaluru.",
  },
  {
    id: "news4",
    date: "May 2026",
    text: "Selected for a $1,000 Student Travel Grant to participate in the N2Women Workshop at ACM MobiSys 2026.",
  },
  {
    id: "news5",
    date: "April 2026",
    text: "Hosted and organised TEDxIIIT Bhagalpur.",
  },
  {
    id: "news6",
    date: "January 2026",
    text: "Presented E-Care at the AAAI EGSAI Workshop in Singapore and received the Best Undergraduate Student Poster Award.",
  },
  {
    id: "news7",
    date: "May 2025",
    text: "Selected for the Focus Area Science and Technology (FAST) Fellowship, supported by India's science academies.",
  },
  {
    id: "news8",
    date: "January 2025",
    text: "Recognised as a winner at the Smart India Hackathon 2024 National Grand Finale (Software Edition).",
  },
  {
    id: "news9",
    date: "September 2024",
    text: "Received the M. V. Chauhan Best Paper Award from IEEE India Council for research on Wi-Fi RSSI-based sensing and tracking.",
  },
];

// ============================================
// NEWSPAPER / PRESS
// ============================================

export interface NewspaperClip {
  id: string;
  titleEnglish: string;
  titleHindi: string;
  publicationDate: string;
  imageEnglish?: string;
  imageHindi?: string;
}

export const newspaperClips: NewspaperClip[] = [
  {
    id: "n1",
    titleEnglish: "IIIT Student Wins at Smart India Hackathon",
    titleHindi: "आईआईआईटी छात्रा ने स्मार्ट इंडिया हैकाथॉन जीता",
    publicationDate: "March 2025",
    imageEnglish: "/mvcbpa.jpeg",
    imageHindi: "/emvcbpa.png",
  },
  {
    id: "n2",
    titleEnglish: "Research Paper Wins Best Paper at IEEE",
    titleHindi: "शोध पत्र ने IEEE में सर्वश्रेष्ठ पेपर पुरस्कार जीता",
    publicationDate: "January 2025",
    imageEnglish: "/iot.jpeg",
    imageHindi: "/eiot.jpg",
  },
  {
    id: "n3",
    titleEnglish: "Young Researcher Presents at AAAI Singapore",
    titleHindi: "युवा शोधकर्ता ने AAAI सिंगापुर में प्रस्तुति दी",
    publicationDate: "January 2026",
    imageEnglish: "/aaai.jpeg",
    imageHindi: "/eaaai.jpeg",
  },
  {
    id: "n4",
    titleEnglish: "FAST Fellowship Awarded to B.Tech Student",
    titleHindi: "बीटेक छात्रा को FAST फेलोशिप के लिए चुना गया",
    publicationDate: "May 2025",
  },
  {
    id: "n5",
    titleEnglish: "Academic Achievement in CBSE Class XII",
    titleHindi: "सीबीएसई कक्षा बारहवीं में शैक्षणिक उपलब्धि",
    publicationDate: "May 2022",
    imageEnglish: "/12th.jpeg",
    imageHindi: "/e12th.jpeg",
  },
  {
    id: "n6",
    titleEnglish: "Academic Achievement in CBSE Class X",
    titleHindi: "सीबीएसई कक्षा दसवीं में शैक्षणिक उपलब्धि",
    publicationDate: "July 2020",
    imageEnglish: "/10th.jpeg",
    imageHindi: "/e10th.png",
  },
];

// ============================================
// COMMUNITY & LEADERSHIP
// ============================================

export interface CommunityActivity {
  id: string;
  title: string;
  role: string;
  description: string;
  image?: string;
}

export const communityActivities: CommunityActivity[] = [
  {
    id: "gs",
    title: "Counselling & Mentorship Board",
    role: "General Secretary",
    description:
      "Mentored students through guidance initiatives, coordinated mentor teams, and helped organise counselling and student-support activities.",
  },
  {
    id: "tedx",
    title: "TEDxIIIT Bhagalpur 2026",
    role: "Organiser",
    description:
      "Organised TEDxIIIT Bhagalpur, contributing to event planning, speaker coordination, partnerships, and execution.",
  },
];

// ============================================
// SKILLS
// ============================================

export const skills = {
  languages: ["Python", "C++", "C", "JavaScript", "SQL"],
  mlAi: [
    "PyTorch",
    "TensorFlow",
    "Scikit-Learn",
    "LangChain",
    "Pydantic",
    "LLM Agents",
  ],
  frameworks: [
    "FastAPI",
    "React.js",
    "Node.js",
    "Docker",
    "Kubernetes",
    "AWS",
    "Azure",
  ],
  databases: ["PostgreSQL", "SQL Server", "DuckDB", "ETL Pipelines"],
  analytics: [
    "TIBCO Spotfire",
    "Statistical Modelling",
    "Hypothesis Testing",
    "Regression",
    "Survival Analysis",
  ],
};

// ============================================
// NAVIGATION
// ============================================

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "News", href: "#news" },
  { label: "Experience", href: "#experience" },
  { label: "Publications", href: "#publications" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Press", href: "#newspaper" },
  { label: "Community", href: "#community" },
  { label: "Contact", href: "#contact" },
];
