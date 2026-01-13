import React, { useState, useMemo, useEffect } from 'react';
import { Translation } from '../types';
import { Plus, X, Trash2, Loader2, AlertTriangle } from 'lucide-react';
import { apiClient } from '../api-client';

interface BudgetingProps {
  t: Translation;
}

const Budgeting: React.FC<BudgetingProps> = ({ t }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [budgets, setBudgets] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [totalIncome, setTotalIncome] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [budgetsData, categoriesData, dashboardData] = await Promise.all([
        apiClient.getBudgets(),
        apiClient.getCategories(),
        apiClient.getDashboard()
      ]);
      setBudgets(budgetsData);
      setCategories(categoriesData);
      setTotalIncome(dashboardData.summary.totalIncome);
    } catch (err: any) {
      setError(err.message || 'فشل تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const availableCategories = useMemo(() => {
    const budgetedCategoryNames = new Set(budgets.map((b) => b.categoryName));
    return categories.filter((c) => !budgetedCategoryNames.has(c.name));
  }, [categories, budgets]);

  const summary = useMemo(() => {
    const totalBudgeted = budgets.reduce((acc, budget) => {
      const limitAmount =
        budget.type === 'fixed' ? budget.limit : (totalIncome * budget.limit) / 100;
      return acc + limitAmount;
    }, 0);
    const totalSpent = budgets.reduce((acc, budget) => acc + budget.spent, 0);
    return { totalBudgeted, totalSpent, remaining: totalBudgeted - totalSpent };
  }, [budgets, totalIncome]);

  const handleAddBudget = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const categoryId = parseInt(formData.get('category') as string);
    const type = formData.get('type') as 'fixed' | 'percentage';
    const limit = Number(formData.get('limit'));

    try {
      await apiClient.createBudget({
        categoryId,
        type,
        limit: parseFloat(limit.toString()),
        period: 'monthly'
      });
      await loadData();
      setShowAddModal(false);
    } catch (err: any) {
      alert(err.message || 'فشل إضافة الميزانية');
    }
  };

  const handleDeleteBudget = async (id: number) => {
    if (confirm('هل تريد حذف هذه الميزانية؟')) {
      try {
        await apiClient.deleteBudget(id);
        await loadData();
      } catch (err: any) {
        alert(err.message || 'فشل حذف الميزانية');
      }
    }
  };

  const getProgressBarColor = (percentage: number) => {
    if (percentage > 90) return 'bg-red-500';
    if (percentage > 70) return 'bg-amber-500';
    return 'bg-emerald-500';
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

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-4xl font-black text-slate-900 mb-2">{t.budget.title}</h2>
        <p className="text-slate-500 font-medium">{t.budget.desc}</p>
      </div>
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <button
            onClick={() => setShowAddModal(true)}
            className="w-full p-6 border-2 border-dashed border-slate-300 text-slate-500 font-bold rounded-2xl hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-3"
          >
            <Plus /> {t.budget.addBudget}
          </button>
          {budgets.map((budget) => {
            const limitAmount =
              budget.type === 'fixed' ? budget.limit : (totalIncome * budget.limit) / 100;
            const progress =
              limitAmount > 0 ? Math.min((budget.spent / limitAmount) * 100, 100) : 0;
            return (
              <div
                key={budget.id}
                className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100"
              >
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h4 className="font-black text-slate-800 text-xl">{budget.categoryName}</h4>
                    <p className="text-sm font-bold text-slate-400">
                      {budget.type === 'fixed'
                        ? `$${budget.limit.toLocaleString()}`
                        : `${budget.limit}% ${
                            t.budget.ofIncome
                          } ($${limitAmount.toLocaleString()})`}
                    </p>
                  </div>
                  <button className="text-slate-400 hover:text-red-500 p-2">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div
                    className={`${getProgressBarColor(
                      progress,
                    )} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center mt-2 text-sm font-bold">
                  <span className="text-slate-500">
                    ${budget.spent.toLocaleString()} {t.budget.spentOf}
                  </span>
                  <span className="text-slate-700">${limitAmount.toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="sticky top-12 bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-baseline">
              <h4 className="text-slate-400 font-bold">{t.reports.totalIncome}</h4>
              <div className="text-2xl font-black text-emerald-400">
                ${totalIncome.toLocaleString()}
              </div>
            </div>
            <div className="flex justify-between items-baseline">
              <h4 className="text-slate-400 font-bold">{t.budget.totalBudgeted}</h4>
              <div className="text-2xl font-black">${summary.totalBudgeted.toLocaleString()}</div>
            </div>
            <div className="flex justify-between items-baseline">
              <h4 className="text-slate-400 font-bold">{t.budget.totalSpent}</h4>
              <div className="text-2xl font-black">${summary.totalSpent.toLocaleString()}</div>
            </div>
          </div>
          <div className="border-t-2 border-slate-700 my-4"></div>
          <div className="flex justify-between items-baseline">
            <h4 className="text-slate-100 font-bold text-lg">{t.budget.remaining}</h4>
            <div
              className={`text-3xl font-black ${
                summary.remaining >= 0 ? 'text-white' : 'text-red-400'
              }`}
            >
              ${summary.remaining.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
      {showAddModal && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="bg-white w-full max-w-lg rounded-[3rem] p-12 shadow-2xl relative animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-8 right-8 p-2 text-slate-400 hover:bg-slate-100 rounded-full"
            >
              <X />
            </button>
            <h3 className="text-2xl font-black text-slate-900 mb-8">{t.budget.addBudget}</h3>
            <form className="space-y-6" onSubmit={handleAddBudget}>
              <div>
                <label className="text-sm font-bold text-slate-600">{t.common.category}</label>
                <select
                  name="category"
                  required
                  className="w-full mt-2 p-4 bg-slate-50 rounded-2xl border border-slate-200 font-bold"
                >
                  {availableCategories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600">{t.budget.limitType}</label>
                <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-2 mt-2">
                  <label className="flex-1">
                    <input
                      type="radio"
                      name="type"
                      value="fixed"
                      className="sr-only peer"
                      defaultChecked
                    />
                    <div className="w-full text-center py-3 rounded-xl font-bold cursor-pointer peer-checked:bg-white peer-checked:text-blue-600 peer-checked:shadow-sm">
                      {t.budget.fixedAmount}
                    </div>
                  </label>
                  <label className="flex-1">
                    <input type="radio" name="type" value="percentage" className="sr-only peer" />
                    <div className="w-full text-center py-3 rounded-xl font-bold cursor-pointer peer-checked:bg-white peer-checked:text-blue-600 peer-checked:shadow-sm">
                      {t.budget.percentageOfIncome}
                    </div>
                  </label>
                </div>
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600">{t.common.amount}</label>
                <input
                  name="limit"
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g. 500 or 15"
                  className="w-full mt-2 p-4 bg-slate-50 rounded-2xl border border-slate-200 font-bold"
                />
              </div>
              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-8 py-4 rounded-2xl font-bold bg-slate-100 hover:bg-slate-200"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-8 py-4 rounded-2xl font-bold bg-blue-600 text-white shadow-lg shadow-blue-200"
                >
                  {t.common.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Budgeting;
