/**
 * Password gate for the editor. This runs in the browser, so it only keeps casual visitors
 * out. It protects nothing secret: edits stay in the browser that makes them.
 *
 * To change the password, open /admin, press F12 and run in the console:
 *   await hashPassword("your new password")
 * then paste the result in as PASSWORD_HASH.
 */
const PASSWORD_HASH = '9a4aabf0e5cf71cae2cea646613ce7e2a5919fa758e56819704be25a3a2c1f0b';
const SESSION_KEY = 'portfolio_admin_authed';

export async function hashPassword(password: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function logIn(password: string): Promise<boolean> {
  const ok = (await hashPassword(password)) === PASSWORD_HASH;
  if (ok) sessionStorage.setItem(SESSION_KEY, '1');
  return ok;
}
export const isLoggedIn = (): boolean => sessionStorage.getItem(SESSION_KEY) === '1';
export const logOut = (): void => sessionStorage.removeItem(SESSION_KEY);

Object.assign(window, { hashPassword });
