/**
 * Portfolio data store.
 * Single source of truth: localStorage key "portfolio_data".
 * Falls back to window.PORTFOLIO_DEFAULT_DATA (data.js) the first time the site loads,
 * or any time localStorage is empty/cleared.
 */
const PortfolioStore = (() => {
  const STORAGE_KEY = 'portfolio_data';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function uid(prefix) {
    return prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        const defaults = window.PORTFOLIO_DEFAULT_DATA;
        const defaultCertifications = defaults && defaults.certifications;
        const defaultProjects = defaults && defaults.projects;

        if (saved.settings && defaults && !saved.settings.heroPhoto && defaults.settings.heroPhoto) {
          saved.settings.heroPhoto = defaults.settings.heroPhoto;
          save(saved);
        }

        if (Array.isArray(saved.certifications) && Array.isArray(defaultCertifications)) {
          saved.certifications = saved.certifications.map(certification => {
            const defaultCertification = defaultCertifications.find(item => item.id === certification.id);
            return certification.image || !defaultCertification
              ? certification
              : Object.assign({}, certification, { image: defaultCertification.image });
          });
          save(saved);
        }

        if (Array.isArray(saved.projects) && Array.isArray(defaultProjects)) {
          saved.projects = saved.projects.map(project => {
            const defaultProject = defaultProjects.find(item => item.id === project.id);
            return project.image || !defaultProject
              ? project
              : Object.assign({}, project, { image: defaultProject.image });
          });
          save(saved);
        }

        return saved;
      }
    } catch (e) {
      console.warn('Could not read saved portfolio data, falling back to defaults.', e);
    }
    const defaults = clone(window.PORTFOLIO_DEFAULT_DATA);
    save(defaults);
    return defaults;
  }

  function save(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  let data = load();

  function get() {
    return data;
  }

  function persist() {
    save(data);
  }

  function resetToDefaults() {
    data = clone(window.PORTFOLIO_DEFAULT_DATA);
    persist();
    return data;
  }

  function replaceAll(newData) {
    data = newData;
    persist();
    return data;
  }

  // ---------- Settings ----------
  function updateSettings(patch) {
    data.settings = Object.assign({}, data.settings, patch);
    persist();
  }

  // ---------- Generic collection helpers ----------
  function addItem(collection, item, idPrefix) {
    item.id = uid(idPrefix);
    data[collection].push(item);
    persist();
    return item;
  }

  function updateItem(collection, id, patch) {
    const idx = data[collection].findIndex(x => x.id === id);
    if (idx === -1) return null;
    data[collection][idx] = Object.assign({}, data[collection][idx], patch);
    persist();
    return data[collection][idx];
  }

  function deleteItem(collection, id) {
    data[collection] = data[collection].filter(x => x.id !== id);
    persist();
  }

  function reorderItem(collection, id, direction) {
    const arr = data[collection];
    const idx = arr.findIndex(x => x.id === id);
    if (idx === -1) return;
    const swapWith = direction === 'up' ? idx - 1 : idx + 1;
    if (swapWith < 0 || swapWith >= arr.length) return;
    [arr[idx], arr[swapWith]] = [arr[swapWith], arr[idx]];
    persist();
  }

  // ---------- Skill groups (nested items) ----------
  function addSkillGroup(title) {
    return addItem('skillGroups', { title, items: [] }, 'sg');
  }
  function renameSkillGroup(id, title) {
    updateItem('skillGroups', id, { title });
  }
  function deleteSkillGroup(id) {
    deleteItem('skillGroups', id);
  }
  function addSkillToGroup(groupId, label) {
    const group = data.skillGroups.find(g => g.id === groupId);
    if (!group) return;
    group.items.push(label);
    persist();
  }
  function removeSkillFromGroup(groupId, index) {
    const group = data.skillGroups.find(g => g.id === groupId);
    if (!group) return;
    group.items.splice(index, 1);
    persist();
  }

  // ---------- Import / Export ----------
  function exportJSON() {
    return JSON.stringify(data, null, 2);
  }

  function exportAsDefaultsFile() {
    return 'window.PORTFOLIO_DEFAULT_DATA = ' + JSON.stringify(data, null, 2) + ';\n';
  }

  function importJSON(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed.settings || !Array.isArray(parsed.experience)) {
      throw new Error('That file does not look like valid portfolio data.');
    }
    replaceAll(parsed);
    return parsed;
  }

  return {
    get, updateSettings,
    addItem, updateItem, deleteItem, reorderItem,
    addSkillGroup, renameSkillGroup, deleteSkillGroup, addSkillToGroup, removeSkillFromGroup,
    exportJSON, exportAsDefaultsFile, importJSON, resetToDefaults,
  };
})();
