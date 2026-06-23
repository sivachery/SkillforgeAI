import { useState, useEffect } from 'react';
import { Search, Filter, Star, Clock, BookOpen, Brain, Shield, Code, Palette, Zap, TrendingUp, Globe, Heart, Sparkles } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  domain: string;
  difficulty: string;
  tags: string[];
  rating: number;
  students: number;
  duration: string;
  estimatedTime: string;
  price: number;
  instructor: string;
  description: string;
  thumbnail: string;
  isRecommended: boolean;
}

interface Filters {
  domain: string;
  difficulty: string;
  tags: string[];
  search: string;
}



const CourseExplorer = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [filters, setFilters] = useState<Filters>({
    domain: '',
    difficulty: '',
    tags: [],
    search: ''
  });
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [aiRecommendations, setAiRecommendations] = useState<Course[]>([]);

  const domains = [
    { id: 'ai', name: 'Artificial Intelligence', icon: Brain, color: 'from-purple-500 to-pink-500' },
    { id: 'cybersecurity', name: 'Cybersecurity', icon: Shield, color: 'from-red-500 to-orange-500' },
    { id: 'programming', name: 'Programming', icon: Code, color: 'from-blue-500 to-cyan-500' },
    { id: 'design', name: 'Design', icon: Palette, color: 'from-green-500 to-teal-500' },
    { id: 'data-science', name: 'Data Science', icon: TrendingUp, color: 'from-indigo-500 to-purple-500' },
    { id: 'web-dev', name: 'Web Development', icon: Globe, color: 'from-yellow-500 to-red-500' },
    { id: 'blockchain', name: 'Blockchain', icon: Zap, color: 'from-pink-500 to-violet-500' },
    { id: 'iot', name: 'IoT', icon: Heart, color: 'from-teal-500 to-green-500' }
  ];

  const difficulties = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const tags = ['Popular', 'New', 'Trending', 'Certification', 'Hands-on', 'Theory', 'Project-based'];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockCourses = [
        {
          id: 1,
          title: 'Advanced AI & Machine Learning Mastery',
          domain: 'ai',
          difficulty: 'Advanced',
          tags: ['Popular', 'Certification'],
          rating: 4.9,
          students: 12500,
          duration: '8 weeks',
          estimatedTime: '45 hours',
          price: 299,
          instructor: 'Dr. Sarah Chen',
          description: 'Master cutting-edge AI techniques with hands-on projects and real-world applications.',
          thumbnail: 'https://via.placeholder.com/300x200?text=AI+Course',
          isRecommended: true
        },
        {
          id: 2,
          title: 'Cybersecurity Fundamentals & Ethical Hacking',
          domain: 'cybersecurity',
          difficulty: 'Intermediate',
          tags: ['Trending', 'Hands-on'],
          rating: 4.7,
          students: 8900,
          duration: '6 weeks',
          estimatedTime: '35 hours',
          price: 199,
          instructor: 'Mike Rodriguez',
          description: 'Learn to protect systems and conduct ethical penetration testing.',
          thumbnail: 'https://via.placeholder.com/300x200?text=Cybersecurity',
          isRecommended: false
        },
        {
          id: 3,
          title: 'Full-Stack JavaScript Development',
          domain: 'programming',
          difficulty: 'Intermediate',
          tags: ['Popular', 'Project-based'],
          rating: 4.8,
          students: 15600,
          duration: '10 weeks',
          estimatedTime: '60 hours',
          price: 249,
          instructor: 'Alex Thompson',
          description: 'Build modern web applications with React, Node.js, and MongoDB.',
          thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
          isRecommended: true
        },
        {
          id: 4,
          title: 'UX/UI Design Principles & Prototyping',
          domain: 'design',
          difficulty: 'Beginner',
          tags: ['New', 'Theory'],
          rating: 4.6,
          students: 6700,
          duration: '5 weeks',
          estimatedTime: '25 hours',
          price: 149,
          instructor: 'Emma Wilson',
          description: 'Create beautiful and functional user interfaces with modern design principles.',
          thumbnail: 'https://via.placeholder.com/300x200?text=UX+Design',
          isRecommended: false
        }
      ];
      
      setCourses(mockCourses);
      setFilteredCourses(mockCourses);
      setAiRecommendations(mockCourses.filter(course => course.isRecommended));
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = courses;

    if (filters.domain) {
      filtered = filtered.filter(course => course.domain === filters.domain);
    }

    if (filters.difficulty) {
      filtered = filtered.filter(course => course.difficulty === filters.difficulty);
    }

    if (filters.tags.length > 0) {
      filtered = filtered.filter(course => 
        filters.tags.some(tag => course.tags.includes(tag))
      );
    }

    if (filters.search) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        course.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredCourses(filtered);
  }, [filters, courses]);

  const handleFilterChange = (type: keyof Filters, value: string) => {
    if (type === 'tags') {
      setFilters(prev => ({
        ...prev,
        tags: prev.tags.includes(value)
          ? prev.tags.filter(tag => tag !== value)
          : [...prev.tags, value]
      }));
    } else {
      setFilters(prev => ({ ...prev, [type]: value }));
    }
  };

  const getDomainConfig = (domainId: string) => {
    return domains.find(d => d.id === domainId) || domains[0];
  };

  const CourseCard = ({ course }: { course: Course }) => {
    const domainConfig = getDomainConfig(course.domain);
    const IconComponent = domainConfig.icon;

    return (
      <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
        {course.isRecommended && (
          <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            AI Recommended
          </div>
        )}
        
        <div className="relative h-48 overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${domainConfig.color} opacity-90`} />
          <div className="absolute inset-0 flex items-center justify-center">
            <IconComponent className="w-16 h-16 text-white" />
          </div>
          <div className="absolute bottom-4 left-4 text-white">
            <div className="flex items-center gap-2 text-sm">
              <Star className="w-4 h-4 fill-current" />
              <span>{course.rating}</span>
              <span className="opacity-75">({course.students.toLocaleString()} students)</span>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${domainConfig.color} text-white`}>
              {domainConfig.name}
            </span>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              course.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
              course.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
              course.difficulty === 'Advanced' ? 'bg-orange-100 text-orange-800' :
              'bg-red-100 text-red-800'
            }`}>
              {course.difficulty}
            </span>
          </div>

          <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
            {course.title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {course.description}
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              <span>{course.estimatedTime}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {course.tags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-gray-900">${course.price}</span>
              <p className="text-sm text-gray-500">by {course.instructor}</p>
            </div>
            <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading courses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Discover Your Next
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> Learning Journey</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore cutting-edge courses across 12 domains with AI-powered recommendations tailored to your Skill DNA
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search courses, skills, or technologies..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none text-lg"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`transition-all duration-300 ${isFilterOpen ? 'w-80' : 'w-16'}`}>
            <div className="sticky top-8">
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`font-bold text-lg ${isFilterOpen ? 'block' : 'hidden'}`}>Filters</h2>
                  <button
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Filter className="w-5 h-5" />
                  </button>
                </div>

                {isFilterOpen && (
                  <div className="space-y-6">
                    {/* Domain Filter */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Domain</h3>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="domain"
                            value=""
                            checked={filters.domain === ''}
                            onChange={(e) => handleFilterChange('domain', e.target.value)}
                            className="mr-3"
                          />
                          <span>All Domains</span>
                        </label>
                        {domains.map(domain => (
                          <label key={domain.id} className="flex items-center">
                            <input
                              type="radio"
                              name="domain"
                              value={domain.id}
                              checked={filters.domain === domain.id}
                              onChange={(e) => handleFilterChange('domain', e.target.value)}
                              className="mr-3"
                            />
                            <domain.icon className="w-4 h-4 mr-2" />
                            <span>{domain.name}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Difficulty Filter */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Difficulty</h3>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            name="difficulty"
                            value=""
                            checked={filters.difficulty === ''}
                            onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                            className="mr-3"
                          />
                          <span>All Levels</span>
                        </label>
                        {difficulties.map(difficulty => (
                          <label key={difficulty} className="flex items-center">
                            <input
                              type="radio"
                              name="difficulty"
                              value={difficulty}
                              checked={filters.difficulty === difficulty}
                              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                              className="mr-3"
                            />
                            <span>{difficulty}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Tags Filter */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Tags</h3>
                      <div className="space-y-2">
                        {tags.map(tag => (
                          <label key={tag} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={filters.tags.includes(tag)}
                              onChange={() => handleFilterChange('tags', tag)}
                              className="mr-3"
                            />
                            <span>{tag}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* AI Recommendations */}
            {aiRecommendations.length > 0 && (
              <div className="mb-12">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Brain className="w-8 h-8" />
                    <h2 className="text-2xl font-bold">AI Recommendations for You</h2>
                  </div>
                  <p className="text-indigo-100">
                    Based on your Skill DNA and learning preferences, these courses are perfectly tailored for your growth
                  </p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {aiRecommendations.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              </div>
            )}

            {/* All Courses */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  All Courses ({filteredCourses.length})
                </h2>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Most Popular</option>
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Rating</option>
                </select>
              </div>

              {filteredCourses.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-gray-400 mb-4">
                    <BookOpen className="w-16 h-16 mx-auto" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No courses found</h3>
                  <p className="text-gray-500">Try adjusting your filters or search terms</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                  {filteredCourses.map(course => (
                    <CourseCard key={course.id} course={course} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseExplorer;