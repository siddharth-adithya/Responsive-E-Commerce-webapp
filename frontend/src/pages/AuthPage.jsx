import React, { useState } from 'react';
import { Mail, Lock, User, Phone, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SiadMessLogo } from '../components/common/SiadMessLogo';

export const AuthPage = ({ onNavigate }) => {
  const { login, register } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot'
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (mode === 'login') {
        await login(formData.email, formData.password);
        showToast('Welcome back to SIAD Mess!', 'success');
        onNavigate('/catalog');
      } else if (mode === 'register') {
        await register(formData);
        showToast('Account created successfully! Welcome to SIAD Mess.', 'success');
        onNavigate('/catalog');
      } else {
        showToast('Password reset link sent to ' + formData.email, 'info');
        setMode('login');
      }
    } catch (err) {
      showToast('Authentication failed. Please check credentials.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFillDemo = (type) => {
    if (type === 'admin') {
      setFormData({
        fullName: 'SIAD Mess Administrator',
        email: 'admin@siadmess.com',
        password: 'Password123',
        phone: '+91 98765 43210'
      });
      setMode('login');
    } else {
      setFormData({
        fullName: 'Aditi Sharma',
        email: 'student@siadmess.com',
        password: 'Password123',
        phone: '+91 91234 56789'
      });
      setMode('login');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-16">
      
      {/* Auth Card */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl p-6 sm:p-8 animate-slide-up">
        
        {/* Header */}
        <div className="text-center mb-6 flex flex-col items-center">
          <div className="mb-4">
            <SiadMessLogo onClick={() => onNavigate('/')} />
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            {mode === 'login' ? 'Sign in to SIAD Mess' : mode === 'register' ? 'Join SIAD Mess' : 'Reset Password'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {mode === 'login'
              ? 'Access student meal passes, saved delivery addresses, & order history'
              : mode === 'register'
              ? 'Quick campus signup for students, staff, & visiting artists'
              : 'Enter your registered email address to receive reset instructions'}
          </p>
        </div>

        {/* Quick Demo Fill Buttons */}
        <div className="p-3 bg-orange-50/60 border border-brand-100 rounded-2xl mb-6">
          <p className="text-[11px] font-bold text-brand-900 mb-2 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" /> One-Click Demo Credentials:
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleFillDemo('student')}
              className="py-1.5 px-3 bg-white border border-brand-200 hover:border-brand-500 rounded-xl text-xs font-bold text-slate-700 transition"
            >
              Demo Student
            </button>
            <button
              type="button"
              onClick={() => handleFillDemo('admin')}
              className="py-1.5 px-3 bg-white border border-brand-200 hover:border-brand-500 rounded-xl text-xs font-bold text-slate-700 transition"
            >
              Demo Admin
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Aditi Sharma"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="student@siadmess.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  placeholder="+91 91234 56789"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          )}

          {mode !== 'forgot' && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-700">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-[11px] font-semibold text-brand-600 hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs shadow-lg shadow-brand-500/25 transition active:scale-[0.98] disabled:opacity-50 mt-2"
          >
            {isLoading ? 'Processing...' : mode === 'login' ? 'Sign In' : mode === 'register' ? 'Create Account' : 'Send Reset Link'}
          </button>
        </form>

        {/* Toggle between Login and Register */}
        <div className="text-center mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500">
          {mode === 'login' ? (
            <p>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('register')}
                className="font-bold text-brand-600 hover:underline"
              >
                Sign Up
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="font-bold text-brand-600 hover:underline"
              >
                Sign In
              </button>
            </p>
          )}
        </div>

      </div>

    </div>
  );
};
