import type { Settings } from '../types';

export type Kind = 'text' | 'long' | 'image' | 'tags' | 'url' | 'email';
export interface Field {
  key: string;
  label: string;
  kind?: Kind;
  required?: boolean;
}

export const SETTINGS_PANELS: { title: string; fields: (Field & { key: keyof Settings })[] }[] = [
  {
    title: 'Top of the page',
    fields: [
      { key: 'fullName', label: 'Full name', required: true },
      { key: 'shortName', label: 'Name in the header', required: true },
      { key: 'heroHeading', label: 'Heading' },
      { key: 'heroSubtitle', label: 'Introduction', kind: 'long' },
      { key: 'availability', label: 'Availability' },
      { key: 'heroPhoto', label: 'Your photo', kind: 'image' },
      { key: 'roleStudent', label: 'Student' },
      { key: 'roleTeacher', label: 'Teacher' },
      { key: 'roleEngineer', label: 'IT engineer' },
    ],
  },
  {
    title: 'About',
    fields: [
      { key: 'aboutParagraph1', label: 'Paragraph 1', kind: 'long' },
      { key: 'aboutParagraph2', label: 'Paragraph 2', kind: 'long' },
      { key: 'aboutParagraph3', label: 'Paragraph 3', kind: 'long' },
      { key: 'aboutParagraph4', label: 'Paragraph 4 (leave empty to hide)', kind: 'long' },
      { key: 'location', label: 'Location' },
      { key: 'school', label: 'School' },
      { key: 'level', label: 'Year' },
      { key: 'languages', label: 'Languages' },
      { key: 'statRank', label: 'Class ranking' },
      { key: 'statRepos', label: 'Number of GitHub repositories' },
      { key: 'statLanguages', label: 'Number of languages' },
    ],
  },
  {
    title: 'Book',
    fields: [
      { key: 'bookTitle', label: 'Book title (leave empty to hide)' },
      { key: 'bookText', label: 'About the book', kind: 'long' },
      { key: 'bookUrl', label: 'Link to the book', kind: 'url' },
      { key: 'bookCover', label: 'Book cover', kind: 'image' },
    ],
  },
  {
    title: 'Contact and links',
    fields: [
      { key: 'contactEmail', label: 'Contact email (LinkedIn is used while this is empty)', kind: 'email' },
      { key: 'phone1', label: 'Phone number, with country code' },
      { key: 'phone2', label: 'Second phone number' },
      { key: 'whatsapp', label: 'WhatsApp number, with country code (leave empty to hide the button)' },
      { key: 'githubUrl', label: 'GitHub', kind: 'url' },
      { key: 'linkedinUrl', label: 'LinkedIn', kind: 'url' },
    ],
  },
];

export interface CollectionSpec {
  key: 'experience' | 'projects' | 'certifications' | 'skillGroups';
  title: string;
  singular: string;
  prefix: string;
  detail: string;
  fields: Field[];
}

export const COLLECTIONS: CollectionSpec[] = [
  {
    key: 'experience', title: 'Experience', singular: 'entry', prefix: 'exp', detail: 'organization',
    fields: [
      { key: 'roleTitle', label: 'Role', required: true },
      { key: 'organization', label: 'Organization' },
      { key: 'dateLabel', label: 'Date, for example Current or 2025' },
      { key: 'description', label: 'Description', kind: 'long' },
      { key: 'tags', label: 'Technologies, separated by commas', kind: 'tags' },
    ],
  },
  {
    key: 'projects', title: 'Projects', singular: 'project', prefix: 'proj', detail: 'description',
    fields: [
      { key: 'title', label: 'Title', required: true },
      { key: 'description', label: 'Description', kind: 'long' },
      { key: 'githubUrl', label: 'GitHub link', kind: 'url' },
      { key: 'tags', label: 'Technologies, separated by commas', kind: 'tags' },
      { key: 'image', label: 'Picture (leave empty to use the drawn box)', kind: 'image' },
      { key: 'problem', label: 'The problem (projects with screens only)', kind: 'long' },
      { key: 'part', label: 'What I did (projects with screens only)', kind: 'long' },
      { key: 'result', label: 'The result (projects with screens only)', kind: 'long' },
    ],
  },
  {
    key: 'skillGroups', title: 'Skills', singular: 'group', prefix: 'sg', detail: 'items',
    fields: [
      { key: 'title', label: 'Group name', required: true },
      { key: 'items', label: 'Skills, separated by commas', kind: 'tags' },
    ],
  },
  {
    key: 'certifications', title: 'Certificates', singular: 'certificate', prefix: 'cert', detail: 'issuedPeriod',
    fields: [
      { key: 'title', label: 'Title', required: true },
      { key: 'issuedPeriod', label: 'Issued by and date' },
      { key: 'image', label: 'Picture of the certificate', kind: 'image' },
    ],
  },
];
