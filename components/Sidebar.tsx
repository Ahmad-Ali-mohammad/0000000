import React from 'react';
import { Language, View, Translation } from '../types';
import {
  Wallet,
  LayoutDashboard,
  History,
  PieChart,
  Calculator,
  Globe,
  LogOut,
  Settings,
  BarChart3,
  Bell,
} from 'lucide-react';
import { Link, useRoute } from 'wouter';

interface SidebarProps {
  isSidebarOpen: boolean;
  lang: Language;
  t: Translation;
  setLang: (lang: Language) => void;
  onLogout: () => void;
}

const NavLink: React.FC<
  { href: string; children: React.ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ href, children, ...rest }) => {
  const [isActive] = useRoute(href);
  return (
    <Link href={href} {...rest}>
      <a
        className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
          isActive
            ? 'bg-blue-600 shadow-lg shadow-blue-500/20 text-white'
            : 'hover:bg-slate-800 text-slate-400 hover:text-white'
        }`}
      >
        {children}
      </a>
    </Link>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, lang, t, setLang, onLogout }) => {
  const navItems: { id: View; icon: React.ReactNode; label: string; path: string }[] = [
    { id: 'dashboard', icon: <LayoutDashboard />, label: t.sidebar.dashboard, path: '/dashboard' },
    { id: 'transactions', icon: <History />, label: t.sidebar.transactions, path: '/transactions' },
    { id: 'budgeting', icon: <PieChart />, label: t.sidebar.budgeting, path: '/budgeting' },
    { id: 'projects', icon: <Calculator />, label: t.sidebar.projects, path: '/projects' },
    { id: 'reports', icon: <BarChart3 />, label: t.sidebar.reports, path: '/reports' },
    { id: 'notifications', icon: <Bell />, label: t.sidebar.notifications, path: '/notifications' },
    { id: 'settings', icon: <Settings />, label: t.sidebar.settings, path: '/settings' },
  ];

  return (
    <aside
      className={`fixed h-screen transition-all duration-300 z-40 bg-slate-900 text-white ${
        isSidebarOpen ? 'w-72' : 'w-20'
      } hidden md:flex flex-col`}
    >
      <div className="p-8 flex items-center gap-4 border-b border-slate-800">
        <div className="p-2 bg-blue-600 rounded-lg shrink-0">
          <Wallet className="w-6 h-6" />
        </div>
        {isSidebarOpen && <span className="font-black text-xl tracking-tight">AdaptiveFi</span>}
      </div>
      <nav className="flex-1 p-4 space-y-2 pt-10">
        {navItems.map((item) => (
          <NavLink key={item.id} href={item.path}>
            <span className="shrink-0">{item.icon}</span>
            {isSidebarOpen && <span className="font-bold">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 space-y-2 border-t border-slate-800">
        <button
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-800 text-slate-400"
        >
          <Globe />{' '}
          {isSidebarOpen && (
            <span className="font-bold">{lang === 'ar' ? 'English' : 'العربية'}</span>
          )}
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-4 p-4 rounded-2xl text-red-400 hover:bg-red-500/10"
        >
          <LogOut /> {isSidebarOpen && <span className="font-bold">{t.common.backToHome}</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
