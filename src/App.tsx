import { Fragment, useEffect, useRef, useState } from 'react';
import { AppIcon, type App as AppName } from './components/AppIcon';
import { Articles } from './components/Articles';
import { Certificates } from './components/Certificates';
import { ContactForm } from './components/ContactForm';
import { CvDialog } from './components/CvDialog';
import { Experience } from './components/Experience';
import { PalmShadow } from './components/PalmShadow';
import { PharmacySign } from './components/PharmacySign';
import { ProjectPack } from './components/ProjectPack';
import { FRENCH, localize, t } from './i18n';
import { imageSrc, loadContent, safeUrl } from './store';

const NAV = [
  ['top', t.nav.top],
  ['projects', t.nav.projects],
  ['skills', t.nav.skills],
  ['about', t.nav.about],
  ['contact', t.nav.contact],
];

/** The menu entry for the part of the page on screen. */
function useCurrentSection() {
  const [current, setCurrent] = useState('top');
  useEffect(() => {
    const update = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = NAV.filter(([id]) => document.getElementById(id)!.getBoundingClientRect().top <= innerHeight / 3);
      setCurrent(atEnd ? 'contact' : passed.at(-1)?.[0] ?? 'top');
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);
  return current;
}

function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState(t.copy);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel(t.copied);
    } catch {
      setLabel(t.notCopied);
    }
    setTimeout(() => setLabel(t.copy), 2000);
  };
  return <button type="button" className="copy" onClick={copy}><span aria-live="polite">{label}</span></button>;
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light');
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const dark = theme === 'dark';
  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('gd-theme', next); } catch { /* storage can be blocked */ }
  };
  return (
    <button type="button" className="theme" onClick={toggle} aria-label={dark ? t.toDay : t.toNight}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {dark
          ? <><circle cx="12" cy="12" r="4.500" /><path d="M12 2V4.500M12 19.500V22M2 12H4.500M19.500 12H22M5 5L6.700 6.700M17.300 17.300L19 19M5 19L6.700 17.300M17.300 6.700L19 5" /></>
          : <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4A8.500 8.500 0 1 0 20 14.500Z" />}
      </svg>
    </button>
  );
}

export function App() {
  const [content] = useState(() => localize(loadContent()));
  const [menu, setMenu] = useState(false);
  const current = useCurrentSection();
  const s = content.settings;
  const paragraphs = [s.aboutParagraph1, s.aboutParagraph2, s.aboutParagraph3, s.aboutParagraph4].filter(p => p.trim());
  const phones = [s.phone1, s.phone2].filter(Boolean);
  const whatsapp = (s.whatsapp ?? '').replace(/\D/g, '');
  const cv = useRef<HTMLDialogElement>(null);
  const openCv = () => {
    setMenu(false);
    cv.current?.showModal();
    cv.current?.scrollTo(0, 0);
  };
  const apps = ([
    ['whatsapp', 'WhatsApp', whatsapp && `https://wa.me/${whatsapp}`],
    ['email', 'Email', s.contactEmail && `mailto:${s.contactEmail}`],
    ['linkedin', 'LinkedIn', safeUrl(s.linkedinUrl)],
    ['github', 'GitHub', safeUrl(s.githubUrl)],
    ['archive', 'Internet Archive', safeUrl(s.archiveUrl)],
  ] as [AppName, string, string | undefined][]).filter(([, , url]) => url);

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header>
        <a className="brand" href="#top">{s.shortName}</a>
        <nav id="menu" className={menu ? 'open' : ''} aria-label={t.mainNav}>
          {NAV.map(([id, label]) => (
            <Fragment key={id}>
              {id === 'contact' && <button type="button" onClick={openCv}>{t.cv}</button>}
              <a href={`#${id}`} aria-current={current === id || undefined} onClick={() => setMenu(false)}>{label}</a>
            </Fragment>
          ))}
        </nav>
        <a className="lang" href={import.meta.env.BASE_URL + (FRENCH ? '' : 'fr/')} lang={FRENCH ? 'en' : 'fr'} hrefLang={FRENCH ? 'en' : 'fr'} aria-label={t.otherLanguage}>{FRENCH ? 'EN' : 'FR'}</a>
        <ThemeToggle />
        <button type="button" className="menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? t.close : t.menu}</button>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <PalmShadow />
          <div className="hero-in">
            <div className="hero-text">
              <h1>{s.heroHeading}</h1>
              <p>{s.heroSubtitle}</p>
              <div className="actions">
                <a className="button" href="#projects">{t.seeWork}</a>
                <span>{s.availability}</span>
              </div>
            </div>
            <div className="hero-show">
              {s.heroPhoto && <img className="portrait" src={imageSrc(s.heroPhoto)} alt={`${t.portrait} ${s.fullName}`} width="718" height="1080" />}
              <PharmacySign />
            </div>
          </div>
          <dl className="roles">
            <div><dt>{t.student}</dt><dd>{s.roleStudent}</dd></div>
            <div><dt>{t.teacher}</dt><dd>{s.roleTeacher}</dd></div>
            <div><dt>{t.engineer}</dt><dd>{s.roleEngineer}</dd></div>
          </dl>
        </section>

        <section className="projects" id="projects">
          <div className="head">
            <h2>{t.built}</h2>
            <p>{t.builtNote}</p>
          </div>
          <ul className="packs">{content.projects.map((project, i) => <ProjectPack key={project.id} project={project} index={i} />)}</ul>
          {safeUrl(s.githubUrl) && <a className="more" href={`${s.githubUrl}?tab=repositories`} target="_blank" rel="noopener">{t.allRepos(s.statRepos)}</a>}
        </section>

        {content.steps.length > 0 && (
          <section className="how" id="how">
            <h2>{t.how}</h2>
            <ol>
              {content.steps.map(step => (
                <li key={step.id}>
                  <svg viewBox="0 0 1400 60" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><path d="M0 40H20L34 8L52 56L64 40H1400" /></svg>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="skills" id="skills">
          <div className="head">
            <h2>{t.skills}</h2>
          </div>
          <ul className="blisters">
            {content.skillGroups.map((group, i) => (
              <li key={group.id} className={`pill-${i % 6}`}>
                <h3>{group.title}</h3>
                <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="about" id="about">
          <div className="about-top">
            <div className="about-facts">
              <h2>{t.about}</h2>
              <dl>
                <div><dt>{t.basedIn}</dt><dd>{s.location}</dd></div>
                <div><dt>{t.school}</dt><dd>{s.school}</dd></div>
                <div><dt>{t.year}</dt><dd>{s.level}</dd></div>
                <div><dt>{t.languages}</dt><dd>{s.languages}</dd></div>
              </dl>
            </div>
            <div className="about-text">
              {paragraphs.map(p => <p key={p}>{p}</p>)}
            </div>
          </div>

          {content.now.length > 0 && (
            <section className="today" aria-labelledby="now">
              <h2 id="now">{t.now}</h2>
              <p>{s.nowUpdated}</p>
              <dl>{content.now.map(note => <div key={note.id}><dt>{note.title}</dt><dd>{note.text}</dd></div>)}</dl>
            </section>
          )}

          <h2 id="experience">{t.experience}</h2>
          <Experience jobs={content.experience} />
        </section>

        {content.lessons.length > 0 && (
          <section className="lessons" id="lessons">
            <div className="head">
              <h2>{t.lessons}</h2>
              <p>{t.lessonsNote}</p>
            </div>
            <ul>
              {content.lessons.map(lesson => (
                <li key={lesson.id}>
                  <h3>{lesson.subject}</h3>
                  <p>{lesson.question}</p>
                  <details>
                    <summary>{t.solution}</summary>
                    <ol>{lesson.steps.map(step => <li key={step}>{step}</li>)}</ol>
                    <strong>{lesson.answer}</strong>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        )}

        {content.books.length > 0 && (
          <section className="books" id="writing">
            <div className="head">
              <h2>{t.books}</h2>
              <p>{t.booksNote}</p>
            </div>
            <ul>
              {content.books.map(book => (
                <li key={book.id}>
                  {book.cover && <img src={imageSrc(book.cover)} alt={`${t.coverOf} ${book.title}`} loading="lazy" />}
                  <div>
                    <h3>{book.title}</h3>
                    <p>{book.text}</p>
                    {safeUrl(book.url) && <a className="button" href={book.url} target="_blank" rel="noopener" aria-label={`${t.readBook}, ${book.title}`}>{t.readBook}</a>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {content.articles.length > 0 && (
          <section className="articles" id="articles">
            <h2>{t.articles}</h2>
            <Articles items={content.articles} />
          </section>
        )}

        <section className="certificates" id="certificates">
          <div className="head">
            <h2>{t.certificates}</h2>
            <p>{t.certificatesNote}</p>
          </div>
          <Certificates items={content.certifications} />
        </section>
      </main>

      <footer id="contact">
        <div className="foot">
          <div>
            <h2>{t.contact}</h2>
            <ul className="apps">
              {apps.map(([app, label, url]) => (
                <li key={app}>
                  <a href={url} {...(app === 'email' ? {} : { target: '_blank', rel: 'noopener' })}><span><AppIcon app={app} /></span>{label}</a>
                </li>
              ))}
            </ul>
            <ul className="direct">
              {s.contactEmail && <li><a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a> <CopyButton text={s.contactEmail} /></li>}
              {phones.map(phone => <li key={phone}><a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a></li>)}
            </ul>
          </div>
          {(whatsapp || s.contactEmail) && <ContactForm whatsapp={whatsapp} email={s.contactEmail} />}
        </div>
        <p className="fine">
          <span>© {new Date().getFullYear()} {s.fullName}, Yaoundé</span>
          <a href="#top">{t.top}</a>
        </p>
      </footer>
      <CvDialog dialog={cv} name={s.fullName} />
    </>
  );
}
