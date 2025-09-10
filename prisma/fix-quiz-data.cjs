const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Fixing incomplete quiz data...');
  
  // Get all quizzes and check for missing questions
  const quizzes = await prisma.quiz.findMany({
    include: {
      questions: {
        include: {
          options: true
        }
      },
      outcomes: true
    }
  });
  
  for (const quiz of quizzes) {
    if (quiz.questions.length === 0) {
      console.log(`Quiz "${quiz.title}" has no questions, adding default questions...`);
      
      // Add default questions for quizzes without questions
      const defaultQuestions = [
        {
          text: "What's your vibe?",
          options: [
            { text: "Chill and relaxed", score: { option1: 2 } },
            { text: "Energetic and bold", score: { option2: 2 } },
            { text: "Mysterious and deep", score: { option3: 2 } },
            { text: "Fun and spontaneous", score: { option4: 2 } }
          ]
        },
        {
          text: "Pick a color palette:",
          options: [
            { text: "Soft pastels", score: { option1: 2 } },
            { text: "Bold and bright", score: { option2: 2 } },
            { text: "Dark and moody", score: { option3: 2 } },
            { text: "Rainbow chaos", score: { option4: 2 } }
          ]
        },
        {
          text: "Your ideal weekend:",
          options: [
            { text: "Cozy at home", score: { option1: 2 } },
            { text: "Adventure and excitement", score: { option2: 2 } },
            { text: "Something artistic", score: { option3: 2 } },
            { text: "Spontaneous plans", score: { option4: 2 } }
          ]
        }
      ];
      
      // Create questions for this quiz
      for (let i = 0; i < defaultQuestions.length; i++) {
        const questionData = defaultQuestions[i];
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
      
      console.log(`Added default questions to quiz: ${quiz.title}`);
    }
    
    // Ensure quiz has outcomes
    if (quiz.outcomes.length === 0) {
      console.log(`Quiz "${quiz.title}" has no outcomes, adding default outcomes...`);
      
      const defaultOutcomes = [
        { key: 'option1', title: 'You\'re Option 1! ✨', blurb: 'You have a unique and wonderful personality!' },
        { key: 'option2', title: 'You\'re Option 2! 🌟', blurb: 'Your energy is infectious and amazing!' },
        { key: 'option3', title: 'You\'re Option 3! 💫', blurb: 'You bring depth and meaning to everything!' },
        { key: 'option4', title: 'You\'re Option 4! 🎉', blurb: 'You make life fun and exciting for everyone!' }
      ];
      
      for (const outcome of defaultOutcomes) {
        await prisma.outcome.create({
          data: {
            quizId: quiz.id,
            key: outcome.key,
            title: outcome.title,
            blurb: outcome.blurb,
            recsJson: JSON.stringify([
              { label: 'Shop your style', href: '#', tag: 'affiliate' },
              { label: 'Free personality guide', href: '#', tag: 'leadmagnet' }
            ])
          }
        });
      }
      
      console.log(`Added default outcomes to quiz: ${quiz.title}`);
    }
  }
  
  console.log('Quiz data fix complete!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });