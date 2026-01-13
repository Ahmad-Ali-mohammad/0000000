import React, { useState, useMemo, useEffect } from 'react';
import { Translation, Language } from '../types';
import { Plus, X, Edit, Trash2, UploadCloud, ChevronsUpDown, Paperclip, Loader2, AlertTriangle } from 'lucide-react';
import TransactionForm from '../components/TransactionForm';
import { apiClient } from '../api-client';

interface TransactionsProps {
  t: Translation;
  lang: Language;
}

const Transactions: React.FC<TransactionsProps> = ({ t, lang }) => {
  const [showModal, setShowModal] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'ascending' | 'descending';
  } | null>({ key: 'occurredAt', direction: 'descending' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [transactionsData, categoriesData] = await Promise.all([
        apiClient.getTransactions(),
        apiClient.getCategories()
      ]);
      const normalizedTransactions = transactionsData.map((tx: any) => ({
        ...tx,
        occurredAt: tx.occurredAt || tx.date,
      }));
      setTransactions(normalizedTransactions);
      setCategories(categoriesData);
    } catch (err: any) {
      setError(err.message || 'فشل تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const handleTransactionSubmit = async (data: any) => {
    try {
      await apiClient.createTransaction({
        type: data.type,
        amount: Number(data.amount),
        categoryId: data.categoryId ? Number(data.categoryId) : undefined,
        occurredAt: new Date(data.date).toISOString(),
        notes: data.notes,
        tags: data.tags
          ? data.tags
              .split(',')
              .map((tag: string) => tag.trim())
              .filter(Boolean)
          : undefined,
      });
      await loadData();
      setShowModal(false);
    } catch (err: any) {
      alert(err.message || 'فشل إضافة المعاملة');
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('هل تريد حذف هذه المعاملة؟')) {
      try {
        await apiClient.deleteTransaction(id);
        await loadData();
      } catch (err: any) {
        alert(err.message || 'فشل حذف المعاملة');
      }
    }
  };

  const sortedAndFilteredTransactions = useMemo(() => {
    let filtered = [...transactions];
    if (filterType !== 'all') {
      filtered = transactions.filter((t) => t.type === filterType);
    }

    if (sortConfig !== null) {
      filtered.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        if (aVal < bVal) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return filtered;
  }, [transactions, filterType, sortConfig]);

  const requestSort = (key: string) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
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
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-900 mb-2">{t.transactions.title}</h2>
          <p className="text-slate-500 font-medium">{t.transactions.desc}</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 active:scale-95 transition-transform"
        >
          <Plus className="w-5 h-5" /> {t.transactions.add}
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-10">
        <div className="flex items-center gap-4 mb-6">
          <label className="font-bold text-slate-600">{t.transactions.filterByType}:</label>
          <select
            onChange={(e) =>
              setFilterType((e.target as HTMLSelectElement).value as 'all' | 'income' | 'expense')
            }
            className="bg-slate-50 border border-slate-200 rounded-lg p-2 font-semibold"
          >
            <option value="all">{t.transactions.allTypes}</option>
            <option value="income">{t.transactions.income}</option>
            <option value="expense">{t.transactions.expense}</option>
          </select>
        </div>

        <table className="w-full text-left">
          <thead className="border-b-2 border-slate-100 text-sm text-slate-400 font-bold uppercase">
            <tr>
              <th className="p-4">{t.common.category}</th>
              <th className="p-4 cursor-pointer" onClick={() => requestSort('occurredAt')}>
                {t.common.date} <ChevronsUpDown className="inline w-4 h-4 ml-1" />
              </th>
              <th className="p-4 text-right cursor-pointer" onClick={() => requestSort('amount')}>
                {t.common.amount} <ChevronsUpDown className="inline w-4 h-4 ml-1" />
              </th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedAndFilteredTransactions.map((item) => (
              <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-700">
                  <div className="flex items-center gap-2">
                    {item.receiptUrl && <Paperclip className="w-4 h-4 text-slate-400" />}
                    <span>{item.category?.name || 'غير محدد'}</span>
                  </div>
                  <div className="flex gap-1 mt-1">
                    {item.tags?.map((tag: any) => (
                      <span
                        key={tag.id}
                        className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="p-4 text-slate-500">
                  {new Date(item.occurredAt || item.date).toLocaleDateString('ar-SA')}
                </td>
                <td
                  className={`p-4 text-right font-black ${
                    item.type === 'income' ? 'text-emerald-500' : 'text-slate-800'
                  }`}
                >
                  {item.type === 'income' ? '+' : '-'}${Number(item.amount).toLocaleString()}
                </td>
                <td className="p-4 flex justify-center gap-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-2 text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white w-full max-w-2xl rounded-[3rem] p-12 shadow-2xl relative animate-in zoom-in-95 duration-300 overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-8 right-8 p-2 text-slate-400 hover:bg-slate-100 rounded-full"
            >
              <X />
            </button>
            <h3 className="text-3xl font-black text-slate-900 mb-8">{t.transactions.add}</h3>
            
            <TransactionForm
              t={t}
              lang={lang}
              categories={categories}
              onSubmit={handleTransactionSubmit}
              onCancel={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Transactions;
