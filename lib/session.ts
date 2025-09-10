import type { SessionOptions } from 'iron-session';

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_PASSWORD || 'change_me_please_change_me_please_32_chars',
  cookieName: 'qt_admin_session',
  cookieOptions: { secure: process.env.NODE_ENV === 'production' },
};
export type SessionUser = { email: string };
