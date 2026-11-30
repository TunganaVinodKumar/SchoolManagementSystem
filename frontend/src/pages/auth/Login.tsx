import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowLeft, Lock, User, AlertCircle } from 'lucide-react';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'TEACHER' | 'STUDENT'>('ADMIN');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Quick Demo Autofill for Presentation
  const handleRoleChange = (selectedRole: 'ADMIN' | 'TEACHER' | 'STUDENT') => {
    setRole(selectedRole);
    setError('');
    if (selectedRole === 'ADMIN') {
      setUsername('admin');
      setPassword('admin123');
    } else if (selectedRole === 'TEACHER') {
      setUsername('teacher_rahul');
      setPassword('teacher123');
    } else {
      setUsername('student_aarav');
      setPassword('student123');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const inputUser = username.trim();
    const inputPass = password;

    if (!inputUser || !inputPass) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);

    try {
      // 1. Send Login Request to Spring Boot Backend (Port 8080)
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: inputUser,
          password: inputPass,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Save session in localStorage with role returned from backend
        const userSession = {
          username: data.username,
          role: `ROLE_${data.role}`,
          token: 'jwt-token-' + Date.now(),
        };
        localStorage.setItem('user', JSON.stringify(userSession));
        localStorage.setItem('token', userSession.token);

        navigate('/portal/blank');
      } else {
        setError(data.message || 'Invalid username or password.');
      }
    } catch (err) {
      setError('Cannot connect to backend server on port 8080. Make sure Spring Boot is running in STS.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-indigo-950 flex flex-col justify-center py-12 px-4">
      {/* Back to Home Link */}
      <div className="max-w-md mx-auto w-full mb-4">
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-200 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to ABC School</span>
        </Link>
      </div>

      {/* Main Card */}
      <div className="max-w-md mx-auto w-full bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-indigo-100">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl mx-auto flex items-center justify-center text-white mb-2 shadow-sm">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Portal Login</h2>
          <p className="text-xs text-slate-500 mt-1">Sign in with your ABC School account (Port 8080 Connected)</p>
        </div>

        {/* Role Selector Tabs (Pre-fills demo accounts) */}
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl mb-5 text-xs font-semibold">
          {(['ADMIN', 'TEACHER', 'STUDENT'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => handleRoleChange(r)}
              className={`py-2 rounded-lg text-center transition-all ${
                role === r ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {r === 'ADMIN' ? 'Admin' : r === 'TEACHER' ? 'Faculty' : 'Student'}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-700 text-xs border border-rose-200 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Username</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm shadow-sm transition-colors mt-2 disabled:opacity-50"
          >
            {loading ? 'Authenticating with Backend...' : 'Sign In'}
          </button>
        </form>

        {/* Register Link */}
        <div className="mt-5 pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
          Don't have an account?{' '}
          <Link to="/register" className="text-indigo-600 font-semibold hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
