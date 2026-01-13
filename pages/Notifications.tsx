import React, { useState, useMemo, useEffect } from 'react';
import { Translation } from '../types';
import { AlertTriangle, Info, ShieldAlert, CheckCheck, Loader2 } from 'lucide-react';
import { apiClient } from '../api-client';

interface NotificationsProps {
  t: Translation;
  onUpdateCount: () => void;
}

const alertConfig = {
  critical: { icon: <ShieldAlert className="text-red-600" />, color: 'red' },
  warning: { icon: <AlertTriangle className="text-amber-600" />, color: 'amber' },
  info: { icon: <Info className="text-blue-600" />, color: 'blue' },
};

const Notifications: React.FC<NotificationsProps> = ({ t, onUpdateCount }) => {
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getAlerts();
      setAlerts(data);
    } catch (err: any) {
      setError(err.message || 'فشل تحميل الإشعارات');
    } finally {
      setLoading(false);
    }
  };

  const filteredAlerts = useMemo(() => {
    if (filter === 'all') return alerts;
    return alerts.filter((a) => a.level === filter);
  }, [alerts, filter]);

  const handleMarkAsRead = async (id: number) => {
    try {
      await apiClient.updateAlert(id, { isRead: true });
      await loadAlerts();
      onUpdateCount();
    } catch (err: any) {
      alert(err.message || 'فشل تحديث الإشعار');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await Promise.all(
        alerts.filter(a => !a.isRead).map(a => apiClient.updateAlert(a.id, { isRead: true }))
      );
      await loadAlerts();
      onUpdateCount();
    } catch (err: any) {
      alert(err.message || 'فشل تحديث الإشعارات');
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

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-900 mb-2">{t.notifications.title}</h2>
          <p className="text-slate-500 font-medium">{t.notifications.desc}</p>
        </div>
        <button
          onClick={handleMarkAllAsRead}
          className="bg-slate-100 text-slate-700 px-5 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-200"
        >
          <CheckCheck className="w-5 h-5" /> {t.notifications.markAllRead}
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-10">
        <div className="flex items-center gap-2 mb-8 border-b border-slate-200 pb-4">
          <h3 className="font-bold text-slate-600 mr-4">Filter by:</h3>
          {(['all', 'critical', 'warning', 'info'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`px-4 py-2 rounded-lg font-bold transition-colors ${
                filter === level
                  ? `bg-${alertConfig[level]?.color ?? 'slate'}-100 text-${
                      alertConfig[level]?.color ?? 'slate'
                    }-700`
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {t.notifications[level]}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => {
              const config = alertConfig[alert.level];
              return (
                <div
                  key={alert.id}
                  onClick={() => handleMarkAsRead(alert.id)}
                  className={`flex items-start gap-4 p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                    alert.isRead
                      ? `bg-white border-slate-100`
                      : `bg-${config.color}-50 border-${config.color}-200`
                  }`}
                >
                  <div className="mt-1 relative">
                    {config.icon}
                    {!alert.isRead && (
                      <span
                        className={`absolute -top-1 -right-1 w-2.5 h-2.5 bg-${config.color}-500 border-2 border-white rounded-full`}
                      ></span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-800">{alert.message}</p>
                    <p className="text-sm text-slate-500 font-medium mt-1">
                      {new Date(alert.createdAt).toLocaleString('ar-SA')}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-slate-500">
              <h3 className="text-xl font-bold">All clear!</h3>
              <p>You have no notifications in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
