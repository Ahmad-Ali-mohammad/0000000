import React, { useState } from 'react';
import { Translation } from '../types';
import { Wallet, Briefcase, Calendar, BarChart2, Zap, AlertCircle, Loader2 } from 'lucide-react';
import { Link } from 'wouter';
import { apiClient } from '../api-client';

interface RegistrationProps {
  t: Translation;
  onRegistrationSuccess: (userData: any) => void;
}

const incomePatterns = [
  { id: 'fixed', icon: <Briefcase />, title: 'incomeFixed', desc: 'incomeFixedDesc' },
  { id: 'variable', icon: <BarChart2 />, title: 'incomeVariable', desc: 'incomeVariableDesc' },
  { id: 'seasonal', icon: <Calendar />, title: 'incomeSeasonal', desc: 'incomeSeasonalDesc' },
  { id: 'project', icon: <Zap />, title: 'incomeProject', desc: 'incomeProjectDesc' },
];

const Registration: React.FC<RegistrationProps> = ({ t, onRegistrationSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    income_pattern: 'fixed',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const response = await apiClient.register(
        formData.name,
        formData.email,
        formData.password,
        formData.income_pattern as 'fixed' | 'variable' | 'seasonal' | 'project'
      );
      onRegistrationSuccess(response.user);
    } catch (err: any) {
      setError(err.message || 'فشل التسجيل');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="w-full max-w-2xl bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-200">
        <div className="text-center space-y-4 mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-blue-200">
            <Wallet className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-900">{t.register.title}</h1>
          <p className="text-slate-500">{t.register.subtitle}</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600 font-bold">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">{t.register.fullName}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-200 font-bold outline-none focus:ring-4 ring-blue-100"
              />
            </div>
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

          <div>
            <label className="text-sm font-bold text-slate-600 mb-2 block">
              {t.register.incomePattern}
            </label>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              {incomePatterns.map((pattern) => (
                <label key={pattern.id}>
                  <input
                    type="radio"
                    name="income_pattern"
                    value={pattern.id}
                    className="sr-only peer"
                    checked={formData.income_pattern === pattern.id}
                    onChange={handleChange}
                  />
                  <div className="h-full p-4 rounded-2xl border-2 border-slate-200 text-center cursor-pointer peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:shadow-sm transition-all">
                    <div className="w-10 h-10 bg-slate-100 text-slate-500 rounded-lg flex items-center justify-center mx-auto mb-2 peer-checked:bg-blue-100 peer-checked:text-blue-600">
                      {pattern.icon}
                    </div>
                    <p className="font-bold text-slate-800 text-sm">{t.register[pattern.title]}</p>
                    <p className="text-xs text-slate-500 hidden lg:block">
                      {t.register[pattern.desc]}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform flex items-center justify-center gap-3"
          >
            {isLoading && <Loader2 className="w-6 h-6 animate-spin" />}
            {t.register.createButton}
          </button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-8">
          <Link href="/">
            <a className="font-bold text-blue-600 hover:underline">{t.login.loginLink}</a>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Registration;
