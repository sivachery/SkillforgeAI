import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Zap } from 'lucide-react';

export function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields.');
      return;
    }
    // Simulate login
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-8 px-2 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row gap-8">
        {/* Login Card */}
        <div className="flex-1 bg-white rounded-2xl shadow-xl p-10 flex flex-col justify-center items-center">
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-8 h-8 text-blue-600" />
              <span className="text-3xl font-extrabold text-gray-900">SkillForge AI</span>
            </div>
            <p className="text-center text-gray-600 text-base font-medium max-w-xs">
              AI-powered edtech platform for users to upgrade their careers from scratch to job
            </p>
          </div>
          <div className="w-full flex flex-col md:flex-row gap-8 items-center">
            {/* Illustration */}
            <div className="hidden md:block w-56 flex-shrink-0">
              <img
                src="https://assets-global.website-files.com/6501e2e7b1e6b1e6b1e6b1e6/6501e2e7b1e6b1e6b1e6b1e6_illustration.svg"
                alt="Login Illustration"
                className="w-full h-auto"
              />
            </div>
            {/* Login Form */}
            <form className="flex-1 w-full max-w-xs space-y-6" onSubmit={handleSubmit} autoComplete="off">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Log in</h2>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base pr-10"
                    placeholder="Enter your password"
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
              {error && <div className="text-red-600 text-sm font-medium mt-2">{error}</div>}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-lg text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors shadow"
              >
                Log in
              </button>
              <p className="text-sm text-gray-600 text-center">
                Don't have an account?{' '}
                <Link to="/signup" className="text-blue-600 hover:underline font-medium">Sign up</Link>
              </p>
            </form>
          </div>
        </div>
        {/* Sign Up Card */}
        <div className="flex-1 bg-white rounded-2xl shadow-xl p-10 flex flex-col justify-center items-center">
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-8 h-8 text-blue-600" />
              <span className="text-3xl font-extrabold text-gray-900">SkillForge AI</span>
            </div>
            <p className="text-center text-gray-600 text-base font-medium max-w-xs">
              AI-powered edtech platform for users to upgrade their careers from scratch to job
            </p>
          </div>
          <form className="w-full max-w-xs space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign up</h2>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                id="signup-email"
                name="signup-email"
                type="email"
                required
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label htmlFor="signup-password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="signup-password"
                name="signup-password"
                type="password"
                required
                className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-base"
                placeholder="Create a password"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-lg text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors shadow"
            >
              Sign up
            </button>
            <p className="text-sm text-gray-600 text-center">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:underline font-medium">Log in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}