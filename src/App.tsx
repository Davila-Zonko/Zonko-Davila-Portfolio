import { Fragment, useEffect, useRef, useState } from 'react';
import { AppIcon, type App as AppName } from './components/AppIcon';
import { Certificates } from './components/Certificates';
import { ContactForm } from './components/ContactForm';
import { CvDialog } from './components/CvDialog';
import { Experience } from './components/Experience';
import { PalmShadow } from './components/PalmShadow';
import { PharmacySign } from './components/PharmacySign';
import { ProjectPack } from './components/ProjectPack';
import { imageSrc, loadContent, safeUrl } from './store';

const NAV = [
  ['top', 'Home'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['contact', 'Contact me'],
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
  const [label, setLabel] = useState('Copy email');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setLabel('Copied');
    } catch {
      setLabel('Could not copy');
    }
    setTimeout(() => setLabel('Copy email'), 2000);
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
    <button type="button" className="theme" onClick={toggle} aria-label={dark ? 'Switch to day' : 'Switch to night'}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {dark
          ? <><circle cx="12" cy="12" r="4.500" /><path d="M12 2V4.500M12 19.500V22M2 12H4.500M19.500 12H22M5 5L6.700 6.700M17.300 17.300L19 19M5 19L6.700 17.300M17.300 6.700L19 5" /></>
          : <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4A8.500 8.500 0 1 0 20 14.500Z" />}
      </svg>
    </button>
  );
}

export function App() {
  const [content] = useState(loadContent);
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
    ['archive', 'Internet Archive', safeUrl(s.bookUrl)],
  ] as [AppName, string, string | undefined][]).filter(([, , url]) => url);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="brand" href="#top">{s.shortName}</a>
        <nav id="menu" className={menu ? 'open' : ''} aria-label="Main">
          {NAV.map(([id, label]) => (
            <Fragment key={id}>
              {id === 'contact' && <button type="button" onClick={openCv}>CV</button>}
              <a href={`#${id}`} aria-current={current === id || undefined} onClick={() => setMenu(false)}>{label}</a>
            </Fragment>
          ))}
        </nav>
        <ThemeToggle />
        <button type="button" className="menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <PalmShadow />
          <div className="hero-in">
            <div className="hero-text">
              <h1>{s.heroHeading}</h1>
              <p>{s.heroSubtitle}</p>
              <div className="actions">
                <a className="button" href="#projects">See my work</a>
                <span>{s.availability}</span>
              </div>
            </div>
            <div className="hero-show">
              {s.heroPhoto && <img className="portrait" src={imageSrc(s.heroPhoto)} alt={`Portrait of ${s.fullName}`} width="718" height="1080" />}
              <PharmacySign />
            </div>
          </div>
          <dl className="roles">
            <div><dt>Student</dt><dd>{s.roleStudent}</dd></div>
            <div><dt>Teacher</dt><dd>{s.roleTeacher}</dd></div>
            <div><dt>IT engineer</dt><dd>{s.roleEngineer}</dd></div>
          </dl>
        </section>

        <section className="projects" id="projects">
          <div className="head">
            <h2>What I've built</h2>
            <p>Each one started with a specific problem.</p>
          </div>
          <ul className="packs">{content.projects.map((project, i) => <ProjectPack key={project.id} project={project} index={i} />)}</ul>
          {safeUrl(s.githubUrl) && <a className="more" href={`${s.githubUrl}?tab=repositories`} target="_blank" rel="noopener">See all {s.statRepos} repositories on GitHub</a>}
        </section>

        <section className="skills" id="skills">
          <div className="head">
            <h2>What I work with</h2>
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
              <h2>From medicine to software</h2>
              <dl>
                <div><dt>Based in</dt><dd>{s.location}</dd></div>
                <div><dt>School</dt><dd>{s.school}</dd></div>
                <div><dt>Year</dt><dd>{s.level}</dd></div>
                <div><dt>Languages</dt><dd>{s.languages}</dd></div>
              </dl>
            </div>
            <div className="about-text">
              {paragraphs.map(p => <p key={p}>{p}</p>)}
            </div>
          </div>

          <h2 id="experience">Where I show up</h2>
          <Experience jobs={content.experience} />
        </section>

        {s.bookTitle && (
          <section className="book" id="writing">
            {s.bookCover && <img src={imageSrc(s.bookCover)} alt={`Cover of ${s.bookTitle}`} loading="lazy" />}
            <div>
              <h2>{s.bookTitle}</h2>
              <p>{s.bookText}</p>
              {safeUrl(s.bookUrl) && <a className="button" href={s.bookUrl} target="_blank" rel="noopener">Read it on the Internet Archive</a>}
            </div>
          </section>
        )}

        <section className="certificates" id="certificates">
          <div className="head">
            <h2>Certificates</h2>
            <p>Select one to read it.</p>
          </div>
          <Certificates items={content.certifications} />
        </section>
      </main>

      <footer id="contact">
        <div className="foot">
          <div>
            <h2>Have a project, a class or an internship in mind?</h2>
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
          <a href="#top">Back to top</a>
        </p>
      </footer>
      <CvDialog dialog={cv} name={s.fullName} />
    </>
  );
}
