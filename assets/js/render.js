function renderPublicSite() {
  const d = PortfolioStore.get();
  const s = d.settings;
  const CERT_PLACEHOLDER = 'assets/css/cert-placeholder.svg';

  const chips = (arr) => (arr || []).map(t => `<span class="chip">${escapeHtml(t)}</span>`).join('');

  // ---------- Nav / footer socials & contact ----------
  document.getElementById('navContactLink').href = 'mailto:' + s.contactEmail;

  // ---------- Hero ----------
  document.getElementById('heroLine1').textContent = s.heroHeadingLine1;
  document.getElementById('heroLine2').textContent = s.heroHeadingLine2;
  document.getElementById('heroSub').textContent = s.heroSubtitle;
  document.getElementById('vitalsStudent').textContent = s.vitalsStudent;
  document.getElementById('vitalsTeacher').textContent = s.vitalsTeacher;
  document.getElementById('vitalsEngineer').textContent = s.vitalsEngineer;
  const heroImg = document.getElementById('heroPhoto');
  heroImg.src = s.heroPhoto || CERT_PLACEHOLDER;
  heroImg.alt = s.fullName;

  // ---------- About ----------
  const nameParts = (s.fullName || '').split(' ');
  document.getElementById('aboutFirstName').textContent = nameParts[0] || '';
  document.getElementById('aboutLastName').textContent = nameParts.slice(1).join(' ');
  document.getElementById('aboutRole').textContent = s.aboutRole;
  document.getElementById('aboutLoc').textContent = s.location;
  document.getElementById('socialGithub').href = s.githubUrl;
  document.getElementById('socialLinkedin').href = s.linkedinUrl;
  document.getElementById('socialWattpad').href = s.wattpadUrl;
  document.getElementById('footerGithub').href = s.githubUrl;
  document.getElementById('footerLinkedin').href = s.linkedinUrl;
  document.getElementById('footerWattpad').href = s.wattpadUrl;

  document.getElementById('rowLocation').textContent = s.location;
  document.getElementById('rowSchool').textContent = s.school;
  document.getElementById('rowLevel').textContent = s.level;
  document.getElementById('rowTeaching').textContent = s.vitalsTeacher;
  document.getElementById('rowEngineering').textContent = s.vitalsEngineer;
  document.getElementById('rowLanguages').textContent = s.languages;

  const aboutParas = [s.aboutParagraph1, s.aboutParagraph2, s.aboutParagraph3, s.aboutParagraph4].filter(p => p && p.trim() !== '');
  document.getElementById('aboutParas').innerHTML = aboutParas.map(p => `<p>${escapeHtml(p)}</p>`).join('');

  // ---------- Focus (teacher name reference) ----------
  document.getElementById('focusTeacherOrg').textContent = s.vitalsTeacher;

  // ---------- Experience ----------
  document.getElementById('expRepoCount').textContent = s.statRepos;
  document.getElementById('experienceList').innerHTML = d.experience.map(exp => `
    <div class="exp-item reveal">
      <div class="exp-date">${escapeHtml(exp.dateLabel || '')}</div>
      <div>
        ${exp.badge ? `<span class="exp-role-badge">${escapeHtml(exp.badge)}</span>` : ''}
        <div class="exp-title">${escapeHtml(exp.roleTitle)}</div>
        ${exp.organization ? `<div class="exp-org">${escapeHtml(exp.organization)}</div>` : ''}
        <p class="exp-desc">${escapeHtml(exp.description || '')}</p>
        ${exp.tags && exp.tags.length ? `<div class="exp-tags">${chips(exp.tags)}</div>` : ''}
      </div>
    </div>
  `).join('');

  // ---------- Skills ----------
  document.getElementById('skillsGrid').innerHTML = d.skillGroups.map(g => `
    <div class="skill-card">
      <h3>${escapeHtml(g.title)}</h3>
      <div class="chip-row">${chips(g.items)}</div>
    </div>
  `).join('');

  // ---------- Projects ----------
  document.getElementById('projectRepoCount').textContent = s.statRepos;
  document.getElementById('projectsGrid').innerHTML = d.projects.map(p => `
    <div class="project-card">
      <img class="project-image" src="${p.image || CERT_PLACEHOLDER}" alt="${escapeHtml(p.title)} preview">
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.description || '')}</p>
      ${p.tags && p.tags.length ? `<div class="project-tags">${chips(p.tags)}</div>` : ''}
      ${p.githubUrl ? `<a href="${escapeAttr(p.githubUrl)}" class="project-link" target="_blank" rel="noopener">View on GitHub →</a>` : ''}
    </div>
  `).join('');
  document.getElementById('seeAllReposLink').href = (s.githubUrl || '#') + '?tab=repositories';

  // ---------- Certifications ----------
  document.getElementById('certGrid').innerHTML = d.certifications.map((c, i) => `
    <div class="cert-card">
      <a class="cert-thumb" href="${c.image || '#'}" target="_blank" rel="noopener">
        <div class="cert-badge">${i + 1}</div>
        <img src="${c.image || CERT_PLACEHOLDER}" alt="${escapeHtml(c.title)}">
      </a>
      <h4>${escapeHtml(c.title)}</h4>
      <p>${escapeHtml(c.issuedPeriod || '')}</p>
    </div>
  `).join('');

  // ---------- Stats ----------
  document.getElementById('statRepos').textContent = s.statRepos;
  document.getElementById('statModules').textContent = s.statModules;
  document.getElementById('statChapters').textContent = s.statChapters;
  document.getElementById('statLanguages').textContent = s.statLanguages;

  // ---------- Footer ----------
  document.getElementById('footerYear').textContent = new Date().getFullYear();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str == null ? '' : String(str);
  return div.innerHTML;
}
function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

document.addEventListener('DOMContentLoaded', () => {
  renderPublicSite();
  if (typeof initInteractiveBehaviors === 'function') {
    initInteractiveBehaviors();
  }
});
