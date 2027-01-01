import french from './content.fr.json';
import type { Content, Project } from './types';

/** /fr/ is a page of its own, so the language comes from its <html lang>. */
export const FRENCH = document.documentElement.lang === 'fr';

const en = {
  nav: { top: 'Home', projects: 'Projects', skills: 'Skills', about: 'About', contact: 'Contact me' },
  mainNav: 'Main', otherLanguage: 'Lire en français', skip: 'Skip to content', menu: 'Menu', close: 'Close', cv: 'CV',
  toDay: 'Switch to day', toNight: 'Switch to night',
  seeWork: 'See my work', portrait: 'Portrait of', student: 'Student', teacher: 'Teacher', engineer: 'IT engineer',
  built: "What I've built", builtNote: 'Each one started with a specific problem.',
  allRepos: (n: string) => `See all ${n} repositories on GitHub`,
  viewCode: 'View the code', seeProject: 'See the project', problem: 'The problem', part: 'What I did', result: 'The result',
  how: 'How I work', skills: 'What I work with', about: 'From medicine to software',
  basedIn: 'Based in', school: 'School', year: 'Year', languages: 'Languages',
  now: 'Now', experience: 'Where I show up',
  lessons: 'Practise with me', lessonsNote: 'One exam-style question per subject. Try it before you open the solution.', solution: 'Show the solution',
  books: 'My books', booksNote: 'I also write. You can read them online.', coverOf: 'Cover of', readBook: 'Read it on the Internet Archive',
  articles: 'Articles', readArticle: 'Read the article',
  certificates: 'Certificates', certificatesNote: 'Select one to read it.', certificate: 'Certificate:',
  contact: 'Have a project, a class or an internship in mind?',
  copy: 'Copy email', copied: 'Copied', notCopied: 'Could not copy', top: 'Back to top',
  write: 'Write to me', yourName: 'Your name', yourMessage: 'Your message',
  byWhatsapp: 'Send on WhatsApp', byEmail: 'Send by email', sendNote: 'Your app opens with the message ready. You press send there.',
  subject: (name: string) => `Message from ${name}, via your portfolio`,
  myCv: 'My CV', downloadCv: 'Download my CV', openCv: 'Open the CV as a PDF', cvOf: 'CV of',
  sign: {
    care: ['Care', 'a heartbeat trace'], teach: ['Teach', 'formulas scrolling past'], code: ['Code', 'a closing tag with falling bits'], time: ['Yaoundé time', 'the current time in Yaoundé'],
    showing: 'LED medical cross showing', words: 'the words', choose: 'Choose what the sign shows', write: 'Write on the sign', light: 'Light it up',
  },
};

const fr: typeof en = {
  nav: { top: 'Accueil', projects: 'Projets', skills: 'Compétences', about: 'À propos', contact: 'Me contacter' },
  mainNav: 'Navigation principale', otherLanguage: 'Read in English', skip: 'Aller au contenu', menu: 'Menu', close: 'Fermer', cv: 'CV',
  toDay: 'Passer en mode jour', toNight: 'Passer en mode nuit',
  seeWork: 'Voir mes projets', portrait: 'Portrait de', student: 'Étudiante', teacher: 'Enseignante', engineer: 'Ingénieure informatique',
  built: 'Ce que j’ai construit', builtNote: 'Chaque projet est parti d’un problème précis.',
  allRepos: n => `Voir mes ${n} dépôts sur GitHub`,
  viewCode: 'Voir le code', seeProject: 'Voir le projet', problem: 'Le problème', part: 'Ce que j’ai fait', result: 'Le résultat',
  how: 'Ma façon de travailler', skills: 'Mes outils', about: 'De la médecine au logiciel',
  basedIn: 'Ville', school: 'École', year: 'Niveau', languages: 'Langues',
  now: 'En ce moment', experience: 'Mon parcours',
  lessons: 'Entraînez-vous avec moi', lessonsNote: 'Une question de type concours par matière. Essayez avant d’ouvrir la solution.', solution: 'Voir la solution',
  books: 'Mes livres', booksNote: 'J’écris aussi. Vous pouvez les lire en ligne.', coverOf: 'Couverture de', readBook: 'Le lire sur Internet Archive',
  articles: 'Articles', readArticle: 'Lire l’article',
  certificates: 'Certificats', certificatesNote: 'Sélectionnez un certificat pour le lire.', certificate: 'Certificat :',
  contact: 'Un projet, un cours ou un stage en tête ?',
  copy: 'Copier l’e-mail', copied: 'Copié', notCopied: 'Copie impossible', top: 'Haut de page',
  write: 'Écrivez-moi', yourName: 'Votre nom', yourMessage: 'Votre message',
  byWhatsapp: 'Envoyer sur WhatsApp', byEmail: 'Envoyer par e-mail', sendNote: 'Votre application s’ouvre avec le message prêt. Il reste à l’envoyer.',
  subject: name => `Message de ${name}, depuis votre portfolio`,
  myCv: 'Mon CV', downloadCv: 'Télécharger mon CV (en anglais)', openCv: 'Ouvrir le CV en PDF', cvOf: 'CV de',
  sign: {
    care: ['Soigner', 'un tracé cardiaque'], teach: ['Enseigner', 'des formules qui défilent'], code: ['Coder', 'une balise fermante et des bits qui tombent'], time: ['Heure de Yaoundé', 'l’heure actuelle à Yaoundé'],
    showing: 'Croix médicale à LED affichant', words: 'les mots', choose: 'Choisir ce que la croix affiche', write: 'Écrire sur la croix', light: 'Afficher',
  },
};

export const t = FRENCH ? fr : en;

type Patch = Record<string, Record<string, unknown>>;
const LISTS = ['experience', 'skillGroups', 'certifications', 'steps', 'now', 'books', 'articles', 'lessons'] as const;

/** Lays the French text over the content. Anything not translated yet stays in English. */
export function localize(content: Content): Content {
  if (!FRENCH) return content;
  const lists = Object.fromEntries(LISTS.map(key => {
    const patch = (french as unknown as Record<string, Patch>)[key] ?? {};
    return [key, content[key].map(item => ({ ...item, ...patch[item.id] }))];
  }));
  // Screen captions are translated in order, so the pictures stay listed once.
  const projects = content.projects.map(project => {
    const { captions = [], ...text } = (french.projects as Record<string, Partial<Project> & { captions?: string[] }>)[project.id] ?? {};
    return { ...project, ...text, screens: project.screens?.map((screen, i) => ({ ...screen, caption: captions[i] ?? screen.caption })) };
  });
  return { ...content, ...lists, projects, settings: { ...content.settings, ...french.settings } } as Content;
}
