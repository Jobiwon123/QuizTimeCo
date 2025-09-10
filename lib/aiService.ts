interface QuizGenerationRequest {
  topic: string;
  questionCount: number;
  resultType: string;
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

export async function generateQuizWithAI(request: QuizGenerationRequest): Promise<GeneratedQuiz> {
  // ONLY use Groq AI - no fallback to templates
  console.log('Attempting Groq AI generation for topic:', request.topic);
  const result = await generateWithGroq(request);
  console.log('Groq AI generation successful!');
  return result;
}

async function generateWithGroq(request: QuizGenerationRequest): Promise<GeneratedQuiz> {
  const apiKey = process.env.GROQ_API_KEY;
  
  console.log('Groq API Key present:', !!apiKey);
  console.log('Groq API Key length:', apiKey?.length || 0);
  
  if (!apiKey) {
    throw new Error('GROQ_API_KEY not configured');
  }

  const prompt = `Create a personality quiz about: "${request.topic}"

Requirements:
- Create exactly ${request.questionCount} questions
- Create exactly 4 outcomes that are SPECIFICALLY related to this topic
- For Harry Potter → use Gryffindor, Slytherin, Ravenclaw, Hufflepuff
- For coffee → use Espresso, Latte, Cappuccino, Cold Brew
- NO generic types like "Expert" or "Innovator"

RESPOND WITH ONLY THIS JSON FORMAT (no markdown, no extra text):
{
  "title": "Which Harry Potter House Do You Belong In?",
  "description": "Discover your Hogwarts house with this magical sorting quiz!",
  "outcomes": [
    {"key": "gryffindor", "title": "Gryffindor", "blurb": "You are brave, daring, and chivalrous!"},
    {"key": "slytherin", "title": "Slytherin", "blurb": "You are ambitious, cunning, and resourceful!"},
    {"key": "ravenclaw", "title": "Ravenclaw", "blurb": "You are wise, witty, and love learning!"},
    {"key": "hufflepuff", "title": "Hufflepuff", "blurb": "You are loyal, patient, and hardworking!"}
  ],
  "questions": [
    {
      "text": "What quality do you value most?",
      "options": [
        {"text": "Courage", "score": {"gryffindor": 3, "slytherin": 0, "ravenclaw": 1, "hufflepuff": 0}},
        {"text": "Ambition", "score": {"gryffindor": 0, "slytherin": 3, "ravenclaw": 0, "hufflepuff": 1}},
        {"text": "Wisdom", "score": {"gryffindor": 1, "slytherin": 0, "ravenclaw": 3, "hufflepuff": 0}},
        {"text": "Loyalty", "score": {"gryffindor": 0, "slytherin": 1, "ravenclaw": 0, "hufflepuff": 3}}
      ]
    }
  ]
}`;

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
          content: 'You are a quiz generation expert. Always respond with valid JSON only, no additional text or formatting.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 3000,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error('Groq API error response:', errorText);
    throw new Error(`Groq API error: ${response.status} ${response.statusText} - ${errorText}`);
  }

  const data = await response.json();
  console.log('Groq API response received, choices length:', data.choices?.length || 0);
  
  const content = data.choices[0]?.message?.content;

  if (!content) {
    console.error('No content in Groq response:', data);
    throw new Error('No content received from Groq API');
  }
  
  console.log('Groq content received, length:', content.length);

  try {
    // Clean the content - remove markdown code blocks and extra text
    let cleanContent = content.trim();
    
    // Remove markdown code blocks
    if (cleanContent.startsWith('```json')) {
      cleanContent = cleanContent.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleanContent.startsWith('```')) {
      cleanContent = cleanContent.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }
    
    // Find JSON object if there's extra text
    const jsonStart = cleanContent.indexOf('{');
    const jsonEnd = cleanContent.lastIndexOf('}');
    if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
      cleanContent = cleanContent.substring(jsonStart, jsonEnd + 1);
    }
    
    console.log('Attempting to parse cleaned content:', cleanContent.substring(0, 200) + '...');
    
    const parsedQuiz = JSON.parse(cleanContent);
    
    if (!parsedQuiz.title || !parsedQuiz.questions || !parsedQuiz.outcomes) {
      console.error('Invalid quiz structure:', parsedQuiz);
      throw new Error('Invalid quiz structure from AI');
    }

    if (!Array.isArray(parsedQuiz.questions) || !Array.isArray(parsedQuiz.outcomes)) {
      console.error('Questions or outcomes not arrays:', parsedQuiz);
      throw new Error('Questions and outcomes must be arrays');
    }

    console.log('Successfully parsed Groq response');
    return parsedQuiz;
  } catch (parseError) {
    console.error('Failed to parse AI response. Raw content:', content);
    console.error('Parse error:', parseError);
    throw new Error(`Invalid JSON response from AI: ${parseError instanceof Error ? parseError.message : String(parseError)}`);
  }
}

// Template function completely removed - we ONLY use Groq AI now
