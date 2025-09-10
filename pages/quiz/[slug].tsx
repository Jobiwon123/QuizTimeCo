import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import AffiliateRecommendations from '../../components/AffiliateRecommendations';
import { ResultsPageAd, InContentAd } from '../../components/AdSenseAd';
import QuizAnalysisAnimation from '../../components/QuizAnalysisAnimation';

interface Option {
  id: string;
  index: number;
  text: string;
  tag: string | null;
  score: Record<string, number>;
}

interface Question {
  id: string;
  index: number;
  text: string;
  options: Option[];
}

interface Outcome {
  key: string;
  title: string;
  blurb: string;
  imageUrl?: string;
  recs: any[];
}

interface Quiz {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  coverImage: string | null;
  questions: Question[];
  outcomes: Outcome[];
}

interface QuizPageProps {
  quiz: Quiz | null;
  error?: string;
}

export default function QuizPage({ quiz, error }: QuizPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [email, setEmail] = useState('');
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [sessionId] = useState(() => Math.random().toString(36).substring(2, 15));
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [showResultReveal, setShowResultReveal] = useState(false);
  
  // Email to friend states
  const [showEmailFriend, setShowEmailFriend] = useState(false);
  const [friendEmail, setFriendEmail] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [isEmailSending, setIsEmailSending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  // Track quiz start
  useEffect(() => {
    if (quiz) {
      trackEvent('quiz_started', {
        quizSlug: quiz.slug,
        sessionId
      });
    }
  }, [quiz, sessionId]);

  const trackEvent = async (event: string, data: any = {}) => {
    try {
      await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event,
          timestamp: new Date().toISOString(),
          sessionId,
          ...data
        })
      });
    } catch (error) {
      console.error('Analytics tracking error:', error);
    }
  };

  if (error || !quiz) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Quiz Not Found</h1>
          <p className="text-gray-600 mb-6">{error || 'This quiz might not exist or is not published yet.'}</p>
          <Link href="/" className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAnswerSelect = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: optionIndex
    }));

    // Track question answered
    trackEvent('question_answered', {
      quizSlug: quiz.slug,
      questionIndex: currentQuestion,
      optionIndex,
      sessionId
    });
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setShowAnalysis(true);
    
    try {
      const response = await fetch(`/api/quiz/${quiz.slug}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          answers,
          email: showEmailCapture ? email : null,
          consentMarketing
        }),
      });

      const data = await response.json();
      if (data.ok) {
        // Store result but don't show it yet
        setResult(data.result);
        
        // Track quiz completion
        trackEvent('quiz_completed', {
          quizSlug: quiz.slug,
          outcome: data.result.outcome.key,
          sessionId
        });
      } else {
        console.error('Error submitting quiz:', data.error);
        setShowAnalysis(false);
      }
    } catch (error) {
      console.error('Error submitting quiz:', error);
      setShowAnalysis(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAnalysisComplete = () => {
    setShowAnalysis(false);
    setShowResultReveal(true);
    
    // Trigger dramatic result reveal after a short delay
    setTimeout(() => {
      setShowResultReveal(false);
    }, 2000);
  };

  const handleEmailSubmit = async () => {
    if (!email.trim()) return;
    
    try {
      await fetch(`/api/quiz/${quiz.slug}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          answers,
          email: email.trim(),
          consentMarketing
        }),
      });
      setShowEmailCapture(false);
      
      // Track email capture
      trackEvent('email_captured', {
        quizSlug: quiz.slug,
        outcome: result?.outcome?.key,
        sessionId
      });
    } catch (error) {
      console.error('Error submitting email:', error);
    }
  };

  const handleEmailToFriend = async () => {
    if (!friendEmail.trim() || !senderEmail.trim()) {
      alert('Please enter both email addresses');
      return;
    }

    setIsEmailSending(true);
    
    try {
      const response = await fetch('/api/email-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          friendEmail: friendEmail.trim(),
          senderEmail: senderEmail.trim(),
          quizTitle: quiz.title,
          resultTitle: result.outcome.title,
          resultBlurb: result.outcome.blurb,
          quizUrl: window.location.href
        }),
      });

      const data = await response.json();
      
      if (data.ok) {
        setEmailSent(true);
        setFriendEmail('');
        setSenderEmail('');
        
        // Track email to friend
        trackEvent('email_to_friend', {
          quizSlug: quiz.slug,
          outcome: result.outcome.key,
          sessionId
        });
        
        setTimeout(() => {
          setShowEmailFriend(false);
          setEmailSent(false);
        }, 3000);
      } else {
        alert(data.error || 'Failed to send email');
      }
    } catch (error) {
      console.error('Error sending email to friend:', error);
      alert('Failed to send email. Please try again.');
    } finally {
      setIsEmailSending(false);
    }
  };

  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;
  const currentQ = quiz.questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];

  // Show analysis animation
  if (showAnalysis) {
    return (
      <QuizAnalysisAnimation
        onComplete={handleAnalysisComplete}
        quizTitle={quiz.title}
      />
    );
  }

  // Show dramatic result reveal
  if (showResultReveal && result) {
    return (
      <div className="min-h-screen bg-cyan-400 relative overflow-hidden flex items-center justify-center">
        {/* Confetti Animation */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 bg-pink-500 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${0.5 + Math.random() * 1}s`
              }}
            />
          ))}
        </div>

        {/* Dramatic Result Reveal */}
        <div className="text-center px-6 max-w-lg mx-auto relative z-10">
          <div className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-gray-800 animate-pulse">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h1 className="text-3xl font-black text-gray-800 mb-4 animate-pulse">
              YOUR RESULT IS...
            </h1>
            <div className="text-4xl font-black bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent animate-bounce">
              {result.outcome.title}
            </div>
          </div>
        </div>

        {/* Pink Wavy Border */}
        <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden">
          <svg viewBox="0 0 400 50" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0,25 Q50,5 100,25 T200,25 T300,25 T400,25 L400,50 L0,50 Z" fill="#EC4899" className="animate-pulse" />
          </svg>
        </div>
      </div>
    );
  }

  if (result) {
    return (
      <>
        <Head>
          <title>{result.outcome.title} - {quiz.title} | Quiz Time Co</title>
          <meta name="description" content={result.outcome.blurb} />
          <meta name="keywords" content={`${quiz.title}, quiz result, ${result.outcome.key}, personality quiz, teen quiz`} />
          
          {/* Open Graph */}
          <meta property="og:title" content={`${result.outcome.title} - ${quiz.title}`} />
          <meta property="og:description" content={result.outcome.blurb} />
          <meta property="og:type" content="article" />
          <meta property="og:url" content={`https://quiztimeco.com/quiz/${quiz.slug}`} />
          <meta property="og:image" content="https://quiztimeco.com/quiz-result-og.jpg" />
          
          {/* Twitter */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={`${result.outcome.title} - ${quiz.title}`} />
          <meta name="twitter:description" content={result.outcome.blurb} />
          <meta name="twitter:image" content="https://quiztimeco.com/quiz-result-og.jpg" />
        </Head>

        <div className="min-h-screen bg-cyan-400 relative overflow-hidden">
          {/* TikTok-style Header */}
          <header className="pt-8 pb-6 px-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-4">
                <div className="relative">
                  <h1 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight transform -skew-y-1"
                      style={{
                        textShadow: '3px 3px 0px rgba(0,0,0,0.3), 6px 6px 0px rgba(0,0,0,0.1)',
                        fontFamily: 'Arial Black, sans-serif'
                      }}>
                    QUIZ
                  </h1>
                </div>
                <div className="relative ml-1">
                  <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent tracking-tight transform skew-y-1"
                      style={{
                        textShadow: '3px 3px 0px rgba(219,39,119,0.3), 6px 6px 0px rgba(219,39,119,0.1)',
                        fontFamily: 'Arial Black, sans-serif'
                      }}>
                    TIME
                  </h1>
                </div>
              </div>
            </div>
          </header>

          <div className="px-6 pb-20">
            {/* Results Card - TikTok Style */}
            <div className="bg-white rounded-3xl p-8 mb-8 shadow-lg border-4 border-gray-800 max-w-lg mx-auto text-center">
              {result.outcome.imageUrl ? (
                <div className="mb-6">
                  <img
                    src={result.outcome.imageUrl}
                    alt={result.outcome.title}
                    className="w-full h-48 object-cover rounded-2xl border-4 border-gray-800"
                  />
                </div>
              ) : (
                <div className="text-4xl mb-4">🎉</div>
              )}
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                {result.outcome.title}
              </h1>
              <p className="text-lg text-gray-700 leading-relaxed">
                {result.outcome.blurb}
              </p>
            </div>

            {/* Affiliate Shopping Section - TikTok Style */}
            <div className="bg-white rounded-3xl p-6 mb-6 shadow-lg border-4 border-gray-800 max-w-lg mx-auto text-center">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                🛍️ Shop Your {result.outcome.key.charAt(0).toUpperCase() + result.outcome.key.slice(1)} Vibe
              </h3>
              <p className="text-gray-700 mb-4 font-medium">
                Get items that perfectly match your personality!
              </p>
              <AffiliateRecommendations
                outcome={result.outcome.key}
                quizSlug={quiz.slug}
                className=""
              />
            </div>

            {/* AdSense Ad - Prominent Placement */}
            <div className="bg-white rounded-3xl p-4 mb-6 shadow-lg border-4 border-gray-800 max-w-lg mx-auto text-center">
              <p className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">Advertisement</p>
              <div className="bg-gray-100 rounded-2xl p-4 border-2 border-gray-300">
                <ResultsPageAd
                  outcome={result.outcome.key}
                  className=""
                />
              </div>
            </div>

            {/* Email Capture - TikTok Style */}
            {!showEmailCapture ? (
              <div className="bg-white rounded-3xl p-6 mb-6 shadow-lg border-4 border-gray-800 max-w-lg mx-auto text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Want personalized recommendations?
                </h3>
                <p className="text-gray-700 mb-4">
                  Get curated content based on your results!
                </p>
                <button
                  onClick={() => setShowEmailCapture(true)}
                  className="bg-pink-500 text-white px-6 py-3 rounded-full font-bold hover:bg-pink-600 transition-colors shadow-lg border-4 border-gray-800"
                  style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
                >
                  Yes, I'm interested!
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-6 mb-6 shadow-lg border-4 border-gray-800 max-w-lg mx-auto">
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  Get Your Personalized Recommendations
                </h3>
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border-4 border-gray-800 focus:border-pink-500 outline-none text-lg font-medium"
                  />
                  <label className="flex items-center gap-2 text-gray-700 font-medium">
                    <input
                      type="checkbox"
                      checked={consentMarketing}
                      onChange={(e) => setConsentMarketing(e.target.checked)}
                      className="w-5 h-5 rounded border-4 border-gray-800 text-pink-500 focus:ring-pink-500"
                    />
                    I'd like to receive quiz updates and recommendations
                  </label>
                  <div className="flex gap-3">
                    <button
                      onClick={handleEmailSubmit}
                      disabled={!email.trim()}
                      className="flex-1 bg-pink-500 text-white px-4 py-3 rounded-full font-bold hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg border-4 border-gray-800"
                      style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
                    >
                      Get Recommendations
                    </button>
                    <button
                      onClick={() => setShowEmailCapture(false)}
                      className="px-4 py-3 text-gray-800 hover:text-gray-600 transition-colors font-bold"
                    >
                      Skip
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Social Sharing - TikTok Style */}
            <div className="bg-white rounded-3xl p-6 mb-6 shadow-lg border-4 border-gray-800 max-w-lg mx-auto text-center">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                Share Your Result
              </h3>
              <div className="flex justify-center gap-3 mb-4">
                <button
                  onClick={() => {
                    const text = `I just took "${quiz.title}" and got: ${result.outcome.title}! Take the quiz yourself:`;
                    const url = window.location.href.replace('/quiz/', '/quiz/');
                    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
                    
                    // Track social share
                    trackEvent('social_share', {
                      quizSlug: quiz.slug,
                      outcome: result.outcome.key,
                      platform: 'twitter',
                      sessionId
                    });
                  }}
                  className="bg-blue-500 text-white px-4 py-3 rounded-full font-bold hover:bg-blue-600 transition-colors shadow-lg border-4 border-gray-800 text-sm"
                  style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
                >
                  Twitter
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                    
                    // Track link copy
                    trackEvent('social_share', {
                      quizSlug: quiz.slug,
                      outcome: result.outcome.key,
                      platform: 'copy_link',
                      sessionId
                    });
                  }}
                  className="bg-gray-800 text-white px-4 py-3 rounded-full font-bold hover:bg-gray-700 transition-colors shadow-lg border-4 border-gray-900 text-sm"
                  style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}
                >
                  Copy Link
                </button>
                <button
                  onClick={() => setShowEmailFriend(true)}
                  className="bg-green-500 text-white px-4 py-3 rounded-full font-bold hover:bg-green-600 transition-colors shadow-lg border-4 border-gray-800 text-sm"
                  style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
                >
                  📧 Email Friend
                </button>
              </div>
            </div>

            {/* Email to Friend Modal */}
            {showEmailFriend && (
              <div className="bg-white rounded-3xl p-6 mb-6 shadow-lg border-4 border-gray-800 max-w-lg mx-auto">
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                  📧 Email This Quiz to a Friend
                </h3>
                
                {emailSent ? (
                  <div className="text-center">
                    <div className="text-4xl mb-3">✅</div>
                    <p className="text-green-600 font-bold text-lg">Email sent successfully!</p>
                    <p className="text-gray-600 text-sm">Your friend will receive the quiz link shortly.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">Friend's Email:</label>
                      <input
                        type="email"
                        placeholder="friend@example.com"
                        value={friendEmail}
                        onChange={(e) => setFriendEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border-4 border-gray-800 focus:border-green-500 outline-none text-lg font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-bold mb-2">Your Email:</label>
                      <input
                        type="email"
                        placeholder="your@example.com"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border-4 border-gray-800 focus:border-green-500 outline-none text-lg font-medium"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={handleEmailToFriend}
                        disabled={!friendEmail.trim() || !senderEmail.trim() || isEmailSending}
                        className="flex-1 bg-green-500 text-white px-4 py-3 rounded-full font-bold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-lg border-4 border-gray-800"
                        style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
                      >
                        {isEmailSending ? 'Sending...' : 'Send Email 📧'}
                      </button>
                      <button
                        onClick={() => setShowEmailFriend(false)}
                        className="px-4 py-3 text-gray-800 hover:text-gray-600 transition-colors font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="text-center">
              <Link
                href="/"
                className="inline-block bg-gray-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-700 transition-all shadow-lg border-4 border-gray-900"
                style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}
              >
                Take Another Quiz
              </Link>
            </div>
          </div>

          {/* Pink Wavy Border at Bottom - Exact TikTok Style */}
          <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden">
            <svg
              viewBox="0 0 400 50"
              className="w-full h-full"
              preserveAspectRatio="none"
            >
              <path
                d="M0,25 Q50,5 100,25 T200,25 T300,25 T400,25 L400,50 L0,50 Z"
                fill="#EC4899"
                className="animate-pulse"
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{quiz.title} | Quiz Time Co</title>
        <meta name="description" content={quiz.description || `Take the ${quiz.title} quiz and discover something new about yourself!`} />
      </Head>

      <div className="min-h-screen bg-cyan-400 relative overflow-hidden">
        {/* TikTok-style Header with 3D Logo */}
        <header className="pt-8 pb-6 px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-4">
              <div className="relative">
                <h1 className="text-6xl md:text-7xl font-black text-gray-800 tracking-tight transform -skew-y-1"
                    style={{
                      textShadow: '4px 4px 0px rgba(0,0,0,0.3), 8px 8px 0px rgba(0,0,0,0.1)',
                      fontFamily: 'Arial Black, sans-serif'
                    }}>
                  QUIZ
                </h1>
              </div>
              <div className="relative ml-2">
                <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent tracking-tight transform skew-y-1"
                    style={{
                      textShadow: '4px 4px 0px rgba(219,39,119,0.3), 8px 8px 0px rgba(219,39,119,0.1)',
                      fontFamily: 'Arial Black, sans-serif'
                    }}>
                  TIME
                </h1>
              </div>
            </div>
            
            {/* Progress indicator */}
            <div className="text-gray-700 font-bold text-lg">
              Question {currentQuestion + 1} of {quiz.questions.length}
            </div>
          </div>
        </header>

        {/* TikTok-style Quiz Content */}
        <div className="px-6 pb-20">
          {/* Question Card - Exact TikTok Style */}
          <div className="bg-white rounded-3xl p-8 mb-8 shadow-lg border-4 border-gray-800 max-w-lg mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center leading-tight">
              {currentQuestion + 1}. {currentQ.text}
            </h2>
          </div>

          {/* Answer Options - Exact TikTok Style */}
          <div className="space-y-4 max-w-lg mx-auto">
            {currentQ.options.map((option, index) => (
              <button
                key={option.id}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-6 rounded-3xl text-center font-bold text-lg md:text-xl transition-all duration-300 border-4 ${
                  selectedAnswer === index
                    ? 'bg-pink-500 text-white border-gray-800 shadow-lg scale-105'
                    : 'bg-white text-gray-800 border-gray-800 hover:bg-gray-50 shadow-md'
                }`}
                style={{
                  textShadow: selectedAnswer === index ? '2px 2px 0px rgba(0,0,0,0.2)' : 'none'
                }}
              >
                {String.fromCharCode(65 + index)}) {option.text}
              </button>
            ))}
          </div>

          {/* TikTok-style Navigation */}
          <div className="flex justify-center gap-4 mt-12">
            {currentQuestion > 0 && (
              <button
                onClick={handlePrevious}
                className="w-14 h-14 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-700 transition-colors shadow-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            <button
              onClick={handleNext}
              disabled={selectedAnswer === undefined || isSubmitting}
              className="bg-gray-800 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg border-4 border-gray-900"
              style={{
                textShadow: '2px 2px 0px rgba(0,0,0,0.3)'
              }}
            >
              {isSubmitting ? (
                'Loading...'
              ) : currentQuestion === quiz.questions.length - 1 ? (
                'Get Results! ✨'
              ) : (
                'Next →'
              )}
            </button>
          </div>
        </div>

        {/* Pink Wavy Border at Bottom - Exact TikTok Style */}
        <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden">
          <svg
            viewBox="0 0 400 50"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0,25 Q50,5 100,25 T200,25 T300,25 T400,25 L400,50 L0,50 Z"
              fill="#EC4899"
              className="animate-pulse"
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const { slug } = params as { slug: string };

  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3001'}/api/quiz/${slug}`);
    const data = await response.json();

    if (!data.ok) {
      return {
        props: {
          quiz: null,
          error: data.error || 'Quiz not found'
        }
      };
    }

    return {
      props: {
        quiz: data.quiz
      }
    };
  } catch (error) {
    console.error('Error fetching quiz:', error);
    return {
      props: {
        quiz: null,
        error: 'Failed to load quiz'
      }
    };
  }
};