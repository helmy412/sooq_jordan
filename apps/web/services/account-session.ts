const accessTokenKey = 'sooqjordan_access_token';
const refreshTokenKey = 'sooqjordan_refresh_token';
const userIdKey = 'sooqjordan_user_id';
const nameKey = 'sooqjordan_user_name';
const sessionEvent = 'sooqjordan:account-session';

export function getAccountSession() {
  return {
    accessToken: localStorage.getItem(accessTokenKey),
    refreshToken: localStorage.getItem(refreshTokenKey),
    userId: localStorage.getItem(userIdKey),
  };
}

export async function refreshAccountSession(apiUrl: string, previous: ReturnType<typeof getAccountSession>) {
  const current = getAccountSession();
  if (!previous.userId || current.userId !== previous.userId) return null;
  if (current.accessToken !== previous.accessToken) return current.accessToken;
  if (!current.refreshToken) return null;

  const response = await fetch(`${apiUrl}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId: current.userId, refreshToken: current.refreshToken }),
  });
  const latest = getAccountSession();
  if (latest.userId !== current.userId) return null;
  if (latest.refreshToken !== current.refreshToken) return latest.accessToken;
  if (response.status === 401) return null;
  if (!response.ok) throw new Error('تعذّر تجديد جلسة الدخول مؤقتًا. حاول مرة أخرى.');

  const tokens = await response.json();
  if (typeof tokens.accessToken !== 'string' || typeof tokens.refreshToken !== 'string') {
    throw new Error('تعذّر تجديد جلسة الدخول مؤقتًا. حاول مرة أخرى.');
  }
  if (getAccountSession().refreshToken !== current.refreshToken) return null;
  localStorage.setItem(refreshTokenKey, tokens.refreshToken);
  localStorage.setItem(accessTokenKey, tokens.accessToken);
  window.dispatchEvent(new Event(sessionEvent));
  return tokens.accessToken;
}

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
