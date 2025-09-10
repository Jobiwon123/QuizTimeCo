const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Curated list of fun, engaging quiz topics
const curatedQuizTopics = [
  {
    description: "Which Disney Princess are you? Find out which Disney Princess matches your personality, dreams, and style!",
    expectedSlug: "which-disney-princess-are-you"
  },
  {
    description: "What type of coffee matches your personality? Discover if you're an espresso, latte, cappuccino, or cold brew person!",
    expectedSlug: "what-coffee-matches-your-personality"
  },
  {
    description: "Which Harry Potter house do you belong in? Take the ultimate sorting quiz to find your Hogwarts house!",
    expectedSlug: "which-harry-potter-house"
  },
  {
    description: "What's your ideal vacation destination? Find out if you're a beach, mountain, city, or adventure traveler!",
    expectedSlug: "whats-your-ideal-vacation"
  },
  {
    description: "Which season matches your personality? Discover if you're spring, summer, fall, or winter vibes!",
    expectedSlug: "which-season-matches-you"
  },
  {
    description: "What type of dog breed are you? Find out which dog breed matches your personality and lifestyle!",
    expectedSlug: "what-dog-breed-are-you"
  },
  {
    description: "Which Marvel superhero are you? Discover which Avenger matches your powers and personality!",
    expectedSlug: "which-marvel-superhero-are-you"
  }
];

// Function to generate quiz using AI service
async function generateQuizWithAI(description) {
  try {
    console.log(`🤖 Generating quiz: "${description}"`);
    
    const response = await fetch('http://localhost:3000/api/create-instant-quiz', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        description: description
      }),
    });

    const data = await response.json();
    
    if (data.ok) {
      console.log(`✅ Successfully generated: "${data.quiz.title}"`);
      return data.quiz;
    } else {
      console.error(`❌ Failed to generate quiz: ${data.error}`);
      return null;
    }
  } catch (error) {
    console.error(`❌ Error generating quiz: ${error.message}`);
    return null;
  }
}

// Function to create quiz manually if AI fails
async function createManualQuiz(description, slug) {
  console.log(`📝 Creating manual quiz for: ${description}`);
  
  // Extract topic from description for manual creation
  let title, outcomes, questions;
  
  if (description.includes("Disney Princess")) {
    title = "Which Disney Princess Are You?";
    outcomes = [
      { key: 'belle', title: "You're Belle! 📚", blurb: 'Intelligent, independent, and always ready for adventure. You see beauty in the unexpected!' },
      { key: 'ariel', title: "You're Ariel! 🧜‍♀️", blurb: 'Curious, brave, and always dreaming of new worlds. You follow your heart wherever it leads!' },
      { key: 'mulan', title: "You're Mulan! ⚔️", blurb: 'Strong, determined, and fiercely loyal. You break barriers and fight for what\'s right!' },
      { key: 'elsa', title: "You're Elsa! ❄️", blurb: 'Powerful, graceful, and learning to embrace who you are. You create your own magic!' }
    ];
    questions = [
      {
        text: "What's your ideal way to spend a day?",
        options: [
          { text: "Reading in a cozy library", score: { belle: 2 } },
          { text: "Exploring underwater caves", score: { ariel: 2 } },
          { text: "Training and practicing skills", score: { mulan: 2 } },
          { text: "Creating something beautiful", score: { elsa: 2 } }
        ]
      },
      {
        text: "What's your greatest strength?",
        options: [
          { text: "My intelligence and curiosity", score: { belle: 2 } },
          { text: "My adventurous spirit", score: { ariel: 2 } },
          { text: "My determination and courage", score: { mulan: 2 } },
          { text: "My creativity and independence", score: { elsa: 2 } }
        ]
      },
      {
        text: "Pick a color palette:",
        options: [
          { text: "Warm golds and rich browns", score: { belle: 2 } },
          { text: "Ocean blues and seafoam greens", score: { ariel: 2 } },
          { text: "Bold reds and warrior blacks", score: { mulan: 2 } },
          { text: "Icy blues and pristine whites", score: { elsa: 2 } }
        ]
      }
    ];
  } else {
    // Generic fallback
    title = "Fun Personality Quiz";
    outcomes = [
      { key: 'option1', title: "You're Amazing! ✨", blurb: 'You have a wonderful and unique personality!' },
      { key: 'option2', title: "You're Fantastic! 🌟", blurb: 'Your energy and spirit are truly special!' },
      { key: 'option3', title: "You're Incredible! 💫", blurb: 'You bring something special to every situation!' },
      { key: 'option4', title: "You're Outstanding! 🎉", blurb: 'Your personality shines bright in everything you do!' }
    ];
    questions = [
      {
        text: "What's your vibe?",
        options: [
          { text: "Calm and thoughtful", score: { option1: 2 } },
          { text: "Energetic and bold", score: { option2: 2 } },
          { text: "Creative and unique", score: { option3: 2 } },
          { text: "Fun and spontaneous", score: { option4: 2 } }
        ]
      }
    ];
  }

  // Create the quiz in database
  const quiz = await prisma.quiz.create({
    data: {
      title,
      slug,
      description: description.split('?')[0] + '!',
      status: 'PUBLISHED',
      outcomes: {
        create: outcomes.map(outcome => ({
          key: outcome.key,
          title: outcome.title,
          blurb: outcome.blurb,
          recsJson: JSON.stringify([
            { label: 'Shop your style', href: '#', tag: 'affiliate' },
            { label: 'Free personality guide', href: '#', tag: 'leadmagnet' }
          ])
        }))
      }
    }
  });

  // Create questions
  for (let i = 0; i < questions.length; i++) {
    const questionData = questions[i];
    const createdQ = await prisma.question.create({
      data: {
        quizId: quiz.id,
        index: i,
        text: questionData.text,
      }
    });

    for (let j = 0; j < questionData.options.length; j++) {
      const optionData = questionData.options[j];
      await prisma.option.create({
        data: {
          questionId: createdQ.id,
          index: j,
          text: optionData.text,
          scoreJson: JSON.stringify(optionData.score || {}),
        }
      });
    }
  }

  return quiz;
}

async function main() {
  console.log('🌟 Starting fresh quiz generation with curated topics...');
  
  let successCount = 0;
  let failCount = 0;
  
  for (const topic of curatedQuizTopics) {
    try {
      // Try AI generation first
      let quiz = await generateQuizWithAI(topic.description);
      
      // If AI fails, create manually
      if (!quiz) {
        console.log(`🔄 AI failed, creating manual quiz...`);
        quiz = await createManualQuiz(topic.description, topic.expectedSlug);
      }
      
      if (quiz) {
        successCount++;
        console.log(`✅ Quiz created: "${quiz.title}"`);
      } else {
        failCount++;
        console.log(`❌ Failed to create quiz for: ${topic.description}`);
      }
      
      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (error) {
      failCount++;
      console.error(`❌ Error creating quiz: ${error.message}`);
    }
  }
  
  console.log(`\n🎉 Quiz generation complete!`);
  console.log(`✅ Successfully created: ${successCount} quizzes`);
  console.log(`❌ Failed: ${failCount} quizzes`);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });