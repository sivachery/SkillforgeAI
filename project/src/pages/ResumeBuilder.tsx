import React, { useState } from 'react';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Eye, 
  ChevronRight, 
  User, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Settings,
  Plus,
  Trash2,
  Edit3,
  Calendar,
  MapPin,
  Building,
  X,
  Code,
  MessageCircle,
  Globe,
  Check,
  Star,
  Zap,
  Crown,
  Mail,
  Phone} from 'lucide-react';

// Types
interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  summary: string;
}

interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
}

interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationDate: string;
  gpa?: string;
  honors?: string;
}

interface Skills {
  technical: string[];
  soft: string[];
  languages: string[];
}

interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

interface ResumeData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skills;
  certifications: Certification[];
}

type TemplateStyle = 'modern' | 'creative' | 'clean' | 'executive';
type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'executive';

// Personal Info Form Component
const PersonalInfoForm: React.FC<{
  data: ResumeData;
  updateData: (section: keyof ResumeData, data: any) => void;
}> = ({ data, updateData }) => {
  const handleChange = (field: string, value: string) => {
    updateData('personalInfo', {
      ...data.personalInfo,
      [field]: value
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
        <p className="text-sm text-gray-600 mb-6">
          Start with your basic contact information and a compelling professional summary.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            value={data.personalInfo.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            value={data.personalInfo.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            placeholder="john.doe@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            value={data.personalInfo.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            placeholder="(555) 123-4567"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <input
            type="text"
            value={data.personalInfo.location}
            onChange={(e) => handleChange('location', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            placeholder="New York, NY"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn Profile
          </label>
          <input
            type="url"
            value={data.personalInfo.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            placeholder="https://linkedin.com/in/johndoe"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Website/Portfolio
          </label>
          <input
            type="url"
            value={data.personalInfo.website}
            onChange={(e) => handleChange('website', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
            placeholder="https://johndoe.com"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Professional Summary
        </label>
        <textarea
          value={data.personalInfo.summary}
          onChange={(e) => handleChange('summary', e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
          placeholder="Write a compelling 2-3 sentence summary highlighting your key achievements and career goals..."
        />
        <p className="text-xs text-gray-500 mt-2">
          Keep it concise and impactful. Focus on your unique value proposition.
        </p>
      </div>
    </div>
  );
};

// Experience Form Component
const ExperienceForm: React.FC<{
  data: ResumeData;
  updateData: (section: keyof ResumeData, data: any) => void;
}> = ({ data, updateData }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentExperience, setCurrentExperience] = useState<Experience>({
    id: '',
    title: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ['']
  });

  const handleAddExperience = () => {
    const newExperience: Experience = {
      id: Date.now().toString(),
      title: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ['']
    };
    setCurrentExperience(newExperience);
    setEditingId(newExperience.id);
  };

  const handleSaveExperience = () => {
    if (editingId) {
      const updatedExperiences = data.experience.some(exp => exp.id === editingId)
        ? data.experience.map(exp => exp.id === editingId ? currentExperience : exp)
        : [...data.experience, currentExperience];
      
      updateData('experience', updatedExperiences);
      setEditingId(null);
      setCurrentExperience({
        id: '',
        title: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: ['']
      });
    }
  };

  const handleDeleteExperience = (id: string) => {
    updateData('experience', data.experience.filter(exp => exp.id !== id));
  };

  const handleEditExperience = (experience: Experience) => {
    setCurrentExperience(experience);
    setEditingId(experience.id);
  };

  const handleDescriptionChange = (index: number, value: string) => {
    const newDescription = [...currentExperience.description];
    newDescription[index] = value;
    setCurrentExperience(prev => ({ ...prev, description: newDescription }));
  };

  const addDescriptionPoint = () => {
    setCurrentExperience(prev => ({
      ...prev,
      description: [...prev.description, '']
    }));
  };

  const removeDescriptionPoint = (index: number) => {
    setCurrentExperience(prev => ({
      ...prev,
      description: prev.description.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Experience</h3>
        <p className="text-sm text-gray-600 mb-6">
          Add your professional experience, starting with your most recent position.
        </p>
      </div>

      {/* Experience List */}
      <div className="space-y-4">
        {data.experience.map((experience) => (
          <div key={experience.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{experience.title}</h4>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                  <div className="flex items-center">
                    <Building className="w-4 h-4 mr-1" />
                    {experience.company}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {experience.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {experience.startDate} - {experience.current ? 'Present' : experience.endDate}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleEditExperience(experience)}
                  className="p-1 text-blue-600 hover:text-blue-800 transition-colors duration-200"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteExperience(experience.id)}
                  className="p-1 text-red-600 hover:text-red-800 transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Experience Button */}
      {!editingId && (
        <button
          onClick={handleAddExperience}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg py-4 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Experience</span>
        </button>
      )}

      {/* Experience Form */}
      {editingId && (
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <h4 className="text-lg font-medium text-gray-900 mb-4">
            {data.experience.some(exp => exp.id === editingId) ? 'Edit Experience' : 'Add New Experience'}
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
              <input
                type="text"
                value={currentExperience.title}
                onChange={(e) => setCurrentExperience(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Software Engineer"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company *</label>
              <input
                type="text"
                value={currentExperience.company}
                onChange={(e) => setCurrentExperience(prev => ({ ...prev, company: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Tech Corp"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                value={currentExperience.location}
                onChange={(e) => setCurrentExperience(prev => ({ ...prev, location: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="San Francisco, CA"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date *</label>
              <input
                type="month"
                value={currentExperience.startDate}
                onChange={(e) => setCurrentExperience(prev => ({ ...prev, startDate: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
              <input
                type="month"
                value={currentExperience.endDate}
                onChange={(e) => setCurrentExperience(prev => ({ ...prev, endDate: e.target.value }))}
                disabled={currentExperience.current}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
              />
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="current"
                checked={currentExperience.current}
                onChange={(e) => setCurrentExperience(prev => ({ 
                  ...prev, 
                  current: e.target.checked,
                  endDate: e.target.checked ? '' : prev.endDate
                }))}
                className="mr-2"
              />
              <label htmlFor="current" className="text-sm text-gray-700">
                I currently work here
              </label>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Description & Achievements
            </label>
            {currentExperience.description.map((desc, index) => (
              <div key={index} className="flex items-start space-x-2 mb-2">
                <textarea
                  value={desc}
                  onChange={(e) => handleDescriptionChange(index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="• Developed and maintained web applications using React and Node.js..."
                  rows={2}
                />
                {currentExperience.description.length > 1 && (
                  <button
                    onClick={() => removeDescriptionPoint(index)}
                    className="p-2 text-red-600 hover:text-red-800 transition-colors duration-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addDescriptionPoint}
              className="text-blue-600 hover:text-blue-800 text-sm flex items-center mt-2"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add bullet point
            </button>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSaveExperience}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Save Experience
            </button>
            <button
              onClick={() => setEditingId(null)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Education Form Component
const EducationForm: React.FC<{
  data: ResumeData;
  updateData: (section: keyof ResumeData, data: any) => void;
}> = ({ data, updateData }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentEducation, setCurrentEducation] = useState<Education>({
    id: '',
    degree: '',
    institution: '',
    location: '',
    graduationDate: '',
    gpa: '',
    honors: ''
  });

  const handleAddEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      degree: '',
      institution: '',
      location: '',
      graduationDate: '',
      gpa: '',
      honors: ''
    };
    setCurrentEducation(newEducation);
    setEditingId(newEducation.id);
  };

  const handleSaveEducation = () => {
    if (editingId) {
      const updatedEducation = data.education.some(edu => edu.id === editingId)
        ? data.education.map(edu => edu.id === editingId ? currentEducation : edu)
        : [...data.education, currentEducation];
      
      updateData('education', updatedEducation);
      setEditingId(null);
      setCurrentEducation({
        id: '',
        degree: '',
        institution: '',
        location: '',
        graduationDate: '',
        gpa: '',
        honors: ''
      });
    }
  };

  const handleDeleteEducation = (id: string) => {
    updateData('education', data.education.filter(edu => edu.id !== id));
  };

  const handleEditEducation = (education: Education) => {
    setCurrentEducation(education);
    setEditingId(education.id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Education</h3>
        <p className="text-sm text-gray-600 mb-6">
          Add your educational background, starting with your highest degree.
        </p>
      </div>

      {/* Education List */}
      <div className="space-y-4">
        {data.education.map((education) => (
          <div key={education.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{education.degree}</h4>
                <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                  <div className="flex items-center">
                    <GraduationCap className="w-4 h-4 mr-1" />
                    {education.institution}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {education.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {education.graduationDate}
                  </div>
                </div>
                {education.gpa && (
                  <p className="text-sm text-gray-600 mt-1">GPA: {education.gpa}</p>
                )}
                {education.honors && (
                  <p className="text-sm text-gray-600 mt-1">{education.honors}</p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleEditEducation(education)}
                  className="p-1 text-blue-600 hover:text-blue-800 transition-colors duration-200"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteEducation(education.id)}
                  className="p-1 text-red-600 hover:text-red-800 transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Education Button */}
      {!editingId && (
        <button
          onClick={handleAddEducation}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg py-4 text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add Education</span>
        </button>
      )}

      {/* Education Form */}
      {editingId && (
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <h4 className="text-lg font-medium text-gray-900 mb-4">
            {data.education.some(edu => edu.id === editingId) ? 'Edit Education' : 'Add New Education'}
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Degree *</label>
              <input
                type="text"
                value={currentEducation.degree}
                onChange={(e) => setCurrentEducation(prev => ({ ...prev, degree: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Bachelor of Science in Computer Science"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Institution *</label>
              <input
                type="text"
                value={currentEducation.institution}
                onChange={(e) => setCurrentEducation(prev => ({ ...prev, institution: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="University of California, Berkeley"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                value={currentEducation.location}
                onChange={(e) => setCurrentEducation(prev => ({ ...prev, location: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Berkeley, CA"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Graduation Date *</label>
              <input
                type="month"
                value={currentEducation.graduationDate}
                onChange={(e) => setCurrentEducation(prev => ({ ...prev, graduationDate: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">GPA (Optional)</label>
              <input
                type="text"
                value={currentEducation.gpa}
                onChange={(e) => setCurrentEducation(prev => ({ ...prev, gpa: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="3.8/4.0"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Honors/Awards (Optional)</label>
              <input
                type="text"
                value={currentEducation.honors}
                onChange={(e) => setCurrentEducation(prev => ({ ...prev, honors: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Summa Cum Laude, Dean's List"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSaveEducation}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Save Education
            </button>
            <button
              onClick={() => setEditingId(null)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Skills Form Component
const SkillsForm: React.FC<{
  data: ResumeData;
  updateData: (section: keyof ResumeData, data: any) => void;
}> = ({ data, updateData }) => {
  const [newSkill, setNewSkill] = useState({ technical: '', soft: '', language: '' });
  const [newCertification, setNewCertification] = useState({
    name: '',
    issuer: '',
    date: '',
    url: ''
  });
  const [showCertForm, setShowCertForm] = useState(false);

  const addSkill = (category: 'technical' | 'soft' | 'languages') => {
    const skillValue = newSkill[category === 'languages' ? 'language' : category];
    if (skillValue.trim()) {
      updateData('skills', {
        ...data.skills,
        [category]: [...data.skills[category], skillValue.trim()]
      });
      setNewSkill(prev => ({ 
        ...prev, 
        [category === 'languages' ? 'language' : category]: '' 
      }));
    }
  };

  const removeSkill = (category: 'technical' | 'soft' | 'languages', index: number) => {
    updateData('skills', {
      ...data.skills,
      [category]: data.skills[category].filter((_, i) => i !== index)
    });
  };

  const addCertification = () => {
    if (newCertification.name && newCertification.issuer) {
      const certification: Certification = {
        id: Date.now().toString(),
        ...newCertification
      };
      updateData('certifications', [...data.certifications, certification]);
      setNewCertification({ name: '', issuer: '', date: '', url: '' });
      setShowCertForm(false);
    }
  };

  const removeCertification = (id: string) => {
    updateData('certifications', data.certifications.filter(cert => cert.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent, category: 'technical' | 'soft' | 'languages') => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill(category);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills & Certifications</h3>
        <p className="text-sm text-gray-600 mb-6">
          Showcase your technical abilities, soft skills, and professional certifications.
        </p>
      </div>

      {/* Technical Skills */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <Code className="w-5 h-5 text-blue-600 mr-2" />
          <h4 className="text-lg font-medium text-gray-900">Technical Skills</h4>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {data.skills.technical.map((skill, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
            >
              {skill}
              <button
                onClick={() => removeSkill('technical', index)}
                className="ml-2 text-blue-600 hover:text-blue-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={newSkill.technical}
            onChange={(e) => setNewSkill(prev => ({ ...prev, technical: e.target.value }))}
            onKeyPress={(e) => handleKeyPress(e, 'technical')}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., React, Python, AWS"
          />
          <button
            onClick={() => addSkill('technical')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Soft Skills */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <MessageCircle className="w-5 h-5 text-green-600 mr-2" />
          <h4 className="text-lg font-medium text-gray-900">Soft Skills</h4>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {data.skills.soft.map((skill, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
            >
              {skill}
              <button
                onClick={() => removeSkill('soft', index)}
                className="ml-2 text-green-600 hover:text-green-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={newSkill.soft}
            onChange={(e) => setNewSkill(prev => ({ ...prev, soft: e.target.value }))}
            onKeyPress={(e) => handleKeyPress(e, 'soft')}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Leadership, Communication, Problem Solving"
          />
          <button
            onClick={() => addSkill('soft')}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Languages */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <Globe className="w-5 h-5 text-purple-600 mr-2" />
          <h4 className="text-lg font-medium text-gray-900">Languages</h4>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {data.skills.languages.map((language, index) => (
            <span
              key={index}
              className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800"
            >
              {language}
              <button
                onClick={() => removeSkill('languages', index)}
                className="ml-2 text-purple-600 hover:text-purple-800"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={newSkill.language}
            onChange={(e) => setNewSkill(prev => ({ ...prev, language: e.target.value }))}
            onKeyPress={(e) => handleKeyPress(e, 'languages')}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., English (Native), Spanish (Fluent)"
          />
          <button
            onClick={() => addSkill('languages')}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Certifications */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Award className="w-5 h-5 text-yellow-600 mr-2" />
            <h4 className="text-lg font-medium text-gray-900">Certifications</h4>
          </div>
          {!showCertForm && (
            <button
              onClick={() => setShowCertForm(true)}
              className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Certification
            </button>
          )}
        </div>

        {/* Certifications List */}
        <div className="space-y-3 mb-4">
          {data.certifications.map((cert) => (
            <div key={cert.id} className="flex items-center justify-between bg-yellow-50 rounded-lg p-3">
              <div>
                <h5 className="font-medium text-gray-900">{cert.name}</h5>
                <p className="text-sm text-gray-600">{cert.issuer} - {cert.date}</p>
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    View Certificate
                  </a>
                )}
              </div>
              <button
                onClick={() => removeCertification(cert.id)}
                className="text-red-600 hover:text-red-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Certification Form */}
        {showCertForm && (
          <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                value={newCertification.name}
                onChange={(e) => setNewCertification(prev => ({ ...prev, name: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Certification Name"
              />
              <input
                type="text"
                value={newCertification.issuer}
                onChange={(e) => setNewCertification(prev => ({ ...prev, issuer: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Issuing Organization"
              />
              <input
                type="month"
                value={newCertification.date}
                onChange={(e) => setNewCertification(prev => ({ ...prev, date: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="url"
                value={newCertification.url}
                onChange={(e) => setNewCertification(prev => ({ ...prev, url: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Certificate URL (optional)"
              />
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={addCertification}
                className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors duration-200"
              >
                Add Certification
              </button>
              <button
                onClick={() => setShowCertForm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Template Selector Component
const TemplateSelector: React.FC<{
  data: ResumeData;
  updateData: (section: keyof ResumeData, data: any) => void;
  selectedTemplate: TemplateStyle;
  onTemplateChange: (template: TemplateStyle) => void;
}> = ({ data, selectedTemplate, onTemplateChange }) => {
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>('mid');

  const templates = [
    {
      id: 'modern' as TemplateStyle,
      name: 'Modern Professional',
      description: 'Clean, contemporary design with bold headers',
      icon: Zap,
      color: 'blue',
      atsScore: 95,
      suitableFor: ['entry', 'mid', 'senior'],
    },
    {
      id: 'creative' as TemplateStyle,
      name: 'Creative Edge',
      description: 'Stand out with unique styling and colors',
      icon: Star,
      color: 'purple',
      atsScore: 85,
      suitableFor: ['entry', 'mid'],
    },
    {
      id: 'clean' as TemplateStyle,
      name: 'Minimal Clean',
      description: 'Simple, elegant design focusing on content',
      icon: Check,
      color: 'green',
      atsScore: 98,
      suitableFor: ['entry', 'mid', 'senior', 'executive'],
    },
    {
      id: 'executive' as TemplateStyle,
      name: 'Executive Pro',
      description: 'Sophisticated design for senior positions',
      icon: Crown,
      color: 'gray',
      atsScore: 92,
      suitableFor: ['senior', 'executive'],
    }
  ];

  const experienceLevels = [
    { id: 'entry' as ExperienceLevel, label: 'Entry Level', description: '0-2 years experience' },
    { id: 'mid' as ExperienceLevel, label: 'Mid Level', description: '3-7 years experience' },
    { id: 'senior' as ExperienceLevel, label: 'Senior Level', description: '8-15 years experience' },
    { id: 'executive' as ExperienceLevel, label: 'Executive', description: '15+ years experience' }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'border-blue-500 bg-blue-50 text-blue-700',
      purple: 'border-purple-500 bg-purple-50 text-purple-700',
      green: 'border-green-500 bg-green-50 text-green-700',
      gray: 'border-gray-500 bg-gray-50 text-gray-700'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getRecommendedTemplates = () => {
    return templates.filter(template => 
      template.suitableFor.includes(experienceLevel)
    );
  };

  const getATSScore = (template: TemplateStyle) => {
    const baseScore = templates.find(t => t.id === template)?.atsScore || 90;
    const completeness = calculateCompleteness();
    return Math.min(100, baseScore + (completeness * 5));
  };

  const calculateCompleteness = () => {
    let score = 0;
    if (data.personalInfo.fullName) score += 1;
    if (data.personalInfo.email) score += 1;
    if (data.personalInfo.summary) score += 1;
    if (data.experience.length > 0) score += 2;
    if (data.education.length > 0) score += 1;
    if (data.skills.technical.length > 0) score += 1;
    return Math.min(7, score);
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Template Selection</h3>
        <p className="text-sm text-gray-600 mb-6">
          Choose a template that matches your experience level and industry for optimal ATS compatibility.
        </p>
      </div>

      {/* Experience Level Selector */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <Briefcase className="w-5 h-5 text-blue-600 mr-2" />
          <h4 className="text-lg font-medium text-gray-900">Experience Level</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {experienceLevels.map((level) => (
            <button
              key={level.id}
              onClick={() => setExperienceLevel(level.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                experienceLevel === level.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <h5 className="font-medium text-gray-900">{level.label}</h5>
              <p className="text-sm text-gray-600 mt-1">{level.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 p-6">
        <div className="flex items-center mb-4">
          <Sparkles className="w-5 h-5 text-blue-600 mr-2" />
          <h4 className="text-lg font-medium text-gray-900">AI Recommendations</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {getRecommendedTemplates().map((template) => (
            <div
              key={template.id}
              className={`p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                selectedTemplate === template.id
                  ? getColorClasses(template.color)
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
              onClick={() => onTemplateChange(template.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <template.icon className="w-5 h-5 mr-2" />
                  <h5 className="font-medium">{template.name}</h5>
                </div>
                {selectedTemplate === template.id && (
                  <Check className="w-5 h-5 text-green-600" />
                )}
              </div>
              <p className="text-sm mb-3">{template.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm font-medium">ATS Score: {getATSScore(template.id)}%</span>
                </div>
                <span className="text-xs text-gray-500">Recommended</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Templates */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="text-lg font-medium text-gray-900 mb-4">All Templates</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`relative rounded-lg border-2 transition-all duration-200 cursor-pointer overflow-hidden ${
                selectedTemplate === template.id
                  ? getColorClasses(template.color)
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => onTemplateChange(template.id)}
            >
              {/* Template Preview */}
              <div className="aspect-[3/4] bg-gray-100 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                  <template.icon className="w-12 h-12 text-gray-400" />
                </div>
                {selectedTemplate === template.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              
              {/* Template Info */}
              <div className="p-4">
                <h5 className="font-medium text-gray-900 mb-1">{template.name}</h5>
                <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                
                {/* ATS Score */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-xs font-medium">ATS: {getATSScore(template.id)}%</span>
                  </div>
                  {template.suitableFor.includes(experienceLevel) && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      Recommended
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ATS Optimization Tips */}
      <div className="bg-green-50 rounded-lg border border-green-200 p-6">
        <h4 className="text-lg font-medium text-gray-900 mb-4">ATS Optimization Score</h4>
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Score</span>
            <span className="text-sm font-bold text-green-600">{getATSScore(selectedTemplate)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${getATSScore(selectedTemplate)}%` }}
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm">
            <Check className="w-4 h-4 text-green-600 mr-2" />
            <span>Standard fonts and formatting</span>
          </div>
          <div className="flex items-center text-sm">
            <Check className="w-4 h-4 text-green-600 mr-2" />
            <span>Keyword optimization ready</span>
          </div>
          <div className="flex items-center text-sm">
            <Check className="w-4 h-4 text-green-600 mr-2" />
            <span>Machine-readable format</span>
          </div>
          <div className="flex items-center text-sm">
            <Check className="w-4 h-4 text-green-600 mr-2" />
            <span>Proper section headings</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Resume Preview Component
const ResumePreview: React.FC<{
  data: ResumeData;
  template: TemplateStyle;
}> = ({ data, template }) => {
  const renderModernTemplate = () => (
    <div className="bg-white p-6 text-sm">
      {/* Header */}
      <div className="mb-6 pb-4 border-b-2 border-blue-600">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-4 text-gray-600 text-xs">
          {data.personalInfo.email && (
            <div className="flex items-center">
              <Mail className="w-3 h-3 mr-1" />
              {data.personalInfo.email}
            </div>
          )}
          {data.personalInfo.phone && (
            <div className="flex items-center">
              <Phone className="w-3 h-3 mr-1" />
              {data.personalInfo.phone}
            </div>
          )}
          {data.personalInfo.location && (
            <div className="flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              {data.personalInfo.location}
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-blue-600 mb-2">Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-blue-600 mb-3">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                <span className="text-xs text-gray-500">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <div className="text-gray-600 mb-2">{exp.company} • {exp.location}</div>
              <ul className="text-gray-700 text-xs space-y-1">
                {exp.description.map((desc, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-blue-600 mb-3">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                  <div className="text-gray-600">{edu.institution}</div>
                  {edu.gpa && <div className="text-xs text-gray-500">GPA: {edu.gpa}</div>}
                </div>
                <span className="text-xs text-gray-500">{edu.graduationDate}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      <div className="grid grid-cols-1 gap-4">
        {data.skills.technical.length > 0 && (
          <div>
            <h3 className="font-semibold text-blue-600 mb-2">Technical Skills</h3>
            <div className="flex flex-wrap gap-1">
              {data.skills.technical.map((skill, idx) => (
                <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
        {data.skills.soft.length > 0 && (
          <div>
            <h3 className="font-semibold text-blue-600 mb-2">Soft Skills</h3>
            <div className="flex flex-wrap gap-1">
              {data.skills.soft.map((skill, idx) => (
                <span key={idx} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderCleanTemplate = () => (
    <div className="bg-white p-6 text-sm">
      {/* Header */}
      <div className="text-center mb-6 pb-4 border-b border-gray-300">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex justify-center flex-wrap gap-3 text-gray-600 text-xs">
          {data.personalInfo.email && (
            <span>{data.personalInfo.email}</span>
          )}
          {data.personalInfo.phone && (
            <span>{data.personalInfo.phone}</span>
          )}
          {data.personalInfo.location && (
            <span>{data.personalInfo.location}</span>
          )}
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-base font-semibold text-gray-900 mb-2 uppercase tracking-wide">Summary</h2>
          <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wide">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                  <div className="text-gray-600">{exp.company}</div>
                </div>
                <span className="text-xs text-gray-500">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <ul className="text-gray-700 text-xs space-y-1 mt-2">
                {exp.description.map((desc, idx) => (
                  <li key={idx}>• {desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Education & Skills in two columns */}
      <div className="grid grid-cols-1 gap-6">
        {data.education.length > 0 && (
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wide">Education</h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-2">
                <div className="font-semibold text-gray-900">{edu.degree}</div>
                <div className="text-gray-600 text-xs">{edu.institution} • {edu.graduationDate}</div>
              </div>
            ))}
          </div>
        )}

        {(data.skills.technical.length > 0 || data.skills.soft.length > 0) && (
          <div>
            <h2 className="text-base font-semibold text-gray-900 mb-3 uppercase tracking-wide">Skills</h2>
            <div className="text-gray-700 text-xs">
              {data.skills.technical.length > 0 && (
                <div className="mb-2">
                  <strong>Technical:</strong> {data.skills.technical.join(', ')}
                </div>
              )}
              {data.skills.soft.length > 0 && (
                <div>
                  <strong>Soft Skills:</strong> {data.skills.soft.join(', ')}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderCreativeTemplate = () => (
    <div className="bg-white">
      {/* Header with color accent */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 mb-6">
        <h1 className="text-2xl font-bold mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-4 text-sm opacity-90">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
      </div>

      <div className="p-6">
        {/* Summary */}
        {data.personalInfo.summary && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-purple-600 mb-2">About Me</h2>
            <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-purple-600 mb-3">Experience</h2>
            {data.experience.map((exp) => (
              <div key={exp.id} className="mb-4 pl-4 border-l-2 border-purple-200">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                  <span className="text-xs text-gray-500 bg-purple-100 px-2 py-1 rounded">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="text-purple-600 font-medium mb-2">{exp.company}</div>
                <ul className="text-gray-700 text-xs space-y-1">
                  {exp.description.map((desc, idx) => (
                    <li key={idx}>• {desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-purple-600 mb-3">Education</h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-3 pl-4 border-l-2 border-purple-200">
                <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                <div className="text-purple-600">{edu.institution}</div>
                <div className="text-xs text-gray-500">{edu.graduationDate}</div>
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {(data.skills.technical.length > 0 || data.skills.soft.length > 0) && (
          <div>
            <h2 className="text-lg font-bold text-purple-600 mb-3">Skills</h2>
            <div className="space-y-3">
              {data.skills.technical.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Technical</h3>
                  <div className="flex flex-wrap gap-1">
                    {data.skills.technical.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {data.skills.soft.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Soft Skills</h3>
                  <div className="flex flex-wrap gap-1">
                    {data.skills.soft.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderExecutiveTemplate = () => (
    <div className="bg-white p-6 text-sm">
      {/* Header */}
      <div className="mb-6 pb-4 border-b border-gray-400">
        <h1 className="text-3xl font-light text-gray-900 mb-2">
          {data.personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="flex flex-wrap gap-6 text-gray-600 text-xs">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <div className="mb-6">
          <h2 className="text-base font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
            EXECUTIVE SUMMARY
          </h2>
          <p className="text-gray-700 leading-relaxed">{data.personalInfo.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
            PROFESSIONAL EXPERIENCE
          </h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900 text-base">{exp.title}</h3>
                  <div className="text-gray-700 font-medium">{exp.company}</div>
                  <div className="text-gray-600 text-xs">{exp.location}</div>
                </div>
                <span className="text-xs text-gray-500 font-medium">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <ul className="text-gray-700 text-xs space-y-1 mt-2">
                {exp.description.map((desc, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
            EDUCATION
          </h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                  <div className="text-gray-700">{edu.institution}</div>
                  {edu.gpa && <div className="text-xs text-gray-500">GPA: {edu.gpa}</div>}
                </div>
                <span className="text-xs text-gray-500">{edu.graduationDate}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {(data.skills.technical.length > 0 || data.skills.soft.length > 0) && (
        <div>
          <h2 className="text-base font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1">
            CORE COMPETENCIES
          </h2>
          <div className="text-gray-700 text-xs">
            {data.skills.technical.length > 0 && (
              <div className="mb-2">
                <strong>Technical:</strong> {data.skills.technical.join(' • ')}
              </div>
            )}
            {data.skills.soft.length > 0 && (
              <div>
                <strong>Leadership:</strong> {data.skills.soft.join(' • ')}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const renderTemplate = () => {
    switch (template) {
      case 'modern':
        return renderModernTemplate();
      case 'clean':
        return renderCleanTemplate();
      case 'creative':
        return renderCreativeTemplate();
      case 'executive':
        return renderExecutiveTemplate();
      default:
        return renderModernTemplate();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="transform scale-75 origin-top">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
};

// Main Resume Builder Component
const ResumeBuilder: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateStyle>('modern');
  const [resumeData, setResumeData] = useState<ResumeData>({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      website: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: {
      technical: [],
      soft: [],
      languages: []
    },
    certifications: []
  });

  const steps = [
    { icon: User, title: 'Personal Info', component: PersonalInfoForm },
    { icon: Briefcase, title: 'Experience', component: ExperienceForm },
    { icon: GraduationCap, title: 'Education', component: EducationForm },
    { icon: Award, title: 'Skills & Certifications', component: SkillsForm },
    { icon: Settings, title: 'Template & Export', component: TemplateSelector }
  ];

  const updateResumeData = (section: keyof ResumeData, data: any) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleExport = () => {
    // Simulate PDF export
    const element = document.createElement('a');
    const file = new Blob(['Resume data would be converted to PDF'], { type: 'application/pdf' });
    element.href = URL.createObjectURL(file);
    element.download = `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AI Resume Builder</h1>
                <p className="text-sm text-gray-500">Create ATS-optimized resumes in minutes</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                <Eye className="w-4 h-4 mr-2" />
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
              <button
                onClick={handleExport}
                className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Step {currentStep + 1} of {steps.length}</h2>
                <div className="text-sm text-gray-500">
                  {Math.round(((currentStep + 1) / steps.length) * 100)}% Complete
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Step Navigation */}
            <div className="flex items-center justify-between mb-8 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
                >
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 ${
                    index === currentStep 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : index < currentStep 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-200 text-gray-400'
                  }`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className={`ml-3 text-sm font-medium ${
                    index === currentStep ? 'text-blue-600' : index < currentStep ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <ChevronRight className="w-5 h-5 text-gray-300 ml-auto" />
                  )}
                </div>
              ))}
            </div>

            {/* Current Step Content */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <CurrentStepComponent
                data={resumeData}
                updateData={updateResumeData}
                selectedTemplate={selectedTemplate}
                onTemplateChange={setSelectedTemplate}
              />
              
              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentStep === 0
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Previous
                </button>
                
                {currentStep < steps.length - 1 ? (
                  <button
                    onClick={handleNext}
                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    Next Step
                  </button>
                ) : (
                  <button
                    onClick={handleExport}
                    className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg text-sm font-medium hover:from-green-700 hover:to-emerald-700 transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    <Download className="w-4 h-4 mr-2 inline" />
                    Export Resume
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Preview Panel */}
          {showPreview && (
            <div className="lg:col-span-1">
              <div className="sticky top-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Live Preview</h3>
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-yellow-500" />
                      <span className="text-xs text-gray-500">ATS Optimized</span>
                    </div>
                  </div>
                  <ResumePreview data={resumeData} template={selectedTemplate} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;