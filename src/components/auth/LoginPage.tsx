import React, { useState } from 'react';
import { Building2, User, Lock, LogIn } from 'lucide-react';
import { User as UserType, UserRole } from '../../types/user';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: UserRole.STUDENT,
    rollNumber: '',
    department: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Demo login - in real app, this would authenticate with backend
    const user: UserType = {
      id: Math.random().toString(36).substr(2, 9),
      name: isLogin ? (formData.role === UserRole.ADMIN ? 'Admin User' : 'John Doe') : formData.name,
      email: formData.email,
      role: formData.role,
      rollNumber: formData.role === UserRole.STUDENT ? (isLogin ? '2023CS001' : formData.rollNumber) : undefined,
      roomNumber: formData.role === UserRole.STUDENT ? 'A-101' : undefined,
      department: formData.role === UserRole.STUDENT ? (isLogin ? 'Computer Science' : formData.department) : undefined
    };

    onLogin(user);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-white/12 p-3 rounded-full shadow-md border border-white/10 backdrop-blur-sm">
              <Building2 className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Campus Hostel Hub</h1>
          <p className="text-blue-100">Hostel & Mess Management System</p>
        </div>

        {/* Login/Signup Form */}
        <div className="rounded-2xl p-8 bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
          <div className="mb-6">
            <div className="flex bg-white/10 backdrop-blur-sm rounded-lg p-1 border border-white/10">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${isLogin ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-800'
                  }`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${!isLogin ? 'bg-white text-gray-800' : 'text-gray-600 hover:text-gray-800'
                  }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    required={!isLogin}
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-neutral-300 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-neutral-300 focus:border-transparent"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-neutral-300 focus:border-transparent"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-neutral-300 focus:border-transparent"
              >
                <option value={UserRole.STUDENT}>Student</option>
                <option value={UserRole.ADMIN}>Administrator</option>
              </select>
            </div>

            {!isLogin && formData.role === UserRole.STUDENT && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
                  <input
                    type="text"
                    name="rollNumber"
                    required={!isLogin && formData.role === UserRole.STUDENT}
                    value={formData.rollNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-neutral-300 focus:border-transparent"
                    placeholder="Enter your roll number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                  <input
                    type="text"
                    name="department"
                    required={!isLogin && formData.role === UserRole.STUDENT}
                    value={formData.department}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-neutral-300 focus:border-transparent"
                    placeholder="Enter your department"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className={`w-full ${isLogin ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-white text-gray-800 hover:bg-white/90'} py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2`}
            >
              <LogIn className="h-5 w-5" />
              <span>{isLogin ? 'Login' : 'Sign Up'}</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/80 text-sm">
              Demo credentials: admin@campus.edu / student@campus.edu (any password)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;