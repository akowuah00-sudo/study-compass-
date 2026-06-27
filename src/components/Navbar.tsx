import React from 'react';
import { Compass, Moon, Sun, Flame, RefreshCw, BarChart2, BookOpen } from 'lucide-react';
import { IntensityLevel } from '../types';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  streak: number;
  onResetDemo: () => void;
  onOpenAnalytics: () => void;
  onOpenOnboarding: () => void;
  intensity: IntensityLevel;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  toggleDarkMode,
  streak,
  onResetDemo,
  onOpenAnalytics,
  onOpenOnboarding,
  intensity,
}) => {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={onResetDemo}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 transform transition hover:rotate-6">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-slate-900 via-emerald-800 to-emerald-600 dark:from-white dark:via-emerald-400 dark:to-emerald-300 bg-clip-text text-transparent">
              StudyCompass
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-medium border border-emerald-300 dark:border-emerald-800">
              {intensity} Pacing
            </span>
          </div>
        </div>

        {/* Actions & Stats */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Streak Badge */}
          <div 
            title="Consecutive days hitting daily study goal"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/80 text-amber-700 dark:text-amber-300 shadow-sm transition-transform hover:scale-105"
          >
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-bounce" />
            <span className="font-bold text-sm tracking-wide">{streak} Day Streak</span>
          </div>

          {/* Analytics / Burnout Report */}
          <button
            onClick={onOpenAnalytics}
            className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="View Burnout Analytics & AI Recommendations"
          >
            <BarChart2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Wellness Insights</span>
          </button>

          {/* Schedule Generator Quick Button */}
          <button
            onClick={onOpenOnboarding}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Re-configure Study Parameters"
          >
            <BookOpen className="w-5 h-5" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500"
            aria-label="Toggle Theme"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-amber-400 transform transition-transform hover:rotate-90" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700 transform transition-transform hover:-rotate-12" />
            )}
          </button>

          {/* Reset Demo */}
          <button
            onClick={onResetDemo}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Reset Demo Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
