import { useState } from 'react';
import { 
  RotateCcw, Download, Volume2, BookOpen, 
  ChevronLeft, ChevronRight, Shuffle, Check, X,
  Brain, Trophy, BarChart3, Clock
} from 'lucide-react';

export function Flashcards() {
  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [studyMode, setStudyMode] = useState<'study' | 'practice'>('study');
  const [masteredCards, setMasteredCards] = useState<Set<number>>(new Set());
  const [difficultCards, setDifficultCards] = useState<Set<number>>(new Set());
  const [shuffled, setShuffled] = useState(false);

  const flashcards = [
    {
      id: 1,
      question: "What is React?",
      answer: "React is a JavaScript library for building user interfaces, particularly web applications. It's component-based and allows developers to create reusable UI components.",
      category: "Fundamentals",
      difficulty: "Easy"
    },
    {
      id: 2,
      question: "What is JSX?",
      answer: "JSX is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript. It makes React components more readable and easier to write.",
      category: "Fundamentals", 
      difficulty: "Easy"
    },
    {
      id: 3,
      question: "What is the Virtual DOM?",
      answer: "The Virtual DOM is a JavaScript representation of the actual DOM. React uses it to efficiently update the UI by comparing the virtual DOM with the real DOM and only updating what has changed.",
      category: "Advanced",
      difficulty: "Medium"
    },
    {
      id: 4,
      question: "What are React Hooks?",
      answer: "Hooks are functions that let you use state and other React features in functional components. Common hooks include useState, useEffect, useContext, and useReducer.",
      category: "Hooks",
      difficulty: "Medium"
    },
    {
      id: 5,
      question: "What is the difference between state and props?",
      answer: "State is internal data that a component manages and can change over time. Props are external data passed to a component from its parent and are read-only within the component.",
      category: "Fundamentals",
      difficulty: "Easy"
    },
    {
      id: 6,
      question: "What is useEffect used for?",
      answer: "useEffect is used for side effects in functional components, such as data fetching, subscriptions, DOM manipulation, and cleanup. It's similar to componentDidMount, componentDidUpdate, and componentWillUnmount combined.",
      category: "Hooks",
      difficulty: "Medium"
    }
  ];

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % flashcards.length);
    setFlipped(false);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    setFlipped(false);
  };

  const handleCardFlip = () => {
    setFlipped(!flipped);
  };

  const markAsMastered = () => {
    setMasteredCards(prev => new Set([...prev, currentCard]));
    nextCard();
  };

  const markAsDifficult = () => {
    setDifficultCards(prev => new Set([...prev, currentCard]));
    nextCard();
  };

  const shuffleCards = () => {
    setShuffled(!shuffled);
    setCurrentCard(0);
    setFlipped(false);
  };

  const resetProgress = () => {
    setMasteredCards(new Set());
    setDifficultCards(new Set());
    setCurrentCard(0);
    setFlipped(false);
  };

  const downloadNotes = () => {
    const content = flashcards.map((card, index) => 
      `${index + 1}. ${card.question}\n   Answer: ${card.answer}\n   Category: ${card.category}\n   Difficulty: ${card.difficulty}\n\n`
    ).join('');
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'react-flashcards-notes.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const card = flashcards[currentCard];
  const progress = Math.round(((currentCard + 1) / flashcards.length) * 100);
  const masteredCount = masteredCards.size;
  const difficultCount = difficultCards.size;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 pt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">React Flashcards</h1>
                <p className="text-xl text-gray-600">Master React concepts with interactive study cards</p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex bg-white rounded-lg p-1 shadow-sm">
                  <button
                    onClick={() => setStudyMode('study')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      studyMode === 'study' 
                        ? 'bg-primary-600 text-white' 
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    Study Mode
                  </button>
                  <button
                    onClick={() => setStudyMode('practice')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      studyMode === 'practice' 
                        ? 'bg-primary-600 text-white' 
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    Practice Mode
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Flashcard */}
            <div className="lg:col-span-3">
              {/* Progress Bar */}
              <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-gray-900">
                    Card {currentCard + 1} of {flashcards.length}
                  </span>
                  <span className="text-lg font-semibold text-primary-600">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Flashcard */}
              <div className="perspective-1000 mb-6">
                <div
                  className={`relative w-full h-96 cursor-pointer transform-style-preserve-3d transition-transform duration-700 ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                  onClick={handleCardFlip}
                >
                  {/* Front of card */}
                  <div className="absolute inset-0 backface-hidden">
                    <div className="bg-white rounded-2xl shadow-xl h-full flex flex-col justify-center items-center p-8 border-l-4 border-primary-500">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                          <BookOpen className="w-8 h-8 text-primary-600" />
                        </div>
                        <div className="mb-4">
                          <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                            {card.category}
                          </span>
                          <span className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${
                            card.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                            card.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {card.difficulty}
                          </span>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">{card.question}</h2>
                        <p className="text-gray-500 text-lg">Click to reveal answer</p>
                      </div>
                    </div>
                  </div>

                  {/* Back of card */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180">
                    <div className="bg-white rounded-2xl shadow-xl h-full flex flex-col justify-center items-center p-8 border-l-4 border-secondary-500">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                          <Brain className="w-8 h-8 text-secondary-600" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-6">{card.question}</h2>
                        <p className="text-gray-700 text-lg leading-relaxed">{card.answer}</p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speak(card.answer);
                          }}
                          className="mt-6 flex items-center space-x-2 text-secondary-600 hover:text-secondary-700 transition-colors"
                        >
                          <Volume2 className="w-5 h-5" />
                          <span>Listen</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={prevCard}
                      className="p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6 text-gray-700" />
                    </button>
                    <button
                      onClick={nextCard}
                      className="p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <ChevronRight className="w-6 h-6 text-gray-700" />
                    </button>
                    <button
                      onClick={shuffleCards}
                      className={`p-3 rounded-lg transition-colors ${
                        shuffled ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <Shuffle className="w-6 h-6" />
                    </button>
                  </div>

                  {studyMode === 'practice' && flipped && (
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={markAsDifficult}
                        className="flex items-center space-x-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
                      >
                        <X className="w-5 h-5" />
                        <span>Need Practice</span>
                      </button>
                      <button
                        onClick={markAsMastered}
                        className="flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200 transition-colors"
                      >
                        <Check className="w-5 h-5" />
                        <span>Mastered</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Stats */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Study Progress</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Trophy className="w-5 h-5 text-green-600" />
                      <span className="text-sm text-gray-600">Mastered</span>
                    </div>
                    <span className="font-semibold text-green-600">{masteredCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-yellow-600" />
                      <span className="text-sm text-gray-600">Need Practice</span>
                    </div>
                    <span className="font-semibold text-yellow-600">{difficultCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BarChart3 className="w-5 h-5 text-blue-600" />
                      <span className="text-sm text-gray-600">Remaining</span>
                    </div>
                    <span className="font-semibold text-blue-600">
                      {flashcards.length - masteredCount - difficultCount}
                    </span>
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
                <div className="space-y-2">
                  {['Fundamentals', 'Hooks', 'Advanced'].map((category) => {
                    const count = flashcards.filter(card => card.category === category).length;
                    return (
                      <div key={category} className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50">
                        <span className="text-sm text-gray-700">{category}</span>
                        <span className="text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={downloadNotes}
                    className="w-full flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Notes</span>
                  </button>
                  <button
                    onClick={resetProgress}
                    className="w-full flex items-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset Progress</span>
                  </button>
                </div>
              </div>

              {/* Tips */}
              <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-xl p-6 text-white">
                <h3 className="font-semibold mb-4">💡 Study Tips</h3>
                <ul className="text-sm space-y-2 text-primary-100">
                  <li>• Review difficult cards more frequently</li>
                  <li>• Use audio feature for better retention</li>
                  <li>• Take breaks every 20-30 minutes</li>
                  <li>• Practice regularly for best results</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}