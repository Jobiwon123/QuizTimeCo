import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const { quiz, email } = req.body;

    if (!quiz || !email || !quiz.title) {
      return res.status(400).json({
        ok: false,
        error: 'Missing required fields'
      });
    }

    // For now, we'll just log the email details
    // In a real implementation, you'd use a service like SendGrid, Mailgun, or Nodemailer
    console.log('Email quiz to friend request:', {
      to: email,
      subject: `Check out this fun quiz: ${quiz.title}`,
      quizTitle: quiz.title,
      quizDescription: quiz.description,
      questionCount: quiz.questions?.length || 0,
      outcomeCount: quiz.outcomes?.length || 0
    });

    // Simulate email sending success
    // TODO: Implement actual email service
    
    return res.status(200).json({
      ok: true,
      message: 'Email sent successfully!'
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ 
      ok: false, 
      error: 'Failed to send email. Please try again.' 
    });
  }
}