
import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../../../../lib/session';

export async function requireAdmin(req: NextApiRequest, res: NextApiResponse) {
  const session = await getIronSession(req, res, sessionOptions);
  const user = (session as any).user;
  if (!user) { res.status(401).json({ ok: false, error: 'Unauthorized' }); return null; }
  return { session, user };
}
