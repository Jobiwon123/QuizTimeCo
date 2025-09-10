import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../lib/prisma';
import { requireAdmin } from './quizzes/_util';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    // Check admin authentication
    const auth = await requireAdmin(req, res);
    if (!auth) return;

    console.log('🧹 Starting database cleanup...');

    // Get all quizzes to analyze
    const allQuizzes = await prisma.quiz.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        description: true,
        status: true,
        createdAt: true
      }
    });

    console.log(`Found ${allQuizzes.length} total quizzes`);

    // Define patterns for problematic quizzes
    const problematicPatterns = [
      // Malformed grammar patterns
      /What's Your .+ Personality\?$/,
      /What's Your Should /i,
      /What's Your A quiz about/i,
      /Personality\? Personality/i,
      
      // Inappropriate relationship content (if you want to remove these)
      // /Should I Marry/i,
      // /break up with/i,
      
      // Generic personality patterns
      /^What's Your .+ Personality\?$/,
      /Discover your unique approach to .+ Personality/i,
      
      // Malformed titles with double question marks or weird structure
      /\?\?/,
      /What's Your .+ \? Personality/,
    ];

    const quizzesToDelete = allQuizzes.filter(quiz => {
      // Check if title matches any problematic pattern
      const hasProblematicTitle = problematicPatterns.some(pattern => 
        pattern.test(quiz.title)
      );
      
      // Check for malformed descriptions
      const hasProblematicDescription = quiz.description && (
        quiz.description.includes('Personality?') ||
        quiz.description.includes('unique approach to') ||
        quiz.description.toLowerCase().includes('should i break up') ||
        quiz.description.toLowerCase().includes('should i marry')
      );

      return hasProblematicTitle || hasProblematicDescription;
    });

    console.log(`Identified ${quizzesToDelete.length} problematic quizzes to delete:`);
    quizzesToDelete.forEach(quiz => {
      console.log(`- "${quiz.title}" (${quiz.slug})`);
    });

    // Delete the problematic quizzes
    let deletedCount = 0;
    for (const quiz of quizzesToDelete) {
      try {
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
        
        deletedCount++;
        console.log(`✅ Deleted: "${quiz.title}"`);
      } catch (error) {
        console.error(`❌ Failed to delete "${quiz.title}":`, error);
      }
    }

    // Get remaining quizzes
    const remainingQuizzes = await prisma.quiz.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        status: true
      }
    });

    console.log(`🎉 Cleanup complete!`);
    console.log(`✅ Deleted: ${deletedCount} problematic quizzes`);
    console.log(`📊 Remaining: ${remainingQuizzes.length} quizzes`);

    return res.status(200).json({
      ok: true,
      message: 'Database cleanup completed successfully',
      deleted: deletedCount,
      remaining: remainingQuizzes.length,
      remainingQuizzes: remainingQuizzes.map(q => ({
        title: q.title,
        slug: q.slug,
        status: q.status
      }))
    });

  } catch (error) {
    console.error('Error during database cleanup:', error);
    return res.status(500).json({ 
      ok: false, 
      error: 'Failed to cleanup database. Please try again.' 
    });
  }
}