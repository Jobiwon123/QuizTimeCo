
import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../../lib/prisma';
import { requireAdmin } from './_util';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const auth = await requireAdmin(req, res); if (!auth) return;
  
  if (req.method === 'GET') {
    const quizzes = await prisma.quiz.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: {
            questions: true
          }
        }
      }
    });
    return res.status(200).json({ ok: true, quizzes });
  }
  
  if (req.method === 'POST') {
    const { title, slug } = req.body || {};
    const data: any = {
      title: title || 'Untitled Quiz',
      slug: (slug || (title || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')),
      status: 'DRAFT'
    };
    const quiz = await prisma.quiz.create({ data });
    return res.status(200).json({ ok: true, quiz });
  }
  
  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
