import React from 'react';
import { Translation } from '../types';
import { Target } from 'lucide-react';

interface ProjectsProps {
  t: Translation;
}

const Projects: React.FC<ProjectsProps> = ({ t }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-black text-slate-900">{t.projects.title}</h2>
        <p className="text-slate-500 text-lg">Group 5 Analysis: Interactive Break-even Estimator</p>
      </div>
      <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-3">
            <label className="text-slate-500 font-bold text-sm uppercase">
              {t.projects.capital}
            </label>
            <input
              type="number"
              placeholder="e.g. 5000"
              className="w-full p-5 bg-slate-50 rounded-2xl border border-slate-200 font-bold text-xl outline-none focus:ring-4 ring-blue-100 transition-all"
            />
          </div>
          <div className="space-y-3">
            <label className="text-slate-500 font-bold text-sm uppercase">
              {t.projects.expectedReturn}
            </label>
            <input
              type="number"
              placeholder="e.g. 1500"
              className="w-full p-5 bg-slate-50 rounded-2xl border border-slate-200 font-bold text-xl outline-none focus:ring-4 ring-blue-100 transition-all"
            />
          </div>
          <button className="w-full bg-blue-600 text-white py-6 rounded-3xl font-black text-xl shadow-xl shadow-blue-200">
            {t.projects.calculate}
          </button>
        </div>
        <div className="bg-slate-50 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-center space-y-6 border border-slate-100">
          <div className="w-20 h-20 bg-blue-100 rounded-3xl flex items-center justify-center text-blue-600">
            <Target className="w-10 h-10" />
          </div>
          <div>
            <h4 className="text-slate-400 font-bold uppercase text-xs mb-1">{t.projects.result}</h4>
            <div className="text-5xl font-black text-slate-900">3.4 Months</div>
          </div>
          <p className="text-sm text-slate-500 font-medium">
            Estimated risk based on region: <span className="text-emerald-500 font-bold">Low</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Projects;
