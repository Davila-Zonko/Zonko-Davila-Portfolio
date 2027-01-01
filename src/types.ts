export interface Settings {
  fullName: string;
  shortName: string;
  availability: string;
  heroHeading: string;
  heroSubtitle: string;
  heroPhoto: string;
  roleStudent: string;
  roleTeacher: string;
  roleEngineer: string;
  location: string;
  school: string;
  level: string;
  languages: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  aboutParagraph3: string;
  aboutParagraph4: string;
  githubUrl: string;
  linkedinUrl: string;
  archiveUrl: string;
  contactEmail: string;
  phone1: string;
  phone2: string;
  whatsapp: string;
  statRepos: string;
  nowUpdated: string;
}

export interface Experience {
  id: string;
  roleTitle: string;
  organization: string;
  dateLabel: string;
  description: string;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface Screen {
  image: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  tags: string[];
  /** Shown in the project window, which opens when a project has screens. */
  problem?: string;
  part?: string;
  result?: string;
  screens?: Screen[];
}

export interface Certification {
  id: string;
  title: string;
  issuedPeriod: string;
  image: string;
}

/** A short titled text: a step of how I work, or a line of the Now panel. */
export interface Note {
  id: string;
  title: string;
  text: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  paragraphs: string[];
}

export interface Book {
  id: string;
  title: string;
  text: string;
  url: string;
  cover: string;
}

export interface Lesson {
  id: string;
  subject: string;
  question: string;
  steps: string[];
  answer: string;
}

export interface Content {
  /** Goes up by one with every publish, so an older browser draft never hides newer content. */
  version: number;
  settings: Settings;
  experience: Experience[];
  skillGroups: SkillGroup[];
  projects: Project[];
  certifications: Certification[];
  steps: Note[];
  now: Note[];
  books: Book[];
  articles: Article[];
  lessons: Lesson[];
}
