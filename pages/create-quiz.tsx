import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function CreateQuiz() {
  const [quizDescription, setQuizDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuiz, setGeneratedQuiz] = useState(null);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isEmailing, setIsEmailing] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [emailMessage, setEmailMessage] = useState('');

  const handleGenerateQuiz = async () => {
    if (!quizDescription.trim()) {
      setError('Please describe the quiz you want to create');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      // Create and save the quiz instantly
      const response = await fetch('/api/create-instant-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: quizDescription.trim()
        }),
      });

      const data = await response.json();

      if (data.ok) {
        setGeneratedQuiz(data.quiz);
      } else {
        setError(data.error || 'Failed to generate quiz');
      }
    } catch (error) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateAnother = () => {
    setQuizDescription('');
    setGeneratedQuiz(null);
    setError('');
    setSaveMessage('');
    setEmailMessage('');
    setShowEmailForm(false);
    setEmailAddress('');
  };

  const handleSaveQuiz = async () => {
    if (!generatedQuiz) return;
    
    setIsSaving(true);
    setSaveMessage('');
    
    try {
      const response = await fetch('/api/save-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          quiz: generatedQuiz
        }),
      });

      const data = await response.json();
      
      if (data.ok) {
        setSaveMessage('✅ Quiz saved successfully! You can find it on the homepage.');
      } else {
        setSaveMessage('❌ Failed to save quiz. Please try again.');
      }
    } catch (error) {
      setSaveMessage('❌ Something went wrong. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEmailQuiz = async () => {
    if (!generatedQuiz || !emailAddress.trim()) {
      setEmailMessage('❌ Please enter a valid email address.');
      return;
    }
    
    setIsEmailing(true);
    setEmailMessage('');
    
    try {
      const response = await fetch('/api/email-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          quiz: generatedQuiz,
          email: emailAddress.trim()
        }),
      });

      const data = await response.json();
      
      if (data.ok) {
        setEmailMessage('✅ Quiz sent successfully!');
        setEmailAddress('');
        setShowEmailForm(false);
      } else {
        setEmailMessage('❌ Failed to send quiz. Please try again.');
      }
    } catch (error) {
      setEmailMessage('❌ Something went wrong. Please try again.');
    } finally {
      setIsEmailing(false);
    }
  };

  return (
    <>
      <Head>
        <title>Create AI Quiz | Quiz Time Co</title>
        <meta name="description" content="Create a personalized AI-generated quiz instantly! Just describe what you want and let AI do the magic." />
      </Head>

      <div className="min-h-screen gradient-bg-animated">
        {/* Header */}
        <header className="glass sticky top-0 z-10 border-b border-white/20">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center glow float-animation">
                  <span className="text-white font-bold text-xl">Q</span>
                </div>
                <h1 className="text-3xl font-bold text-white drop-shadow-lg">
                  Quiz Time Co
                </h1>
              </Link>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <Link href="/" className="text-white/90 hover:text-white transition-colors font-medium">
                  Home
                </Link>
                <Link href="/about" className="text-white/90 hover:text-white transition-colors font-medium">
                  About
                </Link>
                <Link href="/contact" className="text-white/90 hover:text-white transition-colors font-medium">
                  Contact
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <div className="py-20 px-4">
          <div className="max-w-2xl mx-auto">
            {!generatedQuiz ? (
              /* Quiz Creation Form */
              <div className="glass rounded-3xl p-8 border border-white/20">
                <div className="text-center mb-8">
                  <div className="text-6xl mb-4">🤖✨</div>
                  <h2 className="text-4xl font-bold text-white mb-4">
                    Create Your AI Quiz
                  </h2>
                  <p className="text-xl text-white/90">
                    Just describe the quiz you want and let AI create it for you!
                  </p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-white font-bold mb-3 text-lg">
                      Describe your quiz:
                    </label>
                    <textarea
                      placeholder="e.g., 'A quiz about which Harry Potter house you belong in' or 'What type of coffee matches your personality' or 'Which 90s movie character are you'"
                      value={quizDescription}
                      onChange={(e) => setQuizDescription(e.target.value)}
                      rows={4}
                      className="w-full px-6 py-4 rounded-2xl border-4 border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:border-pink-400 outline-none text-lg font-medium resize-none"
                    />
                    <p className="text-white/70 text-sm mt-2">
                      💡 The AI will automatically create 5-10 relevant questions and matching results
                    </p>
                  </div>

                  {error && (
                    <div className="bg-red-500/20 border-2 border-red-400 text-red-100 px-4 py-3 rounded-2xl backdrop-blur-sm">
                      {error}
                    </div>
                  )}

                  <button
                    onClick={handleGenerateQuiz}
                    disabled={isGenerating || !quizDescription.trim()}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-xl hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg border-4 border-white/20 glow-hover"
                    style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}
                  >
                    {isGenerating ? (
                      <>
                        <span className="animate-spin inline-block mr-3">🤖</span>
                        AI is creating your quiz...
                      </>
                    ) : (
                      <>
                        Generate My Quiz! ✨
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              /* Generated Quiz Display */
              <div className="space-y-6">
                <div className="glass rounded-3xl p-8 border border-white/20">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-3">🎉</div>
                    <h2 className="text-3xl font-bold text-white mb-2">
                      Your Quiz is Ready!
                    </h2>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {(generatedQuiz as any).title}
                    </h3>
                    <p className="text-white/90 text-lg mb-4">
                      {(generatedQuiz as any).description}
                    </p>
                    <div className="text-white/80">
                      📊 {(generatedQuiz as any).questions?.length || 0} questions • {(generatedQuiz as any).outcomes?.length || 0} possible results
                    </div>
                  </div>

                  {/* All Questions Preview */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                    <h4 className="text-lg font-bold text-white mb-4">All Questions:</h4>
                    <div className="space-y-4">
                      {(generatedQuiz as any).questions?.map((question: any, index: number) => (
                        <div key={index} className="bg-white/10 p-4 rounded-xl">
                          <p className="text-white font-medium mb-3">
                            {index + 1}. {question.text}
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            {question.options?.map((option: any, optIndex: number) => (
                              <div key={optIndex} className="bg-white/10 p-3 rounded-lg text-white/80">
                                {String.fromCharCode(65 + optIndex)}) {option.text}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* All Possible Results Preview */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6">
                    <h4 className="text-lg font-bold text-white mb-4">All Possible Results:</h4>
                    <div className="grid grid-cols-1 gap-4">
                      {(generatedQuiz as any).outcomes?.map((outcome: any, index: number) => (
                        <div key={index} className="bg-white/10 p-4 rounded-xl">
                          <h5 className="font-bold text-white mb-2 text-lg">{outcome.title}</h5>
                          <p className="text-white/80">{outcome.blurb}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-4">
                    {/* Save and Email Buttons */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button
                        onClick={handleSaveQuiz}
                        disabled={isSaving}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-2xl font-bold hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 transition-all shadow-lg"
                      >
                        {isSaving ? (
                          <>
                            <span className="animate-spin inline-block mr-2">⏳</span>
                            Saving...
                          </>
                        ) : (
                          '💾 Save Quiz'
                        )}
                      </button>
                      
                      <button
                        onClick={() => setShowEmailForm(!showEmailForm)}
                        className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-6 py-3 rounded-2xl font-bold hover:from-blue-600 hover:to-cyan-700 transition-all shadow-lg"
                      >
                        📧 Email to Friend
                      </button>
                    </div>

                    {/* Email Form */}
                    {showEmailForm && (
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                        <h5 className="text-white font-bold mb-3">Send Quiz to a Friend:</h5>
                        <div className="flex gap-3">
                          <input
                            type="email"
                            placeholder="friend@example.com"
                            value={emailAddress}
                            onChange={(e) => setEmailAddress(e.target.value)}
                            className="flex-1 px-4 py-2 rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:border-blue-400 outline-none"
                          />
                          <button
                            onClick={handleEmailQuiz}
                            disabled={isEmailing || !emailAddress.trim()}
                            className="bg-blue-500 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-600 disabled:opacity-50 transition-all"
                          >
                            {isEmailing ? 'Sending...' : 'Send'}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Messages */}
                    {saveMessage && (
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white">
                        {saveMessage}
                      </div>
                    )}
                    
                    {emailMessage && (
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-white">
                        {emailMessage}
                      </div>
                    )}

                    {/* Other Actions */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={handleCreateAnother}
                        className="flex-1 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-2xl font-bold hover:bg-white/30 transition-all border-2 border-white/30"
                      >
                        Create Another Quiz
                      </button>
                      <button
                        onClick={handleGenerateQuiz}
                        disabled={isGenerating}
                        className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-2xl font-bold hover:from-yellow-600 hover:to-orange-600 transition-all shadow-lg"
                      >
                        {isGenerating ? (
                          <>
                            <span className="animate-spin inline-block mr-2">🤖</span>
                            Regenerating...
                          </>
                        ) : (
                          '🔄 Generate Different Version'
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Instructions */}
                <div className="glass rounded-2xl p-6 border border-white/20 text-center">
                  <h3 className="text-xl font-bold text-white mb-3">
                    🚀 What's Next?
                  </h3>
                  <p className="text-white/90 mb-4">
                    Save your quiz to make it available on the homepage, or email it directly to friends to share the fun!
                  </p>
                  <Link
                    href="/"
                    className="inline-block bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-2xl font-bold hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg"
                  >
                    View All Quizzes →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}