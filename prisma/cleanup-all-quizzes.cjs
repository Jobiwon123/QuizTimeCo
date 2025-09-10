const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🧹 Starting complete quiz database cleanup...');
  
  try {
    // Delete all options first (due to foreign key constraints)
    const deletedOptions = await prisma.option.deleteMany({});
    console.log(`✅ Deleted ${deletedOptions.count} options`);
    
    // Delete all questions
    const deletedQuestions = await prisma.question.deleteMany({});
    console.log(`✅ Deleted ${deletedQuestions.count} questions`);
    
    // Delete all outcomes
    const deletedOutcomes = await prisma.outcome.deleteMany({});
    console.log(`✅ Deleted ${deletedOutcomes.count} outcomes`);
    
    // Finally delete all quizzes
    const deletedQuizzes = await prisma.quiz.deleteMany({});
    console.log(`✅ Deleted ${deletedQuizzes.count} quizzes`);
    
    console.log('🎉 Database cleanup complete! Ready for fresh content.');
    
  } catch (error) {
    console.error('❌ Error during cleanup:', error);
    throw error;
  }
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });