const rawAdminPath = (import.meta.env.VITE_ADMIN_PATH || '/kh-portal').trim();
const normalized = rawAdminPath.startsWith('/') ? rawAdminPath : `/${rawAdminPath}`;

export const ADMIN_PATH = normalized.length > 1 ? normalized.replace(/\/+$/, '') : '/kh-portal';
