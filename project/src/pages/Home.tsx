import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, Play, Star, Users, TrendingUp, BookOpen, Code, Award, ChevronRight,
  Target, Brain, Rocket, Activity, Clock, 
  Trophy, Shield, Globe, Sparkles,
  CheckCircle, PlayCircle, User,
  Heart, 
  Gamepad2, Gem, Crown
} from 'lucide-react';

interface SkillProgress {
  name: string;
  level: number;
  xp: number;
  maxXp: number;
  color: string;
  trend: 'up' | 'down' | 'stable';
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface LearningMetric {
  label: string;
  value: number;
  unit: string;
  change: number;
  icon: any;
  color: string;
}

export function Home() {
  const [showDemo, setShowDemo] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [skillsAnimated, setSkillsAnimated] = useState(false);
  const [streakCount] = useState(12);
  const [showConfetti, setShowConfetti] = useState(false);
  const [aiAssistantActive, setAiAssistantActive] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  // Simulated real-time data
  const [liveMetrics, setLiveMetrics] = useState({
    activeUsers: 2847,
    completedLessons: 156,
    newAchievements: 23
  });

  useEffect(() => {
    const metricsTimer = setInterval(() => {
      setLiveMetrics(prev => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 10 - 5),
        completedLessons: prev.completedLessons + Math.floor(Math.random() * 3),
        newAchievements: prev.newAchievements + Math.floor(Math.random() * 2)
      }));
    }, 3000);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      clearInterval(metricsTimer);
      observer.disconnect();
    };
  }, []);

  const skillProgress: SkillProgress[] = [
    { name: 'React', level: 8, xp: 2850, maxXp: 3200, color: 'from-blue-500 to-cyan-500', trend: 'up' },
    { name: 'TypeScript', level: 6, xp: 1920, maxXp: 2400, color: 'from-blue-600 to-purple-600', trend: 'up' },
    { name: 'Node.js', level: 7, xp: 2240, maxXp: 2800, color: 'from-green-500 to-emerald-500', trend: 'stable' },
    { name: 'Python', level: 5, xp: 1450, maxXp: 2000, color: 'from-yellow-500 to-orange-500', trend: 'up' },
    { name: 'AWS', level: 4, xp: 980, maxXp: 1600, color: 'from-orange-500 to-red-500', trend: 'up' },
    { name: 'Docker', level: 3, xp: 720, maxXp: 1200, color: 'from-purple-500 to-pink-500', trend: 'stable' }
  ];

  const achievements: Achievement[] = [
    { id: '1', title: 'Code Warrior', description: 'Complete 100 coding challenges', icon: Code, unlocked: true, progress: 100, maxProgress: 100, rarity: 'epic' },
    { id: '2', title: 'Quick Learner', description: 'Finish a course in under 2 weeks', icon: Rocket, unlocked: true, progress: 100, maxProgress: 100, rarity: 'rare' },
    { id: '3', title: 'Streak Master', description: 'Maintain a 30-day learning streak', icon: Trophy, unlocked: false, progress: 12, maxProgress: 30, rarity: 'legendary' },
    { id: '4', title: 'Mentor', description: 'Help 10 fellow learners', icon: Users, unlocked: true, progress: 15, maxProgress: 10, rarity: 'rare' },
    { id: '5', title: 'Certificate Collector', description: 'Earn 5 certificates', icon: Award, unlocked: false, progress: 3, maxProgress: 5, rarity: 'epic' },
    { id: '6', title: 'AI Enthusiast', description: 'Complete AI/ML track', icon: Brain, unlocked: false, progress: 45, maxProgress: 100, rarity: 'legendary' }
  ];

  const learningMetrics: LearningMetric[] = [
    { label: 'Study Time', value: 45, unit: 'hours', change: 12, icon: Clock, color: 'text-blue-600' },
    { label: 'Skills Mastered', value: 12, unit: 'skills', change: 3, icon: Target, color: 'text-green-600' },
    { label: 'Projects Built', value: 8, unit: 'projects', change: 2, icon: Code, color: 'text-purple-600' },
    { label: 'Certificates', value: 3, unit: 'certs', change: 1, icon: Award, color: 'text-orange-600' }
  ];

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Personalization',
      description: 'Adaptive learning paths that evolve with your progress',
      gradient: 'from-purple-500 to-pink-500',
      interactive: true
    },
    {
      icon: Gamepad2,
      title: 'Gamified Learning',
      description: 'Level up, earn achievements, and compete with peers',
      gradient: 'from-green-500 to-blue-500',
      interactive: true
    },
    {
      icon: Activity,
      title: 'Real-time Analytics',
      description: 'Track your progress with detailed insights and metrics',
      gradient: 'from-orange-500 to-red-500',
      interactive: true
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connect and collaborate with learners worldwide',
      gradient: 'from-blue-500 to-cyan-500',
      interactive: true
    }
  ];

  const popularCourses = [
    {
      id: 1,
      title: 'Full-Stack AI Development',
      instructor: 'Dr. Sarah Chen',
      rating: 4.9,
      students: 15420,
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
      level: 'Advanced',
      duration: '16 weeks',
      price: 299,
      originalPrice: 499,
      progress: 65,
      nextLesson: 'Building Neural Networks',
      liveStudents: 234,
      trending: true
    },
    {
      id: 2,
      title: 'Machine Learning Mastery',
      instructor: 'Prof. Alex Kumar',
      rating: 4.8,
      students: 12890,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      level: 'Intermediate',
      duration: '12 weeks',
      price: 249,
      originalPrice: 399,
      progress: 0,
      nextLesson: 'Introduction to ML',
      liveStudents: 189,
      trending: false
    },
    {
      id: 3,
      title: 'React Native Masterclass',
      instructor: 'Maria Rodriguez',
      rating: 4.9,
      students: 9760,
      image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400',
      level: 'Beginner',
      duration: '10 weeks',
      price: 199,
      originalPrice: 299,
      progress: 30,
      nextLesson: 'Navigation Basics',
      liveStudents: 156,
      trending: true
    }
  ];

  const liveEvents = [
    { title: 'AI Ethics Workshop', time: '2:00 PM', participants: 89, type: 'Workshop' },
    { title: 'React Q&A Session', time: '4:30 PM', participants: 156, type: 'Live Q&A' },
    { title: 'Career Fair', time: '6:00 PM', participants: 234, type: 'Networking' }
  ];

  const companies = [
    { name: 'Google', logo: '🔍', hires: 234 },
    { name: 'Microsoft', logo: '🪟', hires: 189 },
    { name: 'Meta', logo: '📘', hires: 156 },
    { name: 'Amazon', logo: '📦', hires: 298 },
    { name: 'Tesla', logo: '⚡', hires: 87 },
    { name: 'Apple', logo: '🍎', hires: 145 }
  ];

  const testimonials = [
    {
      name: 'Emily Johnson',
      role: 'Senior Software Engineer at Google',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
      quote: 'SkillForge AI transformed my career trajectory. The personalized learning paths and real-time feedback made complex concepts incredibly accessible.',
      rating: 5,
      courseCompleted: 'Full-Stack Development',
      timeToJob: '3 months',
      salaryIncrease: '85%'
    },
    {
      name: 'Michael Park',
      role: 'AI Research Scientist at Microsoft',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      quote: 'The AI-powered mentorship and project-based learning approach gave me practical skills that directly translated to my new role.',
      rating: 5,
      courseCompleted: 'Machine Learning Mastery',
      timeToJob: '4 months',
      salaryIncrease: '120%'
    }
  ];

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const handleSkillClick = (skill: SkillProgress) => {
    if (skill.level < 10) {
      triggerConfetti();
      // Simulate XP gain
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 relative overflow-x-hidden">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      {/* Interactive Demo Modal */}
      {showDemo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-4xl w-full mx-4 relative">
            <button
              className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
              onClick={() => setShowDemo(false)}
            >
              ✕
            </button>
            
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Interactive Platform Demo</h3>
                <p className="text-gray-600">Experience the future of AI-powered learning</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-xl">
                    <h4 className="font-semibold text-purple-900 mb-2">🤖 AI Tutor</h4>
                    <p className="text-sm text-purple-700">Get instant help and personalized explanations</p>
                  </div>
                  <div className="bg-gradient-to-r from-blue-100 to-cyan-100 p-4 rounded-xl">
                    <h4 className="font-semibold text-blue-900 mb-2">📊 Smart Analytics</h4>
                    <p className="text-sm text-blue-700">Track your progress with detailed insights</p>
                  </div>
                </div>
                
                <div className="bg-gray-900 rounded-xl p-4 text-green-400 font-mono text-sm">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-400 ml-2">Terminal</span>
                  </div>
                  <div className="space-y-2">
                    <div>$ npm install @skillforge/ai-tutor</div>
                    <div>✓ Installing AI learning modules...</div>
                    <div>✓ Initializing personalized curriculum...</div>
                    <div className="text-cyan-400">✓ Ready to transform your skills! 🚀</div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center space-x-4">
                <button 
                  onClick={() => setShowDemo(false)}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:scale-105 transition-transform font-medium"
                >
                  Try Interactive Demo
                </button>
                <Link
                  to="/signup"
                  className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:scale-105 transition-transform font-medium"
                >
                  Start Learning Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating AI Assistant */}
      <div className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${aiAssistantActive ? 'scale-110' : ''}`}>
        <button
          onClick={() => setAiAssistantActive(!aiAssistantActive)}
          className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        >
          <Brain className={`w-8 h-8 transition-transform ${aiAssistantActive ? 'animate-pulse' : 'group-hover:scale-110'}`} />
        </button>
        
        {aiAssistantActive && (
          <div className="absolute bottom-20 right-0 w-80 bg-white rounded-2xl shadow-xl border border-gray-200 p-4 animate-in slide-in-from-bottom-5">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">AI Learning Assistant</h4>
                <p className="text-sm text-gray-600">How can I help you today?</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors">
                📚 Recommend a learning path
              </button>
              <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors">
                🎯 Set learning goals
              </button>
              <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm transition-colors">
                💼 Find relevant jobs
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hero Section with Enhanced Interactivity */}
      <section className="relative bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-blue-500/10 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-cyan-500/10 rounded-full animate-ping"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {/* Live Status Bar */}
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2 bg-green-500/20 text-green-300 px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>{liveMetrics.activeUsers.toLocaleString()} learning now</span>
                </div>
                <div className="flex items-center space-x-2 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full">
                  <Award className="w-4 h-4" />
                  <span>{liveMetrics.newAchievements} achievements today</span>
                </div>
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  Master Skills with
                  <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                    AI-Powered Learning
                  </span>
                </h1>
                <p className="text-xl text-purple-100 leading-relaxed max-w-lg">
                  Join the future of education with personalized AI tutoring, gamified learning experiences, 
                  and career-focused skill development that adapts to your unique learning style.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  <Rocket className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button
                  className="inline-flex items-center justify-center px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                  onClick={() => setShowDemo(true)}
                >
                  <Play className="mr-2 w-5 h-5" />
                  Interactive Demo
                </button>
              </div>

              {/* Live Learning Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {learningMetrics.slice(0, 3).map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-white/10 rounded-full mb-2 ${metric.color}`}>
                      <metric.icon className="w-6 h-6" />
                    </div>
                    <div className="text-2xl font-bold">{metric.value}{metric.unit}</div>
                    <div className="text-sm text-purple-200 flex items-center justify-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +{metric.change} this week
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Dashboard Preview */}
            <div className="relative">
              <div className="relative z-10 bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Welcome back, Alex!</h3>
                      <p className="text-sm text-gray-600">Ready to level up? 🚀</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-sm">
                      <Trophy className="w-4 h-4" />
                      <span>{streakCount} day streak</span>
                    </div>
                  </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex space-x-1 bg-gray-100 rounded-xl p-1 mb-6">
                  {['overview', 'skills', 'achievements'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                        activeTab === tab
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="space-y-6">
                  {activeTab === 'overview' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
                          <div className="flex items-center justify-between mb-2">
                            <BookOpen className="w-5 h-5 text-blue-600" />
                            <span className="text-2xl font-bold text-blue-900">12</span>
                          </div>
                          <p className="text-sm text-blue-700">Courses in Progress</p>
                        </div>
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl">
                          <div className="flex items-center justify-between mb-2">
                            <Trophy className="w-5 h-5 text-green-600" />
                            <span className="text-2xl font-bold text-green-900">847</span>
                          </div>
                          <p className="text-sm text-green-700">XP This Week</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-semibold text-gray-900">Next Up</h4>
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <PlayCircle className="w-8 h-8 text-purple-600" />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">Advanced React Patterns</p>
                            <p className="text-sm text-gray-600">2 lessons remaining</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-purple-600">15 min</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'skills' && (
                    <div ref={skillsRef} className="space-y-4">
                      {skillProgress.slice(0, 4).map((skill, index) => (
                        <div 
                          key={index} 
                          className="cursor-pointer group"
                          onClick={() => handleSkillClick(skill)}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-gray-900">{skill.name}</span>
                              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                                Level {skill.level}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <span className="text-sm text-gray-600">{skill.xp}/{skill.maxXp} XP</span>
                              {skill.trend === 'up' && <TrendingUp className="w-3 h-3 text-green-500" />}
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 group-hover:h-3 transition-all">
                            <div 
                              className={`bg-gradient-to-r ${skill.color} h-full rounded-full transition-all duration-1000 ease-out ${
                                skillsAnimated ? '' : 'w-0'
                              }`}
                              style={{ 
                                width: skillsAnimated ? `${(skill.xp / skill.maxXp) * 100}%` : '0%',
                                transitionDelay: `${index * 200}ms`
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'achievements' && (
                    <div className="space-y-3">
                      {achievements.slice(0, 3).map((achievement) => (
                        <div 
                          key={achievement.id} 
                          className={`flex items-center space-x-3 p-3 rounded-lg border ${
                            achievement.unlocked 
                              ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200' 
                              : 'bg-gray-50 border-gray-200'
                          }`}
                        >
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            achievement.unlocked 
                              ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white' 
                              : 'bg-gray-200 text-gray-400'
                          }`}>
                            <achievement.icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h5 className="font-medium text-gray-900">{achievement.title}</h5>
                              {achievement.rarity === 'legendary' && <Crown className="w-4 h-4 text-purple-500" />}
                              {achievement.rarity === 'epic' && <Gem className="w-4 h-4 text-blue-500" />}
                            </div>
                            <p className="text-sm text-gray-600">{achievement.description}</p>
                            {!achievement.unlocked && (
                              <div className="mt-1">
                                <div className="w-full bg-gray-200 rounded-full h-1">
                                  <div 
                                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-1 rounded-full transition-all duration-500"
                                    style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                                  />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                  {achievement.progress}/{achievement.maxProgress}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-cyan-500/20 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-purple-500/20 rounded-full animate-bounce"></div>
              <div className="absolute top-1/2 -right-8 w-12 h-12 bg-pink-500/20 rounded-full animate-ping"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Why Choose <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">SkillForge AI?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the next generation of learning with cutting-edge AI technology and interactive features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative cursor-pointer"
                onMouseEnter={() => setHoveredCard(`feature-${index}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`text-center space-y-4 p-8 rounded-2xl transition-all duration-500 ${
                  hoveredCard === `feature-${index}` 
                    ? 'transform -translate-y-4 shadow-2xl bg-white' 
                    : 'hover:shadow-lg bg-white/80'
                } border border-gray-100`}>
                  <div className={`w-20 h-20 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <feature.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  
                  {hoveredCard === `feature-${index}` && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-2xl animate-pulse"></div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Demo Section */}
          <div className="mt-20 text-center">
            <button
              onClick={() => setShowDemo(true)}
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-2xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Sparkles className="mr-2 w-5 h-5 group-hover:animate-spin" />
              Experience Interactive Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Live Learning Hub */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-cyan-500/10 rounded-full animate-bounce"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Live Learning Hub</h2>
            <p className="text-xl text-gray-300">Join thousands of learners in real-time</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Live Events */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <h3 className="text-xl font-bold">Live Events Today</h3>
              </div>
              <div className="space-y-4">
                {liveEvents.map((event, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="font-medium">{event.title}</p>
                      <p className="text-sm text-gray-300">{event.time} • {event.type}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 text-green-400">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">{event.participants}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-time Analytics */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-6">Learning Analytics</h3>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">{liveMetrics.completedLessons}</div>
                  <p className="text-sm text-gray-300">Lessons completed today</p>
                </div>
                
                <div className="space-y-3">
                  {['JavaScript', 'React', 'Python'].map((tech, index) => (
                    <div key={tech} className="flex justify-between items-center">
                      <span className="text-sm">{tech}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-gray-700 rounded-full h-1">
                          <div 
                            className="bg-gradient-to-r from-cyan-400 to-blue-500 h-1 rounded-full"
                            style={{ width: `${70 + index * 10}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-400">{70 + index * 10}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Community Stats */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-6">Global Community</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>Active Learners</span>
                  <span className="text-green-400 font-bold">{liveMetrics.activeUsers.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Countries</span>
                  <span className="text-blue-400 font-bold">124</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Skills Learned</span>
                  <span className="text-purple-400 font-bold">50,000+</span>
                </div>
                
                <div className="pt-4 border-t border-white/20">
                  <p className="text-sm text-gray-300 mb-3">Most Popular Skills This Week</p>
                  <div className="flex flex-wrap gap-2">
                    {['AI/ML', 'React', 'Python', 'DevOps'].map((skill) => (
                      <span key={skill} className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Popular Courses */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Trending Courses</h2>
              <p className="text-xl text-gray-600">Join thousands of learners mastering in-demand skills</p>
            </div>
            <Link
              to="/courses"
              className="hidden md:flex items-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              Explore All Courses
              <ChevronRight className="ml-1 w-5 h-5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularCourses.map((course) => (
              <div
                key={course.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden relative"
                onMouseEnter={() => setHoveredCard(`course-${course.id}`)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {course.trending && (
                  <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    🔥 Trending
                  </div>
                )}
                
                <div className="relative aspect-video bg-gradient-to-r from-gray-100 to-gray-200 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Live indicator */}
                  <div className="absolute bottom-4 left-4 flex items-center space-x-2 bg-black/70 text-white px-3 py-1 rounded-full text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span>{course.liveStudents} learning now</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {course.level}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{course.duration}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all">
                    {course.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">by {course.instructor}</p>
                  
                  {course.progress > 0 && (
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-gray-600">Your Progress</span>
                        <span className="text-sm font-medium text-purple-600">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Next: {course.nextLesson}</p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium">{course.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">({course.students.toLocaleString()})</span>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500 line-through">${course.originalPrice}</span>
                        <span className="text-lg font-bold text-green-600">${course.price}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Link
                      to={`/course/${course.id}`}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center py-3 rounded-xl font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105"
                    >
                      {course.progress > 0 ? 'Continue Learning' : 'Enroll Now'}
                    </Link>
                    <button className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors group">
                      <Heart className="w-5 h-5 text-gray-600 group-hover:text-red-500 group-hover:scale-110 transition-all" />
                    </button>
                  </div>
                </div>
                
                {hoveredCard === `course-${course.id}` && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-blue-500/5 rounded-2xl"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Companies Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Alumni Work At</h3>
            <p className="text-gray-600 mb-8">Our graduates have been hired by top companies worldwide</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {companies.map((company) => (
                <div key={company.name} className="group text-center">
                  <div className="w-16 h-16 mx-auto mb-3 text-4xl hover:scale-110 transition-transform duration-300">
                    {company.logo}
                  </div>
                  <div className="text-lg font-bold text-gray-700 group-hover:text-gray-900 transition-colors">
                    {company.name}
                  </div>
                  <div className="text-sm text-green-600 font-medium">
                    {company.hires} hires
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real transformations from our AI-powered learning community
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                
                <div className="relative">
                  <div className="flex items-center space-x-4 mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                      <p className="text-gray-600">{testimonial.role}</p>
                      <div className="flex mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <blockquote className="text-gray-700 italic text-lg leading-relaxed mb-6">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{testimonial.timeToJob}</div>
                      <div className="text-sm text-gray-600">Time to Job</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">+{testimonial.salaryIncrease}</div>
                      <div className="text-sm text-gray-600">Salary Increase</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">{testimonial.courseCompleted}</div>
                      <div className="text-sm text-gray-600">Course Completed</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-cyan-500/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-purple-500/10 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-pink-500/10 rounded-full animate-ping"></div>
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-bold">
                Ready to{' '}
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Transform
                </span>{' '}
                Your Career?
              </h2>
              <p className="text-xl text-purple-100 max-w-2xl mx-auto">
                Join over 50,000 professionals who've accelerated their growth with SkillForge AI. 
                Start your journey today with personalized AI tutoring.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/signup"
                className="group inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-2xl hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg"
              >
                <Rocket className="mr-3 w-6 h-6 group-hover:animate-bounce" />
                Start Your AI-Powered Journey
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link
                to="/demo"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                <Play className="mr-2 w-5 h-5" />
                Watch Success Stories
              </Link>
            </div>
            
            <div className="flex items-center justify-center space-x-8 text-purple-200">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Free Trial</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-blue-400" />
                <span>Money-Back Guarantee</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-yellow-400" />
                <span>Industry Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
