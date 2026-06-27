import React from 'react';
import { BurnoutMetric, OnboardingData, DayProgress } from '../types';
import { X, HeartPulse, ShieldAlert, Sparkles, TrendingUp, CheckCircle, Clock } from 'lucide-react';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
  metric: BurnoutMetric;
  onboarding: OnboardingData;
  weekDays: DayProgress[];
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({
  isOpen,
  onClose,
  metric,
  onboarding,
  weekDays,
}) => {
  if (!isOpen) return null;

  const totalCompletedWeek = weekDays.reduce((acc, d) => acc + d.completedBlocks, 0);
  const totalPlannedWeek = weekDays.reduce((acc, d) => acc + d.totalBlocks, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-emerald-500 text-slate-950">
              <HeartPulse className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                AI Wellness Diagnostic
              </span>
              <h3 className="font-black text-xl text-white">
                Burnout Risk & Workload Insights
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
          
          {/* Top Score Box */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Cognitive Balance Index
              </span>
              <h4 className="text-3xl font-black text-slate-900 dark:text-white mt-1">
                {metric.status} ({metric.score}/100)
              </h4>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md leading-relaxed">
                {metric.message} {metric.recommendation}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-md shrink-0">
              <TrendingUp className="w-8 h-8 text-emerald-500 mb-1" />
              <span className="text-lg font-black text-slate-900 dark:text-white">{onboarding.intensity}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Target Pacing</span>
            </div>
          </div>

          {/* Parameters Review */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">Exam Goal</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block truncate">{onboarding.prepType}</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">Weekly Output</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block">{totalCompletedWeek} / {totalPlannedWeek} Blocks</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-400 font-semibold block uppercase tracking-wider">Busy Safeguards</span>
              <span className="text-sm font-bold text-slate-900 dark:text-white mt-1 block">{onboarding.constraints.length} Blocked Windows</span>
            </div>
          </div>

          {/* Safeguards Breakdown */}
          <div>
            <h5 className="font-bold text-slate-900 dark:text-white text-base mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Active Burnout Safeguards</span>
            </h5>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <h6 className="font-bold text-sm text-slate-900 dark:text-white">Auto Re-Balancing Queue</h6>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Skipped sessions bypass penalty algorithms and automatically adjust density for the following morning.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <Clock className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h6 className="font-bold text-sm text-slate-900 dark:text-white">Pomodoro Cognitive Intervals</h6>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Enforces mandatory 5-minute cognitive recharge pauses between 25-minute focus sprints.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-8 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold text-sm transition-all shadow-md"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
