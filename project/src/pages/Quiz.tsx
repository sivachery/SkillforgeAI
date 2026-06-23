import React, { useState, useEffect, useRef } from 'react';
import { 
  Brain, 
  Clock, 
  CheckCircle, 
  XCircle, 
  TrendingUp, 
  BookOpen, 
  Target, 
  Zap, 
  ArrowRight, 
  Heart, 
  Lightbulb,
  MessageCircle,
  BarChart3,
  Trophy,
  Smile,
  Frown,
  Meh,
  ChevronRight,
  RotateCcw
} from 'lucide-react';

// Types and Interfaces
interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'fill-blank' | 'code-snippet';
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  points: number;
}

interface QuizAttempt {
  questionId: string;
  userAnswer: string | number;
  isCorrect: boolean;
  timeSpent: number;
  confidence: number;
}

interface EmotionState {
  confidence: number;
  frustration: number;
  engagement: number;
  overall: 'positive' | 'neutral' | 'negative';
}

interface RAGSuggestion {
  type: 'review' | 'practice' | 'advance' | 'help';
  title: string;
  description: string;
  action: string;
  priority: 'high' | 'medium' | 'low';
}

interface QuizProps {
  courseSlug: string;
  lessonId: string;
  userId: string;
}

const Quiz: React.FC<QuizProps> = ({ courseSlug, lessonId, userId }) => {
  // State Management
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<QuizAttempt[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | number>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [timeSpent, setTimeSpent] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [confidence, setConfidence] = useState(3);
  const [emotionState, setEmotionState] = useState<EmotionState>({
    confidence: 0.7,
    frustration: 0.2,
    engagement: 0.8,
    overall: 'positive'
  });
  const [showRAGModal, setShowRAGModal] = useState(false);
  const [ragSuggestions, setRAGSuggestions] = useState<RAGSuggestion[]>([]);
  const [score, setScore] = useState(0);
  const [adaptiveDifficulty, setAdaptiveDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [encouragementMessage, setEncouragementMessage] = useState('');
  const [showEncouragement, setShowEncouragement] = useState(false);

  // Refs
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const emotionDetectionRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mock Data - In production, these would come from APIs
  const mockQuestions: Question[] = [
    {
      id: '1',
      type: 'multiple-choice',
      question: 'What is the primary purpose of React hooks?',
      options: [
        'To replace class components entirely',
        'To manage state and side effects in functional components',
        'To improve performance only',
        'To handle routing in React applications'
      ],
      correctAnswer: 1,
      explanation: 'React hooks allow you to use state and other React features in functional components, making them more powerful and easier to work with.',
      difficulty: 'medium',
      topic: 'React Fundamentals',
      points: 10
    },
    {
      id: '2',
      type: 'true-false',
      question: 'JavaScript is a statically typed language.',
      correctAnswer: 0,
      explanation: 'JavaScript is a dynamically typed language, meaning variable types are determined at runtime.',
      difficulty: 'easy',
      topic: 'JavaScript Basics',
      points: 5
    },
    {
      id: '3',
      type: 'multiple-choice',
      question: 'Which of the following is NOT a valid way to create a component in React?',
      options: [
        'Function declaration',
        'Arrow function',
        'Class component',
        'Object literal'
      ],
      correctAnswer: 3,
      explanation: 'React components can be created using function declarations, arrow functions, or class components, but not object literals.',
      difficulty: 'hard',
      topic: 'React Components',
      points: 15
    }
  ];

  const mockRAGSuggestions: RAGSuggestion[] = [
    {
      type: 'review',
      title: 'Review React Hooks',
      description: 'Based on your performance, reviewing useState and useEffect would be beneficial.',
      action: 'Start Review',
      priority: 'high'
    },
    {
      type: 'practice',
      title: 'Practice Exercises',
      description: 'Try hands-on coding exercises to reinforce your learning.',
      action: 'Start Practice',
      priority: 'medium'
    },
    {
      type: 'help',
      title: 'Get Help',
      description: 'Connect with a mentor or join study groups for additional support.',
      action: 'Find Help',
      priority: 'low'
    }
  ];

  // Effects
  useEffect(() => {
    initializeQuiz();
    startEmotionDetection();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (emotionDetectionRef.current) clearInterval(emotionDetectionRef.current);
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      startTimer();
    }
  }, [currentQuestionIndex, loading]);

  // Quiz Initialization
  const initializeQuiz = async () => {
    try {
      setLoading(true);
      // Simulate API call to generate questions
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In production, this would call xAI API through FastAPI
      const adaptiveQuestions = generateAdaptiveQuestions();
      setQuestions(adaptiveQuestions);
      setQuestionStartTime(Date.now());
      setLoading(false);
    } catch (error) {
      console.error('Failed to initialize quiz:', error);
      setLoading(false);
    }
  };

  const generateAdaptiveQuestions = (): Question[] => {
    // Simulate AI-generated adaptive questions based on user performance
    return mockQuestions.filter(q => {
      if (adaptiveDifficulty === 'easy') return q.difficulty === 'easy' || q.difficulty === 'medium';
      if (adaptiveDifficulty === 'medium') return true;
      return q.difficulty === 'medium' || q.difficulty === 'hard';
    });
  };

  // Timer Management
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    
    timerRef.current = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Emotion Detection Simulation
  const startEmotionDetection = () => {
    emotionDetectionRef.current = setInterval(() => {
      detectEmotion();
    }, 10000); // Check every 10 seconds
  };

  const detectEmotion = () => {
    // Simulate TensorFlow.js emotion detection
    const incorrectAnswers = userAnswers.filter(a => !a.isCorrect).length;
    const totalAnswers = userAnswers.length;
    const errorRate = totalAnswers > 0 ? incorrectAnswers / totalAnswers : 0;
    
    let newEmotionState: EmotionState = {
      confidence: Math.max(0.1, 1 - errorRate),
      frustration: Math.min(0.9, errorRate * 1.5),
      engagement: Math.random() * 0.3 + 0.7, // Simulate engagement detection
      overall: errorRate > 0.6 ? 'negative' : errorRate > 0.3 ? 'neutral' : 'positive'
    };

    setEmotionState(newEmotionState);

    // Show encouragement if user seems discouraged
    if (newEmotionState.overall === 'negative' && !showEncouragement) {
      showEncouragementMessage();
    }
  };

  const showEncouragementMessage = () => {
    const messages = [
      "Great effort! Learning takes time, keep going! 🌟",
      "You're doing amazing! Every mistake is a step forward! 💪",
      "Don't give up! You're closer to mastering this than you think! 🚀",
      "Fantastic persistence! Your dedication will pay off! ⭐",
      "Keep pushing! You've got the potential to excel! 🎯"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    setEncouragementMessage(randomMessage);
    setShowEncouragement(true);
    
    setTimeout(() => setShowEncouragement(false), 5000);
  };

  // Answer Handling
  const handleAnswerSelect = (answer: string | number) => {
    setSelectedAnswer(answer);
  };

  const submitAnswer = async () => {
    if (selectedAnswer === '') return;

    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const questionTime = Date.now() - questionStartTime;

    const attempt: QuizAttempt = {
      questionId: currentQuestion.id,
      userAnswer: selectedAnswer,
      isCorrect,
      timeSpent: questionTime,
      confidence
    };

    setUserAnswers(prev => [...prev, attempt]);
    setShowFeedback(true);
    stopTimer();

    // Update adaptive difficulty based on performance
    updateAdaptiveDifficulty(isCorrect);

    // Simulate FastAPI grading and feedback
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (isCorrect) {
      setScore(prev => prev + currentQuestion.points);
    }

    // Analytics tracking simulation
    trackQuizAnalytics(attempt);
  };

  const updateAdaptiveDifficulty = (_isCorrect: boolean) => {
    const recentAnswers = userAnswers.slice(-3);
    const recentCorrect = recentAnswers.filter(a => a.isCorrect).length;
    const recentTotal = recentAnswers.length;

    if (recentTotal >= 3) {
      if (recentCorrect >= 2 && adaptiveDifficulty !== 'hard') {
        setAdaptiveDifficulty('hard');
      } else if (recentCorrect <= 1 && adaptiveDifficulty !== 'easy') {
        setAdaptiveDifficulty('easy');
      }
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer('');
      setShowFeedback(false);
      setConfidence(3);
      setQuestionStartTime(Date.now());
    } else {
      completeQuiz();
    }
  };

  const completeQuiz = async () => {
    setQuizCompleted(true);
    stopTimer();
    
    // Generate RAG suggestions based on performance
    const suggestions = generateRAGSuggestions();
    setRAGSuggestions(suggestions);
    setShowRAGModal(true);

    // Sync progress with MongoDB via FastAPI
    await syncProgress();
  };

  const generateRAGSuggestions = (): RAGSuggestion[] => {
    const correctAnswers = userAnswers.filter(a => a.isCorrect).length;
    const totalAnswers = userAnswers.length;
    const accuracy = totalAnswers > 0 ? correctAnswers / totalAnswers : 0;

    if (accuracy >= 0.8) {
      return [
        {
          type: 'advance',
          title: 'Advance to Next Topic',
          description: 'Excellent performance! You\'re ready for more advanced concepts.',
          action: 'Continue Learning',
          priority: 'high'
        }
      ];
    } else if (accuracy >= 0.6) {
      return mockRAGSuggestions.filter(s => s.type !== 'help');
    } else {
      return mockRAGSuggestions;
    }
  };

  const syncProgress = async () => {
    // Simulate FastAPI call to update MongoDB
    const progressData = {
      userId,
      courseSlug,
      lessonId,
      quizScore: score,
      accuracy: userAnswers.filter(a => a.isCorrect).length / userAnswers.length,
      timeSpent,
      attempts: userAnswers,
      completedAt: new Date().toISOString()
    };

    console.log('Syncing progress:', progressData);
    // In production: await fetch('/api/quiz/progress', { method: 'POST', body: JSON.stringify(progressData) });
  };

  const trackQuizAnalytics = (attempt: QuizAttempt) => {
    // Simulate analytics tracking
    const analyticsData = {
      event: 'quiz_answer_submitted',
      userId,
      courseSlug,
      lessonId,
      questionId: attempt.questionId,
      isCorrect: attempt.isCorrect,
      timeSpent: attempt.timeSpent,
      confidence: attempt.confidence,
      emotionState,
      timestamp: new Date().toISOString()
    };

    console.log('Analytics tracked:', analyticsData);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setSelectedAnswer('');
    setShowFeedback(false);
    setQuizCompleted(false);
    setScore(0);
    setTimeSpent(0);
    setAdaptiveDifficulty('medium');
    initializeQuiz();
  };

  // Render Functions
  const renderLoadingScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600 mx-auto mb-6"></div>
          <Brain className="w-8 h-8 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Generating Your Quiz</h2>
        <p className="text-gray-600 mb-4">AI is creating personalized questions based on your learning progress...</p>
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
          <Zap className="w-4 h-4" />
          <span>Powered by xAI</span>
        </div>
      </div>
    </div>
  );

  const renderQuestion = () => {
    const question = questions[currentQuestionIndex];
    if (!question) return null;

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-semibold">{currentQuestionIndex + 1}</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Question {currentQuestionIndex + 1} of {questions.length}</h3>
              <p className="text-sm text-gray-500">{question.topic} • {question.difficulty} • {question.points} points</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}</span>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              question.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
              question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {question.difficulty}
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6 leading-relaxed">
            {question.question}
          </h2>

          {question.type === 'multiple-choice' && question.options && (
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedAnswer === index
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {selectedAnswer === index && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <span className="text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {question.type === 'true-false' && (
            <div className="space-y-3">
              {['True', 'False'].map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                    selectedAnswer === index
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      selectedAnswer === index ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {selectedAnswer === index && <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <span className="text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Confidence Slider */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            How confident are you in your answer?
          </label>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500">Not sure</span>
            <input
              type="range"
              min="1"
              max="5"
              value={confidence}
              onChange={(e) => setConfidence(Number(e.target.value))}
              disabled={showFeedback}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-sm text-gray-500">Very confident</span>
          </div>
          <div className="flex justify-center mt-2">
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((level) => (
                <div
                  key={level}
                  className={`w-3 h-3 rounded-full ${
                    level <= confidence ? 'bg-blue-500' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        {!showFeedback && (
          <button
            onClick={submitAnswer}
            disabled={selectedAnswer === ''}
            className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
              selectedAnswer !== ''
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Submit Answer
          </button>
        )}

        {/* Feedback */}
        {showFeedback && (
          <div className={`p-6 rounded-lg border-2 ${
            userAnswers[userAnswers.length - 1]?.isCorrect
              ? 'border-green-200 bg-green-50'
              : 'border-red-200 bg-red-50'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              {userAnswers[userAnswers.length - 1]?.isCorrect ? (
                <CheckCircle className="w-6 h-6 text-green-600" />
              ) : (
                <XCircle className="w-6 h-6 text-red-600" />
              )}
              <h3 className={`font-semibold ${
                userAnswers[userAnswers.length - 1]?.isCorrect ? 'text-green-800' : 'text-red-800'
              }`}>
                {userAnswers[userAnswers.length - 1]?.isCorrect ? 'Correct!' : 'Incorrect'}
              </h3>
            </div>
            <p className="text-gray-700 mb-4">{question.explanation}</p>
            <button
              onClick={nextQuestion}
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              <span>{currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Complete Quiz'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderQuizComplete = () => {
    const correctAnswers = userAnswers.filter(a => a.isCorrect).length;
    const accuracy = (correctAnswers / userAnswers.length) * 100;

    return (
      <div className="text-center">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Quiz Complete!</h2>
          <p className="text-gray-600 mb-8">Great job! Here's how you performed:</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{score}</div>
              <div className="text-sm text-gray-500">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{accuracy.toFixed(0)}%</div>
              <div className="text-sm text-gray-500">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{Math.floor(timeSpent / 60)}m</div>
              <div className="text-sm text-gray-500">Time Spent</div>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <button
              onClick={restartQuiz}
              className="flex items-center space-x-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Quiz</span>
            </button>
            <button
              onClick={() => setShowRAGModal(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              <Lightbulb className="w-4 h-4" />
              <span>Get Recommendations</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderRAGModal = () => {
    if (!showRAGModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Brain className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">AI Recommendations</h3>
                  <p className="text-sm text-gray-500">Personalized suggestions based on your performance</p>
                </div>
              </div>
              <button
                onClick={() => setShowRAGModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {ragSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 ${
                    suggestion.priority === 'high' ? 'border-red-200 bg-red-50' :
                    suggestion.priority === 'medium' ? 'border-yellow-200 bg-yellow-50' :
                    'border-blue-200 bg-blue-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {suggestion.type === 'review' && <BookOpen className="w-5 h-5 text-blue-600" />}
                        {suggestion.type === 'practice' && <Target className="w-5 h-5 text-green-600" />}
                        {suggestion.type === 'advance' && <TrendingUp className="w-5 h-5 text-purple-600" />}
                        {suggestion.type === 'help' && <MessageCircle className="w-5 h-5 text-orange-600" />}
                        <h4 className="font-semibold text-gray-900">{suggestion.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          suggestion.priority === 'high' ? 'bg-red-100 text-red-800' :
                          suggestion.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {suggestion.priority} priority
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{suggestion.description}</p>
                      <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium">
                        <span>{suggestion.action}</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderEncouragement = () => {
    if (!showEncouragement) return null;

    return (
      <div className="fixed top-4 right-4 z-50">
        <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 rounded-lg shadow-lg max-w-sm">
          <div className="flex items-center space-x-3">
            <Heart className="w-6 h-6" />
            <div>
              <p className="font-medium">{encouragementMessage}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderEmotionIndicator = () => (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          {emotionState.overall === 'positive' && <Smile className="w-5 h-5 text-green-500" />}
          {emotionState.overall === 'neutral' && <Meh className="w-5 h-5 text-yellow-500" />}
          {emotionState.overall === 'negative' && <Frown className="w-5 h-5 text-red-500" />}
          <span className="text-sm text-gray-600">Mood: {emotionState.overall}</span>
        </div>
        <div className="text-xs text-gray-500">
          AI Detected
        </div>
      </div>
    </div>
  );

  // Main Render
  if (loading) {
    return renderLoadingScreen();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AI-Powered Quiz</h1>
                <p className="text-sm text-gray-500">Adaptive Learning Assessment</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <BarChart3 className="w-4 h-4" />
                <span>Score: {score}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="w-4 h-4" />
                <span>{Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      {!quizCompleted && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Progress: {currentQuestionIndex + 1} of {questions.length}
              </span>
              <span className="text-sm text-gray-500">
                {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!quizCompleted ? renderQuestion() : renderQuizComplete()}
      </main>

      {/* Modals and Overlays */}
      {renderRAGModal()}
      {renderEncouragement()}
      {renderEmotionIndicator()}
    </div>
  );
};

export default Quiz;