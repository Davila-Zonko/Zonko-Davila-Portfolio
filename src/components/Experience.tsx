import type { Experience as Job } from '../types';

const CROSS = 'M34 4H66V34H96V66H66V96H34V66H4V34H34Z';
const isCurrent = (job: Job) => /\b(present|current|now|depuis)\b/i.test(job.dateLabel);

/** Current roles as cards with a lit cross, then earlier ones along a timeline. */
export function Experience({ jobs }: { jobs: Job[] }) {
  const current = jobs.filter(isCurrent);
  const past = jobs.filter(job => !isCurrent(job));
  const details = (job: Job) => (
    <>
      <p>{job.description}</p>
      {job.tags.length > 0 && <small>{job.tags.join(', ')}</small>}
    </>
  );
  return (
    <>
      {current.length > 0 && (
        <ul className="now">
          {current.map(job => (
            <li key={job.id}>
              <div className="now-top">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path className="lit-case" d={CROSS} />
                  <path className="lit-dim" d="M12 50H34L43 26L56 74L65 50H88" />
                  <path className="lit" pathLength="100" d="M12 50H34L43 26L56 74L65 50H88" />
                </svg>
                <span>{job.dateLabel}</span>
              </div>
              <h3>{job.roleTitle}</h3>
              <strong>{job.organization}</strong>
              {details(job)}
            </li>
          ))}
        </ul>
      )}
      {past.length > 0 && (
        <ol className="past">
          {past.map(job => (
            <li key={job.id}>
              <svg viewBox="0 0 100 100" aria-hidden="true"><path d={CROSS} /></svg>
              <span>{job.dateLabel}</span>
              <h3>{job.roleTitle}</h3>
              <strong>{job.organization}</strong>
              {details(job)}
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
