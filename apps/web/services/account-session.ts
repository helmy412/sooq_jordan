const accessTokenKey = 'sooqjordan_access_token';
const refreshTokenKey = 'sooqjordan_refresh_token';
const userIdKey = 'sooqjordan_user_id';
const nameKey = 'sooqjordan_user_name';
const sessionEvent = 'sooqjordan:account-session';

export function saveAccountSession(data: {
  accessToken: string;
  refreshToken: string;
  user: { id: string; fullName?: string };
}) {
  localStorage.setItem(nameKey, data.user.fullName?.trim() ?? '');
  localStorage.setItem(userIdKey, data.user.id);
  localStorage.setItem(refreshTokenKey, data.refreshToken);
  localStorage.setItem(accessTokenKey, data.accessToken);
  window.dispatchEvent(new Event(sessionEvent));
}

export function clearAccountSession() {
  for (const key of [accessTokenKey, refreshTokenKey, userIdKey, nameKey]) {
    localStorage.removeItem(key);
  }
  window.dispatchEvent(new Event(sessionEvent));
}

export function getAccountName() {
  return localStorage.getItem(accessTokenKey) && localStorage.getItem(userIdKey)
    ? localStorage.getItem(nameKey) ?? ''
    : null;
}

export function subscribeToAccountSession(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(sessionEvent, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(sessionEvent, listener);
  };
}
