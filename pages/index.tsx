import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';

interface Quiz {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  coverImage: string | null;
  createdAt: string;
  _count: {
    questions: number;
  };
}

interface HomeProps {
  quizzes: Quiz[];
}

export default function Home({ quizzes }: HomeProps) {
  const filteredQuizzes = quizzes;

  return (
    <>
      <Head>
        <title>Quiz Time Co - Fun Personality & Knowledge Quizzes</title>
        <meta name="description" content="Discover fun and engaging personality quizzes. Find out your aesthetic, test your knowledge, and share with friends! Free personality tests, lifestyle quizzes, and more." />
        <meta name="keywords" content="personality quiz, aesthetic quiz, fun quizzes, personality test, lifestyle quiz, free quizzes, viral quizzes" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://quiztimeco.com/" />
        <meta property="og:title" content="Quiz Time Co - Fun Personality Quizzes" />
        <meta property="og:description" content="Discover fun and engaging personality quizzes. Find out your aesthetic, test your knowledge, and share with friends!" />
        <meta property="og:image" content="https://quiztimeco.com/og-image.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://quiztimeco.com/" />
        <meta property="twitter:title" content="Quiz Time Co - Fun Quizzes for Teens" />
        <meta property="twitter:description" content="Discover fun and engaging quizzes designed for teenagers. Find out your personality type, test your knowledge, and share with friends!" />
        <meta property="twitter:image" content="https://quiztimeco.com/og-image.jpg" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Quiz Time Co",
              "description": "Fun and engaging personality and lifestyle quizzes",
              "url": "https://quiztimeco.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://quiztimeco.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              },
              "publisher": {
                "@type": "Organization",
                "name": "Quiz Time Co",
                "url": "https://quiztimeco.com"
              }
            })
          }}
        />
      </Head>

      <div className="min-h-screen gradient-bg-animated">
        {/* Header */}
        <header className="glass sticky top-0 z-10 border-b border-white/20">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center glow float-animation">
                  <span className="text-white font-bold text-xl">Q</span>
                </div>
                <h1 className="text-3xl font-bold text-white drop-shadow-lg">
                  Quiz Time Co
                </h1>
              </div>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <Link href="/" className="text-white/90 hover:text-white transition-colors font-medium">
                  Home
                </Link>
                <Link href="/create-quiz" className="bg-pink-500 text-white px-4 py-2 rounded-full hover:bg-pink-600 transition-colors font-bold shadow-lg">
                  Create Quiz ✨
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

        {/* Hero Section */}
        <section className="py-20 px-4 relative overflow-hidden">
          {/* Floating decorative elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl float-animation"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-white/5 rounded-full blur-2xl float-animation" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white/10 rounded-full blur-lg float-animation" style={{animationDelay: '4s'}}></div>
          
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <div className="mb-8">
              <span className="inline-block px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium text-sm mb-6">
                ✨ Discover Your True Self ✨
              </span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              <button
                onClick={() => document.getElementById('quizzes-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="hover:scale-105 transition-transform cursor-pointer"
              >
                Take Amazing
                <br />
                <span className="relative">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80">Quizzes</span>
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-white/50 to-transparent rounded-full"></div>
                </span>
              </button>
            </h2>
            
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Explore your personality, discover your aesthetic, and share your results with friends.
              <br className="hidden md:block" />
              <span className="font-semibold">Discover who you really are! 🎯</span>
            </p>
            
            <button
              onClick={() => document.getElementById('quizzes-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-pink-600 hover:to-purple-700 transition-all shadow-lg border-4 border-white/20 glow-hover mb-12"
              style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}
            >
              Start Taking Quizzes! 🎯
            </button>
            

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="glass rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2">10K+</div>
                <div className="text-white/80">Quizzes Taken</div>
              </div>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2">50+</div>
                <div className="text-white/80">Unique Quizzes</div>
              </div>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2">99%</div>
                <div className="text-white/80">Fun Guaranteed</div>
              </div>
            </div>
          </div>
        </section>

        {/* Custom Quiz Creator CTA */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass rounded-3xl p-8 border border-white/20">
              <div className="text-6xl mb-6">🤖✨</div>
              <h3 className="text-4xl font-bold text-white mb-4">
                Create Your Own AI Quiz!
              </h3>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Want something totally unique? Use our AI to create a personalized quiz
                and send it to your friends! Choose any topic, set the number of questions,
                and watch the magic happen.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  href="/create-quiz"
                  className="bg-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-pink-600 transition-all shadow-lg border-4 border-gray-800 glow-hover"
                  style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
                >
                  Create Custom Quiz →
                </Link>
                
                <div className="text-white/80 text-sm">
                  <div className="flex items-center gap-2 mb-1">
                    <span>✅</span> AI-Generated Questions
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span>✅</span> Email to Friends
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✅</span> Totally Free
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AdSense Ad - Homepage */}
        <section className="py-8 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="glass rounded-3xl p-4 text-center border border-white/20">
              <p className="text-white/60 text-xs mb-2 font-medium uppercase tracking-wide">Advertisement</p>
              <div className="bg-white/10 rounded-2xl p-4 min-h-[250px] flex items-center justify-center">
                <div className="text-center text-white/70">
                  <div className="text-3xl mb-2">📢</div>
                  <div className="font-medium">AdSense Placement</div>
                  <div className="text-xs mt-1">Homepage Banner Ad</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quizzes Grid */}
        <section id="quizzes-section" className="py-16 px-4 bg-white/5 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl font-bold text-white mb-4">
                🔥 Trending Quizzes
              </h3>
              <p className="text-white/80 text-lg">
                Join thousands discovering themselves
              </p>
            </div>
            
            {filteredQuizzes.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-6 glass rounded-full flex items-center justify-center">
                  <span className="text-4xl">🔍</span>
                </div>
                <h4 className="text-2xl font-semibold text-white mb-3">No quizzes found</h4>
                <p className="text-white/70 text-lg">
                  Check back soon for new quizzes!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredQuizzes.map((quiz, index) => (
                  <Link
                    key={quiz.id}
                    href={`/quiz/${quiz.slug}`}
                    className="group block"
                  >
                    <div className="glass rounded-3xl overflow-hidden hover:scale-105 glow-hover transition-all duration-500 border border-white/20">
                      {quiz.coverImage ? (
                        <div className="relative">
                          <img
                            src={quiz.coverImage}
                            alt={quiz.title}
                            className="w-full h-56 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                        </div>
                      ) : (
                        <div className="w-full h-56 gradient-bg flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                          <span className="text-6xl text-white/90 relative z-10">🎯</span>
                          <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full blur-sm"></div>
                          <div className="absolute bottom-6 left-6 w-12 h-12 bg-white/10 rounded-full blur-lg"></div>
                        </div>
                      )}
                      
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="px-3 py-1 bg-gradient-to-r from-pink-500/20 to-teal-500/20 text-white text-xs font-medium rounded-full border border-white/20">
                            #{index + 1} Popular
                          </span>
                        </div>
                        
                        <h4 className="text-xl font-bold text-white mb-3 group-hover:text-pink-300 transition-colors">
                          {quiz.title}
                        </h4>
                        
                        {quiz.description && (
                          <p className="text-white/70 mb-4 line-clamp-2 leading-relaxed">
                            {quiz.description}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-white/60 text-sm">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{quiz._count.questions} questions</span>
                          </div>
                          
                          <div className="btn-primary text-sm px-4 py-2 group-hover:scale-110 transition-transform">
                            Take Quiz →
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white/10 backdrop-blur-sm border-t border-white/20 mt-16">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-10 h-10 gradient-bg rounded-2xl flex items-center justify-center glow">
                  <span className="text-white font-bold text-lg">Q</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Quiz Time Co</h3>
              </div>
              
              <p className="text-white/80 text-lg mb-6">
                Made with <span className="text-pink-300">❤️</span> for everyone
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                <Link href="/privacy" className="text-white/70 hover:text-white transition-colors font-medium">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-white/70 hover:text-white transition-colors font-medium">
                  Terms of Service
                </Link>
                <Link href="/contact" className="text-white/70 hover:text-white transition-colors font-medium">
                  Contact
                </Link>
                <Link href="/about" className="text-white/70 hover:text-white transition-colors font-medium">
                  About Us
                </Link>
              </div>
              
              <div className="text-white/60 text-sm">
                &copy; 2024 Quiz Time Co. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3001';
    const response = await fetch(`${baseUrl}/api/quizzes`);
    const data = await response.json();
    
    return {
      props: {
        quizzes: data.ok ? data.quizzes : []
      }
    };
  } catch (error) {
    console.error('Error fetching quizzes:', error);
    return {
      props: {
        quizzes: []
      }
    };
  }
};