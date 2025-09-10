import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import ImageDropZone from '../../../components/ImageDropZone';

interface Option {
  id?: string;
  index: number;
  text: string;
  tag?: string;
  score: Record<string, number>;
}

interface Question {
  id?: string;
  index: number;
  text: string;
  options: Option[];
}

interface Outcome {
  key: string;
  title: string;
  blurb: string;
  imageUrl?: string;
  recs?: any[];
}

interface Quiz {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  coverImage: string | null;
  status: string;
  questions: Question[];
  outcomes: Outcome[];
}

export default function QuizEditor() {
  const router = useRouter();
  const { id } = router.query;
  
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'questions' | 'outcomes'>('details');

  useEffect(() => {
    if (id) {
      fetchQuiz();
    }
  }, [id]);

  const fetchQuiz = async () => {
    try {
      const response = await fetch(`/api/admin/quizzes/${id}`);
      const data = await response.json();
      
      if (!response.ok) {
        if (response.status === 401) {
          router.push('/admin/login');
          return;
        }
        throw new Error(data.error || 'Failed to fetch quiz');
      }
      
      setQuiz(data.quiz);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const saveQuiz = async () => {
    if (!quiz) return;
    
    setSaving(true);
    try {
      const response = await fetch(`/api/admin/quizzes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quiz)
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to save quiz');

      setQuiz(data.quiz);
      setError('');
      // Show success message briefly
      const successMsg = 'Quiz saved successfully!';
      setError(successMsg);
      setTimeout(() => setError(''), 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const addQuestion = () => {
    if (!quiz) return;
    
    const newQuestion: Question = {
      index: quiz.questions.length,
      text: '',
      options: [
        { index: 0, text: '', score: {} },
        { index: 1, text: '', score: {} },
        { index: 2, text: '', score: {} },
        { index: 3, text: '', score: {} }
      ]
    };
    
    setQuiz({
      ...quiz,
      questions: [...quiz.questions, newQuestion]
    });
  };

  const removeQuestion = (questionIndex: number) => {
    if (!quiz) return;
    
    const updatedQuestions = quiz.questions
      .filter((_, index) => index !== questionIndex)
      .map((q, index) => ({ ...q, index }));
    
    setQuiz({
      ...quiz,
      questions: updatedQuestions
    });
  };

  const updateQuestion = (questionIndex: number, field: string, value: any) => {
    if (!quiz) return;
    
    const updatedQuestions = [...quiz.questions];
    updatedQuestions[questionIndex] = {
      ...updatedQuestions[questionIndex],
      [field]: value
    };
    
    setQuiz({
      ...quiz,
      questions: updatedQuestions
    });
  };

  const updateOption = (questionIndex: number, optionIndex: number, field: string, value: any) => {
    if (!quiz) return;
    
    const updatedQuestions = [...quiz.questions];
    const updatedOptions = [...updatedQuestions[questionIndex].options];
    updatedOptions[optionIndex] = {
      ...updatedOptions[optionIndex],
      [field]: value
    };
    updatedQuestions[questionIndex] = {
      ...updatedQuestions[questionIndex],
      options: updatedOptions
    };
    
    setQuiz({
      ...quiz,
      questions: updatedQuestions
    });
  };

  const addOutcome = () => {
    if (!quiz) return;
    
    const newOutcome: Outcome = {
      key: `outcome_${quiz.outcomes.length + 1}`,
      title: '',
      blurb: '',
      imageUrl: '',
      recs: []
    };
    
    setQuiz({
      ...quiz,
      outcomes: [...quiz.outcomes, newOutcome]
    });
  };

  const removeOutcome = (outcomeIndex: number) => {
    if (!quiz) return;
    
    setQuiz({
      ...quiz,
      outcomes: quiz.outcomes.filter((_, index) => index !== outcomeIndex)
    });
  };

  const updateOutcome = (outcomeIndex: number, field: string, value: any) => {
    if (!quiz) return;
    
    const updatedOutcomes = [...quiz.outcomes];
    updatedOutcomes[outcomeIndex] = {
      ...updatedOutcomes[outcomeIndex],
      [field]: value
    };
    
    setQuiz({
      ...quiz,
      outcomes: updatedOutcomes
    });
  };

  const handleOutcomeImageUpload = (outcomeIndex: number, imageUrl: string) => {
    updateOutcome(outcomeIndex, 'imageUrl', imageUrl);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading quiz editor...</p>
        </div>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Quiz Not Found</h1>
          <p className="text-gray-600 mb-4">The quiz you're looking for doesn't exist.</p>
          <Link href="/admin/quizzes" className="text-pink-600 hover:text-pink-800">
            ← Back to Quizzes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Edit Quiz: {quiz.title} | Quiz Time Admin</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center gap-4">
                <Link href="/admin/quizzes" className="text-gray-600 hover:text-gray-900">
                  ← Back to Quizzes
                </Link>
                <h1 className="text-xl font-semibold text-gray-900">Edit Quiz</h1>
              </div>
              
              <div className="flex items-center gap-4">
                {quiz.status === 'PUBLISHED' && (
                  <Link 
                    href={`/quiz/${quiz.slug}`}
                    target="_blank"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    View Live Quiz
                  </Link>
                )}
                <button
                  onClick={saveQuiz}
                  disabled={saving}
                  className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 disabled:opacity-50 transition-colors"
                >
                  {saving ? 'Saving...' : 'Save Quiz'}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Error/Success Message */}
        {error && (
          <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4`}>
            <div className={`px-4 py-3 rounded-lg ${
              error.includes('successfully') 
                ? 'bg-green-50 border border-green-200 text-green-700'
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}>
              {error}
              <button 
                onClick={() => setError('')}
                className="ml-2 hover:opacity-70"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { key: 'details', label: 'Quiz Details' },
                { key: 'questions', label: `Questions (${quiz.questions.length})` },
                { key: 'outcomes', label: `Outcomes (${quiz.outcomes.length})` }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.key
                      ? 'border-pink-500 text-pink-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {activeTab === 'details' && (
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-lg font-medium text-gray-900 mb-6">Quiz Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quiz Title
                  </label>
                  <input
                    type="text"
                    value={quiz.title}
                    onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={quiz.slug}
                    onChange={(e) => setQuiz({ ...quiz, slug: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={quiz.description || ''}
                    onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cover Image URL
                  </label>
                  <input
                    type="url"
                    value={quiz.coverImage || ''}
                    onChange={(e) => setQuiz({ ...quiz, coverImage: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={quiz.status}
                    onChange={(e) => setQuiz({ ...quiz, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'questions' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-900">Questions</h2>
                <button
                  onClick={addQuestion}
                  className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
                >
                  + Add Question
                </button>
              </div>

              {quiz.questions.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                  <p className="text-gray-500 mb-4">No questions yet</p>
                  <button
                    onClick={addQuestion}
                    className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
                  >
                    Add First Question
                  </button>
                </div>
              ) : (
                quiz.questions.map((question, qIndex) => (
                  <div key={qIndex} className="bg-white rounded-lg shadow-sm border p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-md font-medium text-gray-900">
                        Question {qIndex + 1}
                      </h3>
                      <button
                        onClick={() => removeQuestion(qIndex)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Question Text
                      </label>
                      <input
                        type="text"
                        value={question.text}
                        onChange={(e) => updateQuestion(qIndex, 'text', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                        placeholder="Enter your question..."
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <label className="block text-sm font-medium text-gray-700">
                        Answer Options
                      </label>
                      {question.options.map((option, oIndex) => (
                        <div key={oIndex} className="flex items-center gap-3">
                          <span className="text-sm font-medium text-gray-500 w-6">
                            {String.fromCharCode(65 + oIndex)})
                          </span>
                          <input
                            type="text"
                            value={option.text}
                            onChange={(e) => updateOption(qIndex, oIndex, 'text', e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                            placeholder={`Option ${String.fromCharCode(65 + oIndex)}`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'outcomes' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-900">Quiz Outcomes</h2>
                <button
                  onClick={addOutcome}
                  className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
                >
                  + Add Outcome
                </button>
              </div>

              {quiz.outcomes.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
                  <p className="text-gray-500 mb-4">No outcomes yet</p>
                  <button
                    onClick={addOutcome}
                    className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors"
                  >
                    Add First Outcome
                  </button>
                </div>
              ) : (
                quiz.outcomes.map((outcome, oIndex) => (
                  <div key={oIndex} className="bg-white rounded-lg shadow-sm border p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-md font-medium text-gray-900">
                        Outcome {oIndex + 1}
                      </h3>
                      <button
                        onClick={() => removeOutcome(oIndex)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Outcome Key
                        </label>
                        <input
                          type="text"
                          value={outcome.key}
                          onChange={(e) => updateOutcome(oIndex, 'key', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                          placeholder="outcome_key"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Outcome Title
                        </label>
                        <input
                          type="text"
                          value={outcome.title}
                          onChange={(e) => updateOutcome(oIndex, 'title', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                          placeholder="Outcome Title"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Description
                        </label>
                        <textarea
                          value={outcome.blurb}
                          onChange={(e) => updateOutcome(oIndex, 'blurb', e.target.value)}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500"
                          placeholder="Describe this outcome..."
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Result Image
                        </label>
                        <ImageDropZone
                          onImageUpload={(imageUrl) => handleOutcomeImageUpload(oIndex, imageUrl)}
                          currentImage={outcome.imageUrl}
                          placeholder="Add result image for this outcome"
                          quizId={quiz.id}
                          outcomeKey={outcome.key}
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>
    </>
  );
}