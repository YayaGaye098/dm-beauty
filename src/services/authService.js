const AUTH_STORAGE_KEY = 'dm_beauty_admin_session';

const DEMO_ADMIN = {
  email: import.meta.env.VITE_ADMIN_EMAIL || 'admin@dmbeauty.sn',
  phone: import.meta.env.VITE_ADMIN_PHONE || '+221763176776',
  password: import.meta.env.VITE_ADMIN_PASSWORD || 'dmbeauty2026',
};

export function isAdminAuthenticated() {
  return sessionStorage.getItem(AUTH_STORAGE_KEY) === 'authenticated';
}

export function loginAdmin(identifier, password) {
  const cleanId = identifier.trim().toLowerCase().replace(/\s+/g, '');
  const cleanPhone = DEMO_ADMIN.phone.replace(/\s+/g, '');

  const isValidIdentifier =
    cleanId === DEMO_ADMIN.email.toLowerCase() || cleanId === cleanPhone;
  const isValidPassword = password === DEMO_ADMIN.password;

  if (isValidIdentifier && isValidPassword) {
    sessionStorage.setItem(AUTH_STORAGE_KEY, 'authenticated');
    return { ok: true };
  }

  return {
    ok: false,
    error: 'Identifiant (email ou téléphone) ou mot de passe incorrect.',
  };
}

export function logoutAdmin() {
  sessionStorage.removeItem(AUTH_STORAGE_KEY);
}
