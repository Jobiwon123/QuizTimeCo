import Head from 'next/head';
import Link from 'next/link';

export default function About() {
  return (
    <>
      <Head>
        <title>About Us - Quiz Time Co</title>
        <meta name="description" content="Learn more about Quiz Time Co and our mission to create fun, engaging quizzes for teenagers." />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">Q</span>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Quiz Time Co
                </h1>
              </Link>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <Link href="/" className="text-gray-600 hover:text-purple-600 transition-colors">
                  Home
                </Link>
                <Link href="/about" className="text-purple-600 font-medium">
                  About
                </Link>
                <Link href="/contact" className="text-gray-600 hover:text-purple-600 transition-colors">
                  Contact
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                About Quiz Time Co
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We're passionate about creating fun, engaging, and meaningful quiz experiences for teenagers everywhere.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-12">
              <div>
                <div className="text-4xl mb-4">🎯</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed">
                  To help teenagers discover more about themselves through fun, interactive quizzes that are both entertaining and insightful. We believe self-discovery should be enjoyable and accessible to everyone.
                </p>
              </div>

              <div>
                <div className="text-4xl mb-4">✨</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">What Makes Us Different</h2>
                <p className="text-gray-600 leading-relaxed">
                  Our quizzes are designed specifically for teens, with age-appropriate content, modern design, and results that actually matter. We focus on positive outcomes and personal growth.
                </p>
              </div>

              <div>
                <div className="text-4xl mb-4">🔒</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy First</h2>
                <p className="text-gray-600 leading-relaxed">
                  We respect your privacy and only collect information when you choose to share it. Your quiz results are yours, and we'll never share your personal data without permission.
                </p>
              </div>

              <div>
                <div className="text-4xl mb-4">🌟</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Community Driven</h2>
                <p className="text-gray-600 leading-relaxed">
                  We listen to our community and create quizzes based on what teens actually want to know about themselves. Your feedback helps us build better experiences.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Discover Yourself?</h2>
              <p className="text-gray-600 mb-6">
                Join thousands of teens who have already taken our quizzes and learned something new about themselves.
              </p>
              <Link
                href="/"
                className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                Start Taking Quizzes
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-purple-100">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="text-center text-gray-600">
              <p>&copy; 2024 Quiz Time Co. Made with ❤️ for teens everywhere.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}