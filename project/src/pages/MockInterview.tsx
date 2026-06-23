import React, { useState, useEffect } from 'react';
import { 
  Mic, Camera, Clock, MessageCircle, Lightbulb, 
  Send, CheckCircle, Target,
  RefreshCw, Download, Play
} from 'lucide-react';
import { Radar, RadarChart as RechartsRadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

// Types
type JobRole = 'Data Analyst' | 'Frontend Developer' | 'Backend Developer' | 'DevOps Engineer' | 'Product Manager';
type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';
type InterviewMode = 'Voice' | 'Text' | 'Video';
type QuestionCategory = 'Technical' | 'Behavioral' | 'Situational' | 'Problem Solving';

interface Question {
  id: string;
  text: string;
  category: QuestionCategory;
  difficulty: ExperienceLevel;
  role: JobRole;
  expectedKeywords: string[];
  followUp?: string;
}

interface Answer {
  questionId: string;
  response: string;
  clarity: number;
  confidence: number;
  depth: number;
  structure: number;
  communication: number;
  timestamp: number;
  feedback: string;
}

interface PerformanceMetrics {
  technicalProficiency: number;
  problemSolving: number;
  communication: number;
  confidence: number;
  domainKnowledge: number;
  overall: number;
}

interface InterviewSetup {
  jobRole: JobRole;
  experienceLevel: ExperienceLevel;
  mode: InterviewMode;
  duration: number;
}

// Comprehensive Question Bank
const questionBank: Question[] = [
  // Data Analyst Questions
  {
    id: 'da_tech_1',
    text: "What's the difference between INNER JOIN and LEFT JOIN in SQL?",
    category: 'Technical',
    difficulty: 'Beginner',
    role: 'Data Analyst',
    expectedKeywords: ['inner join', 'left join', 'matching records', 'null values', 'tables'],
    followUp: "Can you provide an example scenario where you'd use each?"
  },
  {
    id: 'da_tech_2',
    text: "Explain the concept of data normalization and why it's important.",
    category: 'Technical',
    difficulty: 'Intermediate',
    role: 'Data Analyst',
    expectedKeywords: ['normalization', 'redundancy', '1NF', '2NF', '3NF', 'database design'],
    followUp: "What are the trade-offs between normalized and denormalized data?"
  },
  {
    id: 'da_behavioral_1',
    text: "Describe a time you used data to influence a business decision.",
    category: 'Behavioral',
    difficulty: 'Intermediate',
    role: 'Data Analyst',
    expectedKeywords: ['data analysis', 'business impact', 'stakeholders', 'decision making'],
    followUp: "What was the outcome and how did you measure success?"
  },
  {
    id: 'da_problem_1',
    text: "How would you handle missing data in a large dataset?",
    category: 'Problem Solving',
    difficulty: 'Intermediate',
    role: 'Data Analyst',
    expectedKeywords: ['missing data', 'imputation', 'deletion', 'analysis', 'bias'],
    followUp: "What factors would influence your choice of method?"
  },
  {
    id: 'da_situational_1',
    text: "Walk me through how you would create a dashboard for customer retention metrics.",
    category: 'Situational',
    difficulty: 'Advanced',
    role: 'Data Analyst',
    expectedKeywords: ['dashboard', 'KPIs', 'retention', 'visualization', 'stakeholders'],
    followUp: "How would you ensure the dashboard remains actionable?"
  },

  // Frontend Developer Questions
  {
    id: 'fe_tech_1',
    text: "What's the difference between let, const, and var in JavaScript?",
    category: 'Technical',
    difficulty: 'Beginner',
    role: 'Frontend Developer',
    expectedKeywords: ['let', 'const', 'var', 'scope', 'hoisting', 'block scope'],
    followUp: "Can you explain hoisting with an example?"
  },
  {
    id: 'fe_tech_2',
    text: "Explain the Virtual DOM and how React uses it for performance optimization.",
    category: 'Technical',
    difficulty: 'Intermediate',
    role: 'Frontend Developer',
    expectedKeywords: ['virtual dom', 'react', 'reconciliation', 'performance', 'diffing'],
    followUp: "What are the limitations of the Virtual DOM approach?"
  },
  {
    id: 'fe_problem_1',
    text: "How would you optimize the performance of a React application?",
    category: 'Problem Solving',
    difficulty: 'Advanced',
    role: 'Frontend Developer',
    expectedKeywords: ['optimization', 'memoization', 'lazy loading', 'bundle splitting', 'performance'],
    followUp: "Which optimization technique would you prioritize first?"
  },

  // Backend Developer Questions
  {
    id: 'be_tech_1',
    text: "Explain the difference between SQL and NoSQL databases.",
    category: 'Technical',
    difficulty: 'Beginner',
    role: 'Backend Developer',
    expectedKeywords: ['sql', 'nosql', 'relational', 'document', 'scalability', 'acid'],
    followUp: "When would you choose one over the other?"
  },
  {
    id: 'be_tech_2',
    text: "What is database indexing and how does it improve query performance?",
    category: 'Technical',
    difficulty: 'Intermediate',
    role: 'Backend Developer',
    expectedKeywords: ['indexing', 'performance', 'b-tree', 'query optimization', 'trade-offs'],
    followUp: "What are the downsides of having too many indexes?"
  },
  {
    id: 'be_problem_1',
    text: "How would you design a system to handle 1 million concurrent users?",
    category: 'Problem Solving',
    difficulty: 'Advanced',
    role: 'Backend Developer',
    expectedKeywords: ['scalability', 'load balancing', 'caching', 'database sharding', 'microservices'],
    followUp: "What would be your biggest bottleneck concerns?"
  },

  // DevOps Engineer Questions
  {
    id: 'do_tech_1',
    text: "What is the difference between Docker containers and virtual machines?",
    category: 'Technical',
    difficulty: 'Beginner',
    role: 'DevOps Engineer',
    expectedKeywords: ['docker', 'containers', 'virtual machines', 'isolation', 'resources'],
    followUp: "In what scenarios would you prefer VMs over containers?"
  },
  {
    id: 'do_tech_2',
    text: "Explain the concept of Infrastructure as Code (IaC) and its benefits.",
    category: 'Technical',
    difficulty: 'Intermediate',
    role: 'DevOps Engineer',
    expectedKeywords: ['infrastructure as code', 'terraform', 'ansible', 'version control', 'automation'],
    followUp: "What challenges have you faced implementing IaC?"
  },
  {
    id: 'do_problem_1',
    text: "How would you implement a zero-downtime deployment strategy?",
    category: 'Problem Solving',
    difficulty: 'Advanced',
    role: 'DevOps Engineer',
    expectedKeywords: ['zero downtime', 'blue-green', 'rolling deployment', 'canary', 'monitoring'],
    followUp: "How would you handle rollbacks in case of issues?"
  },

  // Product Manager Questions
  {
    id: 'pm_behavioral_1',
    text: "Tell me about a time you had to make a difficult product decision with limited data.",
    category: 'Behavioral',
    difficulty: 'Intermediate',
    role: 'Product Manager',
    expectedKeywords: ['product decision', 'limited data', 'stakeholders', 'risk assessment'],
    followUp: "How did you validate your decision afterward?"
  },
  {
    id: 'pm_situational_1',
    text: "How would you prioritize features when you have conflicting stakeholder requirements?",
    category: 'Situational',
    difficulty: 'Advanced',
    role: 'Product Manager',
    expectedKeywords: ['prioritization', 'stakeholders', 'framework', 'trade-offs', 'communication'],
    followUp: "What framework do you use for feature prioritization?"
  },
  {
    id: 'pm_problem_1',
    text: "A key metric for your product has dropped 20% overnight. Walk me through your approach.",
    category: 'Problem Solving',
    difficulty: 'Advanced',
    role: 'Product Manager',
    expectedKeywords: ['metric analysis', 'root cause', 'investigation', 'action plan', 'monitoring'],
    followUp: "How would you prevent similar issues in the future?"
  }
];

// Scoring Logic
const evaluateAnswer = (answer: string, question: Question): Omit<Answer, 'questionId' | 'response' | 'timestamp'> => {
  const words = answer.toLowerCase().split(/\s+/);
  const keywordMatches = question.expectedKeywords.filter(keyword => 
    answer.toLowerCase().includes(keyword.toLowerCase())
  ).length;
  
  // Calculate scores based on various factors
  const keywordScore = Math.min((keywordMatches / question.expectedKeywords.length) * 100, 100);
  const lengthScore = Math.min((words.length / 50) * 100, 100); // Optimal around 50 words
  const structureScore = answer.includes('because') || answer.includes('therefore') || 
                        answer.includes('first') || answer.includes('second') ? 85 : 65;
  
  const clarity = Math.min(keywordScore * 0.4 + lengthScore * 0.3 + structureScore * 0.3, 100);
  const confidence = Math.min(75 + Math.random() * 20, 95); // Simulated confidence
  const depth = Math.min(keywordScore * 0.6 + (words.length > 30 ? 40 : 20), 100);
  const structure = structureScore;
  const communication = Math.min(clarity * 0.5 + structure * 0.5, 100);
  
  // Generate feedback
  let feedback = "Good response! ";
  if (keywordScore < 50) {
    feedback += "Consider including more technical details. ";
  }
  if (words.length < 20) {
    feedback += "Try to elaborate more on your answer. ";
  }
  if (structureScore < 80) {
    feedback += "Structure your answer using frameworks like STAR method. ";
  }
  if (keywordScore > 80 && words.length > 30) {
    feedback = "Excellent comprehensive answer! You demonstrated strong knowledge and clear communication.";
  }
  
  return {
    clarity: Math.round(clarity),
    confidence: Math.round(confidence),
    depth: Math.round(depth),
    structure: Math.round(structure),
    communication: Math.round(communication),
    feedback
  };
};

// Radar Chart Component
const RadarChart: React.FC<{ metrics: PerformanceMetrics }> = ({ metrics }) => {
  const data = [
    { skill: 'Technical', score: metrics.technicalProficiency },
    { skill: 'Problem Solving', score: metrics.problemSolving },
    { skill: 'Communication', score: metrics.communication },
    { skill: 'Confidence', score: metrics.confidence },
    { skill: 'Domain Knowledge', score: metrics.domainKnowledge }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Analysis</h3>
      <ResponsiveContainer width="100%" height={320}>
        <RechartsRadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis dataKey="skill" tick={{ fill: '#374151', fontWeight: 500, fontSize: 14 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 12 }} />
          <Radar
            name="Your Score"
            dataKey="score"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.3}
            dot={{ r: 5, fill: '#2563eb' }}
          />
          <Tooltip formatter={(value: number) => `${value}%`} />
          <Legend />
        </RechartsRadarChart>
      </ResponsiveContainer>
      <div className="mt-6 grid grid-cols-2 gap-4">
        {data.map(item => (
          <div key={item.skill} className="text-center">
            <div className="text-2xl font-bold text-blue-600">{item.score}%</div>
            <div className="text-sm text-gray-600">{item.skill}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Component
const MockInterview: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'setup' | 'interview' | 'feedback'>('setup');
  const [setup, setSetup] = useState<Partial<InterviewSetup>>({});
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);

  const jobRoles: { role: JobRole; icon: string; description: string }[] = [
    { role: 'Data Analyst', icon: '📊', description: 'SQL, Analytics, and Data Visualization' },
    { role: 'Frontend Developer', icon: '🎨', description: 'React, JavaScript, and UI/UX' },
    { role: 'Backend Developer', icon: '⚙️', description: 'APIs, Databases, and System Design' },
    { role: 'DevOps Engineer', icon: '🚀', description: 'CI/CD, Cloud, and Infrastructure' },
    { role: 'Product Manager', icon: '📋', description: 'Strategy, Analytics, and Leadership' }
  ];

  const experienceLevels: { level: ExperienceLevel; description: string }[] = [
    { level: 'Beginner', description: '0-2 years experience' },
    { level: 'Intermediate', description: '2-5 years experience' },
    { level: 'Advanced', description: '5+ years experience' }
  ];

  const interviewModes: { mode: InterviewMode; icon: React.ElementType; description: string }[] = [
    { mode: 'Voice', icon: Mic, description: 'Practice speaking skills' },
    { mode: 'Text', icon: MessageCircle, description: 'Type your responses' },
    { mode: 'Video', icon: Camera, description: 'Full video interview' }
  ];

  // Timer effect
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (currentStep === 'interview') {
      timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [currentStep]);

  // Generate questions based on setup
  const generateQuestions = (jobRole: JobRole, experienceLevel: ExperienceLevel) => {
    const roleQuestions = questionBank.filter(q => q.role === jobRole);
    const levelQuestions = roleQuestions.filter(q => q.difficulty === experienceLevel);
    const mixedQuestions = [
      ...levelQuestions.slice(0, 3),
      ...roleQuestions.filter(q => q.difficulty !== experienceLevel).slice(0, 2)
    ];
    return mixedQuestions.slice(0, 5);
  };

  const startInterview = () => {
    if (setup.jobRole && setup.experienceLevel && setup.mode) {
      const interviewQuestions = generateQuestions(setup.jobRole, setup.experienceLevel);
      setQuestions(interviewQuestions);
      setCurrentStep('interview');
      setTimeElapsed(0);
    }
  };

  const submitAnswer = () => {
    if (!currentAnswer.trim()) return;

    const currentQuestion = questions[currentQuestionIndex];
    const evaluation = evaluateAnswer(currentAnswer, currentQuestion);
    
    const answer: Answer = {
      questionId: currentQuestion.id,
      response: currentAnswer,
      timestamp: Date.now(),
      ...evaluation
    };

    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    setCurrentAnswer('');
    setShowHint(false);

    if (currentQuestionIndex === questions.length - 1) {
      // Calculate final metrics
      const avgClarity = newAnswers.reduce((sum, a) => sum + a.clarity, 0) / newAnswers.length;
      const avgConfidence = newAnswers.reduce((sum, a) => sum + a.confidence, 0) / newAnswers.length;
      const avgDepth = newAnswers.reduce((sum, a) => sum + a.depth, 0) / newAnswers.length;
      const avgStructure = newAnswers.reduce((sum, a) => sum + a.structure, 0) / newAnswers.length;
      const avgCommunication = newAnswers.reduce((sum, a) => sum + a.communication, 0) / newAnswers.length;

      const finalMetrics: PerformanceMetrics = {
        technicalProficiency: Math.round(avgDepth),
        problemSolving: Math.round((avgDepth + avgStructure) / 2),
        communication: Math.round(avgCommunication),
        confidence: Math.round(avgConfidence),
        domainKnowledge: Math.round((avgDepth + avgClarity) / 2),
        overall: Math.round((avgClarity + avgConfidence + avgDepth + avgStructure + avgCommunication) / 5)
      };

      setMetrics(finalMetrics);
      setCurrentStep('feedback');
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const resetInterview = () => {
    setCurrentStep('setup');
    setSetup({});
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setCurrentAnswer('');
    setTimeElapsed(0);
    setMetrics(null);
  };

  // Setup Screen
  if (currentStep === 'setup') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mock Interview Setup</h1>
          <p className="text-gray-600">Configure your personalized interview experience</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
          {/* Job Role Selection */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Your Job Role</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {jobRoles.map((role) => (
                <button
                  key={role.role}
                  onClick={() => setSetup({ ...setup, jobRole: role.role })}
                  className={`p-6 rounded-lg border-2 text-left transition-all hover:shadow-md ${
                    setup.jobRole === role.role
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-3xl mb-3">{role.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{role.role}</h3>
                  <p className="text-gray-600 text-sm">{role.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Experience Level */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Experience Level</h2>
            <div className="space-y-3">
              {experienceLevels.map((level) => (
                <button
                  key={level.level}
                  onClick={() => setSetup({ ...setup, experienceLevel: level.level })}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all hover:shadow-md ${
                    setup.experienceLevel === level.level
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{level.level}</h3>
                      <p className="text-gray-600 text-sm">{level.description}</p>
                    </div>
                    {setup.experienceLevel === level.level && (
                      <CheckCircle className="w-6 h-6 text-blue-500" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Interview Mode */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Interview Mode</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {interviewModes.map((mode) => (
                <button
                  key={mode.mode}
                  onClick={() => setSetup({ ...setup, mode: mode.mode })}
                  className={`p-6 rounded-lg border-2 text-center transition-all hover:shadow-md ${
                    setup.mode === mode.mode
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <mode.icon className={`w-8 h-8 mx-auto mb-3 ${
                    setup.mode === mode.mode ? 'text-blue-500' : 'text-gray-400'
                  }`} />
                  <h3 className="font-semibold text-gray-900 mb-2">{mode.mode}</h3>
                  <p className="text-gray-600 text-sm">{mode.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={startInterview}
              disabled={!setup.jobRole || !setup.experienceLevel || !setup.mode}
              className={`px-8 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                setup.jobRole && setup.experienceLevel && setup.mode
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <Play className="w-5 h-5" />
              <span>Start Interview</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Interview Screen
  if (currentStep === 'interview') {
    const currentQuestion = questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === questions.length - 1;

    return (
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-gray-500" />
                <span className="font-medium">{formatTime(timeElapsed)}</span>
              </div>
              <div className="h-4 w-px bg-gray-300"></div>
              <span className="text-gray-600">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                currentQuestion.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                currentQuestion.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {currentQuestion.difficulty}
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {currentQuestion.category}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Interview Area */}
          <div className="lg:col-span-2">
            {/* Question */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">AI</span>
                </div>
                <div className="flex-1">
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="text-gray-900 font-medium">{currentQuestion.text}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-2">
                    <button
                      onClick={() => setShowHint(!showHint)}
                      className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 text-sm"
                    >
                      <Lightbulb className="w-4 h-4" />
                      <span>Need Hint?</span>
                    </button>
                  </div>

                  {showHint && (
                    <div className="mt-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <p className="text-orange-800 text-sm">
                        💡 {currentQuestion.category === 'Behavioral' 
                          ? 'Use the STAR method: Situation, Task, Action, Result'
                          : currentQuestion.category === 'Technical'
                          ? 'Break down your answer into key concepts and provide examples'
                          : 'Think through the problem step by step and explain your reasoning'
                        }
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Answer Input */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">Your Response</h3>
              
              <div>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  placeholder="Type your detailed answer here..."
                  className="w-full h-40 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm text-gray-500">
                    {currentAnswer.length} characters • Aim for detailed responses
                  </span>
                  <button
                    onClick={submitAnswer}
                    disabled={!currentAnswer.trim()}
                    className={`flex items-center space-x-2 px-6 py-2 rounded-lg font-medium transition-colors ${
                      currentAnswer.trim()
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    <span>{isLastQuestion ? 'Complete Interview' : 'Next Question'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-medium text-gray-900 mb-4">Progress</h3>
              <div className="space-y-3">
                {questions.map((q, index) => (
                  <div key={q.id} className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      index < currentQuestionIndex ? 'bg-green-100 text-green-800' :
                      index === currentQuestionIndex ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <span className={`text-sm ${
                        index <= currentQuestionIndex ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {q.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-lg p-6 text-white">
              <MessageCircle className="w-8 h-8 mb-3" />
              <p className="font-medium mb-2">You're doing great! 💪</p>
              <p className="text-green-100 text-sm">
                {Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% complete
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Feedback Screen
  if (currentStep === 'feedback' && metrics) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">
            {metrics.overall >= 90 ? '🎉' : metrics.overall >= 80 ? '👏' : metrics.overall >= 70 ? '👍' : '💪'}
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Interview Complete!</h1>
          <p className="text-gray-600">Here's your detailed performance analysis</p>
        </div>

        {/* Overall Score */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className={`text-6xl font-bold rounded-full w-32 h-32 flex items-center justify-center ${
              metrics.overall >= 90 ? 'bg-green-100 text-green-600' :
              metrics.overall >= 80 ? 'bg-blue-100 text-blue-600' :
              metrics.overall >= 70 ? 'bg-yellow-100 text-yellow-600' :
              'bg-red-100 text-red-600'
            }`}>
              {metrics.overall}
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Overall Score</h2>
          <p className="text-gray-600 mb-6">
            {metrics.overall >= 90 ? 'Outstanding performance! You\'re interview-ready.' :
             metrics.overall >= 80 ? 'Excellent work! Minor improvements will make you perfect.' :
             metrics.overall >= 70 ? 'Good performance! Practice will boost your confidence.' :
             'Keep practicing! You\'re making progress.'}
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={resetInterview}
              className="flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Try Again</span>
            </button>
            <button className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-5 h-5" />
              <span>Download Report</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Radar Chart */}
          <RadarChart metrics={metrics} />

          {/* Question-by-Question Analysis */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Question Analysis</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {answers.map((answer, index) => {
                const question = questions.find(q => q.id === answer.questionId);
                return (
                  <div key={answer.questionId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">Question {index + 1}</h4>
                        <p className="text-sm text-gray-600 mb-2">{question?.text}</p>
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                            {question?.category}
                          </span>
                          <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                            {question?.difficulty}
                          </span>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded text-sm font-medium ${
                        Math.round((answer.clarity + answer.confidence + answer.depth + answer.structure + answer.communication) / 5) >= 80
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {Math.round((answer.clarity + answer.confidence + answer.depth + answer.structure + answer.communication) / 5)}%
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                      <div>
                        <span className="text-gray-500">Clarity:</span>
                        <span className="font-medium ml-1">{answer.clarity}%</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Confidence:</span>
                        <span className="font-medium ml-1">{answer.confidence}%</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Depth:</span>
                        <span className="font-medium ml-1">{answer.depth}%</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Structure:</span>
                        <span className="font-medium ml-1">{answer.structure}%</span>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 rounded p-3">
                      <p className="text-sm text-blue-800">
                        <strong>Feedback:</strong> {answer.feedback}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Improvement Recommendations */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 mt-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Target className="w-6 h-6 mr-2 text-blue-500" />
            Personalized Improvement Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {metrics.technicalProficiency < 80 && (
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-medium">1</span>
                </div>
                <p className="text-gray-700">
                  <strong>Technical Skills:</strong> Review core concepts for {setup.jobRole}. 
                  Practice explaining technical topics in simple terms.
                </p>
              </div>
            )}
            {metrics.communication < 80 && (
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-medium">2</span>
                </div>
                <p className="text-gray-700">
                  <strong>Communication:</strong> Work on structuring your answers using frameworks 
                  like STAR method for behavioral questions.
                </p>
              </div>
            )}
            {metrics.problemSolving < 80 && (
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-medium">3</span>
                </div>
                <p className="text-gray-700">
                  <strong>Problem Solving:</strong> Practice breaking down complex problems 
                  into smaller steps and explaining your thought process.
                </p>
              </div>
            )}
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-sm font-medium">4</span>
              </div>
              <p className="text-gray-700">
                <strong>General Tip:</strong> Practice regularly with different question types 
                and record yourself to improve delivery and confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default MockInterview;