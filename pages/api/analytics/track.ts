import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../lib/prisma';

interface AnalyticsEvent {
  event: string;
  quizSlug?: string;
  outcome?: string;
  productId?: string;
  productCategory?: string;
  questionIndex?: number;
  optionIndex?: number;
  timestamp: string;
  userAgent?: string;
  ip?: string;
  sessionId?: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const {
      event,
      quizSlug,
      outcome,
      productId,
      productCategory,
      questionIndex,
      optionIndex,
      timestamp,
      sessionId
    } = req.body;

    // Create analytics event object
    const analyticsEvent: AnalyticsEvent = {
      event,
      quizSlug,
      outcome,
      productId,
      productCategory,
      questionIndex,
      optionIndex,
      timestamp,
      sessionId,
      userAgent: req.headers['user-agent'],
      ip: req.headers['x-forwarded-for'] as string || req.connection.remoteAddress
    };

    // Log the event for debugging
    console.log('[Analytics]', analyticsEvent);

    // In production, you would store this in a dedicated analytics table
    // For now, we'll create a simple log entry
    
    // Track different types of events
    switch (event) {
      case 'quiz_started':
        await trackQuizStarted(analyticsEvent);
        break;
      case 'question_answered':
        await trackQuestionAnswered(analyticsEvent);
        break;
      case 'quiz_completed':
        await trackQuizCompleted(analyticsEvent);
        break;
      case 'email_captured':
        await trackEmailCaptured(analyticsEvent);
        break;
      case 'affiliate_click':
        await trackAffiliateClick(analyticsEvent);
        break;
      case 'social_share':
        await trackSocialShare(analyticsEvent);
        break;
      default:
        console.log('[Analytics] Unknown event type:', event);
    }

    // Send to external analytics services
    await sendToExternalServices(analyticsEvent);

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Analytics tracking error:', error);
    return res.status(500).json({ ok: false, error: 'Internal server error' });
  }
}

async function trackQuizStarted(event: AnalyticsEvent) {
  // Track quiz engagement metrics
  console.log(`[Analytics] Quiz started: ${event.quizSlug} by ${event.ip}`);
}

async function trackQuestionAnswered(event: AnalyticsEvent) {
  // Track question-level engagement
  console.log(`[Analytics] Question ${event.questionIndex} answered with option ${event.optionIndex} in quiz ${event.quizSlug}`);
}

async function trackQuizCompleted(event: AnalyticsEvent) {
  // Track completion rates and outcomes
  console.log(`[Analytics] Quiz completed: ${event.quizSlug} with outcome: ${event.outcome}`);
}

async function trackEmailCaptured(event: AnalyticsEvent) {
  // Track email conversion rates
  console.log(`[Analytics] Email captured for quiz: ${event.quizSlug} with outcome: ${event.outcome}`);
}

async function trackAffiliateClick(event: AnalyticsEvent) {
  // Track affiliate revenue potential
  console.log(`[Analytics] Affiliate click: Product ${event.productId} (${event.productCategory}) from quiz ${event.quizSlug}`);
}

async function trackSocialShare(event: AnalyticsEvent) {
  // Track viral potential
  console.log(`[Analytics] Social share: Quiz ${event.quizSlug} with outcome ${event.outcome}`);
}

async function sendToExternalServices(event: AnalyticsEvent) {
  // Google Analytics 4
  if (process.env.GOOGLE_ANALYTICS_MEASUREMENT_ID) {
    try {
      // Send to GA4 Measurement Protocol
      const response = await fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${process.env.GOOGLE_ANALYTICS_MEASUREMENT_ID}&api_secret=${process.env.GOOGLE_ANALYTICS_API_SECRET}`, {
        method: 'POST',
        body: JSON.stringify({
          client_id: event.sessionId || 'anonymous',
          events: [{
            name: event.event,
            parameters: {
              quiz_slug: event.quizSlug,
              outcome: event.outcome,
              product_id: event.productId,
              product_category: event.productCategory
            }
          }]
        })
      });
    } catch (error) {
      console.error('GA4 tracking error:', error);
    }
  }

  // Mixpanel
  if (process.env.MIXPANEL_TOKEN) {
    try {
      const mixpanelData = {
        event: event.event,
        properties: {
          token: process.env.MIXPANEL_TOKEN,
          distinct_id: event.sessionId || event.ip,
          quiz_slug: event.quizSlug,
          outcome: event.outcome,
          product_id: event.productId,
          product_category: event.productCategory,
          time: new Date(event.timestamp).getTime()
        }
      };

      await fetch('https://api.mixpanel.com/track', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([mixpanelData])
      });
    } catch (error) {
      console.error('Mixpanel tracking error:', error);
    }
  }
}