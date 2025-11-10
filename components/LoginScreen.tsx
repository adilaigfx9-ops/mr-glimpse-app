import React, { useState } from 'react';
import { LogoIcon } from './icons';

interface LoginScreenProps {
  onLogin: (email: string, pass: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-brand-bg p-4">
      <div className="w-full max-w-md">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <LogoIcon className="w-12 h-12 text-brand-primary" />
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-gradient-to-r from-brand-primary to-brand-secondary text-transparent bg-clip-text">
              Mr Glimpse
            </h1>
          </div>
          <p className="text-lg text-brand-subtle">
            Auto Script Generator
          </p>
        </header>

        <div className="bg-brand-surface rounded-2xl shadow-2xl shadow-brand-primary/10 p-8">
          <h2 className="text-2xl font-bold text-center text-brand-text mb-6">
            Sign In
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-brand-subtle mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full bg-brand-bg border border-brand-primary/30 rounded-lg px-4 py-3 text-brand-text placeholder-brand-subtle/50 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-brand-subtle mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-brand-bg border border-brand-primary/30 rounded-lg px-4 py-3 text-brand-text placeholder-brand-subtle/50 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-brand-primary hover:bg-opacity-90 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
