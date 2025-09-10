import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../../lib/prisma';
import { subscribeWithProvider } from '../../../../lib/emailProviders';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query as { slug: string };

  if (req.method === 'POST') {
    try {
      const { answers, email, consentMarketing } = req.body;

      // Fetch the quiz with all related data
      const quiz = await prisma.quiz.findUnique({
        where: { 
          slug,
          status: 'PUBLISHED'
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

      // Calculate scores based on answers
      const scores: Record<string, number> = {};
      
      for (const [questionIndex, optionIndex] of Object.entries(answers)) {
        const question = quiz.questions[parseInt(questionIndex)];
        if (question && question.options[parseInt(optionIndex as string)]) {
          const option = question.options[parseInt(optionIndex as string)];
          try {
            const optionScores = JSON.parse(option.scoreJson || '{}');
            for (const [outcomeKey, points] of Object.entries(optionScores)) {
              scores[outcomeKey] = (scores[outcomeKey] || 0) + (points as number);
            }
          } catch (error) {
            console.error('Error parsing option scores:', error);
          }
        }
      }

      // Find the outcome with the highest score
      let topOutcome = quiz.outcomes[0];
      let maxScore = -1;
      
      for (const outcome of quiz.outcomes) {
        const score = scores[outcome.key] || 0;
        if (score > maxScore) {
          maxScore = score;
          topOutcome = outcome;
        }
      }

      // Parse recommendations
      let recommendations = [];
      try {
        recommendations = JSON.parse(topOutcome.recsJson || '[]');
      } catch (error) {
        console.error('Error parsing recommendations:', error);
      }

      // Handle email subscription if provided
      if (email && email.trim()) {
        try {
          await subscribeWithProvider({
            email: email.trim(),
            consentMarketing: !!consentMarketing,
            quizId: quiz.id,
            outcome: topOutcome.key,
            tags: [`quiz-${quiz.slug}`, `outcome-${topOutcome.key}`]
          });
        } catch (error) {
          console.error('Error subscribing email:', error);
          // Don't fail the request if email subscription fails
        }
      }

      // Return the result
      return res.status(200).json({
        ok: true,
        result: {
          quiz: {
            id: quiz.id,
            title: quiz.title,
            slug: quiz.slug
          },
          outcome: {
            key: topOutcome.key,
            title: topOutcome.title,
            blurb: topOutcome.blurb,
            imageUrl: topOutcome.imageUrl
          },
          recommendations,
          scores
        }
      });

    } catch (error) {
      console.error('Error submitting quiz:', error);
      return res.status(500).json({ ok: false, error: 'Internal server error' });
    }
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}