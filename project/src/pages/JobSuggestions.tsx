import { useState, useEffect } from 'react';
import { Search, MapPin, Briefcase, Star, Play, Target, TrendingUp, BookOpen, Zap, Brain, Code, Award, Clock, ChevronRight, X } from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  matchScore: number;
  skills: string[];
  description: string;
  requirements: string[];
  benefits: string[];
  difficulty: string;
  simulation: {
    type: string;
    tasks: string[];
    duration: string;
  };
}

interface SkillDNA {
  skill: string;
  level: number;
  growth: string;
}

interface CareerPathRole {
  role: string;
  level: number;
  skills: string[];
  timeline: string;
}

const JobSuggestionsPage = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSimulation, setShowSimulation] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [activeTab, setActiveTab] = useState('jobs');
  const [skillDNA, setSkillDNA] = useState<SkillDNA[]>([]);
  const [careerPath, setCareerPath] = useState<CareerPathRole[]>([]);
  const [matchingInProgress, setMatchingInProgress] = useState(false);

  // Mock data for demonstration
  const mockJobs: Job[] = [
    {
      id: 1,
      title: "Senior Full Stack Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$120,000 - $160,000",
      matchScore: 95,
      skills: ["React", "Node.js", "TypeScript", "AWS"],
      description: "Lead development of scalable web applications using modern tech stack.",
      requirements: ["5+ years experience", "React expertise", "Node.js proficiency"],
      benefits: ["Health insurance", "401k", "Flexible hours", "Remote work"],
      difficulty: "Advanced",
      simulation: {
        type: "coding",
        tasks: ["Build React component", "Optimize API calls", "Debug production issue"],
        duration: "45 min"
      }
    },
    {
      id: 2,
      title: "AI/ML Engineer",
      company: "DataFlow Systems",
      location: "New York, NY",
      type: "Full-time",
      salary: "$140,000 - $180,000",
      matchScore: 88,
      skills: ["Python", "TensorFlow", "PyTorch", "MLOps"],
      description: "Develop and deploy machine learning models at scale.",
      requirements: ["ML experience", "Python expertise", "Cloud platforms"],
      benefits: ["Equity", "Learning budget", "Conference attendance"],
      difficulty: "Expert",
      simulation: {
        type: "ml",
        tasks: ["Design ML pipeline", "Model optimization", "A/B testing"],
        duration: "60 min"
      }
    },
    {
      id: 3,
      title: "UX Designer",
      company: "Design Studio",
      location: "Austin, TX",
      type: "Contract",
      salary: "$80,000 - $100,000",
      matchScore: 76,
      skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
      description: "Create intuitive user experiences for digital products.",
      requirements: ["Portfolio required", "Figma proficiency", "User research"],
      benefits: ["Creative freedom", "Flexible schedule", "Remote options"],
      difficulty: "Intermediate",
      simulation: {
        type: "design",
        tasks: ["Create wireframes", "User journey mapping", "Prototype testing"],
        duration: "30 min"
      }
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "CloudTech Solutions",
      location: "Seattle, WA",
      type: "Full-time",
      salary: "$110,000 - $145,000",
      matchScore: 82,
      skills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
      description: "Manage cloud infrastructure and deployment pipelines.",
      requirements: ["Docker experience", "Kubernetes", "Cloud platforms"],
      benefits: ["Stock options", "Training budget", "Health benefits"],
      difficulty: "Advanced",
      simulation: {
        type: "devops",
        tasks: ["Setup CI/CD pipeline", "Container orchestration", "Monitoring setup"],
        duration: "50 min"
      }
    }
  ];

  const mockSkillDNA: SkillDNA[] = [
    { skill: "React", level: 90, growth: "+15%" },
    { skill: "JavaScript", level: 85, growth: "+10%" },
    { skill: "Node.js", level: 78, growth: "+20%" },
    { skill: "TypeScript", level: 72, growth: "+25%" },
    { skill: "AWS", level: 65, growth: "+30%" },
    { skill: "Python", level: 60, growth: "+18%" }
  ];

  const mockCareerPath: CareerPathRole[] = [
    { role: "Junior Developer", level: 1, skills: ["HTML", "CSS", "JavaScript"], timeline: "0-2 years" },
    { role: "Full Stack Developer", level: 2, skills: ["React", "Node.js", "Database"], timeline: "2-4 years" },
    { role: "Senior Developer", level: 3, skills: ["Architecture", "Leadership", "Cloud"], timeline: "4-6 years" },
    { role: "Tech Lead", level: 4, skills: ["Team Management", "Strategy", "Mentoring"], timeline: "6+ years" }
  ];

  useEffect(() => {
    setJobs(mockJobs);
    setFilteredJobs(mockJobs);
    setSkillDNA(mockSkillDNA);
    setCareerPath(mockCareerPath);
  }, []);

  useEffect(() => {
    let filtered = jobs;
    
    if (activeFilter !== 'all') {
      filtered = filtered.filter(job => job.type.toLowerCase().includes(activeFilter));
    }
    
    if (searchTerm) {
      filtered = filtered.filter(job => 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredJobs(filtered);
  }, [activeFilter, searchTerm, jobs]);

  const handleAIMatching = () => {
    setMatchingInProgress(true);
    setTimeout(() => {
      const updatedJobs = mockJobs.map(job => ({
        ...job,
        matchScore: Math.floor(Math.random() * 30) + 70
      })).sort((a, b) => b.matchScore - a.matchScore);
      setJobs(updatedJobs);
      setFilteredJobs(updatedJobs);
      setMatchingInProgress(false);
    }, 2000);
  };

  const startSimulation = (job: Job) => {
    setSelectedJob(job);
    setShowSimulation(true);
    setSimulationProgress(0);
    
    // Simulate progress
    const interval = setInterval(() => {
      setSimulationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 500);
  };

  const JobCard = ({ job }: { job: Job }) => (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
              {job.title}
            </h3>
            <div className="flex items-center text-gray-600 mb-2">
              <Briefcase className="w-4 h-4 mr-2" />
              {job.company}
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              {job.location}
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold mb-2">
              <Star className="w-4 h-4 mr-1" />
              {job.matchScore}% Match
            </div>
            <div className="text-sm text-gray-500">{job.type}</div>
          </div>
        </div>
        
        <div className="mb-4">
          <div className="text-lg font-semibold text-gray-900 mb-2">{job.salary}</div>
          <div className="flex flex-wrap gap-2">
            {job.skills.slice(0, 3).map((skill: string, index: number) => (
              <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                {skill}
              </span>
            ))}
            {job.skills.length > 3 && (
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                +{job.skills.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex space-x-3">
          <button 
            onClick={() => setSelectedJob(job)}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            View Details
          </button>
          <button 
            onClick={() => startSimulation(job)}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
          >
            <Play className="w-4 h-4 mr-2" />
            Simulate
          </button>
        </div>
      </div>
    </div>
  );

  const SkillDNACard = ({ skill }: { skill: SkillDNA }) => (
    <div className="bg-white rounded-lg p-4 shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-semibold text-gray-900">{skill.skill}</h4>
        <span className="text-green-600 text-sm font-medium">{skill.growth}</span>
      </div>
      <div className="mb-2">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Proficiency</span>
          <span>{skill.level}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000"
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>
      </div>
    </div>
  );

  const CareerPathNode = ({ role, index, isActive }: { role: CareerPathRole; index: number; isActive: boolean }) => (
    <div className={`relative ${index > 0 ? 'ml-8' : ''}`}>
      <div className={`flex items-center mb-4 ${isActive ? 'scale-110' : ''} transition-transform`}>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
          isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
        } font-bold`}>
          {role.level}
        </div>
        <div className="ml-4 flex-1">
          <h4 className="font-semibold text-gray-900">{role.role}</h4>
          <p className="text-sm text-gray-600">{role.timeline}</p>
        </div>
      </div>
      {index < careerPath.length - 1 && (
        <div className="absolute left-6 top-12 w-0.5 h-16 bg-gray-300"></div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI-Powered Job Suggestions</h1>
              <p className="text-gray-600 mt-2">Discover your perfect career match with intelligent recommendations</p>
            </div>
            <button 
              onClick={handleAIMatching}
              disabled={matchingInProgress}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center disabled:opacity-50"
            >
              {matchingInProgress ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="w-5 h-5 mr-2" />
                  AI Match
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex space-x-8 border-b border-gray-200">
          {[
            { id: 'jobs', label: 'Job Matches', icon: Briefcase },
            { id: 'skills', label: 'Skill DNA', icon: Target },
            { id: 'career', label: 'Career Path', icon: TrendingUp }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon className="w-5 h-5 inline mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {activeTab === 'jobs' && (
          <div>
            {/* Search and Filters */}
            <div className="mb-8 bg-white rounded-xl shadow-lg p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search jobs, companies, or locations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  {['all', 'full-time', 'contract', 'remote'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        activeFilter === filter
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Job Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div>
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Skill DNA</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                AI-analyzed breakdown of your technical skills and growth potential
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillDNA.map((skill, index) => (
                <SkillDNACard key={index} skill={skill} />
              ))}
            </div>

            <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Recommended Learning Path</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {['Advanced React Patterns', 'System Design', 'Cloud Architecture'].map((course, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{course}</h4>
                      <BookOpen className="w-5 h-5 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Enhance your skills with this targeted course</p>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors">
                      Enroll Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'career' && (
          <div>
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Career Progression Path</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Visualize your career journey and discover the skills needed for each milestone
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="max-w-2xl mx-auto">
                {careerPath.map((role, index) => (
                  <CareerPathNode 
                    key={index} 
                    role={role} 
                    index={index} 
                    isActive={index === 1}
                  />
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Salary Projection</h3>
                <div className="space-y-4">
                  {careerPath.map((role, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">{role.role}</span>
                      <span className="text-green-600 font-semibold">
                        ${(60000 + index * 25000).toLocaleString()}+
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Industry Insights</h3>
                <div className="space-y-4">
                  <div className="flex items-center p-3 bg-blue-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-blue-600 mr-3" />
                    <div>
                      <div className="font-medium">Market Demand</div>
                      <div className="text-sm text-gray-600">High growth in full-stack roles</div>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-green-50 rounded-lg">
                    <Award className="w-5 h-5 text-green-600 mr-3" />
                    <div>
                      <div className="font-medium">Skill Gap</div>
                      <div className="text-sm text-gray-600">Cloud architecture expertise needed</div>
                    </div>
                  </div>
                  <div className="flex items-center p-3 bg-purple-50 rounded-lg">
                    <Zap className="w-5 h-5 text-purple-600 mr-3" />
                    <div>
                      <div className="font-medium">Emerging Tech</div>
                      <div className="text-sm text-gray-600">AI/ML integration trending</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Job Detail Modal */}
      {selectedJob && !showSimulation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedJob.title}</h2>
                  <p className="text-gray-600">{selectedJob.company} • {selectedJob.location}</p>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Job Description</h3>
                  <p className="text-gray-700">{selectedJob.description}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Requirements</h3>
                  <ul className="space-y-2">
                    {selectedJob.requirements.map((req, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <ChevronRight className="w-4 h-4 text-green-600 mr-2" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Required Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.skills.map((skill, index) => (
                    <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Benefits</h3>
                <div className="grid grid-cols-2 gap-2">
                  {selectedJob.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center text-gray-700">
                      <Award className="w-4 h-4 text-green-600 mr-2" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <button 
                  onClick={() => startSimulation(selectedJob)}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Simulation
                </button>
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simulation Modal */}
      {showSimulation && selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Job Simulation</h2>
                  <p className="text-gray-600">{selectedJob.title} • {selectedJob.simulation.duration}</p>
                </div>
                <button
                  onClick={() => setShowSimulation(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm font-medium text-gray-700">{Math.round(simulationProgress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${simulationProgress}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-gray-900 rounded-lg p-6 mb-6 text-green-400 font-mono text-sm">
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <Code className="w-4 h-4 mr-2" />
                    <span>Simulation Environment: {selectedJob.simulation.type}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {selectedJob.simulation.tasks.map((task, index) => (
                    <div key={index} className={`flex items-center ${
                      simulationProgress > (index + 1) * 33 ? 'text-green-400' : 'text-gray-500'
                    }`}>
                      <span className="mr-2">
                        {simulationProgress > (index + 1) * 33 ? '✓' : '○'}
                      </span>
                      {task}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Simulation Tasks</h3>
                  <div className="space-y-3">
                    {selectedJob.simulation.tasks.map((task, index) => (
                      <div key={index} className="p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{task}</span>
                          <Clock className="w-4 h-4 text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills Assessment</h3>
                  <div className="space-y-3">
                    {selectedJob.skills.slice(0, 3).map((skill, index) => (
                      <div key={index} className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">{skill}</span>
                          <span className="text-sm text-blue-600">
                            {Math.round(70 + Math.random() * 30)}%
                          </span>
                        </div>
                        <div className="w-full bg-blue-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${70 + Math.random() * 30}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {simulationProgress >= 100 && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center">
                    <Award className="w-5 h-5 text-green-600 mr-2" />
                    <span className="font-medium text-green-800">Simulation Complete!</span>
                  </div>
                  <p className="text-green-700 mt-2">
                    Great job! You've successfully completed the {selectedJob.title} simulation.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export { JobSuggestionsPage as JobSuggestions };