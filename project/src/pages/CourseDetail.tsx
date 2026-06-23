import { useState, useEffect, useRef } from 'react';
import { Play, Pause, ChevronRight, ChevronDown, CheckCircle, Circle, Book, BookOpen, Video, FileText, Brain, Users, Clock, Star, Award, MessageSquare, Volume2, Maximize, Zap, Eye } from 'lucide-react';

interface Lesson {
    id: number;
    title: string;
    type: 'video' | 'text' | 'interactive';
    duration: string;
    completed: boolean;
}

interface Module {
    id: number;
    title: string;
    lessons: Lesson[];
}

interface Course {
    id: number;
    title: string;
    instructor: string;
    rating: number;
    students: number;
    duration: string;
    description: string;
    skills: string[];
    difficulty: string;
    certificate: boolean;
    modules: Module[];
}

interface AiMessage {
    type: 'user' | 'ai';
    content: string;
}

const CourseDetail = () => {
    const [course, setCourse] = useState<Course | null>(null);
    const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
    const [expandedModules, setExpandedModules] = useState<Set<number>>(new Set());
    const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set());
    const [progress, setProgress] = useState(0);
    const [showAiAssistant, setShowAiAssistant] = useState(false);
    const [showHolographicMentor, setShowHolographicMentor] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [aiMessages, setAiMessages] = useState<AiMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [skillPathOptimized, setSkillPathOptimized] = useState(false);
    // Initialize state with localStorage check
    const [isEnrolled, setIsEnrolled] = useState<boolean>(false);
    const [isEnrolling, setIsEnrolling] = useState(false);
    
    // Check enrollment status on component mount
    useEffect(() => {
        const courseId = 1; // This should be dynamic in a real app
        const enrollmentKey = `course_${courseId}_enrolled`;
        const saved = localStorage.getItem(enrollmentKey);
        console.log('Initial enrollment check - key:', enrollmentKey, 'value:', saved);
        
        if (saved === 'true') {
            console.log('User is already enrolled in this course');
            setIsEnrolled(true);
        }
    }, []);
    
    // Debug log when isEnrolled changes
    useEffect(() => {
        console.log('isEnrolled state changed to:', isEnrolled);
    }, [isEnrolled]);
    const [enrollmentFeedback, setEnrollmentFeedback] = useState<{message: string; type: 'success' | 'error' | ''}>({message: '', type: ''});
    const [emotionState, setEmotionState] = useState<'neutral' | 'engaged' | 'confused' | 'excited'>('neutral');
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const mockCourse: Course = {
            id: 1,
            title: 'Advanced AI & Machine Learning Mastery',
            instructor: 'Dr. Sarah Chen',
            rating: 4.9,
            students: 12500,
            duration: '8 weeks',
            description: 'Master cutting-edge AI techniques with hands-on projects, quantum optimization, and holographic mentoring.',
            skills: ['Neural Networks', 'Deep Learning', 'Computer Vision', 'NLP', 'Reinforcement Learning'],
            difficulty: 'Advanced',
            certificate: true,
            modules: [
                {
                    id: 1,
                    title: 'Introduction to Advanced AI',
                    lessons: [
                        { id: 1, title: 'AI Evolution & Future Trends', type: 'video' as const, duration: '15 min', completed: true },
                        { id: 2, title: 'Setting Up Your AI Environment', type: 'text' as const, duration: '10 min', completed: true },
                        { id: 3, title: 'First Neural Network', type: 'interactive' as const, duration: '25 min', completed: false }
                    ]
                },
                {
                    id: 2,
                    title: 'Deep Learning Fundamentals',
                    lessons: [
                        { id: 4, title: 'Understanding Neural Networks', type: 'video' as const, duration: '20 min', completed: false },
                        { id: 5, title: 'Backpropagation Deep Dive', type: 'text' as const, duration: '15 min', completed: false },
                        { id: 6, title: 'Building CNNs from Scratch', type: 'interactive' as const, duration: '40 min', completed: false }
                    ]
                },
                {
                    id: 3,
                    title: 'Computer Vision & Image Processing',
                    lessons: [
                        { id: 7, title: 'Image Recognition Techniques', type: 'video' as const, duration: '18 min', completed: false },
                        { id: 8, title: 'Object Detection Models', type: 'interactive' as const, duration: '35 min', completed: false },
                        { id: 9, title: 'GANs and Image Generation', type: 'video' as const, duration: '22 min', completed: false }
                    ]
                }
            ]
        };

        setCourse(mockCourse);
        setCurrentLesson(mockCourse.modules[0].lessons[0]);
        setExpandedModules(new Set([1]));

        const totalLessons = mockCourse.modules.reduce((acc, module) => acc + module.lessons.length, 0);
        const completed = mockCourse.modules.reduce((acc, module) =>
            acc + module.lessons.filter(lesson => lesson.completed).length, 0
        );
        setProgress((completed / totalLessons) * 100);

        const completedSet = new Set<number>();
        mockCourse.modules.forEach(module => {
            module.lessons.forEach(lesson => {
                if (lesson.completed) completedSet.add(lesson.id);
            });
        });
        setCompletedLessons(completedSet);

        const emotionInterval = setInterval(() => {
            const emotions: ('neutral' | 'engaged' | 'confused' | 'excited')[] = ['neutral', 'engaged', 'confused', 'excited'];
            setEmotionState(emotions[Math.floor(Math.random() * emotions.length)]);
        }, 30000);

        return () => clearInterval(emotionInterval);
    }, []);

    const toggleModule = (moduleId: number) => {
        const newExpanded = new Set(expandedModules);
        if (newExpanded.has(moduleId)) {
            newExpanded.delete(moduleId);
        } else {
            newExpanded.add(moduleId);
        }
        setExpandedModules(newExpanded);
    };

    const selectLesson = (lesson: Lesson) => {
        setCurrentLesson(lesson);
    };

    const markLessonComplete = (lessonId: number) => {
        const newCompleted = new Set(completedLessons);
        newCompleted.add(lessonId);
        setCompletedLessons(newCompleted);

        if (course) {
            const totalLessons = course.modules.reduce((acc, module) => acc + module.lessons.length, 0);
            setProgress((newCompleted.size / totalLessons) * 100);
        }
    };

    const sendAiMessage = () => {
        if (!userInput.trim()) return;

        const newMessages: AiMessage[] = [...aiMessages, { type: 'user', content: userInput }];
        setAiMessages(newMessages);
        setUserInput('');

        setTimeout(() => {
            const responses = [
                "That's a great question! Let me explain this concept with a visual example...",
                "I can see you're working on neural networks. Would you like me to break this down step by step?",
                "Based on your current progress, I recommend focusing on the backpropagation algorithm next.",
                "Let me create a personalized example that relates to your previous work in computer vision."
            ];
            setAiMessages(prev => [...prev, {
                type: 'ai' as const,
                content: responses[Math.floor(Math.random() * responses.length)]
            }]);
        }, 1000);
    };

    const optimizeSkillPath = () => {
        setSkillPathOptimized(true);
        setTimeout(() => setSkillPathOptimized(false), 3000);
    };

    const getLessonIcon = (type: Lesson['type']) => {
        switch (type) {
            case 'video': return Video;
            case 'text': return FileText;
            case 'interactive': return Brain;
            default: return Book;
        }
    };

    if (!course) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="text-center text-white">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p>Loading course content...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-6 border-b border-gray-800">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
                            <div className="flex items-center gap-6 text-sm text-gray-300">
                                <span className="flex items-center gap-1">
                                    <Users className="w-4 h-4" />
                                    {course.students.toLocaleString()} students
                                </span>
                                <span className="flex items-center gap-1">
                                    <Star className="w-4 h-4 fill-current text-yellow-400" />
                                    {course.rating} rating
                                </span>
                                <span className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    {course.duration}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Award className="w-4 h-4" />
                                    Certificate included
                                </span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {!isEnrolled ? (
                                <button
                                    onClick={async (e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        console.log('=== ENROLL BUTTON CLICKED ===');
                                        console.log('Current isEnrolled:', isEnrolled);
                                        console.log('Current isEnrolling:', isEnrolling);
                                        
                                        if (isEnrolling) return; // Prevent multiple clicks
                                        
                                        try {
                                            // Set loading state
                                            setIsEnrolling(true);
                                            console.log('Starting enrollment process...');
                                            
                                            // 1. First save to localStorage
                                            const courseId = course?.id || 1;
                                            const enrollmentKey = `course_${courseId}_enrolled`;
                                            
                                            // Small delay to show loading state
                                            await new Promise(resolve => setTimeout(resolve, 1000));
                                            
                                            localStorage.setItem(enrollmentKey, 'true');
                                            console.log('Saved enrollment to localStorage with key:', enrollmentKey);
                                            
                                            // 2. Then update the state
                                            setIsEnrolled(true);
                                            console.log('isEnrolled state set to true');
                                            
                                            // 3. Update student count
                                            if (course) {
                                                console.log('Current course students:', course.students);
                                                const newStudents = course.students + 1;
                                                console.log('New student count will be:', newStudents);
                                                
                                                const updatedCourse = {
                                                    ...course,
                                                    students: newStudents
                                                };
                                                setCourse(updatedCourse);
                                                console.log('Course state updated with new student count');
                                            }
                                            
                                            // 4. Show success message
                                            setEnrollmentFeedback({
                                                message: 'Successfully enrolled in the course!',
                                                type: 'success'
                                            });
                                            console.log('Success feedback set');
                                            
                                        } catch (error) {
                                            console.error('Enrollment failed:', error);
                                            setEnrollmentFeedback({
                                                message: 'Failed to enroll. Please try again.',
                                                type: 'error'
                                            });
                                        } finally {
                                            setIsEnrolling(false);
                                            console.log('isEnrolling set to false');
                                            
                                            // Clear feedback after 5 seconds
                                            setTimeout(() => {
                                                setEnrollmentFeedback({message: '', type: ''});
                                            }, 5000);
                                        }
                                    }}
                                    disabled={isEnrolling}
                                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
                                        isEnrolling 
                                            ? 'bg-blue-600 text-white cursor-wait opacity-80' 
                                            : 'bg-blue-600 hover:bg-blue-700 text-white hover:scale-105 transform'
                                    }`}
                                >
                                    {isEnrolling ? (
                                        <>
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            <span>Enrolling...</span>
                                        </>
                                    ) : (
                                        <>
<BookOpen className="w-4 h-4" />
                                            <span>Enroll Now</span>
                                        </>
                                    )}
                                </button>
                            ) : (
                                <button
                                    onClick={optimizeSkillPath}
                                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                                        skillPathOptimized
                                            ? 'bg-green-600 text-white'
                                            : 'bg-purple-600 hover:bg-purple-700 text-white'
                                    }`}
                                >
                                    <Zap className="w-4 h-4" />
                                    {skillPathOptimized ? 'Path Optimized!' : 'Optimize Learning Path'}
                                </button>
                            )}

                            <button
                                onClick={() => setShowHolographicMentor(!showHolographicMentor)}
                                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 flex items-center gap-2"
                            >
                                <Eye className="w-4 h-4" />
                                {showHolographicMentor ? 'Hide' : 'Show'} Holographic Mentor
                            </button>
                        </div>
                    </div>

                    <div className="debug-info text-xs text-white p-2 bg-gray-900 rounded mt-2">
                        <div>Debug Info:</div>
                        <div>isEnrolled: {String(isEnrolled)}</div>
                        <div>Course Loaded: {course ? 'Yes' : 'No'}</div>
                        {course && (
                            <>
                                <div>Course ID: {course.id}</div>
                                <div>Students: {course.students}</div>
                            </>
                        )}
                    </div>
                    
                    {enrollmentFeedback.message && (
                        <div className={`mt-2 p-2 rounded text-sm ${
                            enrollmentFeedback.type === 'success' 
                                ? 'bg-green-900 text-green-200' 
                                : 'bg-red-900 text-red-200'
                        }`}>
                            {enrollmentFeedback.message}
                        </div>
                    )}
                    {isEnrolled ? (
                        <>
                            <div className="bg-gray-800 rounded-full h-3 mb-4 mt-2">
                                <div
                                    className="bg-gradient-to-r from-green-500 to-blue-500 h-full rounded-full transition-all duration-500"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                            <p className="text-sm text-gray-300">Course Progress: {Math.round(progress)}%</p>
                        </>
                    ) : (
                        <p className="text-sm text-yellow-400 mt-2">Enroll to start learning!</p>
                    )}
                </div>
            </div>

            <div className="flex max-w-7xl mx-auto">
                <div className="w-80 bg-gray-800 border-r border-gray-700 h-screen overflow-y-auto">
                    <div className="p-6">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Book className="w-5 h-5" />
                            Course Content
                        </h2>

                        {course.modules.map((module) => (
                            <div key={module.id} className="mb-4">
                                <button
                                    onClick={() => toggleModule(module.id)}
                                    className="w-full flex items-center justify-between p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                                >
                                    <span className="font-semibold">{module.title}</span>
                                    {expandedModules.has(module.id) ?
                                        <ChevronDown className="w-4 h-4" /> :
                                        <ChevronRight className="w-4 h-4" />
                                    }
                                </button>

                                {expandedModules.has(module.id) && (
                                    <div className="mt-2 space-y-1">
                                        {module.lessons.map((lesson) => {
                                            const LessonIcon = getLessonIcon(lesson.type);
                                            const isCompleted = completedLessons.has(lesson.id);
                                            const isCurrent = currentLesson?.id === lesson.id;

                                            return (
                                                <button
                                                    key={lesson.id}
                                                    onClick={() => selectLesson(lesson)}
                                                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${isCurrent
                                                            ? 'bg-blue-600 text-white'
                                                            : 'bg-gray-600 hover:bg-gray-500 text-gray-200'
                                                        }`}
                                                >
                                                    {isCompleted ?
                                                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" /> :
                                                        <Circle className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                                    }
                                                    <LessonIcon className="w-4 h-4 flex-shrink-0" />
                                                    <div className="flex-1 text-left">
                                                        <div className="text-sm font-medium">{lesson.title}</div>
                                                        <div className="text-xs opacity-75">{lesson.duration}</div>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex-1 flex">
                    <div className="flex-1 bg-black relative">
                        {currentLesson && (
                            <div className="h-full flex flex-col">
                                <div className="flex-1 relative bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
                                    {currentLesson.type === 'video' ? (
                                        <div className="relative w-full h-full">
                                            <video
                                                ref={videoRef}
                                                className="w-full h-full object-cover"
                                                poster="https://via.placeholder.com/800x450?text=AI+Learning+Video"
                                            >
                                                <source src="#" type="video/mp4" />
                                            </video>

                                            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => setIsPlaying(!isPlaying)}
                                                    className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4 hover:bg-opacity-30 transition-all"
                                                >
                                                    {isPlaying ?
                                                        <Pause className="w-8 h-8 text-white" /> :
                                                        <Play className="w-8 h-8 text-white ml-1" />
                                                    }
                                                </button>
                                            </div>

                                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                                <div className="flex items-center gap-4">
                                                    <button onClick={() => setIsPlaying(!isPlaying)}>
                                                        {isPlaying ?
                                                            <Pause className="w-5 h-5 text-white" /> :
                                                            <Play className="w-5 h-5 text-white" />
                                                        }
                                                    </button>
                                                    <div className="flex-1 bg-gray-600 rounded-full h-1">
                                                        <div className="bg-blue-500 h-full rounded-full w-1/3"></div>
                                                    </div>
                                                    <span className="text-white text-sm">5:32 / 15:24</span>
                                                    <Volume2 className="w-5 h-5 text-white" />
                                                    <Maximize className="w-5 h-5 text-white" />
                                                </div>
                                            </div>
                                        </div>
                                    ) : currentLesson.type === 'interactive' ? (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <div className="text-center">
                                                <Brain className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                                                <h3 className="text-2xl font-bold text-white mb-2">Interactive Lesson</h3>
                                                <p className="text-gray-300 mb-6">Hands-on coding environment loading...</p>
                                                <div className="bg-gray-800 rounded-lg p-6 max-w-md">
                                                    <div className="animate-pulse space-y-3">
                                                        <div className="h-4 bg-gray-600 rounded w-3/4"></div>
                                                        <div className="h-4 bg-gray-600 rounded w-1/2"></div>
                                                        <div className="h-4 bg-gray-600 rounded w-5/6"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="w-full h-full p-8 overflow-y-auto">
                                            <div className="max-w-4xl mx-auto">
                                                <h2 className="text-3xl font-bold text-white mb-6">{currentLesson.title}</h2>
                                                <div className="prose prose-invert max-w-none">
                                                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                                                        Welcome to this comprehensive lesson on AI evolution and future trends.
                                                        In this section, we will explore how artificial intelligence has developed
                                                        over the decades and what exciting possibilities lie ahead.
                                                    </p>
                                                    <h3 className="text-xl font-semibold text-white mb-4">Key Learning Objectives</h3>
                                                    <ul className="list-disc list-inside text-gray-300 space-y-2 mb-6">
                                                        <li>Understand the historical timeline of AI development</li>
                                                        <li>Identify major breakthroughs and paradigm shifts</li>
                                                        <li>Analyze current trends in machine learning</li>
                                                        <li>Predict future applications and challenges</li>
                                                    </ul>
                                                    <p className="text-gray-300 text-lg leading-relaxed">
                                                        The journey of artificial intelligence began in the 1950s with the work of pioneers
                                                        like Alan Turing and John McCarthy. Since then, we have witnessed remarkable progress
                                                        from rule-based systems to modern deep learning architectures.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className="absolute top-4 right-4 bg-black bg-opacity-50 backdrop-blur-sm rounded-lg p-3">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-3 h-3 rounded-full ${emotionState === 'engaged' ? 'bg-green-400' :
                                                    emotionState === 'confused' ? 'bg-red-400' :
                                                        emotionState === 'excited' ? 'bg-yellow-400' :
                                                            'bg-blue-400'
                                                }`}></div>
                                            <span className="text-white text-sm capitalize">{emotionState}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-800 p-4 border-t border-gray-700">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-semibold text-white">{currentLesson.title}</h3>
                                            <p className="text-sm text-gray-400">{currentLesson.duration}</p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => markLessonComplete(currentLesson.id)}
                                                disabled={completedLessons.has(currentLesson.id)}
                                                className={`px-4 py-2 rounded-lg font-medium transition-all ${completedLessons.has(currentLesson.id)
                                                        ? 'bg-green-600 text-white cursor-not-allowed'
                                                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                                                    }`}
                                            >
                                                {completedLessons.has(currentLesson.id) ? 'Completed' : 'Mark Complete'}
                                            </button>
                                            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
                                                Take Quiz
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className={`bg-gray-800 border-l border-gray-700 transition-all duration-300 ${showAiAssistant ? 'w-80' : 'w-16'
                        }`}>
                        <div className="h-full flex flex-col">
                            <div className="p-4 border-b border-gray-700">
                                <button
                                    onClick={() => setShowAiAssistant(!showAiAssistant)}
                                    className="w-full flex items-center justify-center gap-2 p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
                                >
                                    <Brain className="w-5 h-5" />
                                    {showAiAssistant && 'AI Assistant'}
                                </button>
                            </div>

                            {showAiAssistant && (
                                <>
                                    {showHolographicMentor && (
                                        <div className="p-4 border-b border-gray-700 bg-gradient-to-r from-cyan-900 to-blue-900">
                                            <div className="text-center">
                                                <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center animate-pulse">
                                                    <Eye className="w-8 h-8 text-white" />
                                                </div>
                                                <h4 className="font-semibold text-white mb-1">Dr. AI Mentor</h4>
                                                <p className="text-xs text-cyan-300">Ready to guide your learning</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                        {aiMessages.length === 0 ? (
                                            <div className="text-center text-gray-400 mt-8">
                                                <MessageSquare className="w-8 h-8 mx-auto mb-2" />
                                                <p className="text-sm">Ask me anything about this lesson!</p>
                                            </div>
                                        ) : (
                                            aiMessages.map((message, index) => (
                                                <div
                                                    key={index}
                                                    className={`p-3 rounded-lg ${message.type === 'user'
                                                            ? 'bg-blue-600 ml-8 text-white'
                                                            : 'bg-gray-700 mr-8 text-gray-200'
                                                        }`}
                                                >
                                                    <p className="text-sm">{message.content}</p>
                                                </div>
                                            ))
                                        )}
                                    </div>

                                    <div className="p-4 border-t border-gray-700">
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={userInput}
                                                onChange={(e) => setUserInput(e.target.value)}
                                                onKeyPress={(e) => e.key === 'Enter' && sendAiMessage()}
                                                placeholder="Ask about this lesson..."
                                                className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                            <button
                                                onClick={sendAiMessage}
                                                className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                                            >
                                                <MessageSquare className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export { CourseDetail };