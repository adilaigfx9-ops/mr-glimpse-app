import React from 'react';
import { User, View } from '../types';
import { LogoIcon, AdminIcon, HistoryIcon, PlayIcon, LogoutIcon } from './icons';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  setView: (view: View) => void;
  activeView: View;
  reset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout, setView, activeView, reset }) => {

  const NavButton: React.FC<{
    view: View,
    label: string,
    icon: React.ReactNode,
  }> = ({ view, label, icon }) => (
    <button
        onClick={() => setView(view)}
        className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
            activeView === view
            ? 'bg-brand-primary/20 text-brand-primary'
            : 'text-brand-subtle hover:bg-brand-surface/50 hover:text-brand-text'
        }`}
    >
        {icon}
        {label}
    </button>
  );


  return (
    <header className="bg-brand-surface/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20 border-b border-brand-primary/10">
          <div className="flex items-center gap-6">
            <button onClick={reset} className="flex items-center gap-2 text-white cursor-pointer">
                <LogoIcon className="w-8 h-8 text-brand-primary" />
                <span className="font-bold text-xl tracking-tight">Mr Glimpse</span>
            </button>
            <nav className="hidden md:flex items-center gap-2">
                <NavButton view="GENERATOR" label="Generator" icon={<PlayIcon className="w-4 h-4"/>}/>
                <NavButton view="HISTORY" label="History" icon={<HistoryIcon className="w-4 h-4"/>}/>
                {user?.role === 'admin' && (
                    <NavButton view="ADMIN" label="Admin" icon={<AdminIcon className="w-4 h-4"/>}/>
                )}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-brand-text">{user?.email}</p>
              <p className="text-xs text-brand-subtle">{user?.role === 'admin' ? 'Administrator' : 'Account'}</p>
            </div>
            <button
              onClick={onLogout}
              title="Logout"
              className="p-2 rounded-full text-brand-subtle hover:bg-brand-surface hover:text-brand-secondary transition-colors"
            >
              <LogoutIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};