
import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../../../lib/session';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const { email, password } = req.body || {};
  const ok = email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD;
  if (!ok) return res.status(401).json({ ok: false, error: 'Invalid credentials' });
  const session = await getIronSession(req, res, sessionOptions);
  (session as any).user = { email };
  await session.save();
  return res.status(200).json({ ok: true });
}
