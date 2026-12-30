import { useRef, useState } from 'react';
import { t } from '../i18n';
import type { Article } from '../types';

export function Articles({ items }: { items: Article[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Article | null>(null);
  const show = (article: Article) => {
    setOpen(article);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  };
  return (
    <>
      <ul className="reads">
        {items.map(article => (
          <li key={article.id}>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
            <button type="button" onClick={() => show(article)} aria-label={`${t.readArticle}: ${article.title}`}>{t.readArticle}</button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="screens article" aria-label={open?.title} onClick={e => e.target === dialog.current && dialog.current.close()}>
        <header>
          <h3>{open?.title}</h3>
          <button type="button" onClick={() => dialog.current?.close()}>{t.close}</button>
        </header>
        <article>{open?.paragraphs.map(p => <p key={p}>{p}</p>)}</article>
      </dialog>
    </>
  );
}
