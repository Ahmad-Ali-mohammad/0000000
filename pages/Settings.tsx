import React, { useState, useEffect } from 'react';
import { User, Target, Landmark, Banknote, MoreVertical, Folder, Plus, Loader2, AlertTriangle } from 'lucide-react';
import { Translation } from '../types';
import { apiClient } from '../api-client';

interface SettingsProps {
  t: Translation;
}

const Settings: React.FC<SettingsProps> = ({ t }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [user, setUser] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const savedUser = localStorage.getItem('user');
      if (savedUser) setUser(JSON.parse(savedUser));

      const [categoriesData, tagsData, accountsData, goalsData] = await Promise.all([
        apiClient.getCategories(),
        apiClient.getTags(),
        apiClient.getAccounts(),
        apiClient.getGoals()
      ]);
      setCategories(categoriesData);
      setTags(tagsData);
      setAccounts(accountsData);
      setGoals(goalsData);
    } catch (err: any) {
      setError(err.message || 'فشل تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const settingsOptions = [
    { id: 'profile', title: t.settings.profile, icon: <User /> },
    { id: 'accounts', title: t.settings.accounts, icon: <Landmark /> },
    { id: 'categories', title: t.settings.categories, icon: <Folder /> },
    { id: 'goals', title: t.settings.goals, icon: <Target /> },
  ];

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim() === '') return;

    try {
      await apiClient.createCategory({ name: newCategoryName, type: 'expense' });
      setNewCategoryName('');
      await loadData();
    } catch (err: any) {
      alert(err.message || 'فشل إضافة الفئة');
    }
  };

  const handleDeleteCategory = async (id: number) => {
    if (confirm('هل تريد حذف هذه الفئة؟')) {
      try {
        await apiClient.deleteCategory(id);
        await loadData();
      } catch (err: any) {
        alert(err.message || 'فشل حذف الفئة');
      }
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

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <label className="text-sm font-bold text-slate-500">{t.settings.fullName}</label>
              <input
                type="text"
                defaultValue={user?.name || ''}
                className="w-full mt-2 p-4 bg-slate-100 rounded-2xl border border-slate-200 font-bold"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-slate-500">{t.settings.email}</label>
              <input
                type="email"
                defaultValue={user?.email || ''}
                className="w-full mt-2 p-4 bg-slate-100 rounded-2xl border border-slate-200 font-bold"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-slate-500">{t.settings.phone}</label>
              <input
                type="tel"
                defaultValue=""
                className="w-full mt-2 p-4 bg-slate-100 rounded-2xl border border-slate-200 font-bold"
              />
            </div>
            <div className="pt-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-200">
                {t.common.save}
              </button>
            </div>
          </div>
        );
      case 'accounts':
        return (
          <div className="space-y-4">
            {accounts.map((account) => (
              <div
                key={account.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
                    <Banknote />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{account.name}</h4>
                    <p className="text-sm text-slate-500">{account.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black text-slate-900">
                    ${account.balance.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-500">{account.currency}</p>
                </div>
              </div>
            ))}
            <button className="w-full mt-4 p-4 border-2 border-dashed border-slate-300 text-slate-500 font-bold rounded-2xl hover:border-blue-500 hover:text-blue-600 transition-colors">
              {t.common.add}
            </button>
          </div>
        );
      case 'categories':
        return (
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-slate-800 mb-4">{t.settings.manageCategories}</h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className="flex justify-between items-center bg-slate-50 p-3 rounded-lg font-semibold text-slate-700"
                  >
                    <span>{cat.name}</span>
                    <button
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              <form onSubmit={handleAddCategory} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder={t.settings.newCategory}
                  className="flex-1 p-3 bg-slate-100 rounded-lg border border-slate-200 font-semibold"
                />
                <button type="submit" className="p-3 bg-blue-600 text-white rounded-lg">
                  <Plus />
                </button>
              </form>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-4">{t.settings.manageTags}</h4>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="bg-amber-100 text-amber-800 text-sm font-bold px-3 py-1.5 rounded-full"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      case 'goals':
        return (
          <div className="space-y-4">
            {goals.map((goal) => (
              <div key={goal.id} className="bg-slate-50 p-4 rounded-2xl">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-slate-800">{goal.name}</h4>
                  <span className="text-sm font-bold text-slate-500">
                    ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${Math.min((goal.currentAmount / goal.targetAmount) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
            <button className="w-full mt-4 p-4 border-2 border-dashed border-slate-300 text-slate-500 font-bold rounded-2xl hover:border-blue-500 hover:text-blue-600 transition-colors">
              {t.common.add}
            </button>
          </div>
        );
      default:
        return <p className="text-slate-500">Select an option to manage your settings.</p>;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-4xl font-black text-slate-900 mb-2">{t.settings.title}</h2>
        <p className="text-slate-500 font-medium">{t.settings.desc}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-6 space-y-2">
          {settingsOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveTab(opt.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl font-bold text-left transition-all ${
                activeTab === opt.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {opt.icon} {opt.title}
            </button>
          ))}
        </div>
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-10">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Settings;
