import React, { useState } from 'react';
import { Translation, Language } from '../types';

interface RegistrationFormProps {
  t: Translation;
  lang: Language;
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ t, lang, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isRtl = lang === 'ar';

  return (
      await apiClient.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        incomePattern: formData.income_pattern,
      });
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
          placeholder={t.registration?.fullNamePlaceholder || 'Enter your name'}
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">
          {t.registration?.emailAddress || 'Email Address'}
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
          placeholder="name@company.com"
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">
          {t.registration?.password || 'Password'}
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
          placeholder="••••••••"
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">
          {t.registration?.confirmPassword || 'Confirm Password'}
        </label>
        <input
          type="password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
          placeholder="••••••••"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
        ) : null}
        {t.registration?.submit || 'Create Account'}
      </button>
    </form>
  );
};

export default RegistrationForm;
