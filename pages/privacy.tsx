import Head from 'next/head';
import Link from 'next/link';

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - Quiz Time Co</title>
        <meta name="description" content="Quiz Time Co privacy policy. Learn how we collect, use, and protect your personal information." />
        <meta name="robots" content="index, follow" />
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
                <Link href="/about" className="text-gray-600 hover:text-purple-600 transition-colors">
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
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
            <p className="text-gray-600 mb-8">
              <strong>Last updated:</strong> {new Date().toLocaleDateString()}
            </p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
                <p className="text-gray-600 mb-4">
                  We collect information you provide directly to us, such as when you:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li>Take our quizzes and provide answers</li>
                  <li>Subscribe to our email list</li>
                  <li>Contact us through our contact form</li>
                  <li>Interact with our website and content</li>
                </ul>
                <p className="text-gray-600 mb-4">
                  <strong>Types of information collected:</strong>
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li><strong>Email addresses:</strong> When you voluntarily subscribe to our recommendations</li>
                  <li><strong>Quiz responses:</strong> Your answers to quiz questions (anonymous unless you provide email)</li>
                  <li><strong>Usage data:</strong> How you interact with our website (pages visited, time spent, etc.)</li>
                  <li><strong>Device information:</strong> Browser type, IP address, device type for analytics</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Information</h2>
                <p className="text-gray-600 mb-4">We use the information we collect to:</p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li>Provide and improve our quiz experiences</li>
                  <li>Send you personalized recommendations (only if you opt-in)</li>
                  <li>Analyze website usage to improve our services</li>
                  <li>Display relevant advertisements</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Information Sharing and Disclosure</h2>
                <p className="text-gray-600 mb-4">
                  We do not sell, trade, or otherwise transfer your personal information to third parties except:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li><strong>Email service providers:</strong> We use trusted email services (like ConvertKit, Mailchimp) to send newsletters</li>
                  <li><strong>Analytics services:</strong> We use Google Analytics and similar services to understand website usage</li>
                  <li><strong>Advertising partners:</strong> We use Google AdSense to display relevant ads</li>
                  <li><strong>Legal requirements:</strong> When required by law or to protect our rights</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Cookies and Tracking Technologies</h2>
                <p className="text-gray-600 mb-4">
                  We use cookies and similar tracking technologies to:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li>Remember your preferences and quiz progress</li>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Display personalized advertisements</li>
                  <li>Improve website functionality and user experience</li>
                </ul>
                <p className="text-gray-600 mb-4">
                  You can control cookies through your browser settings, but some features may not work properly if cookies are disabled.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Your Rights and Choices</h2>
                <p className="text-gray-600 mb-4">You have the right to:</p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li><strong>Access:</strong> Request a copy of the personal information we have about you</li>
                  <li><strong>Correct:</strong> Request correction of inaccurate personal information</li>
                  <li><strong>Delete:</strong> Request deletion of your personal information</li>
                  <li><strong>Opt-out:</strong> Unsubscribe from our email list at any time</li>
                  <li><strong>Data portability:</strong> Request your data in a portable format</li>
                </ul>
                <p className="text-gray-600 mb-4">
                  To exercise these rights, please contact us at privacy@quiztimeco.com
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Data Security</h2>
                <p className="text-gray-600 mb-4">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is 100% secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Children's Privacy</h2>
                <p className="text-gray-600 mb-4">
                  Our services are designed for teenagers (13+). We do not knowingly collect personal information from children under 13. If you are a parent and believe your child has provided us with personal information, please contact us.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. International Data Transfers</h2>
                <p className="text-gray-600 mb-4">
                  Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place for such transfers.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to This Privacy Policy</h2>
                <p className="text-gray-600 mb-4">
                  We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Us</h2>
                <p className="text-gray-600 mb-4">
                  If you have any questions about this privacy policy, please contact us:
                </p>
                <ul className="list-none text-gray-600 mb-4">
                  <li><strong>Email:</strong> privacy@quiztimeco.com</li>
                  <li><strong>Website:</strong> <Link href="/contact" className="text-purple-600 hover:text-purple-700">Contact Form</Link></li>
                </ul>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <Link
                href="/"
                className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-purple-100">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="text-center text-gray-600">
              <p>&copy; 2024 Quiz Time Co. Made with ❤️ for teens everywhere.</p>
              <div className="mt-2 space-x-4">
                <Link href="/privacy" className="text-purple-600 hover:text-purple-700">Privacy Policy</Link>
                <Link href="/terms" className="text-purple-600 hover:text-purple-700">Terms of Service</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}