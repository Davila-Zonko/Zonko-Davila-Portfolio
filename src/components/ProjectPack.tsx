import { useRef, type ReactNode } from 'react';
import type { Project } from '../types';
import { imageSrc, safeUrl } from '../store';
import { t } from '../i18n';

interface Design {
  look: string;
  art: ReactNode;
}

/** Artwork for each medicine box, drawn on a 200 x 120 field. */
const DESIGNS: Record<string, Design> = {
  synapsecare: {
    look: 'mint',
    art: (
      <>
        <path className="a2" d="M0 98H200V120H0Z" />
        <path className="a1" d="M20 48H76V98H20ZM124 48H180V98H124Z" />
        <path className="a5" d="M43 58H53V68H63V78H53V88H43V78H33V68H43ZM147 58H157V68H167V78H157V88H147V78H137V68H147Z" />
        <path className="a4" d="M48 36C68 14 132 14 152 36M152 36L137 34M152 36L149 21" />
      </>
    ),
  },
  homeotrace: {
    look: 'slate',
    art: (
      <>
        <path className="a2" d="M0 66H200V104H0Z" />
        <path className="a4" d="M14 26L48 40L82 30L116 62L150 74L186 82" />
        <path className="a1" d="M14 17A9 9 0 1 0 14 35A9 9 0 1 0 14 17ZM48 31A9 9 0 1 0 48 49A9 9 0 1 0 48 31ZM82 21A9 9 0 1 0 82 39A9 9 0 1 0 82 21ZM116 53A9 9 0 1 0 116 71A9 9 0 1 0 116 53ZM150 65A9 9 0 1 0 150 83A9 9 0 1 0 150 65ZM186 73A9 9 0 1 0 186 91A9 9 0 1 0 186 73Z" />
      </>
    ),
  },
  odontology: {
    look: 'silver',
    art: (
      <>
        <circle className="a2" cx="142" cy="64" r="74" />
        <path className="a1" d="M100 26C78 8 48 20 50 50C51 70 60 76 63 98C65 114 78 114 82 98C85 84 90 74 100 74C110 74 115 84 118 98C122 114 135 114 137 98C140 76 149 70 150 50C152 20 122 8 100 26Z" />
        <path className="a3" d="M64 46C64 36 72 31 80 33" />
      </>
    ),
  },
  hospital: {
    look: 'steel',
    art: (
      <>
        <path className="a2" d="M0 72H200V120H0Z" />
        <path className="a1" d="M78 0H122V38H160V82H122V120H78V82H40V38H78Z" />
        <path className="a4" d="M40 60H78L90 34L108 88L120 60H160" />
      </>
    ),
  },
  waste: {
    look: 'green',
    art: (
      <>
        <path className="a2" d="M0 120C20 60 80 50 200 66V120Z" />
        <path className="a1" d="M100 104C52 96 46 44 104 14C156 38 152 96 100 104Z" />
        <path className="a4" d="M102 112C100 84 101 62 104 38M101 82L82 64M102 64L120 48" />
      </>
    ),
  },
  syncora: {
    look: 'sage',
    art: (
      <>
        <circle className="a2" cx="70" cy="60" r="48" />
        <circle className="a1" cx="130" cy="60" r="48" />
        <path className="a5" d="M100 22.500A48 48 0 0 1 100 97.500A48 48 0 0 1 100 22.500Z" />
      </>
    ),
  },
  docketflow: {
    look: 'pearl',
    art: (
      <>
        <path className="a2" d="M28 40L108 18L132 104L52 126Z" />
        <path className="a5" d="M58 22H140V120H58Z" />
        <path className="a1" d="M84 10H146L170 34V120H84Z" />
        <path className="a4" d="M102 56H150M102 74H150M102 92H132" />
      </>
    ),
  },
  marketi: {
    look: 'charcoal',
    art: (
      <>
        <path className="a1" d="M24 22H86L118 60L86 98H24Z" />
        <path className="a2" d="M176 22H114L82 60L114 98H176Z" />
        <path className="a5" d="M100 38.600L118 60L100 81.400L82 60Z" />
        <circle className="a6" cx="42" cy="60" r="7" />
        <circle className="a6" cx="158" cy="60" r="7" />
      </>
    ),
  },
};
const LOOKS = ['silver', 'steel', 'green', 'sage', 'pearl', 'charcoal'];
const capsule = (
  <g transform="rotate(-28 100 60)">
    <path className="a1" d="M100 30H60A30 30 0 0 0 60 90H100Z" />
    <path className="a2" d="M100 30H140A30 30 0 0 1 140 90H100Z" />
  </g>
);

function designFor(project: Project, index: number): Design {
  const title = project.title.toLowerCase();
  const key = Object.keys(DESIGNS).find(name => title.includes(name));
  return key ? DESIGNS[key] : { look: LOOKS[index % LOOKS.length], art: capsule };
}

export function ProjectPack({ project, index }: { project: Project; index: number }) {
  const { look, art } = designFor(project, index);
  const url = safeUrl(project.githubUrl);
  const dialog = useRef<HTMLDialogElement>(null);
  const screens = project.screens ?? [];
  const open = () => {
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  };
  const box = (
    <div className={`pack ${look}`}>
      <div className="pack-top" />
      <div className="pack-side" />
      <div className="pack-front">
        {project.image
          ? <img src={imageSrc(project.image)} alt="" loading="lazy" />
          : <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{art}</svg>}
        <h3>{project.title}</h3>
        <p>{project.tags.join(', ')}</p>
      </div>
    </div>
  );
  if (screens.length > 0) {
    const story = [[t.problem, project.problem], [t.part, project.part], [t.result, project.result]].filter(([, text]) => text);
    return (
      <li className="has-screens">
        {box}
        <span className="pack-text">{project.description}</span>
        <button type="button" className="see" onClick={open}>{t.seeProject}</button>
        {url && <a className="code" href={url} target="_blank" rel="noopener">{t.viewCode}</a>}
        <dialog ref={dialog} className="screens" aria-label={project.title} onClick={e => e.target === dialog.current && dialog.current.close()}>
          <header>
            <h3>{project.title}</h3>
            <button type="button" onClick={() => dialog.current?.close()}>{t.close}</button>
          </header>
          {story.length > 0 && <dl>{story.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>}
          {screens.map(screen => (
            <figure key={screen.image}>
              <img src={imageSrc(screen.image)} alt={screen.caption} loading="lazy" />
              <figcaption>{screen.caption}</figcaption>
            </figure>
          ))}
        </dialog>
      </li>
    );
  }
  return (
    <li>
      {url ? <a href={url} target="_blank" rel="noopener">{box}<span className="pack-text">{project.description} <b>{t.viewCode}</b></span></a>
        : <>{box}<span className="pack-text">{project.description}</span></>}
    </li>
  );
}
