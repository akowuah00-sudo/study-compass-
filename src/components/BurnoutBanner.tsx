import React from 'react';
import { BurnoutMetric, IntensityLevel } from '../types';
import { ShieldCheck, HeartPulse, Flame, ArrowUpRight, Zap, Info } from 'lucide-react';

interface BurnoutBannerProps {
  metric: BurnoutMetric;
  streak: number;
  intensity: IntensityLevel;
  onOpenAnalytics: () => void;
}

export const BurnoutBanner: React.FC<BurnoutBannerProps> = ({
  metric,
  streak,
  intensity,
  onOpenAnalytics,
}) => {
  const isHealthy = metric.score >= 70;
  const isWarning = metric.score >= 40 && metric.score < 70;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white p-6 sm:p-8 shadow-2xl border border-slate-800 mb-8 transition-all">
      {/* Background Decorative Circles */}
      <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 right-1/3 w-48 h-48 rounded-full bg-teal-500/10 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Left: Score & Greeting */}
        <div className="flex items-start space-x-4 sm:space-x-6">
          {/* Gauge Badge */}
          <div className="relative shrink-0 flex items-center justify-center">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-700/60"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={213.6}
                strokeDashoffset={213.6 - (213.6 * metric.score) / 100}
                strokeLinecap="round"
                className={isHealthy ? 'text-emerald-400' : isWarning ? 'text-amber-400' : 'text-rose-400'}
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold tracking-tight">{metric.score}</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Score</span>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1">
                <HeartPulse className="w-3.5 h-3.5" /> Burnout Prevention Engine
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-medium">
                {metric.status}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
              Your cognitive load is well balanced
            </h1>

            <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              {metric.recommendation}
            </p>
          </div>
        </div>

        {/* Right Stats Quick Cards */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Streak Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center space-x-3.5 hover:bg-white/15 transition-colors">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
              <Flame className="w-6 h-6 fill-amber-400/40 animate-pulse" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{streak}</div>
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Day Streak</div>
            </div>
          </div>

          {/* Target Hours Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center space-x-3.5 hover:bg-white/15 transition-colors">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">
                {intensity === 'Casual' ? '1.5h' : intensity === 'Balanced' ? '3.5h' : '6h'}
              </div>
              <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Daily Goal</div>
            </div>
          </div>

          {/* Insights Arrow */}
          <button
            onClick={onOpenAnalytics}
            className="hidden lg:flex p-4 rounded-2xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all items-center justify-center shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95"
            title="AI Wellness Recommendations"
          >
            <ArrowUpRight className="w-6 h-6" />
          </button>
        </div>

      </div>
    </div>
  );
};
