import React, { useEffect, useState } from 'react';
import { Translation } from '../types';
import { TrendingUp, AlertTriangle, Lightbulb, Plus, Loader2 } from 'lucide-react';
import { Link } from 'wouter';
import { apiClient } from '../api-client';

interface DashboardProps {
  t: Translation;
}

const Dashboard: React.FC<DashboardProps> = ({ t }) => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const dashboardData = await apiClient.getDashboard();
      setData(dashboardData);
    } catch (err: any) {
      setError(err.message || 'فشل تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-3xl p-8 text-center">
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <p className="text-red-600 font-bold">{error}</p>
      </div>
    );
  }

  if (!data) return null;

  const { summary, recentTransactions, goals } = data;
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex justify-between items-center relative overflow-hidden">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <h3 className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-2">
                {t.dashboard.stabilityScore}
              </h3>
              <div className="text-5xl font-black text-slate-900">84%</div>
              <div className="mt-4 flex gap-2 text-emerald-500 font-bold text-sm bg-emerald-50 w-fit px-3 py-1 rounded-full items-center">
                <TrendingUp className="w-4 h-4" /> +12% this month
              </div>
            </div>
            <div className="relative z-10 hidden sm:block">
              <div className="w-24 h-24 rounded-full border-8 border-slate-100 border-t-blue-600 flex items-center justify-center transform -rotate-45">
                <span className="text-xl font-black rotate-45 text-blue-600">AA</span>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="bg-blue-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-blue-200">
              <div className="p-3 bg-white/20 rounded-xl w-fit mb-6">
                <TrendingUp />
              </div>
              <h4 className="font-bold text-blue-100">{t.dashboard.incomeThisMonth}</h4>
              <div className="text-3xl font-black">${summary.totalIncome.toLocaleString()}</div>
            </div>
            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-xl shadow-slate-900/20">
              <div className="p-3 bg-white/20 rounded-xl w-fit mb-6">
                <AlertTriangle />
              </div>
              <h4 className="font-bold text-slate-400">{t.dashboard.expensesThisMonth}</h4>
              <div className="text-3xl font-black">${summary.totalExpense.toLocaleString()}</div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-indigo-700 to-blue-800 p-10 rounded-[2.5rem] text-white shadow-2xl flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
              <Lightbulb className="text-yellow-400" />
            </div>
            <h4 className="text-xl font-bold mb-4">AI Smart Insight</h4>
            <p className="text-blue-100 leading-relaxed font-medium italic">{t.dashboard.aiTip}</p>
          </div>
          <Link href="/budgeting">
            <a className="mt-8 bg-white text-blue-800 py-4 rounded-2xl font-black hover:bg-blue-50 transition-all text-center">
              Optimize My Budget
            </a>
          </Link>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-10">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-slate-900">{t.dashboard.recentActivity}</h3>
            <Link href="/transactions">
              <a className="text-blue-600 font-bold hover:underline">View All</a>
            </Link>
          </div>
          <div className="space-y-6">
            {recentTransactions.slice(0, 3).map((item: any) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-3xl transition-colors group"
              >
                <div className="flex items-center gap-6">
                  <div
                    className={`p-4 rounded-2xl ${
                      item.type === 'income'
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-red-50 text-red-500'
                    }`}
                  >
                    {item.type === 'income' ? <Plus /> : <AlertTriangle />}
                  </div>
                  <div>
                    <div className="font-black text-slate-800 text-lg">{item.category?.name || 'غير محدد'}</div>
                    <div className="text-sm text-slate-400 font-bold">
                      {new Date(item.occurredAt || item.date).toLocaleDateString('ar-SA')}
                    </div>
                  </div>
                </div>
                <div
                  className={`text-xl font-black ${
                    item.type === 'income' ? 'text-emerald-600' : 'text-slate-900'
                  }`}
                >
                  {item.type === 'income' ? '+' : '-'}${item.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-10">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-2xl font-black text-slate-900">{t.dashboard.financialGoals}</h3>
            <Link href="/settings">
              <a className="text-blue-600 font-bold hover:underline">{t.common.add}</a>
            </Link>
          </div>
          <div className="space-y-6">
            {goals.map((goal) => {
              const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
              return (
                <div key={goal.id}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-slate-700">{goal.name}</span>
                    <span className="text-sm font-bold text-slate-400">
                      ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5">
                    <div
                      className="bg-emerald-500 h-2.5 rounded-full"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
