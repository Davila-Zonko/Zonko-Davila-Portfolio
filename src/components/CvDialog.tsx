import type { RefObject } from 'react';
import { t } from '../i18n';

const CV = `${import.meta.env.BASE_URL}Zonko-Mbianda-Grace-Davila-CV.pdf`;

export function CvDialog({ dialog, name }: { dialog: RefObject<HTMLDialogElement | null>; name: string }) {
  return (
    <dialog ref={dialog} className="screens cv" aria-label={t.myCv} onClick={e => e.target === dialog.current && dialog.current.close()}>
      <header>
        <a className="button" href={CV} download>{t.downloadCv}</a>
        <button type="button" onClick={() => dialog.current?.close()}>{t.close}</button>
      </header>
      <figure>
        <a href={CV} target="_blank" rel="noopener" aria-label={t.openCv}>
          <img src={`${import.meta.env.BASE_URL}cv-preview.webp`} alt={`${t.cvOf} ${name}`} width="1588" height="2246" loading="lazy" />
        </a>
      </figure>
    </dialog>
  );
}
