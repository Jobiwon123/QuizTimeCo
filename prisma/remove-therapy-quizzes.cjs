const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Removing therapy and mental health related quizzes...');
  
  // List of quiz slugs to remove
  const quizzesToRemove = [
    'attachment-style-spicy',
    'therapy-speak-type'
  ];
  
  for (const slug of quizzesToRemove) {
    try {
      const quiz = await prisma.quiz.findUnique({ where: { slug } });
      
      if (quiz) {
        // Delete related data first (due to foreign key constraints)
        await prisma.option.deleteMany({
          where: {
            question: {
              quizId: quiz.id
            }
          }
        });
        
        await prisma.question.deleteMany({
          where: { quizId: quiz.id }
        });
        
        await prisma.outcome.deleteMany({
          where: { quizId: quiz.id }
        });
        
        // Finally delete the quiz
        await prisma.quiz.delete({
          where: { id: quiz.id }
        });
        
        console.log(`Removed quiz: ${quiz.title}`);
      } else {
        console.log(`Quiz with slug ${slug} not found`);
      }
    } catch (error) {
      console.error(`Error removing quiz ${slug}:`, error);
    }
  }
  
  console.log('Therapy quiz removal complete!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });