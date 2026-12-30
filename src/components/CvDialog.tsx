import type { RefObject } from 'react';

const CV = `${import.meta.env.BASE_URL}Zonko-Mbianda-Grace-Davila-CV.pdf`;

export function CvDialog({ dialog, name }: { dialog: RefObject<HTMLDialogElement | null>; name: string }) {
  return (
    <dialog ref={dialog} className="screens cv" aria-label="My CV" onClick={e => e.target === dialog.current && dialog.current.close()}>
      <header>
        <a className="button" href={CV} download>Download my CV</a>
        <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      </header>
      <figure>
        <a href={CV} target="_blank" rel="noopener" aria-label="Open the CV as a PDF">
          <img src={`${import.meta.env.BASE_URL}cv-preview.webp`} alt={`CV of ${name}`} width="1588" height="2246" loading="lazy" />
        </a>
      </figure>
    </dialog>
  );
}
