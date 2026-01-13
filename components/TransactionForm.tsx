import React, { useState } from 'react';
import { Translation, Language, Category } from '../types';
import { PlusCircle, UploadCloud } from 'lucide-react';

interface TransactionFormProps {
  t: Translation;
  lang: Language;
  categories: Category[];
  onSubmit: (data: any) => void;
  isLoading?: boolean;
  onCancel?: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ 
  t, 
  lang, 
  categories, 
  onSubmit, 
  isLoading,
  onCancel
}) => {
  const [formData, setFormData] = useState({
    amount: '',
    categoryId: '',
    account: '',
    notes: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
    tags: '',
  });
  const [receiptFile, setReceiptFile] = useState<File | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount),
      receiptFile,
    });
  };

  const isRtl = lang === 'ar';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-bold text-slate-700 mb-2">
            {t.transactions?.type || 'Transaction Type'}
          </label>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'expense' })}
              className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${
                formData.type === 'expense' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t.transactions?.expense || 'Expense'}
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, type: 'income' })}
              className={`flex-1 py-3 rounded-lg font-bold text-sm transition-all ${
                formData.type === 'income' ? 'bg-white text-green-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t.transactions?.income || 'Income'}
            </button>
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            {t.transactions?.amount || 'Amount'}
          </label>
          <div className="relative">
            <input
              type="number"
              name="amount"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
              required
              className={`w-full ${isRtl ? 'pr-12' : 'pl-12'} px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all`}
              placeholder="0.00"
            />
            <span className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-3 text-slate-400 font-bold`}>$</span>
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            {t.transactions?.category || 'Category'}
          </label>
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all bg-white"
          >
            <option value="">{t.transactions?.selectCategory || 'Select Category'}</option>
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            {t.transactions?.date || 'Date'}
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            {t.transactions?.tags || 'Tags'}
          </label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="Urgent, Tax, ProjectX"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">
          {t.transactions?.notes || 'Notes'}
        </label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows={2}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          placeholder={t.transactions?.notesPlaceholder || 'Add a note...'}
        ></textarea>
      </div>

      <div className="flex flex-col gap-4">
        <label
          htmlFor="receipt-upload"
          className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 font-bold text-slate-400 flex items-center justify-center gap-3 cursor-pointer hover:border-blue-500 hover:text-blue-600 transition-all"
        >
          <UploadCloud className="w-5 h-5" /> 
          {receiptFile ? receiptFile.name : t.transactions?.attachReceipt || 'Attach Receipt'}
        </label>
        <input
          id="receipt-upload"
          type="file"
          className="sr-only"
          onChange={(e) => setReceiptFile(e.target.files ? e.target.files[0] : null)}
        />
      </div>

      <div className="flex gap-4 pt-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-6 py-4 rounded-xl font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
          >
            {t.common?.cancel || 'Cancel'}
          </button>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-100"
        >
          {isLoading ? (
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          ) : (
            <PlusCircle className="w-5 h-5" />
          )}
          {t.transactions?.addTransaction || 'Add Transaction'}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
