import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../lib/prisma';
import { generateQuizWithAI } from '../../lib/aiService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const { description } = req.body;

    if (!description || !description.trim()) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Quiz description is required' 
      });
    }

    // Let AI determine the best question count (5-10) and generate the quiz
    const questionCount = Math.floor(Math.random() * 6) + 5; // Random 5-10 questions
    
    console.log('Generating quiz with description:', description.trim());
    
    const generatedQuiz = await generateQuizWithAI({
      topic: description.trim(),
      questionCount,
      resultType: 'personality type' // Let AI figure out the best result type
    });
    
    console.log('Generated quiz title:', generatedQuiz.title);
    console.log('Generated quiz outcomes:', generatedQuiz.outcomes.map(o => o.title));

    // Create a unique slug for the quiz
    const slug = `quiz-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

    // Save quiz to database
    const quiz = await prisma.quiz.create({
      data: {
        title: generatedQuiz.title,
        slug: slug,
        description: generatedQuiz.description,
        status: 'PUBLISHED',
        questions: {
          create: generatedQuiz.questions.map((question: any, qIndex: number) => ({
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
          create: generatedQuiz.outcomes.map((outcome: any) => ({
            key: outcome.key,
            title: outcome.title,
            blurb: outcome.blurb,
            recsJson: '[]'
          }))
        }
      }
    });

    return res.status(200).json({
      ok: true,
      quiz: {
        id: quiz.id,
        title: quiz.title,
        slug: quiz.slug,
        description: quiz.description,
        url: `/quiz/${slug}`,
        questions: generatedQuiz.questions,
        outcomes: generatedQuiz.outcomes
      }
    });

  } catch (error) {
    console.error('Error creating instant quiz:', error);
    return res.status(500).json({ 
      ok: false, 
      error: 'Failed to create quiz. Please try again.' 
    });
  }
}