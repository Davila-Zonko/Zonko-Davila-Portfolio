import published from './content.json';
import type { Content } from './types';

/** Edits made in /admin live here, in this browser only, until they are published. */
const DRAFT_KEY = 'portfolio_draft';

export const publishedContent: Content = published;

export function loadContent(): Content {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const draft = JSON.parse(raw) as Content;
      if (draft.version >= published.version) return draft;
    }
  } catch (error) {
    console.warn('Could not read the saved draft, showing the published content.', error);
  }
  return structuredClone(publishedContent);
}

export function saveDraft(content: Content): void {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(content));
}

export function clearDraft(): void {
  localStorage.removeItem(DRAFT_KEY);
}

/** Reads a backup file. Backups from the old site lack newer fields, so gaps use published values. */
export function parseBackup(text: string): Content {
  const data = JSON.parse(text) as Partial<Content>;
  if (!data.settings || !Array.isArray(data.experience)) {
    throw new Error('That file does not look like a portfolio backup.');
  }
  return {
    ...structuredClone(publishedContent),
    ...data,
    version: Math.max(data.version ?? 0, published.version),
    settings: { ...publishedContent.settings, ...data.settings },
  };
}

export const newId = (prefix: string): string => `${prefix}-${crypto.randomUUID().slice(0, 8)}`;

/** Only http(s) links are followed, since link fields can come from an imported file. */
export const safeUrl = (url: string): string | undefined => (/^https?:\/\//i.test(url) ? url : undefined);

/** Uploaded pictures are data URLs; the rest are files in public/. */
export const imageSrc = (src: string): string =>
  /^(data:image\/|https?:|\/)/.test(src) ? src : import.meta.env.BASE_URL + src;
