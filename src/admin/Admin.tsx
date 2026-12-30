import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { clearDraft, imageSrc, loadContent, newId, parseBackup, publishedContent, saveDraft } from '../store';
import type { Content, Settings } from '../types';
import { isLoggedIn, logIn, logOut } from './auth';
import { COLLECTIONS, SETTINGS_PANELS, type CollectionSpec, type Field } from './fields';

type Value = string | string[];
type Item = { id: string } & Record<string, Value>;
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

const readImage = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('Please choose an image file.'));
    if (file.size > MAX_IMAGE_BYTES) return reject(new Error('That image is over 2 MB. Please choose a smaller one.'));
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.readAsDataURL(file);
  });

function download(name: string, content: Content) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(content, null, 2) + '\n'], { type: 'application/json' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function FieldInput({ field, scope, value, onChange, onError }: { field: Field; scope: string; value: Value; onChange: (value: Value) => void; onError: (message: string) => void }) {
  const id = `${scope}-${field.key}`;
  // Lists keep the raw text while typing, so a trailing comma or new line is not swallowed.
  const lines = field.kind === 'lines';
  const [raw, setRaw] = useState(() => (Array.isArray(value) ? value.join(lines ? '\n' : ', ') : ''));

  if (field.kind === 'image') {
    const pick = async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;
      try { onChange(await readImage(file)); } catch (error) { onError((error as Error).message); }
    };
    return (
      <div className="field">
        <label htmlFor={id}>{field.label}</label>
        <div className="picture">
          {value && <img src={imageSrc(String(value))} alt="" />}
          <input id={id} type="file" accept="image/*" onChange={pick} />
          {value && <button type="button" onClick={() => onChange('')}>Remove</button>}
        </div>
      </div>
    );
  }
  if (field.kind === 'tags' || lines) {
    return (
      <div className="field">
        <label htmlFor={id}>{field.label}</label>
        <textarea id={id} rows={lines ? 10 : 2} value={raw} onChange={event => {
          setRaw(event.target.value);
          onChange(event.target.value.split(lines ? '\n' : ',').map(part => part.trim()).filter(Boolean));
        }} />
      </div>
    );
  }
  const props = { id, required: field.required, value: String(value ?? ''), onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value) };
  return (
    <div className="field">
      <label htmlFor={id}>{field.label}</label>
      {field.kind === 'long' ? <textarea rows={4} {...props} /> : <input type={field.kind ?? 'text'} {...props} />}
    </div>
  );
}

function SettingsForm({ settings, onSave, onError }: { settings: Settings; onSave: (settings: Settings) => void; onError: (message: string) => void }) {
  const [form, setForm] = useState(settings);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSave(form);
  };
  return (
    <form onSubmit={submit}>
      {SETTINGS_PANELS.map(panel => (
        <fieldset key={panel.title}>
          <legend>{panel.title}</legend>
          {panel.fields.map(field => (
            <FieldInput key={field.key} scope="settings" field={field} value={form[field.key]} onError={onError}
              onChange={value => setForm(current => ({ ...current, [field.key]: value }))} />
          ))}
        </fieldset>
      ))}
      <div className="save"><button className="primary">Save changes</button></div>
    </form>
  );
}

function ItemForm({ spec, item, onSave, onCancel, onError }: { spec: CollectionSpec; item: Item; onSave: (item: Item) => void; onCancel: () => void; onError: (message: string) => void }) {
  const [form, setForm] = useState(item);
  return (
    <form onSubmit={event => { event.preventDefault(); onSave(form); }}>
      <fieldset>
        {spec.fields.map(field => (
          <FieldInput key={field.key} scope={item.id} field={field} value={form[field.key]} onError={onError}
            onChange={value => setForm(current => ({ ...current, [field.key]: value }))} />
        ))}
        <div className="row">
          <button className="primary">Save {spec.singular}</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </fieldset>
    </form>
  );
}

function Collection({ spec, items, onChange, onError }: { spec: CollectionSpec; items: Item[]; onChange: (items: Item[], message: string) => void; onError: (message: string) => void }) {
  const [editing, setEditing] = useState<string | null>(null);
  const blank = (): Item => Object.assign(
    { id: newId(spec.prefix) },
    Object.fromEntries(spec.fields.map(field => [field.key, field.kind === 'tags' || field.kind === 'lines' ? [] : ''])),
  ) as Item;
  const [fresh, setFresh] = useState<Item | null>(null);
  const move = (index: number, by: number) => {
    const next = [...items];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    onChange(next, 'Order updated.');
  };
  const name = (item: Item) => String(item[spec.fields[0].key]);

  return (
    <>
      {fresh
        ? <ItemForm key={fresh.id} spec={spec} item={fresh} onError={onError} onCancel={() => setFresh(null)} onSave={item => { onChange([...items, item], 'Added.'); setFresh(null); }} />
        : <button type="button" className="primary" onClick={() => setFresh(blank())}>Add {spec.singular}</button>}
      {items.length === 0 && <p>Nothing here yet.</p>}
      <ul className="items">
        {items.map((item, index) => (
          <li key={item.id}>
            {editing === item.id ? (
              <ItemForm spec={spec} item={item} onError={onError} onCancel={() => setEditing(null)}
                onSave={saved => { onChange(items.map(other => (other.id === saved.id ? saved : other)), 'Saved.'); setEditing(null); }} />
            ) : (
              <div className="item">
                <div><strong>{name(item)}</strong><span>{[item[spec.detail]].flat().join(', ')}</span></div>
                <button type="button" aria-label={`Move ${name(item)} up`} disabled={index === 0} onClick={() => move(index, -1)}>Up</button>
                <button type="button" aria-label={`Move ${name(item)} down`} disabled={index === items.length - 1} onClick={() => move(index, 1)}>Down</button>
                <button type="button" onClick={() => setEditing(item.id)}>Edit</button>
                <button type="button" className="danger" onClick={() => confirm(`Delete ${name(item)}?`) && onChange(items.filter(other => other.id !== item.id), 'Deleted.')}>Delete</button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [wrong, setWrong] = useState(false);
  const password = useRef<HTMLInputElement>(null);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (await logIn(password.current!.value)) onSuccess();
    else setWrong(true);
  };
  return (
    <main className="login">
      <form onSubmit={submit}>
        <h1>Portfolio admin</h1>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" ref={password} type="password" autoComplete="current-password" required autoFocus />
        </div>
        {wrong && <p role="alert">That password is not right.</p>}
        <button className="primary">Log in</button>
      </form>
    </main>
  );
}

export function Admin() {
  const [allowed, setAllowed] = useState(isLoggedIn);
  const [content, setContent] = useState(loadContent);
  const [tab, setTab] = useState('settings');
  const [notice, setNotice] = useState('');
  // Counts imports and resets, so open forms start again from the new content.
  const [revision, setRevision] = useState(0);
  if (!allowed) return <Login onSuccess={() => setAllowed(true)} />;

  const save = (next: Content, message: string) => {
    try {
      saveDraft(next);
      setContent(next);
      setNotice(message);
    } catch {
      setNotice('Not saved: this browser is out of storage. Try smaller images.');
    }
  };
  const publish = () => {
    const next = { ...content, version: Math.max(content.version, publishedContent.version) + 1 };
    save(next, 'content.json downloaded. Put it in src/ and push to publish.');
    download('content.json', next);
  };
  const importFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      save(parseBackup(await file.text()), 'Backup restored.');
      setRevision(count => count + 1);
    } catch (error) {
      setNotice((error as Error).message);
    }
  };
  const reset = () => {
    if (!confirm('Discard every edit in this browser and go back to the published content?')) return;
    clearDraft();
    setContent(loadContent());
    setRevision(count => count + 1);
    setNotice('Back to the published content.');
  };

  const tabs = [['settings', 'Site and about'], ...COLLECTIONS.map(spec => [spec.key, spec.title]), ['publish', 'Publish and backup']];
  const spec = COLLECTIONS.find(entry => entry.key === tab);
  return (
    <div className="shell">
      <aside>
        <strong>Portfolio admin</strong>
        <nav aria-label="Sections">
          {tabs.map(([key, label]) => (
            <button key={key} type="button" aria-current={tab === key ? 'page' : undefined} onClick={() => { setTab(key); setNotice(''); }}>{label}</button>
          ))}
        </nav>
        <a href="/" target="_blank">View site</a>
        <button type="button" onClick={() => { logOut(); setAllowed(false); }}>Log out</button>
      </aside>
      <main key={`${tab}-${revision}`}>
        <h1>{tabs.find(([key]) => key === tab)![1]}</h1>
        {tab === 'settings' && <SettingsForm settings={content.settings} onError={setNotice} onSave={settings => save({ ...content, settings }, 'Saved in this browser.')} />}
        {spec && (
          <Collection spec={spec} items={content[spec.key] as unknown as Item[]} onError={setNotice}
            onChange={(items, message) => save({ ...content, [spec.key]: items } as Content, message)} />
        )}
        {tab === 'publish' && (
          <>
            <section>
              <h2>Publish your edits</h2>
              <p>Edits are saved only in this browser until you publish them. Download <code>content.json</code>, replace <code>src/content.json</code> in the project with it, then push to GitHub.</p>
              <p>The French page keeps its own text in <code>src/content.fr.json</code>. New entries appear there in English until they are translated.</p>
              <button type="button" className="primary" onClick={publish}>Download content.json</button>
            </section>
            <section>
              <h2>Backup</h2>
              <p>Save a copy, or restore one. Backups from the old site work too.</p>
              <div className="row">
                <button type="button" onClick={() => download('portfolio-backup.json', content)}>Download backup</button>
                <label className="file">Restore a backup<input type="file" accept="application/json,.json" onChange={importFile} /></label>
              </div>
            </section>
            <section>
              <h2>Start again</h2>
              <p>Discard the edits in this browser and return to the published content.</p>
              <button type="button" className="danger" onClick={reset}>Discard my edits</button>
            </section>
          </>
        )}
      </main>
      <p className="notice" role="status">{notice}</p>
    </div>
  );
}
