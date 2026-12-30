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
  featuredTitle: string;
  featuredStory: string;
  featuredSummary: string;
  featuredGrade: string;
  featuredGradeLabel: string;
  featuredFeatures: string;
  featuredStack: string;
  nextTitle: string;
  nextSummary: string;
  githubUrl: string;
  linkedinUrl: string;
  bookTitle: string;
  bookText: string;
  bookUrl: string;
  bookCover: string;
  brandText: string;
  brandImage: string;
  contactEmail: string;
  statRank: string;
  statRepos: string;
  statLanguages: string;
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

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  tags: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuedPeriod: string;
  image: string;
}

export interface Content {
  /** Goes up by one with every publish, so an older browser draft never hides newer content. */
  version: number;
  settings: Settings;
  experience: Experience[];
  skillGroups: SkillGroup[];
  projects: Project[];
  certifications: Certification[];
}
