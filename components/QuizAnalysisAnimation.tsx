import { useState, useEffect } from 'react';

interface QuizAnalysisAnimationProps {
  onComplete: () => void;
  quizTitle: string;
}

export default function QuizAnalysisAnimation({ onComplete, quizTitle }: QuizAnalysisAnimationProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const analysisSteps = [
    { text: "Analyzing your answers...", icon: "🔍", duration: 1500 },
    { text: "Processing personality data...", icon: "🧠", duration: 1200 },
    { text: "Calculating your unique traits...", icon: "⚡", duration: 1000 },
    { text: "Finding your perfect match...", icon: "✨", duration: 800 },
    { text: "Preparing your results...", icon: "🎯", duration: 600 }
  ];

  useEffect(() => {
    let progressInterval: NodeJS.Timeout;
    let stepTimeout: NodeJS.Timeout;

    const runAnalysis = () => {
      if (currentStep < analysisSteps.length) {
        const step = analysisSteps[currentStep];
        
        // Reset progress for new step
        setProgress(0);
        
        // Animate progress bar
        progressInterval = setInterval(() => {
          setProgress(prev => {
            if (prev >= 100) {
              clearInterval(progressInterval);
              return 100;
            }
            return prev + (100 / (step.duration / 50));
          });
        }, 50);

        // Move to next step
        stepTimeout = setTimeout(() => {
          setCurrentStep(prev => prev + 1);
        }, step.duration);
      } else {
        // Analysis complete - trigger result reveal
        setTimeout(() => {
          onComplete();
        }, 500);
      }
    };

    runAnalysis();

    return () => {
      clearInterval(progressInterval);
      clearTimeout(stepTimeout);
    };
  }, [currentStep, onComplete]);

  if (currentStep >= analysisSteps.length) {
    return null;
  }

  const currentStepData = analysisSteps[currentStep];

  return (
    <div className="min-h-screen bg-cyan-400 relative overflow-hidden flex items-center justify-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* TikTok-style Header */}
      <header className="absolute top-8 left-0 right-0 px-6">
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

      {/* Analysis Content */}
      <div className="text-center px-6 max-w-lg mx-auto">
        {/* Spinning Analysis Icon */}
        <div className="mb-8">
          <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-gray-800 animate-spin">
            <span className="text-4xl">{currentStepData.icon}</span>
          </div>
        </div>

        {/* Analysis Text */}
        <div className="bg-white rounded-3xl p-6 mb-8 shadow-lg border-4 border-gray-800">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {currentStepData.text}
          </h2>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 border-2 border-gray-800">
            <div 
              className="bg-gradient-to-r from-pink-500 to-pink-600 h-full rounded-full transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="text-gray-600 mt-3 font-medium">
            {Math.round(progress)}% Complete
          </p>
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center gap-2">
          {analysisSteps.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full border-2 border-gray-800 transition-all ${
                index <= currentStep 
                  ? 'bg-pink-500' 
                  : 'bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Pink Wavy Border at Bottom */}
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
  );
}