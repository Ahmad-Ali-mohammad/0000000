import React, { useMemo, useEffect, useState } from 'react';
import { Translation } from '../types';
import { ArrowUpCircle, ArrowDownCircle, Scale, Loader2, AlertTriangle } from 'lucide-react';
import { apiClient } from '../api-client';

interface ReportsProps {
  t: Translation;
}

const Reports: React.FC<ReportsProps> = ({ t }) => {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getTransactions();
      setTransactions(data);
    } catch (err: any) {
      setError(err.message || 'فشل تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const totalExpenses = transactions
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const netBalance = totalIncome - totalExpenses;
    return { totalIncome, totalExpenses, netBalance };
  }, [transactions]);

  const spendingByCategory = useMemo(() => {
    const categoryMap: { [key: string]: number } = {};
    transactions
      .filter((tx) => tx.type === 'expense')
      .forEach((tx) => {
        const catName = tx.category?.name || 'غير محدد';
        if (categoryMap[catName]) {
          categoryMap[catName] += tx.amount;
        } else {
          categoryMap[catName] = tx.amount;
        }
      });

    const sortedCategories = Object.entries(categoryMap)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);

    const maxSpending = Math.max(...sortedCategories.map((c) => c.amount), 0);

    return { sortedCategories, maxSpending };
  }, [transactions]);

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

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-4xl font-black text-slate-900 mb-2">{t.reports.title}</h2>
        <p className="text-slate-500 font-medium">{t.reports.desc}</p>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
        <h3 className="text-2xl font-black text-slate-900 mb-8">{t.reports.summary}</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-emerald-50 p-6 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white rounded-lg text-emerald-600">
                <ArrowUpCircle />
              </div>
              <h4 className="font-bold text-emerald-800">{t.reports.totalIncome}</h4>
            </div>
            <div className="mt-4 text-4xl font-black text-emerald-700">
              ${summary.totalIncome.toLocaleString()}
            </div>
          </div>
          <div className="bg-red-50 p-6 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white rounded-lg text-red-600">
                <ArrowDownCircle />
              </div>
              <h4 className="font-bold text-red-800">{t.reports.totalExpenses}</h4>
            </div>
            <div className="mt-4 text-4xl font-black text-red-700">
              ${summary.totalExpenses.toLocaleString()}
            </div>
          </div>
          <div
            className={`${summary.netBalance >= 0 ? 'bg-blue-50' : 'bg-amber-50'} p-6 rounded-2xl`}
          >
            <div className="flex items-center gap-4">
              <div
                className={`p-3 bg-white rounded-lg ${
                  summary.netBalance >= 0 ? 'text-blue-600' : 'text-amber-600'
                }`}
              >
                <Scale />
              </div>
              <h4
                className={`font-bold ${
                  summary.netBalance >= 0 ? 'text-blue-800' : 'text-amber-800'
                }`}
              >
                {t.reports.netBalance}
              </h4>
            </div>
            <div
              className={`mt-4 text-4xl font-black ${
                summary.netBalance >= 0 ? 'text-blue-700' : 'text-amber-700'
              }`}
            >
              ${summary.netBalance.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
          <h3 className="text-2xl font-black text-slate-900 mb-8">
            {t.reports.spendingByCategory}
          </h3>
          <div className="space-y-4">
            {spendingByCategory.sortedCategories.map((cat) => {
              const barWidth =
                spendingByCategory.maxSpending > 0
                  ? (cat.amount / spendingByCategory.maxSpending) * 100
                  : 0;
              return (
                <div key={cat.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-slate-600">{cat.name}</span>
                    <span className="font-black text-slate-800">
                      ${cat.amount.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5">
                    <div
                      className="bg-indigo-500 h-2.5 rounded-full"
                      style={{ width: `${barWidth}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
          <h3 className="text-2xl font-black text-slate-900 mb-8">{t.reports.incomeVsExpense}</h3>
          <div className="flex justify-around items-end h-64 gap-8">
            <div className="flex flex-col items-center flex-1 h-full justify-end">
              <div
                className="w-full bg-emerald-400 rounded-t-lg"
                style={{
                  height: `${
                    (summary.totalIncome / (summary.totalIncome + summary.totalExpenses)) * 100
                  }%`,
                }}
              ></div>
              <span className="mt-2 font-bold text-slate-600">{t.transactions.income}</span>
            </div>
            <div className="flex flex-col items-center flex-1 h-full justify-end">
              <div
                className="w-full bg-red-400 rounded-t-lg"
                style={{
                  height: `${
                    (summary.totalExpenses / (summary.totalIncome + summary.totalExpenses)) * 100
                  }%`,
                }}
              ></div>
              <span className="mt-2 font-bold text-slate-600">{t.transactions.expense}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
