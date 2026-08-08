/**
 * Default portfolio content.
 * This is what the site shows until an admin edit overrides it in localStorage.
 * To permanently change the "factory defaults" (e.g. after exporting new data
 * from the admin dashboard), replace the object below with your exported JSON.
 */
window.PORTFOLIO_DEFAULT_DATA = {
  settings: {
    fullName: "Grace Davila",
    aboutRole: "Multidisciplinary Innovator Health, Education & Technology",
    heroHeadingLine1: "Building where health,",
    heroHeadingLine2: "education & code meet.",
    heroSubtitle: "I'm Zonko Mbianda Grace Davila a Level 2 Software Engineering student at the African Institute of Computer Sciences (AICS), Yaoundé. With a foundation in pharmacy and a growing command of software engineering, I build digital systems with the same precision I bring to teaching and healthcare outreach.",
    heroPhoto: "assets/medsoft.png",
    location: "Yaoundé, Cameroon",
    school: "AICS",
    level: "Level 2, Software Engineering",
    languages: "French / English",
    vitalsStudent: "Software Engineering, AICS",
    vitalsTeacher: "HI-MED",
    vitalsEngineer: "OHCA",
    aboutParagraph1: "I'm a multidisciplinary innovator passionate about bridging health, education, and technology. With a foundation in pharmacy and growing expertise in software engineering, I combine analytical thinking, precision, and creativity to build digital solutions that hold up in the real world.",
    aboutParagraph2: "My focus areas span Data Science and Data Analytics, web and mobile development, database administration, and system analysis using UML and MERISE methodologies always in service of solving real problems across health, education, and business systems.",
    aboutParagraph3: "That commitment extends beyond code. I teach at HI-MED (Highway to Medicine and Engineering Dreams), mentoring students in mathematics, physics, chemistry, and biology as they prepare for competitive medical and engineering entrance exams. I also serve as an IT Engineer at the Oral Health Community Association (OHCA), designing the flyers, websites, and applications behind the organization's digital presence and community outreach.",
    aboutParagraph4: "Alongside this, I compete representing my work in school competitions and build independently, with 38+ repositories on GitHub spanning health-tech, marketplaces, and productivity tools. Curious and always learning, I'm open to networking, partnerships, and any opportunity to create impact through technology, health, and education.",
    githubUrl: "https://github.com/Davila-Zonko",
    linkedinUrl: "https://www.linkedin.com/in/davila-zonko-78385633a",
    wattpadUrl: "https://www.wattpad.com/user/Davila-Zonko",
    contactEmail: "you@example.com",
    statRepos: "38+",
    statModules: "5",
    statChapters: "16",
    statLanguages: "2"
  },

  experience: [
    {
      id: "exp-1",
      roleTitle: "IT Engineer",
      organization: "Oral Health Community Association (OHCA)",
      dateLabel: "Ongoing",
      badge: "Current",
      description: "Contribute to the design and development of flyers, websites, and applications that support OHCA's digital presence and community outreach — including materials for public health awareness events.",
      tags: []
    },
    {
      id: "exp-2",
      roleTitle: "Teacher",
      organization: "HI-MED — Highway to Medicine and Engineering Dreams",
      dateLabel: "Ongoing",
      badge: "Current",
      description: "Mentor students in mathematics, physics, chemistry, and biology, preparing them for competitive medical and engineering entrance examinations.",
      tags: []
    },
    {
      id: "exp-3",
      roleTitle: "SynapseCare - Capstone Internship",
      organization: "Hosted by REALIZE, under AICS supervision",
      dateLabel: "2025 – Present",
      badge: "",
      description: "A secure inter-hospital patient data exchange system spanning five modules: hospital management, FHIR/HL7 health information exchange, appointment booking, a health awareness conference system, and an AI medical assistant. Led UML modeling, UI design, and full academic documentation.",
      tags: ["React", "Java Spring Boot", "PostgreSQL", "OAuth2"]
    },
    {
      id: "exp-4",
      roleTitle: "Marketi - Marketplace Platform",
      organization: "Enterprise project, built with a team of Cameroonian youths",
      dateLabel: "2025",
      badge: "",
      description: "A secondhand marketplace platform with a premium landing experience, intelligent exchange (TROC), in-app chat, and transaction rewards. Built the frontend UI system and motion design.",
      tags: ["React", "Node.js", "PostgreSQL"]
    }
  ],

  skillGroups: [
    { id: "sg-1", title: "Languages & Frontend", items: ["HTML / CSS", "JavaScript", "React", "Tailwind CSS", "Kotlin"] },
    { id: "sg-2", title: "Backend & Databases", items: ["PHP", "Node.js / Express", "Java Spring Boot", "MySQL", "PostgreSQL", "MongoDB", "Firebase"] },
    { id: "sg-3", title: "Architecture & Practices", items: ["MVC Design", "REST APIs", "OAuth2 / JWT", "UML Modeling", "MERISE", "Agile / Scrum"] },
    { id: "sg-4", title: "Infrastructure & Security", items: ["Docker", "Kubernetes", "Network Security", "Juniper SRX / IPS"] }
  ],

  projects: [
    { id: "proj-1", title: "Odontology", description: "An app for dental practitioners to manage schedules and patient appointments.", image: "https://opengraph.githubassets.com/1/Davila-Zonko/Odontology", githubUrl: "https://github.com/Davila-Zonko/Odontology", tags: ["Full-Stack"] },
    { id: "proj-2", title: "Hospital Management System", description: "A fully functional hospital management system covering the core digitalisation needs of a medical facility.", image: "https://opengraph.githubassets.com/1/Davila-Zonko/Hospital-Management-system", githubUrl: "https://github.com/Davila-Zonko/Hospital-Management-system", tags: ["HTML/CSS", "PHP"] },
    { id: "proj-3", title: "Waste Management Tracker", description: "A complete waste tracking and management system, built with an Agile backlog of 23 user stories across 6 epics.", image: "https://opengraph.githubassets.com/1/Davila-Zonko/Waste-management-tracker-app", githubUrl: "https://github.com/Davila-Zonko/Waste-management-tracker-app", tags: ["PHP", "MySQL"] },
    { id: "proj-4", title: "Syncora", description: "An offline data sync manager built as an Android app, keeping data consistent without a live connection.", image: "https://opengraph.githubassets.com/1/Davila-Zonko/Syncora-app", githubUrl: "https://github.com/Davila-Zonko/Syncora-app", tags: ["Kotlin", "Firebase"] },
    { id: "proj-5", title: "Docketflow", description: "A document management app with real-time CRUD operations, powered by Firebase for live syncing.", image: "https://opengraph.githubassets.com/1/Davila-Zonko/Docketflow", githubUrl: "https://github.com/Davila-Zonko/Docketflow", tags: ["JavaScript", "Firebase"] },
    { id: "proj-6", title: "Marketi", description: "Marketing site for a secondhand marketplace platform, covering its exchange, chat, and rewards features.", image: "https://opengraph.githubassets.com/1/Davila-Zonko/Marketi-Website", githubUrl: "https://github.com/Davila-Zonko/Marketi-Website", tags: ["JavaScript", "GSAP"] }
  ],

  certifications: [
    { id: "cert-1", title: "Google Analytics Certification", issuedPeriod: "2024/2025", image: "certificates/image.png" },
    { id: "cert-2", title: "Microsoft Copilot Certification", issuedPeriod: "2024/2025", image: "certificates/image1.png" },
    { id: "cert-3", title: "ChatGPT Expert Certification", issuedPeriod: "2024/2025", image: "certificates/image2.png" },
    { id: "cert-4", title: "DeepSeek For Beginners Certification", issuedPeriod: "2024/2025", image: "certificates/image3.png" },
    { id: "cert-5", title: "Excellence Teaching Certification", issuedPeriod: "2024/2025", image: "certificates/image4.png" },
    { id: "cert-6", title: "Red Cross Certification", issuedPeriod: "2023/2024", image: "certificates/image5.png" },
    { id: "cert-7", title: "Data Analytics Certification", issuedPeriod: "2025/2026", image: "certificates/image6.png" }
  ]
};
