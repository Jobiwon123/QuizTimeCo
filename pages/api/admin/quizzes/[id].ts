
import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../../lib/prisma';
import { requireAdmin } from './_util';

function parseQuiz(quiz: any) {
  if (!quiz) return quiz;
  const q: any = JSON.parse(JSON.stringify(quiz));
  q.outcomes = quiz.outcomes.map((o:any)=>({
    ...o,
    recs: (()=>{ try { return JSON.parse(o.recsJson||'[]'); } catch { return []; } })(),
    imageUrl: o.imageUrl || null
  }));
  q.questions = quiz.questions.map((qq:any)=>({ ...qq, options: qq.options.map((opt:any)=>({ ...opt, score: (()=>{ try { return JSON.parse(opt.scoreJson||'{}'); } catch { return {}; } })() })) }));
  return q;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const auth = await requireAdmin(req, res); if (!auth) return;
  const { id } = req.query as { id: string };

  if (req.method === 'GET') {
    const quiz = await prisma.quiz.findUnique({ where: { id }, include: { outcomes: true, questions: { include: { options: true }, orderBy: { index: 'asc' } } } });
    if (!quiz) return res.status(404).json({ ok: false, error: 'Not found' });
    return res.status(200).json({ ok: true, quiz: parseQuiz(quiz) });
  }

  if (req.method === 'PUT') {
    const { title, slug, description, coverImage, status, outcomes, questions } = req.body || {};
    await prisma.quiz.update({ where: { id }, data: { title, slug, description, coverImage, status } });

    if (Array.isArray(outcomes)) {
      await prisma.outcome.deleteMany({ where: { quizId: id } });
      for (const o of outcomes) {
        await prisma.outcome.create({
          data: {
            quizId: id,
            key: o.key,
            title: o.title,
            blurb: o.blurb,
            imageUrl: o.imageUrl || null,
            recsJson: JSON.stringify(o.recs || [])
          }
        });
      }
    }

    if (Array.isArray(questions)) {
      await prisma.option.deleteMany({ where: { question: { quizId: id } } });
      await prisma.question.deleteMany({ where: { quizId: id } });
      for (const q of questions) {
        const createdQ = await prisma.question.create({ data: { quizId: id, index: q.index, text: q.text } });
        for (const opt of (q.options || [])) {
          await prisma.option.create({ data: { questionId: createdQ.id, index: opt.index, text: opt.text, tag: opt.tag || null, scoreJson: JSON.stringify(opt.score || {}) } });
        }
      }
    }

    const updated = await prisma.quiz.findUnique({ where: { id }, include: { outcomes: true, questions: { include: { options: true }, orderBy: { index: 'asc' } } } });
    return res.status(200).json({ ok: true, quiz: parseQuiz(updated) });
  }

  if (req.method === 'DELETE') {
    // Delete all related data first
    await prisma.option.deleteMany({ where: { question: { quizId: id } } });
    await prisma.question.deleteMany({ where: { quizId: id } });
    await prisma.outcome.deleteMany({ where: { quizId: id } });
    await prisma.quiz.delete({ where: { id } });
    
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
