/**
 * Client-side login gate.
 * IMPORTANT: this is a UX lock, not real security — there is no server to enforce it.
 * Anyone comfortable with browser dev tools could bypass it. It exists to keep casual
 * visitors out of the editor, not to protect sensitive data.
 *
 * Default password: ChangeMe123!
 * To change it: open the browser console on this page and run
 *   await AdminAuth.hashPassword("your new password")
 * then paste the printed hex string in as PASSWORD_HASH below.
 */
const AdminAuth = (() => {
  const PASSWORD_HASH = '9a4aabf0e5cf71cae2cea646613ce7e2a5919fa758e56819704be25a3a2c1f0';
  const SESSION_KEY = 'portfolio_admin_authed';

  async function hashPassword(password) {
    const enc = new TextEncoder().encode(password);
    const buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function attemptLogin(password) {
    const hash = await hashPassword(password);
    if (hash === PASSWORD_HASH) {
      sessionStorage.setItem(SESSION_KEY, '1');
      return true;
    }
    return false;
  }

  function isLoggedIn() {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  return { attemptLogin, isLoggedIn, logout, hashPassword };
})();
