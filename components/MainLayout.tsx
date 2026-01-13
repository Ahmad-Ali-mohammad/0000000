import React from 'react';
import Sidebar from './Sidebar';
import { Language, View, Translation } from '../types';
import { Menu, Bell } from 'lucide-react';
import { Link, useLocation } from 'wouter';

interface MainLayoutProps {
  children: React.ReactNode;
  lang: Language;
  t: Translation;
  setLang: (lang: Language) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
  unreadAlertsCount: number;
  onLogout: () => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  lang,
  t,
  setLang,
  isSidebarOpen,
  setIsSidebarOpen,
  unreadAlertsCount,
  onLogout,
}) => {
  const [location] = useLocation();
  const currentView = location.substring(1).split('/')[0] as View;
  const [showMobileMenu, setShowMobileMenu] = React.useState(false);

  return (
    <div className="flex flex-col md:flex-row" style={{ width: '100vw', minHeight: '100vh', overflowX: 'hidden', margin: 0, padding: 0 }}>
      {/* Mobile Top Navbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="p-2 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-black text-slate-900">
              {t.sidebar[currentView] || 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/notifications">
              <a className="relative p-2 hover:bg-slate-100 rounded-lg">
                <Bell className="w-5 h-5 text-slate-600" />
                {unreadAlertsCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
              </a>
            </Link>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              {JSON.parse(localStorage.getItem('user') || '{}').name?.charAt(0) || 'U'}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setShowMobileMenu(false)}
        />
      )}

      <Sidebar
        isSidebarOpen={isSidebarOpen}
        lang={lang}
        t={t}
        setLang={setLang}
        onLogout={onLogout}
      />
      <main
        style={{ flex: 1, minHeight: '100vh', overflowX: 'hidden', overflowY: 'auto', width: '100%' }}
        className={`transition-all duration-300 pt-16 md:pt-0 ${
          lang === 'ar'
            ? isSidebarOpen
              ? 'md:mr-72'
              : 'md:mr-20'
            : isSidebarOpen
            ? 'md:ml-72'
            : 'md:ml-20'
        }`}
      >
        <div className="p-4 md:p-6 lg:p-12">
          <div className="hidden md:flex justify-between items-center mb-12">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-3 bg-white rounded-xl shadow-sm border border-slate-200"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-black text-slate-900 capitalize">
                {t.sidebar[currentView] || 'Dashboard'}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/notifications">
                <a className="relative p-3 bg-white rounded-xl border border-slate-200 cursor-pointer">
                  <Bell className="w-5 h-5 text-slate-500" />
                  {unreadAlertsCount > 0 && (
                    <span className="absolute top-2 right-2 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
                  )}
                </a>
              </Link>
              <div className="flex items-center gap-3 bg-white p-2 pr-4 rounded-2xl border border-slate-200 cursor-pointer">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-lg">
                  {JSON.parse(localStorage.getItem('user') || '{}').name?.charAt(0) || 'U'}
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900 leading-none mb-1">
                    {JSON.parse(localStorage.getItem('user') || '{}').name || 'User'}
                  </div>
                  <div className="text-xs text-slate-400 font-bold">
                    {JSON.parse(localStorage.getItem('user') || '{}').income_pattern || 'Freelancer'}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto" style={{ width: '100%' }}>{children}</div>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
