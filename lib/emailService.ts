interface SendQuizEmailParams {
  recipientEmail: string;
  senderEmail: string;
  quizTitle: string;
  quizUrl: string;
  customMessage?: string;
  quizDescription: string;
}

export async function sendQuizEmail(params: SendQuizEmailParams): Promise<void> {
  const {
    recipientEmail,
    senderEmail,
    quizTitle,
    quizUrl,
    customMessage,
    quizDescription
  } = params;

  // For now, we'll simulate sending an email
  // In production, you would integrate with a service like SendGrid, Mailgun, or AWS SES
  
  const emailContent = generateEmailContent(params);
  
  // Simulate email sending
  console.log('📧 Sending quiz email:', {
    to: recipientEmail,
    from: senderEmail,
    subject: `${senderEmail.split('@')[0]} created a quiz for you: ${quizTitle}`,
    content: emailContent
  });

  // In production, replace this with actual email sending:
  /*
  const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [{
        to: [{ email: recipientEmail }],
        subject: `${senderEmail.split('@')[0]} created a quiz for you: ${quizTitle}`
      }],
      from: { email: 'noreply@quiztimeco.com', name: 'Quiz Time Co' },
      content: [{
        type: 'text/html',
        value: emailContent
      }]
    })
  });

  if (!response.ok) {
    throw new Error(`Failed to send email: ${response.status}`);
  }
  */

  // For development, just log success
  console.log('✅ Quiz email sent successfully!');
}

function generateEmailContent(params: SendQuizEmailParams): string {
  const {
    senderEmail,
    quizTitle,
    quizUrl,
    customMessage,
    quizDescription
  } = params;

  const senderName = senderEmail.split('@')[0];

  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${quizTitle}</title>
        <style>
            body {
                font-family: 'Arial', sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f8f9fa;
            }
            .container {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-radius: 20px;
                padding: 30px;
                text-align: center;
                color: white;
                margin-bottom: 20px;
            }
            .logo {
                font-size: 2.5em;
                font-weight: 900;
                margin-bottom: 10px;
                text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            }
            .quiz-title {
                font-size: 1.8em;
                font-weight: bold;
                margin: 20px 0;
                background: rgba(255,255,255,0.2);
                padding: 15px;
                border-radius: 15px;
                backdrop-filter: blur(10px);
            }
            .message {
                background: rgba(255,255,255,0.1);
                padding: 20px;
                border-radius: 15px;
                margin: 20px 0;
                font-style: italic;
            }
            .cta-button {
                display: inline-block;
                background: #ff6b6b;
                color: white;
                padding: 15px 30px;
                text-decoration: none;
                border-radius: 50px;
                font-weight: bold;
                font-size: 1.2em;
                margin: 20px 0;
                box-shadow: 0 4px 15px rgba(255,107,107,0.4);
                transition: transform 0.3s ease;
            }
            .cta-button:hover {
                transform: translateY(-2px);
            }
            .footer {
                background: white;
                padding: 20px;
                border-radius: 15px;
                text-align: center;
                color: #666;
                font-size: 0.9em;
            }
            .emoji {
                font-size: 1.5em;
                margin: 0 5px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="logo">
                🎯 QUIZ TIME
            </div>
            
            <h1>You've Got a Custom Quiz!</h1>
            
            <p><strong>${senderName}</strong> created a personalized quiz just for you!</p>
            
            <div class="quiz-title">
                ${quizTitle}
            </div>
            
            <p>${quizDescription}</p>
            
            ${customMessage ? `
                <div class="message">
                    <span class="emoji">💌</span>
                    "${customMessage}"
                    <span class="emoji">💌</span>
                </div>
            ` : ''}
            
            <a href="${quizUrl}" class="cta-button">
                Take the Quiz Now! ✨
            </a>
            
            <p style="margin-top: 30px; font-size: 0.9em; opacity: 0.8;">
                This quiz was created with AI and is ready for you to enjoy!
                <br>
                Share your results when you're done! 🎉
            </p>
        </div>
        
        <div class="footer">
            <p>
                <strong>Quiz Time Co</strong> - Making quizzes fun and personal
                <br>
                <small>This quiz was generated using AI and sent by ${senderEmail}</small>
            </p>
        </div>
    </body>
    </html>
  `;
}

// Alternative function for plain text emails
export function generatePlainTextEmail(params: SendQuizEmailParams): string {
  const {
    senderEmail,
    quizTitle,
    quizUrl,
    customMessage,
    quizDescription
  } = params;

  const senderName = senderEmail.split('@')[0];

  return `
🎯 QUIZ TIME - You've Got a Custom Quiz!

Hi there!

${senderName} (${senderEmail}) created a personalized quiz just for you!

Quiz: ${quizTitle}
${quizDescription}

${customMessage ? `Personal Message: "${customMessage}"` : ''}

Take the quiz here: ${quizUrl}

This quiz was created with AI and is ready for you to enjoy!
Share your results when you're done! 🎉

---
Quiz Time Co - Making quizzes fun and personal
  `;
}