import { useEffect, useState } from 'react';
import { Certificates } from './components/Certificates';
import { PalmShadow } from './components/PalmShadow';
import { PharmacySign } from './components/PharmacySign';
import { ProjectPack } from './components/ProjectPack';
import { RecordTransfer } from './components/RecordTransfer';
import { imageSrc, loadContent, safeUrl } from './store';

const NAV = [
  ['synapsecare', 'SynapseCare'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['writing', 'Book'],
  ['certificates', 'Certificates'],
];
const list = (text: string): string[] => text.split(',').map(part => part.trim()).filter(Boolean);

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
  const s = content.settings;
  const paragraphs = [s.aboutParagraph1, s.aboutParagraph2, s.aboutParagraph3, s.aboutParagraph4].filter(p => p.trim());
  const contact = s.contactEmail ? `mailto:${s.contactEmail}` : safeUrl(s.linkedinUrl);
  const links = [['GitHub', s.githubUrl], ['LinkedIn', s.linkedinUrl], ['Internet Archive', s.bookUrl]].filter(([, url]) => safeUrl(url));
  const stats = [
    [s.statRank, 'in my class, Level 1'],
    [s.statRepos, 'public repositories'],
    [s.statLanguages, 'languages spoken'],
  ].filter(([value]) => value);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="brand" href="#top">{s.shortName}</a>
        <nav id="menu" className={menu ? 'open' : ''} aria-label="Main">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <ThemeToggle />
        <a className="button" href="#contact">Get in touch</a>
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
                <a className="button" href="#synapsecare">See my work</a>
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

        <section className="case" id="synapsecare">
          <div className="case-top">
            <div>
              <h2>{s.featuredTitle}</h2>
              <p>{s.featuredStory}</p>
              <p>{s.featuredSummary}</p>
            </div>
            <p className="grade"><strong>{s.featuredGrade}</strong> {s.featuredGradeLabel}</p>
          </div>
          <RecordTransfer />
          <div className="case-facts">
            <div>
              <h3>What SynapseCare does</h3>
              <ul>{list(s.featuredFeatures).map(item => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h3>Built with</h3>
              <p>{list(s.featuredStack).join(', ')}</p>
            </div>
          </div>
          <div className="next">
            <div>
              <h3>{s.nextTitle}</h3>
              <p>{s.nextSummary}</p>
            </div>
            <figure>
              <svg viewBox="0 0 420 170" role="img" aria-label="Example chart of blood pressure readings settling into the normal range over six months">
                <rect className="n-range" x="0" y="92" width="420" height="44" />
                <path className="n-line" d="M10 34L78 48L146 40L214 74L282 88L350 104L410 110" />
                {[[10, 34], [78, 48], [146, 40], [214, 74], [282, 88], [350, 104], [410, 110]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" />)}
                <text x="10" y="127">Target range</text>
              </svg>
              <figcaption>Blood pressure over six months, example data</figcaption>
            </figure>
          </div>
        </section>

        <section className="projects" id="projects">
          <div className="head">
            <h2>What I've built</h2>
            <p>Each one started with a specific problem. The code is on GitHub.</p>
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
            <h2>From pharmacy to software</h2>
            <div className="about-text">
              {paragraphs.map(p => <p key={p}>{p}</p>)}
              <dl>
                <div><dt>Based in</dt><dd>{s.location}</dd></div>
                <div><dt>School</dt><dd>{s.school}</dd></div>
                <div><dt>Year</dt><dd>{s.level}</dd></div>
                <div><dt>Languages</dt><dd>{s.languages}</dd></div>
              </dl>
            </div>
          </div>
          <ul className="stats">{stats.map(([value, label]) => <li key={label}><strong>{value}</strong> {label}</li>)}</ul>

          <h2 id="experience">Where I show up</h2>
          <ol className="jobs">
            {content.experience.map(job => (
              <li key={job.id}>
                <span>{job.dateLabel}</span>
                <div><h3>{job.roleTitle}</h3><p>{job.organization}</p></div>
                <p>{job.description}{job.tags.length > 0 && <small>{job.tags.join(', ')}</small>}</p>
              </li>
            ))}
          </ol>
        </section>

        {(s.bookTitle || s.brandText) && (
          <section className="also" id="writing">
            {s.bookTitle && (
              <div className="book">
                {s.bookCover && <img src={imageSrc(s.bookCover)} alt={`Cover of ${s.bookTitle}`} loading="lazy" />}
                <div>
                  <h2>{s.bookTitle}</h2>
                  <p>{s.bookText}</p>
                  {safeUrl(s.bookUrl) && <a className="button" href={s.bookUrl} target="_blank" rel="noopener">Read it on the Internet Archive</a>}
                </div>
              </div>
            )}
            {s.brandText && (
              <div className="brand-card">
                {s.brandImage && <img src={imageSrc(s.brandImage)} alt="Medsoft logo" loading="lazy" />}
                <p>{s.brandText}</p>
              </div>
            )}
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
            {contact && (
              <a className="button" href={contact} {...(s.contactEmail ? {} : { target: '_blank', rel: 'noopener' })}>
                {s.contactEmail || 'Message me on LinkedIn'}
              </a>
            )}
          </div>
          <ul>{links.map(([label, url]) => <li key={label}><a href={url} target="_blank" rel="noopener">{label}</a></li>)}</ul>
        </div>
        <p className="fine">
          <span>© {new Date().getFullYear()} {s.fullName}, Yaoundé</span>
          <a href="/admin/">Admin</a>
        </p>
      </footer>
    </>
  );
}
