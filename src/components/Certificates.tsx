import { useRef, useState } from 'react';
import type { Certification } from '../types';
import { imageSrc } from '../store';
import { t } from '../i18n';

export function Certificates({ items }: { items: Certification[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Certification | null>(null);
  const show = (cert: Certification) => {
    setOpen(cert);
    dialog.current?.showModal();
  };
  return (
    <>
      <ul className="certs">
        {items.map(cert => (
          <li key={cert.id}>
            <button type="button" onClick={() => show(cert)} disabled={!cert.image}>
              <span className="cert-frame">{cert.image && <img src={imageSrc(cert.image)} alt="" loading="lazy" />}</span>
              <strong>{cert.title}</strong>
              <span>{cert.issuedPeriod}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label={open?.title} onClick={e => e.target === dialog.current && dialog.current.close()}>
        {open && (
          <div>
            <img src={imageSrc(open.image)} alt={`${t.certificate} ${open.title}`} />
            <p><strong>{open.title}</strong> {open.issuedPeriod}</p>
            <button type="button" onClick={() => dialog.current?.close()}>{t.close}</button>
          </div>
        )}
      </dialog>
    </>
  );
}
