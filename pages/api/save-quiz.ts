import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const { quiz } = req.body;

    if (!quiz || !quiz.title || !quiz.questions || !quiz.outcomes) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Invalid quiz data' 
      });
    }

    // Create a unique slug for the quiz
    const slug = `quiz-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

    console.log('Saving approved quiz:', quiz.title);

    // Save quiz to database
    const savedQuiz = await prisma.quiz.create({
      data: {
        title: quiz.title,
        slug: slug,
        description: quiz.description,
        status: 'PUBLISHED',
        questions: {
          create: quiz.questions.map((question: any, qIndex: number) => ({
            index: qIndex,
            text: question.text,
            options: {
              create: question.options.map((option: any, oIndex: number) => ({
                index: oIndex,
                text: option.text,
                scoreJson: JSON.stringify(option.score)
              }))
            }
          }))
        },
        outcomes: {
          create: quiz.outcomes.map((outcome: any) => ({
            key: outcome.key,
            title: outcome.title,
            blurb: outcome.blurb,
            recsJson: '[]'
          }))
        }
      }
    });

    console.log('Quiz saved successfully with slug:', slug);

    return res.status(200).json({
      ok: true,
      quiz: {
        id: savedQuiz.id,
        title: savedQuiz.title,
        slug: savedQuiz.slug,
        description: savedQuiz.description,
        url: `/quiz/${slug}`
      }
    });

  } catch (error) {
    console.error('Error saving quiz:', error);
    return res.status(500).json({ 
      ok: false, 
      error: 'Failed to save quiz. Please try again.' 
    });
  }
}