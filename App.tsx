import React, { useState, useEffect } from 'react';
import { translations } from './translations';
import { Language } from './types';
import { Switch, Route, Redirect, useLocation } from 'wouter';
import { apiClient } from './api-client';

// Import Pages
import Landing from './pages/Landing';
import Registration from './pages/Registration';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgeting from './pages/Budgeting';
import Projects from './pages/Projects';
import Settings from './pages/Settings';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';

// Import Layout
import MainLayout from './components/MainLayout';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [unreadAlertsCount, setUnreadAlertsCount] = useState(0);
  const t = translations[lang];

  const [location, setLocation] = useLocation();

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
      loadUnreadAlerts();
    }
  }, []);

  const loadUnreadAlerts = async () => {
    try {
      const data = await apiClient.getAlerts({ isRead: false });
      setUnreadAlertsCount(data.length);
    } catch (error) {
      console.error('Failed to load alerts:', error);
    }
  };

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const onLoginSuccess = async (userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
    await loadUnreadAlerts();
    setLocation('/dashboard');
  };

  const onRegistrationSuccess = async (userData: any) => {
    setIsAuthenticated(true);
    setUser(userData);
    await loadUnreadAlerts();
    setLocation('/dashboard');
  };

  const onLogout = () => {
    apiClient.logout();
    setIsAuthenticated(false);
    setUser(null);
    setUnreadAlertsCount(0);
    setLocation('/');
  };

  const isAuthLayout = !['/', '/register'].includes(location);

  return (
    <div style={{ width: '100vw', minHeight: '100vh', overflowX: 'hidden', overflowY: 'auto', margin: 0, padding: 0 }}>
      <Switch>
        <Route path="/">
          <Landing lang={lang} t={t} setLang={setLang} onLoginSuccess={onLoginSuccess} />
        </Route>
        <Route path="/register">
          <Registration t={t} onRegistrationSuccess={onRegistrationSuccess} />
        </Route>

        {/* All other routes are authenticated and use MainLayout */}
        <Route path="/:rest*">
          <MainLayout
            lang={lang}
            t={t}
            setLang={setLang}
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
            unreadAlertsCount={unreadAlertsCount}
            onLogout={onLogout}
          >
            <Switch>
              <Route path="/dashboard">
                <Dashboard t={t} />
              </Route>
              <Route path="/transactions">
                <Transactions t={t} lang={lang} />
              </Route>
              <Route path="/budgeting">
                <Budgeting t={t} />
              </Route>
              <Route path="/projects">
                <Projects t={t} />
              </Route>
              <Route path="/settings">
                <Settings t={t} />
              </Route>
              <Route path="/reports">
                <Reports t={t} />
              </Route>
              <Route path="/notifications">
                <Notifications t={t} onUpdateCount={loadUnreadAlerts} />
              </Route>
              {/* Default route for authenticated area */}
              <Redirect to="/dashboard" />
            </Switch>
          </MainLayout>
        </Route>
      </Switch>
    </div>
  );
};

export default App;
