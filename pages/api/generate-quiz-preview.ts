import type { NextApiRequest, NextApiResponse } from 'next';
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

    // Generate quiz with AI but DON'T save to database yet
    const questionCount = Math.floor(Math.random() * 6) + 5; // Random 5-10 questions
    
    console.log('Generating quiz preview for:', description.trim());
    
    const generatedQuiz = await generateQuizWithAI({
      topic: description.trim(),
      questionCount,
      resultType: 'personality type'
    });

    console.log('Quiz preview generated successfully');

    return res.status(200).json({
      ok: true,
      quiz: generatedQuiz
    });

  } catch (error) {
    console.error('Error generating quiz preview:', error);
    return res.status(500).json({ 
      ok: false, 
      error: 'Failed to generate quiz preview. Please try again.' 
    });
  }
}