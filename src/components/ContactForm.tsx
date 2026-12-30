import type { FormEvent } from 'react';
import { t } from '../i18n';

/** The site has no server, so the form hands the finished message to WhatsApp or to the visitor's email app. */
export function ContactForm({ whatsapp, email }: { whatsapp: string; email: string }) {
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name')).trim();
    const text = `${String(data.get('message')).trim()}\n\n${name}`;
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const byWhatsapp = button ? button.value === 'whatsapp' : Boolean(whatsapp);
    if (byWhatsapp) window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    else window.open(`mailto:${email}?subject=${encodeURIComponent(t.subject(name))}&body=${encodeURIComponent(text)}`, '_self');
  };
  return (
    <form className="write" onSubmit={send}>
      <h3>{t.write}</h3>
      <label>{t.yourName}<input name="name" autoComplete="name" required pattern=".*\S.*" /></label>
      <label>{t.yourMessage}<textarea name="message" rows={5} required /></label>
      <div className="write-send">
        {whatsapp && <button className="button" value="whatsapp">{t.byWhatsapp}</button>}
        {email && <button className="button plain" value="email">{t.byEmail}</button>}
      </div>
      <p>{t.sendNote}</p>
    </form>
  );
}
