import React, { useState } from 'react';
import { Wallet, X, AlertCircle, Loader2 } from 'lucide-react';
import { Link } from 'wouter';
import { Translation } from '../types';
import { apiClient } from '../api-client';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userData: any) => void;
  t: Translation;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess, t }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const response = await apiClient.login({
        email: formData.email,
        password: formData.password,
      });
      onLoginSuccess(response.user);
      onClose();
    } catch (err: any) {
      setError(err.message || 'فشل تسجيل الدخول');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-8 right-8 p-2 text-slate-400 hover:bg-slate-100 rounded-full"
        >
          <X />
        </button>
        <div className="text-center space-y-4 mb-12">
          <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-blue-200">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-900">{t.login.title}</h1>
          <p className="text-slate-500">{t.login.subtitle}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 font-bold">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">{t.login.email}</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-200 font-bold outline-none focus:ring-4 ring-blue-100"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">{t.login.password}</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-200 font-bold outline-none focus:ring-4 ring-blue-100"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform flex items-center justify-center gap-3"
          >
            {isLoading && <Loader2 className="w-6 h-6 animate-spin" />}
            {t.login.loginButton}
          </button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-8">
          {t.login.registerPrompt}{' '}
          <Link href="/register">
            <a className="font-bold text-blue-600 hover:underline" onClick={onClose}>
              {t.login.registerLink}
            </a>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginModal;
