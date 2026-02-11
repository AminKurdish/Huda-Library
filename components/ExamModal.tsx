import React, { useState, useMemo } from 'react';
import { X, CheckCircle, XCircle, Award, RefreshCcw, ArrowRight, ArrowLeft } from 'lucide-react';
import { Exam } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ExamModalProps {
  exam: Exam;
  bookTitle: string;
  onClose: () => void;
}

const ExamModal: React.FC<ExamModalProps> = ({ exam, bookTitle, onClose }) => {
  const { t, dir } = useLanguage();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);

  // Safety check: Ensure questions exist
  if (!exam || !exam.questions || exam.questions.length === 0) {
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <div className="bg-background p-8 rounded-2xl text-center">
            <p className="text-red-500 font-bold mb-4">No questions found for this exam.</p>
            <button onClick={onClose} className="px-4 py-2 bg-primary text-white rounded-lg">Close</button>
        </div>
      </div>
    );
  }

  const currentQuestion = exam.questions[currentQuestionIndex];
  const totalQuestions = exam.questions.length;
  
  // Calculate progress safely
  const progressPercentage = totalQuestions > 0 
    ? ((currentQuestionIndex + 1) / totalQuestions) * 100 
    : 0;

  const handleStartExam = () => {
    setExamStarted(true);
  };

  const handleAnswerClick = (index: number) => {
    if (isAnswerChecked) return;
    
    setSelectedAnswer(index);
    setIsAnswerChecked(true);

    if (index === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerChecked(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswerChecked(false);
    setExamStarted(false);
  };

  // Calculate Score safely
  const percentageScore = useMemo(() => {
    if (totalQuestions === 0) return 0;
    return Math.round((score / totalQuestions) * 100);
  }, [score, totalQuestions]);
  
  const isPassed = percentageScore >= exam.passingScore;
  
  // SVG Circle Calculations
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentageScore / 100) * circumference;

  // Use Optional Chaining for translations to prevent crashes if constants.ts isn't updated
  const T = t.exam || {
      title: 'Exam',
      question: 'Question',
      of: 'of',
      next: 'Next',
      finish: 'Finish',
      results: 'Results',
      score: 'Score',
      passed: 'Passed',
      failed: 'Failed',
      retry: 'Retry',
      close: 'Close',
      startMessage: 'Ready?',
      questionsCount: 'Questions'
  };

  if (!examStarted) {
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
        <div className="bg-background w-full max-w-lg rounded-3xl p-8 text-center shadow-2xl border border-accent/20 relative">
          <button onClick={onClose} className="absolute top-4 end-4 p-2 text-text-muted hover:text-text">
            <X size={24} />
          </button>
          
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
            <Award size={40} />
          </div>
          
          <h2 className="text-2xl font-bold text-text mb-2">{T.title}</h2>
          <p className="text-lg text-primary font-bold mb-6">{bookTitle}</p>
          
          <div className="bg-card-bg rounded-xl p-4 mb-8">
            <p className="text-text-muted mb-2">{T.startMessage}</p>
            <div className="flex items-center justify-center gap-2 text-text font-bold">
                <span className="text-accent">{totalQuestions}</span>
                <span>{T.questionsCount}</span>
            </div>
          </div>
          
          <button 
            onClick={handleStartExam}
            className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-secondary hover:scale-[1.02] transition-all shadow-lg shadow-primary/30"
          >
            {t.book.startExam}
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
        <div className="bg-background w-full max-w-lg rounded-3xl p-8 text-center shadow-2xl border border-accent/20 relative">
           <button onClick={onClose} className="absolute top-4 end-4 p-2 text-text-muted hover:text-text">
            <X size={24} />
          </button>

          <h2 className="text-2xl font-bold text-text mb-8">{T.results}</h2>

          <div className="relative w-40 h-40 mx-auto mb-8 flex items-center justify-center">
             {/* Circular Progress */}
             <svg className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}>
                <circle 
                    cx="80" cy="80" r={radius} 
                    stroke="currentColor" 
                    strokeWidth="10" 
                    fill="transparent" 
                    className="text-gray-200 dark:text-gray-700" 
                />
                <circle 
                    cx="80" cy="80" r={radius} 
                    stroke="currentColor" 
                    strokeWidth="10" 
                    fill="transparent" 
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className={`${isPassed ? 'text-green-500' : 'text-red-500'} transition-all duration-1000 ease-out`}
                    strokeLinecap="round"
                />
             </svg>
             <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-4xl font-bold text-text">{percentageScore}%</span>
                 <span className="text-xs text-text-muted uppercase font-bold">{T.score}</span>
             </div>
          </div>

          <div className={`mb-8 text-xl font-bold ${isPassed ? 'text-green-500' : 'text-red-500'}`}>
              {isPassed ? T.passed : T.failed}
          </div>

          <div className="flex gap-4">
            <button 
                onClick={handleRetry}
                className="flex-1 py-3 bg-card-bg text-text border border-accent/20 rounded-xl font-bold hover:bg-accent/10 transition-all flex items-center justify-center gap-2"
            >
                <RefreshCcw size={20} />
                {T.retry}
            </button>
            <button 
                onClick={onClose}
                className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-secondary transition-all shadow-lg shadow-primary/20"
            >
                {T.close}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-scale-in">
        <div className="bg-background w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Header / Progress */}
            <div className="bg-card-bg p-6 border-b border-accent/10">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-bold text-accent">
                        {T.question} {currentQuestionIndex + 1} <span className="text-text-muted">{T.of} {totalQuestions}</span>
                    </span>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-background text-text-muted">
                        <X size={20} />
                    </button>
                </div>
                <div className="w-full bg-background rounded-full h-2 overflow-hidden">
                    <div 
                        className="bg-primary h-full rounded-full transition-all duration-500"
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>
            </div>

            {/* Question Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-grow">
                <h3 className="text-xl sm:text-2xl font-bold text-text mb-8 leading-relaxed">
                    {currentQuestion.text}
                </h3>

                <div className="space-y-4">
                    {currentQuestion.options.map((option, index) => {
                        let buttonStyle = "bg-card-bg border-accent/10 hover:border-primary/50 text-text";
                        let icon = null;

                        if (isAnswerChecked) {
                            if (index === currentQuestion.correctAnswer) {
                                buttonStyle = "bg-green-500/10 border-green-500 text-green-700 dark:text-green-400";
                                icon = <CheckCircle className="text-green-500" size={20} />;
                            } else if (index === selectedAnswer) {
                                buttonStyle = "bg-red-500/10 border-red-500 text-red-700 dark:text-red-400";
                                icon = <XCircle className="text-red-500" size={20} />;
                            } else {
                                buttonStyle = "bg-card-bg border-accent/10 opacity-50";
                            }
                        } else if (selectedAnswer === index) {
                             buttonStyle = "bg-primary/10 border-primary text-primary";
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => handleAnswerClick(index)}
                                disabled={isAnswerChecked}
                                className={`w-full p-4 rounded-xl border-2 text-start font-medium text-lg transition-all flex justify-between items-center ${buttonStyle}`}
                            >
                                <span>{option}</span>
                                {icon}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-accent/10 bg-card-bg/50">
                <button
                    onClick={handleNextQuestion}
                    disabled={!isAnswerChecked}
                    className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                        isAnswerChecked
                        ? 'bg-primary text-white shadow-lg shadow-primary/30 hover:bg-secondary hover:scale-[1.01]'
                        : 'bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                    }`}
                >
                    {currentQuestionIndex === totalQuestions - 1 ? T.finish : T.next}
                    {dir === 'rtl' ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
                </button>
            </div>
        </div>
    </div>
  );
};

export default ExamModal;