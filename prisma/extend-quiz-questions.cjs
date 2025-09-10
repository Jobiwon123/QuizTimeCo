const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Additional question templates for different quiz types
const questionTemplates = {
  personality: [
    {
      text: "Your ideal weekend activity:",
      options: [
        { text: "Cozy movie marathon at home", score: { option1: 1 } },
        { text: "Adventure and exploring new places", score: { option2: 1 } },
        { text: "Creative projects and art", score: { option3: 1 } },
        { text: "Socializing with friends", score: { option4: 1 } }
      ]
    },
    {
      text: "Pick a superpower:",
      options: [
        { text: "Mind reading", score: { option1: 1 } },
        { text: "Time travel", score: { option2: 1 } },
        { text: "Invisibility", score: { option3: 1 } },
        { text: "Flying", score: { option4: 1 } }
      ]
    },
    {
      text: "Your dream vacation:",
      options: [
        { text: "Peaceful cabin in the mountains", score: { option1: 1 } },
        { text: "Exciting city adventure", score: { option2: 1 } },
        { text: "Cultural museum tour", score: { option3: 1 } },
        { text: "Beach party with friends", score: { option4: 1 } }
      ]
    },
    {
      text: "Your go-to comfort food:",
      options: [
        { text: "Warm soup and bread", score: { option1: 1 } },
        { text: "Spicy street food", score: { option2: 1 } },
        { text: "Artisanal cheese and wine", score: { option3: 1 } },
        { text: "Pizza with friends", score: { option4: 1 } }
      ]
    },
    {
      text: "Your ideal living space:",
      options: [
        { text: "Cozy cottage with a garden", score: { option1: 1 } },
        { text: "Modern loft in the city", score: { option2: 1 } },
        { text: "Historic home with character", score: { option3: 1 } },
        { text: "Shared space with roommates", score: { option4: 1 } }
      ]
    },
    {
      text: "Your favorite time of day:",
      options: [
        { text: "Early morning with coffee", score: { option1: 1 } },
        { text: "Afternoon energy boost", score: { option2: 1 } },
        { text: "Golden hour sunset", score: { option3: 1 } },
        { text: "Late night conversations", score: { option4: 1 } }
      ]
    },
    {
      text: "Your approach to challenges:",
      options: [
        { text: "Take time to think it through", score: { option1: 1 } },
        { text: "Jump in and figure it out", score: { option2: 1 } },
        { text: "Research all possible solutions", score: { option3: 1 } },
        { text: "Ask friends for advice", score: { option4: 1 } }
      ]
    }
  ]
};

async function main() {
  console.log('Extending quiz questions to 5-10 questions each...');
  
  const quizzes = await prisma.quiz.findMany({
    include: {
      questions: {
        include: { options: true },
        orderBy: { index: 'asc' }
      },
      outcomes: true
    }
  });
  
  for (const quiz of quizzes) {
    const currentQuestionCount = quiz.questions.length;
    
    if (currentQuestionCount < 5) {
      const questionsToAdd = 5 - currentQuestionCount;
      console.log(`Quiz "${quiz.title}" has ${currentQuestionCount} questions, adding ${questionsToAdd} more...`);
      
      // Add questions from templates
      for (let i = 0; i < questionsToAdd; i++) {
        const templateIndex = i % questionTemplates.personality.length;
        const questionTemplate = questionTemplates.personality[templateIndex];
        
        const createdQ = await prisma.question.create({
          data: {
            quizId: quiz.id,
            index: currentQuestionCount + i,
            text: questionTemplate.text,
          }
        });
        
        for (let j = 0; j < questionTemplate.options.length; j++) {
          const optionTemplate = questionTemplate.options[j];
          
          // Map generic scores to actual outcome keys
          const outcomeKeys = quiz.outcomes.map(o => o.key);
          const scoreMapping = {};
          
          if (outcomeKeys.length >= 4) {
            scoreMapping[outcomeKeys[j % outcomeKeys.length]] = 1;
          } else {
            // For quizzes with fewer outcomes, distribute scores
            outcomeKeys.forEach((key, index) => {
              if (index === j % outcomeKeys.length) {
                scoreMapping[key] = 1;
              }
            });
          }
          
          await prisma.option.create({
            data: {
              questionId: createdQ.id,
              index: j,
              text: optionTemplate.text,
              scoreJson: JSON.stringify(scoreMapping),
            }
          });
        }
      }
      
      console.log(`Extended quiz "${quiz.title}" to ${currentQuestionCount + questionsToAdd} questions`);
    } else {
      console.log(`Quiz "${quiz.title}" already has ${currentQuestionCount} questions - no changes needed`);
    }
  }
  
  console.log('Quiz extension complete!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });