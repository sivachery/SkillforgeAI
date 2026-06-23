import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Zap, CheckCircle, User, TrendingUp, Star, Layers } from 'lucide-react';

interface SignUpFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  jobGoal: string;
  experience: string;
  interests: string[];
  agreeToTerms: boolean;
}

export function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<SignUpFormData>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    jobGoal: '',
    experience: '',
    interests: [],
    agreeToTerms: false
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const jobGoals = [
    { label: 'Get my first tech job', icon: <TrendingUp className="w-5 h-5 text-primary-600" /> },
    { label: 'Switch to a new career', icon: <Layers className="w-5 h-5 text-secondary-600" /> },
    { label: 'Advance in my current role', icon: <Star className="w-5 h-5 text-yellow-500" /> },
    { label: 'Start freelancing', icon: <User className="w-5 h-5 text-green-600" /> },
    { label: 'Build my own startup', icon: <Zap className="w-5 h-5 text-pink-500" /> },
    { label: 'Learn for personal growth', icon: <CheckCircle className="w-5 h-5 text-blue-500" /> }
  ];

  const experienceLevels = [
    'Complete beginner',
    'Some experience',
    'Intermediate',
    'Advanced',
    'Expert'
  ];

  const interests = [
    'Web Development',
    'Mobile Development',
    'Data Science',
    'Machine Learning',
    'DevOps',
    'UI/UX Design',
    'Cybersecurity',
    'Game Development'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (currentStep === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword) {
        setError('Please fill in all fields.');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Handle final signup
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/login', { state: { fromSignUp: true } });
      }, 2000);
    }
  };

  const handleGoogleSignup = () => {
    // Handle Google signup
    // You can integrate Google OAuth here
  };

  const toggleInterest = (interest: string) => {
    setFormData({
      ...formData,
      interests: formData.interests.includes(interest)
        ? formData.interests.filter(i => i !== interest)
        : [...formData.interests, interest]
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-secondary-50 to-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center shadow-lg">
            <Zap className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
          Join <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">SkillForge AI</span>
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500 transition">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-10 px-8 shadow-2xl sm:rounded-2xl sm:px-12 border border-gray-100">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center text-center animate-fade-in">
              <CheckCircle className="w-16 h-16 text-green-500" />
              <h3 className="mt-4 text-2xl font-semibold text-gray-900">Sign up successful!</h3>
              <p className="mt-2 text-base text-gray-600">Redirecting to login...</p>
            </div>
          ) : (
            <>
              {/* Progress Steps */}
              <div className="mb-10">
                <div className="flex items-center justify-between">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="flex items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-bold shadow-lg
                        ${step < currentStep
                          ? 'bg-green-100 text-green-700 border-2 border-green-400'
                          : step === currentStep
                          ? 'bg-primary-600 text-white border-2 border-primary-600'
                          : 'bg-gray-200 text-gray-400 border-2 border-gray-200'
                        }`}>
                        {step < currentStep ? <CheckCircle className="w-5 h-5" /> : step}
                      </div>
                      {step < 3 && (
                        <div className={`w-16 h-1 mx-2 rounded-full transition-all duration-300
                          ${step < currentStep ? 'bg-green-400' : 'bg-gray-200'}
                        `} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 text-xs text-gray-600 font-semibold tracking-wide">
                  <span>Account</span>
                  <span>Goals</span>
                  <span>Interests</span>
                </div>
              </div>

              <form className="space-y-8" onSubmit={handleSubmit} autoComplete="off">
                {/* Step 1: Basic Information */}
                {currentStep === 1 && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-1">
                          First name
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-base"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-1">
                          Last name
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-base"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                        Email address
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="h-5 w-5 text-gray-400" />
                        </span>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-base"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1">
                          Password
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                          </span>
                          <input
                            id="password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-base"
                            placeholder="Create a strong password"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            onClick={() => setShowPassword(!showPassword)}
                            tabIndex={-1}
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                            ) : (
                              <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-1">
                          Confirm Password
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                          </span>
                          <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type={showConfirm ? 'text' : 'password'}
                            required
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 text-base"
                            placeholder="Re-enter your password"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            onClick={() => setShowConfirm(!showConfirm)}
                            tabIndex={-1}
                          >
                            {showConfirm ? (
                              <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                            ) : (
                              <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div className="text-red-600 text-sm font-medium mt-2">{error}</div>
                    )}

                    <div className="mt-8">
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-gray-300" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                          <span className="px-2 bg-white text-gray-500">Or continue with</span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <button
                          type="button"
                          onClick={handleGoogleSignup}
                          className="w-full inline-flex justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-base font-medium text-gray-500 hover:bg-gray-50 transition-colors"
                        >
                          <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path
                              fill="currentColor"
                              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                              fill="currentColor"
                              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                              fill="currentColor"
                              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            />
                            <path
                              fill="currentColor"
                              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                          </svg>
                          <span className="ml-2">Continue with Google</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Goals and Experience */}
                {currentStep === 2 && (
                  <div className="space-y-8 animate-fade-in">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-4">
                        What's your main goal?
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {jobGoals.map((goal) => (
                          <label key={goal.label} className={`flex items-center p-4 border-2 rounded-xl cursor-pointer shadow-sm transition-all duration-200
                            ${formData.jobGoal === goal.label
                              ? 'border-primary-600 bg-primary-50'
                              : 'border-gray-200 hover:bg-gray-50'
                            }`}>
                            <input
                              type="radio"
                              name="jobGoal"
                              value={goal.label}
                              checked={formData.jobGoal === goal.label}
                              onChange={(e) => setFormData({ ...formData, jobGoal: e.target.value })}
                              className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300"
                            />
                            <span className="ml-3 text-base text-gray-900 flex items-center">
                              {goal.icon}
                              <span className="ml-2">{goal.label}</span>
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-4">
                        What's your experience level?
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {experienceLevels.map((level) => (
                          <label key={level} className={`flex items-center px-4 py-2 border-2 rounded-xl cursor-pointer shadow-sm transition-all duration-200
                            ${formData.experience === level
                              ? 'border-secondary-600 bg-secondary-50'
                              : 'border-gray-200 hover:bg-gray-50'
                            }`}>
                            <input
                              type="radio"
                              name="experience"
                              value={level}
                              checked={formData.experience === level}
                              onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                              className="h-5 w-5 text-secondary-600 focus:ring-secondary-500 border-gray-300"
                            />
                            <span className="ml-3 text-base text-gray-900">{level}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Interests */}
                {currentStep === 3 && (
                  <div className="space-y-8 animate-fade-in">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-4">
                        What interests you? <span className="text-gray-400">(Select all that apply)</span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {interests.map((interest) => (
                          <label
                            key={interest}
                            className={`flex items-center p-4 border-2 rounded-xl cursor-pointer shadow-sm transition-all duration-200
                              ${formData.interests.includes(interest)
                                ? 'border-primary-500 bg-primary-50'
                                : 'border-gray-200 hover:bg-gray-50'
                              }`}
                          >
                            <input
                              type="checkbox"
                              checked={formData.interests.includes(interest)}
                              onChange={() => toggleInterest(interest)}
                              className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                            />
                            <span className="ml-3 text-base text-gray-900">{interest}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center mt-4">
                      <input
                        id="agree-terms"
                        name="agree-terms"
                        type="checkbox"
                        checked={formData.agreeToTerms}
                        onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                        className="h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <label htmlFor="agree-terms" className="ml-2 block text-sm text-gray-900">
                        I agree to the{' '}
                        <a href="#" className="text-primary-600 hover:text-primary-500 underline">
                          Terms of Service
                        </a>{' '}
                        and{' '}
                        <a href="#" className="text-primary-600 hover:text-primary-500 underline">
                          Privacy Policy
                        </a>
                      </label>
                    </div>
                  </div>
                )}

                <div className="flex space-x-4 mt-8">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(currentStep - 1)}
                      className="flex-1 py-3 px-4 border border-gray-300 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Back
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={currentStep === 3 && !formData.agreeToTerms}
                    className="flex-1 py-3 px-4 border border-transparent rounded-lg text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow"
                  >
                    {currentStep === 3 ? 'Create Account' : 'Continue'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};