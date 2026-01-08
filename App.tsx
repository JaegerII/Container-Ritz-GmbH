
import React, { useState, useEffect } from 'react';
import { UserRole, Profile } from './types';
import LoginView from './views/Login';
import DriverDashboard from './views/DriverDashboard';
import AdminDashboard from './views/AdminDashboard';
import KnowledgeBase from './views/KnowledgeBase';
import FAQView from './views/FAQView';
import VehicleCheck from './views/VehicleCheck';
import FuelStations from './views/FuelStations';
import AccidentReport from './views/AccidentReport';
import CustomerCheckIn from './views/CustomerCheckIn';
import { LogOut, ChevronLeft } from 'lucide-react';

type View = 'login' | 'dashboard' | 'admin' | 'knowledge' | 'faqs' | 'vehicle' | 'fuel' | 'accident' | 'checkin';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('login');
  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check
    const storedUser = localStorage.getItem('driver_hub_user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      setCurrentView('dashboard');
    }
    setLoading(false);
  }, []);

  const handleLogin = (profile: Profile) => {
    setUser(profile);
    localStorage.setItem('driver_hub_user', JSON.stringify(profile));
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('driver_hub_user');
    setCurrentView('login');
  };

  const navigate = (view: View) => setCurrentView(view);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F47920]"></div>
      </div>
    );
  }

  const renderView = () => {
    switch (currentView) {
      case 'login':
        return <LoginView onLogin={handleLogin} />;
      case 'dashboard':
        return user?.role === UserRole.ADMIN ? (
          <AdminDashboard user={user} navigate={navigate} />
        ) : (
          <DriverDashboard user={user!} navigate={navigate} />
        );
      case 'knowledge':
        return <KnowledgeBase navigate={navigate} />;
      case 'faqs':
        return <FAQView navigate={navigate} />;
      case 'vehicle':
        return <VehicleCheck navigate={navigate} />;
      case 'fuel':
        return <FuelStations navigate={navigate} />;
      case 'accident':
        return <AccidentReport navigate={navigate} />;
      case 'checkin':
        return <CustomerCheckIn navigate={navigate} />;
      default:
        return <DriverDashboard user={user!} navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto relative bg-slate-50 shadow-2xl overflow-hidden">
      {/* Universal Header */}
      {currentView !== 'login' && (
        <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {currentView !== 'dashboard' && (
              <button 
                onClick={() => navigate('dashboard')}
                className="p-1 -ml-1 text-slate-500 hover:bg-slate-100 rounded-lg"
              >
                <ChevronLeft size={24} />
              </button>
            )}
            <div className="flex flex-col">
              <img 
                src="https://container-ritz.de/wp-content/uploads/2021/05/logo.png" 
                alt="Container Ritz" 
                className="h-7 w-auto object-contain"
              />
              <p className="text-[8px] uppercase tracking-[0.2em] text-slate-400 font-black -mt-0.5">
                Driver Hub
              </p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-slate-400 hover:text-red-500 transition-colors"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider">Abmelden</span>
            <LogOut size={18} />
          </button>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {renderView()}
      </main>

      {/* Persistent Status Bar (Simulated) */}
      {currentView !== 'login' && (
        <footer className="bg-slate-900 text-white px-4 py-2 flex justify-between items-center text-[10px] font-medium uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span>System Online</span>
          </div>
          <div>V 1.0.5 - {new Date().toLocaleDateString('de-DE')}</div>
        </footer>
      )}
    </div>
  );
};

export default App;
