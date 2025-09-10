import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../lib/prisma';
import { sendQuizEmail } from '../../lib/emailService';
import { generateQuizWithAI } from '../../lib/aiService';

interface QuizGenerationRequest {
  topic: string;
  questionCount: number;
  resultType: string;
  senderEmail: string;
  recipientEmail: string;
  customMessage?: string;
  previewQuiz?: any;
}

interface GeneratedQuiz {
  title: string;
  description: string;
  questions: Array<{
    text: string;
    options: Array<{
      text: string;
      score: Record<string, number>;
    }>;
  }>;
  outcomes: Array<{
    key: string;
    title: string;
    blurb: string;
  }>;
}

interface QuizTemplate {
  title: string;
  description: string;
  outcomes: Array<{
    key: string;
    title: string;
    blurb: string;
  }>;
  questions: Array<{
    text: string;
    options: Array<{
      text: string;
      score: Record<string, number>;
    }>;
  }>;
}

// This function is now imported from aiService.ts

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const request: QuizGenerationRequest = req.body;

    // Validate request
    if (!request.topic || !request.senderEmail || !request.recipientEmail) {
      return res.status(400).json({ 
        ok: false, 
        error: 'Missing required fields: topic, senderEmail, recipientEmail' 
      });
    }

    // Use preview quiz if provided, otherwise generate new one
    const generatedQuiz = request.previewQuiz || await generateQuizWithAI(request);

    // Create a unique slug for the quiz
    const slug = `custom-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;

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

    // Send email to recipient
    try {
      await sendQuizEmail({
        recipientEmail: request.recipientEmail,
        senderEmail: request.senderEmail,
        quizTitle: generatedQuiz.title,
        quizUrl: `${process.env.NEXTAUTH_URL || 'http://localhost:3001'}/quiz/${slug}`,
        customMessage: request.customMessage || '',
        quizDescription: generatedQuiz.description
      });
    } catch (emailError) {
      console.error('Error sending email:', emailError);
      // Don't fail the request if email fails
    }

    return res.status(200).json({
      ok: true,
      quiz: {
        id: quiz.id,
        title: quiz.title,
        slug: quiz.slug,
        url: `/quiz/${slug}`
      }
    });

  } catch (error) {
    console.error('Error generating quiz:', error);
    return res.status(500).json({ 
      ok: false, 
      error: 'Failed to generate quiz. Please try again.' 
    });
  }
}