
import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAdmin } from '../_util';
import { prisma } from '../../../../../lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const auth = await requireAdmin(req, res); if (!auth) return;
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const { id } = req.query as { id: string };
  const status = (req.body?.status === 'PUBLISHED') ? 'PUBLISHED' : 'DRAFT';
  const updated = await prisma.quiz.update({ where: { id }, data: { status } });
  return res.status(200).json({ ok: true, quiz: updated });
}
