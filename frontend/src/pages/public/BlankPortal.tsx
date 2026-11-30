import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, ArrowLeft, LogOut } from 'lucide-react';

export const BlankPortal: React.FC = () => {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem('user');
  const user = storedUser ? JSON.parse(storedUser) : { username: 'User', role: 'ROLE_ADMIN' };

  const isStudent = user.role === 'ROLE_STUDENT';
  const isTeacher = user.role === 'ROLE_TEACHER';
  const roleName = isStudent ? 'Student Portal' : isTeacher ? 'Faculty Portal' : 'Admin Portal';
  const branchName = isStudent 
    ? 'feature/student-management' 
    : isTeacher 
    ? 'feature/teacher-management' 
    : 'feature/auth-and-dashboard';

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-6">
      {/* Top Bar */}
      <div className="max-w-4xl mx-auto w-full flex justify-between items-center pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-bold text-slate-900 text-sm">ABC School Portal</span>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg hover:bg-rose-100"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Logout</span>
        </button>
      </div>

      {/* Main Container */}
      <div className="max-w-md mx-auto w-full bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center space-y-4 my-auto">
        <span className="inline-block text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded">
          {user.role}
        </span>
        <h2 className="text-xl font-bold text-slate-900">{roleName}</h2>
        <p className="text-xs text-slate-500 leading-relaxed">
          Authentication successful. Signed in as <strong>{user.username}</strong>.
        </p>
        <div className="p-2.5 bg-slate-100 rounded text-xs font-mono text-slate-700">
          Git Branch: {branchName}
        </div>
        <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
          <Link
            to="/login"
            className="inline-flex items-center justify-center gap-1.5 bg-indigo-600 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Switch Role / Account</span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center justify-center text-slate-600 text-xs font-semibold px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50"
          >
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto w-full pt-4 border-t border-slate-200 text-center text-xs text-slate-400">
        ABC School Management System
      </div>
    </div>
  );
};

export default BlankPortal;
