// ============================================================
// Login gate
// ============================================================
const loginShell = document.getElementById('loginShell');
const dashboardShell = document.getElementById('dashboardShell');

function showDashboard() {
  loginShell.style.display = 'none';
  dashboardShell.style.display = 'flex';
  renderOverview();
  renderSettingsForm();
  renderExperienceTable();
  renderSkillGroups();
  renderProjectsTable();
  renderCertsTable();
}

if (AdminAuth.isLoggedIn()) {
  showDashboard();
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const password = document.getElementById('password').value;
  const errorBox = document.getElementById('loginError');
  const ok = await AdminAuth.attemptLogin(password);
  if (ok) {
    errorBox.style.display = 'none';
    showDashboard();
  } else {
    errorBox.textContent = 'Incorrect password.';
    errorBox.style.display = 'block';
  }
});

document.getElementById('logoutBtn').addEventListener('click', (e) => {
  e.preventDefault();
  AdminAuth.logout();
  location.reload();
});

// ============================================================
// Tabs
// ============================================================
document.querySelectorAll('.tab-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const tab = link.getAttribute('data-tab');
    document.querySelectorAll('.tab-pane').forEach(p => p.style.display = 'none');
    document.getElementById('tab-' + tab).style.display = 'block';
    document.querySelectorAll('.tab-link[data-tab]').forEach(l => l.classList.remove('active'));
    document.querySelectorAll(`.tab-link[data-tab="${tab}"]`).forEach(l => l.classList.add('active'));
    window.scrollTo(0, 0);
  });
});

// ============================================================
// Flash messages
// ============================================================
function flash(type, message) {
  const area = document.getElementById('flashArea');
  area.innerHTML = `<div class="alert alert-${type}">${escapeHtml(message)}</div>`;
  setTimeout(() => { area.innerHTML = ''; }, 3500);
}

// ============================================================
// Overview
// ============================================================
function renderOverview() {
  const d = PortfolioStore.get();
  document.getElementById('overviewStats').innerHTML = `
    <div class="stat-card"><div class="num">${d.experience.length}</div><div class="label">Experience entries</div></div>
    <div class="stat-card"><div class="num">${d.projects.length}</div><div class="label">Projects</div></div>
    <div class="stat-card"><div class="num">${d.certifications.length}</div><div class="label">Certifications</div></div>
    <div class="stat-card"><div class="num">${d.skillGroups.reduce((n, g) => n + g.items.length, 0)}</div><div class="label">Skill items</div></div>
  `;
}

// ============================================================
// Settings form
// ============================================================
function renderSettingsForm() {
  const s = PortfolioStore.get().settings;
  document.querySelectorAll('#settingsForm [data-field]').forEach(el => {
    el.value = s[el.getAttribute('data-field')] || '';
  });
  const preview = document.getElementById('heroPhotoPreview');
  if (s.heroPhoto) { preview.src = s.heroPhoto; preview.style.display = 'block'; }
  else { preview.style.display = 'none'; }
}

document.getElementById('settingsForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const patch = {};
  document.querySelectorAll('#settingsForm [data-field]').forEach(el => {
    patch[el.getAttribute('data-field')] = el.value.trim();
  });

  const fileInput = document.getElementById('heroPhotoInput');
  if (fileInput.files && fileInput.files[0]) {
    try {
      patch.heroPhoto = await fileToDataUrl(fileInput.files[0]);
    } catch (err) {
      flash('error', err.message);
      return;
    }
  }

  PortfolioStore.updateSettings(patch);
  flash('success', 'Site settings updated.');
  renderSettingsForm();
  renderOverview();
});

// ============================================================
// Image helper
// ============================================================
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_IMAGE_BYTES) {
      reject(new Error('Image is too large — max 2MB.'));
      return;
    }
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.readAsDataURL(file);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str == null ? '' : String(str);
  return div.innerHTML;
}

// ============================================================
// Modal helper
// ============================================================
const modalOverlay = document.getElementById('modalOverlay');
const modalCard = document.getElementById('modalCard');
function openModal(html) {
  modalCard.innerHTML = html;
  modalOverlay.style.display = 'flex';
}
function closeModal() {
  modalOverlay.style.display = 'none';
  modalCard.innerHTML = '';
}
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

// ============================================================
// EXPERIENCE
// ============================================================
function renderExperienceTable() {
  const rows = PortfolioStore.get().experience;
  const body = document.getElementById('experienceTableBody');
  document.getElementById('experienceEmpty').style.display = rows.length ? 'none' : 'block';
  body.innerHTML = rows.map((exp, i) => `
    <tr>
      <td class="mono" style="white-space:nowrap;">
        <button class="btn btn-ghost btn-sm" data-reorder="up" data-id="${exp.id}" ${i === 0 ? 'disabled' : ''}>↑</button>
        <button class="btn btn-ghost btn-sm" data-reorder="down" data-id="${exp.id}" ${i === rows.length - 1 ? 'disabled' : ''}>↓</button>
      </td>
      <td><strong>${escapeHtml(exp.roleTitle)}</strong>${exp.badge ? ` <span class="badge">${escapeHtml(exp.badge)}</span>` : ''}</td>
      <td>${escapeHtml(exp.organization || '')}</td>
      <td class="mono">${escapeHtml(exp.dateLabel || '')}</td>
      <td class="actions">
        <button class="btn btn-ghost btn-sm" data-edit-exp="${exp.id}">Edit</button>
        <button class="btn btn-danger btn-sm" data-delete-exp="${exp.id}">Delete</button>
      </td>
    </tr>
  `).join('');

  body.querySelectorAll('[data-edit-exp]').forEach(btn => btn.addEventListener('click', () => openExperienceModal(btn.getAttribute('data-edit-exp'))));
  body.querySelectorAll('[data-delete-exp]').forEach(btn => btn.addEventListener('click', () => {
    if (confirm('Delete this experience entry?')) {
      PortfolioStore.deleteItem('experience', btn.getAttribute('data-delete-exp'));
      renderExperienceTable(); renderOverview(); flash('success', 'Experience entry deleted.');
    }
  }));
  body.querySelectorAll('[data-reorder]').forEach(btn => btn.addEventListener('click', () => {
    PortfolioStore.reorderItem('experience', btn.getAttribute('data-id'), btn.getAttribute('data-reorder'));
    renderExperienceTable();
  }));
}

document.getElementById('addExperienceBtn').addEventListener('click', () => openExperienceModal(null));

function openExperienceModal(id) {
  const rows = PortfolioStore.get().experience;
  const exp = id ? rows.find(x => x.id === id) : null;
  openModal(`
    <h2>${exp ? 'Edit' : 'Add'} experience entry</h2>
    <form id="expForm">
      <div class="form-grid">
        <div class="field"><label>Role title *</label><input type="text" id="f_roleTitle" value="${escapeHtml(exp ? exp.roleTitle : '')}" required></div>
        <div class="field"><label>Organization</label><input type="text" id="f_organization" value="${escapeHtml(exp ? exp.organization : '')}"></div>
      </div>
      <div class="form-grid">
        <div class="field"><label>Date label</label><input type="text" id="f_dateLabel" placeholder="e.g. Ongoing" value="${escapeHtml(exp ? exp.dateLabel : '')}"></div>
        <div class="field"><label>Badge (optional)</label><input type="text" id="f_badge" placeholder="e.g. Current" value="${escapeHtml(exp ? exp.badge : '')}"></div>
      </div>
      <div class="field"><label>Description</label><textarea id="f_description" rows="4">${escapeHtml(exp ? exp.description : '')}</textarea></div>
      <div class="field"><label>Tags (comma-separated)</label><input type="text" id="f_tags" value="${exp && exp.tags ? escapeHtml(exp.tags.join(', ')) : ''}"></div>
      <button type="submit" class="btn btn-amber">${exp ? 'Save changes' : 'Add entry'}</button>
      <button type="button" class="btn btn-ghost" id="modalCancel">Cancel</button>
    </form>
  `);
  document.getElementById('modalCancel').addEventListener('click', closeModal);
  document.getElementById('expForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const roleTitle = document.getElementById('f_roleTitle').value.trim();
    if (!roleTitle) { flash('error', 'Role title is required.'); return; }
    const payload = {
      roleTitle,
      organization: document.getElementById('f_organization').value.trim(),
      dateLabel: document.getElementById('f_dateLabel').value.trim(),
      badge: document.getElementById('f_badge').value.trim(),
      description: document.getElementById('f_description').value.trim(),
      tags: document.getElementById('f_tags').value.split(',').map(t => t.trim()).filter(Boolean),
    };
    if (exp) PortfolioStore.updateItem('experience', exp.id, payload);
    else PortfolioStore.addItem('experience', payload, 'exp');
    closeModal(); renderExperienceTable(); renderOverview();
    flash('success', exp ? 'Experience entry updated.' : 'Experience entry added.');
  });
}

// ============================================================
// SKILLS
// ============================================================
function renderSkillGroups() {
  const groups = PortfolioStore.get().skillGroups;
  const container = document.getElementById('skillGroupsContainer');
  container.innerHTML = groups.map(g => `
    <div class="panel">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:14px; flex-wrap:wrap; margin-bottom:16px;">
        <div style="display:flex; gap:8px; align-items:center; flex:1; min-width:220px;">
          <input type="text" data-rename-group="${g.id}" value="${escapeHtml(g.title)}" style="font-weight:600;">
          <button class="btn btn-ghost btn-sm" data-save-rename="${g.id}">Rename</button>
        </div>
        <button class="btn btn-danger btn-sm" data-delete-group="${g.id}">Delete group</button>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;">
        ${g.items.map((item, idx) => `
          <span style="display:flex; align-items:center; gap:6px; border:1px solid var(--line); border-radius:8px; padding:5px 5px 5px 12px; background:var(--bg); font-family:'IBM Plex Mono',monospace; font-size:13px;">
            ${escapeHtml(item)}
            <button data-remove-skill="${g.id}" data-index="${idx}" title="Remove" style="border:none; background:none; color:var(--danger); cursor:pointer; font-size:15px; line-height:1;">×</button>
          </span>
        `).join('') || '<span style="color:var(--charcoal-60); font-size:13px;">No skills in this group yet.</span>'}
      </div>
      <form data-add-skill-form="${g.id}" style="display:flex; gap:8px;">
        <input type="text" placeholder="Add a skill, e.g. GraphQL" style="max-width:260px;">
        <button type="submit" class="btn btn-ghost btn-sm">+ Add skill</button>
      </form>
    </div>
  `).join('');

  container.querySelectorAll('[data-save-rename]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-save-rename');
    const input = container.querySelector(`[data-rename-group="${id}"]`);
    if (input.value.trim()) { PortfolioStore.renameSkillGroup(id, input.value.trim()); flash('success', 'Group renamed.'); }
  }));
  container.querySelectorAll('[data-delete-group]').forEach(btn => btn.addEventListener('click', () => {
    if (confirm('Delete this whole group and its skills?')) {
      PortfolioStore.deleteSkillGroup(btn.getAttribute('data-delete-group'));
      renderSkillGroups(); renderOverview(); flash('success', 'Group deleted.');
    }
  }));
  container.querySelectorAll('[data-remove-skill]').forEach(btn => btn.addEventListener('click', () => {
    PortfolioStore.removeSkillFromGroup(btn.getAttribute('data-remove-skill'), parseInt(btn.getAttribute('data-index'), 10));
    renderSkillGroups(); renderOverview();
  }));
  container.querySelectorAll('[data-add-skill-form]').forEach(form => form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value.trim()) {
      PortfolioStore.addSkillToGroup(form.getAttribute('data-add-skill-form'), input.value.trim());
      renderSkillGroups(); renderOverview();
    }
  }));
}

document.getElementById('addGroupForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('newGroupTitle');
  if (input.value.trim()) {
    PortfolioStore.addSkillGroup(input.value.trim());
    input.value = '';
    renderSkillGroups();
    flash('success', 'Skill group added.');
  }
});

// ============================================================
// PROJECTS
// ============================================================
function renderProjectsTable() {
  const rows = PortfolioStore.get().projects;
  const body = document.getElementById('projectsTableBody');
  document.getElementById('projectsEmpty').style.display = rows.length ? 'none' : 'block';
  body.innerHTML = rows.map(p => `
    <tr>
      <td><img class="thumb" src="${p.image || '../assets/css/cert-placeholder.svg'}" alt=""></td>
      <td><strong>${escapeHtml(p.title)}</strong></td>
      <td>${p.githubUrl ? `<a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener" class="mono">↗ repo</a>` : ''}</td>
      <td class="actions">
        <button class="btn btn-ghost btn-sm" data-edit-proj="${p.id}">Edit</button>
        <button class="btn btn-danger btn-sm" data-delete-proj="${p.id}">Delete</button>
      </td>
    </tr>
  `).join('');
  body.querySelectorAll('[data-edit-proj]').forEach(btn => btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-edit-proj'))));
  body.querySelectorAll('[data-delete-proj]').forEach(btn => btn.addEventListener('click', () => {
    if (confirm('Delete this project?')) {
      PortfolioStore.deleteItem('projects', btn.getAttribute('data-delete-proj'));
      renderProjectsTable(); renderOverview(); flash('success', 'Project deleted.');
    }
  }));
}

document.getElementById('addProjectBtn').addEventListener('click', () => openProjectModal(null));

function openProjectModal(id) {
  const rows = PortfolioStore.get().projects;
  const p = id ? rows.find(x => x.id === id) : null;
  openModal(`
    <h2>${p ? 'Edit' : 'Add'} project</h2>
    <form id="projForm">
      <div class="field"><label>Title *</label><input type="text" id="f_title" value="${escapeHtml(p ? p.title : '')}" required></div>
      <div class="field"><label>Description</label><textarea id="f_desc" rows="3">${escapeHtml(p ? p.description : '')}</textarea></div>
      <div class="field">
        <label>Preview image</label>
        ${p && p.image ? `<div class="current-image"><img src="${p.image}" alt=""></div>` : ''}
        <input type="file" id="f_image" accept="image/*">
        <div class="hint">Max 2MB. Leave empty to keep the current image.</div>
      </div>
      <div class="field"><label>GitHub URL</label><input type="url" id="f_github" value="${escapeHtml(p ? p.githubUrl : '')}"></div>
      <div class="field"><label>Tags (comma-separated)</label><input type="text" id="f_tags" value="${p && p.tags ? escapeHtml(p.tags.join(', ')) : ''}"></div>
      <button type="submit" class="btn btn-amber">${p ? 'Save changes' : 'Add project'}</button>
      <button type="button" class="btn btn-ghost" id="modalCancel">Cancel</button>
    </form>
  `);
  document.getElementById('modalCancel').addEventListener('click', closeModal);
  document.getElementById('projForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('f_title').value.trim();
    if (!title) { flash('error', 'Title is required.'); return; }
    const payload = {
      title,
      description: document.getElementById('f_desc').value.trim(),
      githubUrl: document.getElementById('f_github').value.trim(),
      tags: document.getElementById('f_tags').value.split(',').map(t => t.trim()).filter(Boolean),
    };
    const fileInput = document.getElementById('f_image');
    if (fileInput.files && fileInput.files[0]) {
      try { payload.image = await fileToDataUrl(fileInput.files[0]); }
      catch (err) { flash('error', err.message); return; }
    }
    if (p) PortfolioStore.updateItem('projects', p.id, payload);
    else PortfolioStore.addItem('projects', payload, 'proj');
    closeModal(); renderProjectsTable(); renderOverview();
    flash('success', p ? 'Project updated.' : 'Project added.');
  });
}

// ============================================================
// CERTIFICATIONS
// ============================================================
function renderCertsTable() {
  const rows = PortfolioStore.get().certifications;
  const body = document.getElementById('certsTableBody');
  document.getElementById('certsEmpty').style.display = rows.length ? 'none' : 'block';
  body.innerHTML = rows.map(c => `
    <tr>
      <td><img class="thumb" src="${c.image || '../assets/css/cert-placeholder.svg'}" alt=""></td>
      <td><strong>${escapeHtml(c.title)}</strong></td>
      <td class="mono">${escapeHtml(c.issuedPeriod || '')}</td>
      <td class="actions">
        <button class="btn btn-ghost btn-sm" data-edit-cert="${c.id}">Edit</button>
        <button class="btn btn-danger btn-sm" data-delete-cert="${c.id}">Delete</button>
      </td>
    </tr>
  `).join('');
  body.querySelectorAll('[data-edit-cert]').forEach(btn => btn.addEventListener('click', () => openCertModal(btn.getAttribute('data-edit-cert'))));
  body.querySelectorAll('[data-delete-cert]').forEach(btn => btn.addEventListener('click', () => {
    if (confirm('Delete this certification?')) {
      PortfolioStore.deleteItem('certifications', btn.getAttribute('data-delete-cert'));
      renderCertsTable(); renderOverview(); flash('success', 'Certification deleted.');
    }
  }));
}

document.getElementById('addCertBtn').addEventListener('click', () => openCertModal(null));

function openCertModal(id) {
  const rows = PortfolioStore.get().certifications;
  const c = id ? rows.find(x => x.id === id) : null;
  openModal(`
    <h2>${c ? 'Edit' : 'Add'} certification</h2>
    <form id="certForm">
      <div class="form-grid">
        <div class="field"><label>Title *</label><input type="text" id="f_title" value="${escapeHtml(c ? c.title : '')}" required></div>
        <div class="field"><label>Issued period</label><input type="text" id="f_period" placeholder="2024/2025" value="${escapeHtml(c ? c.issuedPeriod : '')}"></div>
      </div>
      <div class="field">
        <label>Certificate image</label>
        ${c && c.image ? `<div class="current-image"><img src="${c.image}" alt=""></div>` : ''}
        <input type="file" id="f_image" accept="image/*">
        <div class="hint">Max 2MB. Leave empty to keep the current image.</div>
      </div>
      <button type="submit" class="btn btn-amber">${c ? 'Save changes' : 'Add certification'}</button>
      <button type="button" class="btn btn-ghost" id="modalCancel">Cancel</button>
    </form>
  `);
  document.getElementById('modalCancel').addEventListener('click', closeModal);
  document.getElementById('certForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('f_title').value.trim();
    if (!title) { flash('error', 'Title is required.'); return; }
    const payload = { title, issuedPeriod: document.getElementById('f_period').value.trim() };
    const fileInput = document.getElementById('f_image');
    if (fileInput.files && fileInput.files[0]) {
      try { payload.image = await fileToDataUrl(fileInput.files[0]); }
      catch (err) { flash('error', err.message); return; }
    }
    if (c) PortfolioStore.updateItem('certifications', c.id, payload);
    else PortfolioStore.addItem('certifications', payload, 'cert');
    closeModal(); renderCertsTable(); renderOverview();
    flash('success', c ? 'Certification updated.' : 'Certification added.');
  });
}

// ============================================================
// BACKUP & SYNC
// ============================================================
function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

document.getElementById('exportJsonBtn').addEventListener('click', () => {
  downloadFile('portfolio-backup.json', PortfolioStore.exportJSON(), 'application/json');
});

document.getElementById('exportDefaultsBtn').addEventListener('click', () => {
  downloadFile('data.js', PortfolioStore.exportAsDefaultsFile(), 'text/javascript');
});

document.getElementById('importJsonInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      PortfolioStore.importJSON(reader.result);
      flash('success', 'Data imported. Reloading…');
      setTimeout(() => location.reload(), 1000);
    } catch (err) {
      flash('error', err.message);
    }
  };
  reader.readAsText(file);
});

document.getElementById('resetBtn').addEventListener('click', () => {
  if (confirm('This discards everything saved in this browser and restores the original content. Continue?')) {
    PortfolioStore.resetToDefaults();
    flash('success', 'Reset. Reloading…');
    setTimeout(() => location.reload(), 800);
  }
});
