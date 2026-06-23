import { useState } from 'react';
import { 
  Target, Award, Clock, BookOpen, 
  Users, MessageCircle, ChevronRight, Play,
  Brain, Sun, Moon
} from 'lucide-react';

export function Dashboard() {
  // Mocked user data (replace with real data fetching in production)
  const user = {
    name: 'Alex',
    streak: 7,
    xp: 1247,
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    darkMode: false,
  };

  const [darkMode, setDarkMode] = useState(false);
  const [mentorOpen, setMentorOpen] = useState(false);
  const [achievementIndex, setAchievementIndex] = useState(0);
  const [mentorMessages, setMentorMessages] = useState([
    { from: 'mentor', text: 'Great progress on JavaScript! Ready to tackle async/await concepts?' },
    { from: 'user', text: 'Yes! Can you recommend some practice exercises?' },
  ]);
  const [mentorInput, setMentorInput] = useState('');

  const currentCourses = [
    {
      id: 1,
      title: 'Full-Stack Web Development',
      progress: 75,
      nextLesson: 'Building REST APIs',
      timeLeft: '2h 30m',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: 2,
      title: 'React Advanced Patterns',
      progress: 45,
      nextLesson: 'Custom Hooks',
      timeLeft: '1h 45m',
      image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=200'
    }
  ];

  const achievements = [
    { name: 'Code Warrior', icon: '🏆', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    { name: 'Fast Learner', icon: '⚡', color: 'text-blue-600', bg: 'bg-blue-100' },
    { name: 'Consistent', icon: '🔥', color: 'text-red-600', bg: 'bg-red-100' },
    { name: 'Mentor', icon: '👨‍🏫', color: 'text-green-600', bg: 'bg-green-100' }
  ];

  const skillProgress = [
    { skill: 'JavaScript', level: 85, color: 'bg-yellow-500' },
    { skill: 'React', level: 70, color: 'bg-blue-500' },
    { skill: 'Node.js', level: 60, color: 'bg-green-500' },
    { skill: 'TypeScript', level: 45, color: 'bg-purple-500' },
    { skill: 'Python', level: 30, color: 'bg-red-500' }
  ];

  const weeklyGoal = {
    target: 10,
    completed: 7,
    remaining: 3
  };

  // Animated weekly activity data (mocked)
  const weeklyActivity = [2, 1, 3, 2, 2, 0, 0];

  // Carousel logic for achievements (mobile)
  const nextAchievement = () => setAchievementIndex((achievementIndex + 1) % achievements.length);
  const prevAchievement = () => setAchievementIndex((achievementIndex - 1 + achievements.length) % achievements.length);

  // Mentor chat logic
  const handleMentorSend = () => {
    if (mentorInput.trim()) {
      setMentorMessages([...mentorMessages, { from: 'user', text: mentorInput }]);
      setMentorInput('');
      setTimeout(() => {
        setMentorMessages(msgs => [...msgs, { from: 'mentor', text: 'Here are some async/await exercises: ...' }]);
      }, 1200);
    }
  };

  // Dark mode toggle
  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={
      `min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-primary-50 via-secondary-50 to-white'} py-10 px-2`
    }>
      {/* Top Bar: Welcome + Dark Mode Toggle */}
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-6 w-full">
          <div className="flex items-center gap-4">
            <img src={user.avatar} alt="avatar" className="w-14 h-14 rounded-full border-4 border-white shadow" />
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Welcome back, {user.name}! 👋</h1>
              <p className="text-primary-100">Ready to continue your learning journey?</p>
            </div>
          </div>
          <div className="flex items-center space-x-8">
            <div className="text-center">
              <div className="text-2xl font-bold">{user.streak}</div>
              <div className="text-sm text-primary-200">Day Streak</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">{user.xp.toLocaleString()}</div>
              <div className="text-sm text-primary-200">XP Points</div>
            </div>
            <button
              className="ml-4 p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-6 h-6 text-yellow-300" /> : <Moon className="w-6 h-6 text-gray-200" />}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Current Courses */}
          <div className={`backdrop-blur bg-white/80 dark:bg-gray-900/80 rounded-xl shadow-lg p-6 transition-colors`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Continue Learning</h2>
              <button className="text-primary-600 hover:text-primary-700 font-medium text-sm transition">View All</button>
            </div>
            <div className="space-y-4">
              {currentCourses.map((course) => (
                <div key={course.id} className="group border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-primary-300 hover:shadow-md transition-all duration-200 flex items-center space-x-4 bg-white/70 dark:bg-gray-800/70">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-16 h-16 rounded-lg object-cover shadow"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Next: {course.nextLesson}</p>
                    <div className="flex items-center space-x-4">
                      <div className="flex-1">
                        <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-primary-500 h-2 rounded-full transition-all duration-700 animate-pulse-soft"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-300">
                        <Clock className="w-4 h-4 mr-1" />
                        {course.timeLeft}
                      </div>
                    </div>
                  </div>
                  <button className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-gray-700 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-200">
                    <Play className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Skill Progress */}
          <div className="backdrop-blur bg-white/80 dark:bg-gray-900/80 rounded-xl shadow-lg p-6 transition-colors">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Skill Progress</h2>
              <button className="text-primary-600 hover:text-primary-700 font-medium text-sm transition">View Details</button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                {skillProgress.map((skill) => (
                  <div key={skill.skill} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-gray-900 dark:text-white">{skill.skill}</span>
                      <span className="text-gray-600 dark:text-gray-300">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-2 rounded-full transition-all duration-700 ${skill.color}`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                    <path
                      d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="2"
                      strokeDasharray="62, 100"
                      className="animate-pulse-soft"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">62%</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">Overall</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Activity - Animated Chart */}
          <div className="backdrop-blur bg-white/80 dark:bg-gray-900/80 rounded-xl shadow-lg p-6 transition-colors">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Weekly Activity</h2>
            <div className="flex items-end gap-3 h-32">
              {weeklyActivity.map((val, idx) => (
                <div key={idx} className="flex flex-col items-center w-8">
                  <span className="text-xs text-gray-600 dark:text-gray-300 mb-1">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][idx]}</span>
                  <div className={`w-full rounded-lg flex items-end justify-center transition-all duration-700 ${val > 0 ? 'bg-primary-500' : 'bg-gray-200 dark:bg-gray-700'}`} style={{ height: `${val * 28 + 8}px` }}>
                    {val > 0 && <span className="text-xs text-white font-medium mb-2 animate-fade-in">{val}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar - sticky on large screens */}
        <aside className="space-y-6 lg:sticky lg:top-10 h-fit">
          {/* Weekly Goal */}
          <div className="backdrop-blur bg-white/80 dark:bg-gray-900/80 rounded-xl shadow-lg p-6 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Weekly Goal</h3>
              <Target className="w-5 h-5 text-primary-600" />
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">{weeklyGoal.completed}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">of {weeklyGoal.target} hours</div>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(weeklyGoal.completed / weeklyGoal.target) * 100}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
                {weeklyGoal.remaining} hours remaining
              </p>
            </div>
          </div>

          {/* Achievements - Carousel on mobile, grid on desktop */}
          <div className="backdrop-blur bg-white/80 dark:bg-gray-900/80 rounded-xl shadow-lg p-6 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Achievements</h3>
            <div className="block md:hidden relative">
              <div className="flex items-center justify-between">
                <button onClick={prevAchievement} className="p-2 text-gray-400 hover:text-primary-600">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <div className={`mx-2 ${achievements[achievementIndex].bg} rounded-lg p-3 text-center group hover:scale-105 transition-transform duration-200 w-32`}>
                  <div className="text-2xl mb-1">{achievements[achievementIndex].icon}</div>
                  <div className={`text-xs font-medium ${achievements[achievementIndex].color}`}>{achievements[achievementIndex].name}</div>
                </div>
                <button onClick={nextAchievement} className="p-2 text-gray-400 hover:text-primary-600">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-2 gap-3">
              {achievements.map((achievement) => (
                <div key={achievement.name} className={`${achievement.bg} rounded-lg p-3 text-center group hover:scale-105 transition-transform duration-200`}>
                  <div className="text-2xl mb-1">{achievement.icon}</div>
                  <div className={`text-xs font-medium ${achievement.color}`}>{achievement.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Mentor Chat - Collapsible */}
          <div className="backdrop-blur bg-white/80 dark:bg-gray-900/80 rounded-xl shadow-lg p-6 transition-colors">
            <div className="flex items-center space-x-3 mb-4 cursor-pointer" onClick={() => setMentorOpen(!mentorOpen)}>
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">AI Mentor</h3>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-gray-600 dark:text-gray-300">Online</span>
                </div>
              </div>
              <ChevronRight className={`w-5 h-5 ml-auto transition-transform ${mentorOpen ? 'rotate-90' : ''}`} />
            </div>
            {mentorOpen && (
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto animate-fade-in">
                {mentorMessages.map((msg, idx) => (
                  <div key={idx} className={
                    msg.from === 'mentor'
                      ? 'bg-gray-50 dark:bg-gray-800 rounded-lg p-3'
                      : 'bg-primary-50 dark:bg-primary-900 rounded-lg p-3 ml-4 text-right'
                  }>
                    <p className={`text-sm ${msg.from === 'mentor' ? 'text-gray-700 dark:text-gray-200' : 'text-primary-700 dark:text-primary-200'}`}>{msg.text}</p>
                  </div>
                ))}
              </div>
            )}
            {mentorOpen && (
              <div className="flex items-center gap-2 mt-2">
                <input
                  className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-200 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                  placeholder="Type your message..."
                  value={mentorInput}
                  onChange={e => setMentorInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleMentorSend()}
                />
                <button
                  className="bg-primary-600 hover:bg-primary-700 text-white rounded-lg px-3 py-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-200"
                  onClick={handleMentorSend}
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            )}
            {!mentorOpen && (
              <button className="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-200 mt-4">
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Continue Chat</span>
              </button>
            )}
          </div>

          {/* Quick Actions */}
          <div className="backdrop-blur bg-white/80 dark:bg-gray-900/80 rounded-xl shadow-lg p-6 transition-colors">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-200">
                <BookOpen className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Browse Courses</span>
                <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-200">
                <Users className="w-5 h-5 text-secondary-600" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Join Study Group</span>
                <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-200">
                <Award className="w-5 h-5 text-accent-600" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">View Certificates</span>
                <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}