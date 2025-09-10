import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../lib/prisma';

function parseQuiz(quiz: any) {
  if (!quiz) return quiz;
  const q: any = JSON.parse(JSON.stringify(quiz));
  q.outcomes = quiz.outcomes.map((o:any)=>({ 
    ...o, 
    recs: (()=>{ 
      try { 
        return JSON.parse(o.recsJson||'[]'); 
      } catch { 
        return []; 
      } 
    })() 
  }));
  q.questions = quiz.questions.map((qq:any)=>({ 
    ...qq, 
    options: qq.options.map((opt:any)=>({ 
      ...opt, 
      score: (()=>{ 
        try { 
          return JSON.parse(opt.scoreJson||'{}'); 
        } catch { 
          return {}; 
        } 
      })() 
    })) 
  }));
  return q;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query as { slug: string };

  if (req.method === 'GET') {
    try {
      const quiz = await prisma.quiz.findUnique({ 
        where: { 
          slug,
          status: 'PUBLISHED' // Only return published quizzes
        }, 
        include: { 
          outcomes: true, 
          questions: { 
            include: { options: true }, 
            orderBy: { index: 'asc' } 
          } 
        } 
      });
      
      if (!quiz) {
        return res.status(404).json({ ok: false, error: 'Quiz not found' });
      }
      
      return res.status(200).json({ ok: true, quiz: parseQuiz(quiz) });
    } catch (error) {
      console.error('Error fetching quiz:', error);
      return res.status(500).json({ ok: false, error: 'Internal server error' });
    }
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}