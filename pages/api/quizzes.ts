import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    try {
      const quizzes = await prisma.quiz.findMany({
        where: {
          status: 'PUBLISHED'
        },
        select: {
          id: true,
          title: true,
          slug: true,
          description: true,
          coverImage: true,
          createdAt: true,
          _count: {
            select: {
              questions: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        }
      });

      return res.status(200).json({ ok: true, quizzes });
    } catch (error) {
      console.error('Error fetching quizzes:', error);
      return res.status(500).json({ ok: false, error: 'Internal server error' });
    }
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}