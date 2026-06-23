import { useState, useRef } from 'react';
import {
  Play, Save, Share2, RotateCcw, Lightbulb, CheckCircle, Sun, Moon, ChevronLeft, ChevronRight, Copy
} from 'lucide-react';

const LANGUAGES = [
  { id: 'js', name: 'JavaScript', defaultCode: `// Welcome to SkillForge AI Playground!\nconsole.log('Hello, SkillForge!');` },
  { id: 'py', name: 'Python', defaultCode: `# Welcome to SkillForge AI Playground!\nprint('Hello, SkillForge!')` },
  { id: 'react', name: 'React', defaultCode: `import React from 'react';\n\nexport default function App() {\n  return <h1>Hello, SkillForge!</h1>;\n}` },
  { id: 'html', name: 'HTML/CSS', defaultCode: `<!-- Welcome to SkillForge AI Playground! -->\n<h1>Hello, SkillForge!</h1>` }
];

export function Playground() {
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [code, setCode] = useState(language.defaultCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [aiHint, setAiHint] = useState('');
  const editorRef = useRef<HTMLTextAreaElement>(null);

  // Responsive code update on language switch
  const handleLanguageChange = (langId: string) => {
    const lang = LANGUAGES.find(l => l.id === langId)!;
    setLanguage(lang);
    setCode(lang.defaultCode);
    setOutput('');
    setAiHint('');
  };

  // Simulate code execution (JS only, HTML preview added)
  const handleRunCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      if (language.id === 'js') {
        try {
          const consoleOutput: string[] = [];
          const mockConsole = { log: (...args: any[]) => consoleOutput.push(args.join(' ')) };
          new Function('console', code)(mockConsole);
          setOutput(consoleOutput.join('\n') || 'Code executed successfully!');
        } catch (error) {
          setOutput(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      } else if (language.id === 'py') {
        setOutput('Python execution is not supported in-browser.');
      } else if (language.id === 'react') {
        setOutput('React preview is not supported in this playground.');
      } else if (language.id === 'html') {
        setOutput(code); // Set raw HTML for iframe preview
      }
      setIsRunning(false);
    }, 800);
  };

  const handleSaveCode = () => {
    alert('Code saved successfully!');
  };

  const handleShareCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const handleResetCode = () => {
    setCode(language.defaultCode);
    setOutput('');
    setAiHint('');
  };

  // Dynamic theme
  const editorTheme = theme === 'dark'
    ? 'bg-gray-900 text-green-400'
    : 'bg-white text-gray-900 border';

  // Responsive sidebar toggle
  const toggleSidebar = () => setSidebarOpen((v) => !v);

  // AI Hint simulation
  const handleAiHint = () => {
    if (language.id === 'js') {
      setAiHint('💡 Try using const instead of var for better code safety. Consider adding error handling for edge cases.');
    } else if (language.id === 'py') {
      setAiHint('💡 Use f-strings for cleaner output formatting in Python 3.6+.');
    } else if (language.id === 'react') {
      setAiHint('💡 Use React hooks for state management and functional components for cleaner code.');
    } else if (language.id === 'html') {
      setAiHint('💡 Use semantic HTML tags for better accessibility and SEO.');
    }
  };

  // Challenges and progress
  const challenges = [
    { id: 1, title: 'Array Methods Mastery', difficulty: 'Easy', description: 'Practice array methods like map, filter, and reduce', points: 50, completed: true },
    { id: 2, title: 'Async/Await Adventure', difficulty: 'Medium', description: 'Master asynchronous JavaScript with promises and async/await', points: 100, completed: false },
    { id: 3, title: 'React Component Challenge', difficulty: 'Hard', description: 'Build a complex React component with state management', points: 200, completed: false }
  ];

  // Keyboard shortcut: Ctrl+Enter to run code
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.ctrlKey && e.key === 'Enter') {
      handleRunCode();
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-gray-950' : 'bg-gray-100'}`}>
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Code Playground</h1>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              Experiment, test, and share code in multiple languages.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-700" />}
            </button>
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition md:hidden"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Code Editor */}
          <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:col-span-3' : 'col-span-1 w-full'}`}>
            <div className={`rounded-xl shadow-lg overflow-hidden ${theme === 'dark' ? 'bg-gray-900' : 'bg-white border'}`}>
              {/* Editor Header */}
              <div className={`flex justify-between items-center px-4 py-3 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-900'}`}>
                <div className="flex items-center space-x-4">
                  <h2 className="font-semibold">{language.name} Playground</h2>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
                  >
                    <Play className="w-4 h-4" />
                    <span>{isRunning ? 'Running...' : 'Run'}</span>
                  </button>
                  <button
                    onClick={handleSaveCode}
                    className="p-2 hover:bg-gray-700 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <Save className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleShareCode}
                    className="p-2 hover:bg-gray-700 dark:hover:bg-gray-800 rounded-lg transition-colors relative"
                  >
                    <Share2 className="w-4 h-4" />
                    {copied && (
                      <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs px-2 py-1 rounded shadow">
                        Copied!
                      </span>
                    )}
                  </button>
                  <button
                    onClick={handleResetCode}
                    className="p-2 hover:bg-gray-700 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Language Selector */}
              <div className={`flex flex-wrap gap-2 px-4 py-2 border-b ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'} bg-transparent`}>
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors
                      ${language.id === lang.id
                        ? 'bg-primary-600 text-white'
                        : 'border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}
                    `}
                    onClick={() => handleLanguageChange(lang.id)}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>

              {/* Code Editor */}
              <div className="relative group">
                <textarea
                  ref={editorRef}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className={`w-full h-96 p-4 font-mono text-sm resize-none focus:outline-none transition-colors ${editorTheme}`}
                  style={{ fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace' }}
                  spellCheck={false}
                  aria-label="Code editor"
                />
                <button
                  className="absolute top-2 right-2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors group"
                  onClick={handleAiHint}
                  tabIndex={0}
                  aria-label="Get AI Hint"
                >
                  <Lightbulb className="w-4 h-4" />
                  <span className="absolute right-0 top-full mt-2 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    Get AI Hint
                  </span>
                </button>
                <button
                  className="absolute bottom-2 right-2 bg-gray-700 hover:bg-gray-800 text-white p-2 rounded-lg transition-colors group"
                  onClick={() => {
                    navigator.clipboard.writeText(code);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1200);
                  }}
                  aria-label="Copy code"
                >
                  <Copy className="w-4 h-4" />
                  <span className="absolute right-0 top-full mt-2 bg-gray-900 text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                    Copy code
                  </span>
                </button>
              </div>
              {aiHint && (
                <div className="px-4 py-2 bg-blue-50 dark:bg-blue-900 border-t border-blue-200 dark:border-blue-700 text-blue-800 dark:text-blue-200 text-sm">
                  {aiHint}
                </div>
              )}

              {/* Output Console */}
              <div className={`border-t ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className={`px-4 py-2 border-b ${theme === 'dark' ? 'bg-gray-800 border-gray-800 text-white' : 'bg-gray-100 border-gray-200 text-gray-900'}`}>
                  <h3 className="font-medium">Console Output</h3>
                </div>
                <div className={`h-32 p-4 font-mono text-sm overflow-auto transition-colors ${theme === 'dark' ? 'bg-black text-green-400' : 'bg-gray-50 text-gray-800'}`}>
                  {language.id === 'html' ? (
                    <iframe
                      title="HTML Preview"
                      srcDoc={output}
                      className="w-full h-full border-none bg-white"
                      style={{ minHeight: '100px', background: 'white' }}
                    />
                  ) : (
                    output || 'Click "Run" or press Ctrl+Enter to see output...'
                  )}
                </div>
              </div>
            </div>

            {/* AI Feedback */}
            <div className="mt-6 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-xl p-6 transition-colors">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-blue-900 dark:text-blue-100 mb-2">AI Code Review</h3>
                  <p className="text-blue-800 dark:text-blue-200 text-sm">
                    {language.id === 'js'
                      ? 'Great work! Your code runs in the browser. Try adding error handling or input validation for more robustness.'
                      : 'AI review is available for JavaScript code. Support for other languages coming soon!'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className={`space-y-6 transition-all duration-300 ${sidebarOpen ? 'block' : 'hidden md:block'}`}>
            {/* Quick Challenges */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Daily Challenges</h3>
              <div className="space-y-3">
                {challenges.map((challenge) => (
                  <div
                    key={challenge.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                      challenge.completed
                        ? 'border-green-200 bg-green-50 dark:bg-green-900 dark:border-green-700'
                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-200 hover:bg-primary-50 dark:hover:bg-primary-900'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        challenge.difficulty === 'Easy' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100' :
                        challenge.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100' :
                        'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                      }`}>
                        {challenge.difficulty}
                      </span>
                      {challenge.completed ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : (
                        <div className="text-sm text-gray-600 dark:text-gray-300">{challenge.points} XP</div>
                      )}
                    </div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-1">{challenge.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{challenge.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Snippets */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Code Snippets</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="font-medium text-sm text-gray-900 dark:text-white">Array Methods</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">map, filter, reduce examples</div>
                </button>
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="font-medium text-sm text-gray-900 dark:text-white">Async Functions</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">Promise and async/await patterns</div>
                </button>
                <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                  <div className="font-medium text-sm text-gray-900 dark:text-white">DOM Manipulation</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">Query selectors and event listeners</div>
                </button>
              </div>
            </div>

            {/* Progress */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Today's Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-300">Challenges Completed</span>
                    <span className="text-gray-900 dark:text-white">2/5</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                    <div className="bg-primary-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 dark:text-gray-300">XP Earned</span>
                    <span className="text-gray-900 dark:text-white">150/500</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                    <div className="bg-accent-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}