import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    
    // Check if API key exists
    if (!apiKey) {
      return res.status(200).json({
        status: 'error',
        issue: 'GROQ_API_KEY not found in environment variables',
        env_keys: Object.keys(process.env).filter(key => key.includes('GROQ'))
      });
    }

    // Test the Groq API call
    const testPrompt = 'Create a simple test quiz about Harry Potter houses. Return only valid JSON.';
    
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: 'You are a quiz generation expert. Always respond with valid JSON only.'
            },
            {
              role: 'user',
              content: testPrompt
            }
          ],
          temperature: 0.7,
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        return res.status(200).json({
          status: 'error',
          issue: 'Groq API call failed',
          api_status: response.status,
          api_statusText: response.statusText,
          api_key_present: !!apiKey,
          api_key_length: apiKey.length
        });
      }

      const data = await response.json();
      
      return res.status(200).json({
        status: 'success',
        message: 'Groq API is working correctly on Netlify!',
        api_key_present: !!apiKey,
        api_key_length: apiKey.length,
        groq_response: data.choices[0]?.message?.content?.substring(0, 200) + '...'
      });

    } catch (fetchError) {
      return res.status(200).json({
        status: 'error',
        issue: 'Network error calling Groq API',
        error: fetchError instanceof Error ? fetchError.message : String(fetchError),
        api_key_present: !!apiKey,
        api_key_length: apiKey.length
      });
    }

  } catch (error) {
    return res.status(200).json({
      status: 'error',
      issue: 'Unexpected error in debug endpoint',
      error: error instanceof Error ? error.message : String(error)
    });
  }
}