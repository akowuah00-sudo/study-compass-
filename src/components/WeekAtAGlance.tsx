import React from 'react';
import { DayProgress } from '../types';
import { Calendar, CheckCircle2, Flame, Award } from 'lucide-react';

interface WeekAtAGlanceProps {
  weekDays: DayProgress[];
  onSelectDay?: (day: DayProgress) => void;
}

export const WeekAtAGlance: React.FC<WeekAtAGlanceProps> = ({ weekDays }) => {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
            Section B: Week-at-a-Glance
          </h2>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">
            Burnout Prevention Pacing
          </span>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Completed
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block ml-2" /> Pending
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 sm:gap-4">
        {weekDays.map((day) => {
          const radius = 22;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset = circumference - (circumference * day.percentage) / 100;
          const isDone = day.percentage === 100;

          return (
            <div
              key={day.date}
              className={`flex flex-col items-center justify-between p-3 sm:p-4 rounded-2xl border transition-all duration-300 relative ${
                day.isToday
                  ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 shadow-lg shadow-emerald-500/10 scale-105 z-10'
                  : isDone
                  ? 'border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 hover:border-slate-300 dark:hover:border-slate-700'
                  : 'border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 opacity-85'
              }`}
            >
              {/* Today Pill */}
              {day.isToday && (
                <span className="absolute -top-2.5 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
                  Today
                </span>
              )}

              {/* Day Name */}
              <span className={`text-xs font-bold uppercase tracking-wider ${day.isToday ? 'text-emerald-700 dark:text-emerald-300 mt-1' : 'text-slate-500 dark:text-slate-400'}`}>
                {day.dayName}
              </span>

              {/* Progress Ring */}
              <div className="my-2.5 relative flex items-center justify-center">
                <svg className="w-14 h-14 sm:w-16 sm:h-16 transform -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="5"
                    className="text-slate-200 dark:text-slate-800"
                    fill="transparent"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className={day.isToday ? 'text-emerald-500 transition-all duration-1000 ease-out' : isDone ? 'text-teal-500' : 'text-slate-400'}
                    fill="transparent"
                  />
                </svg>

                <div className="absolute flex items-center justify-center">
                  {isDone ? (
                    <Award className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  ) : (
                    <span className={`text-xs font-black ${day.isToday ? 'text-emerald-900 dark:text-emerald-200' : 'text-slate-700 dark:text-slate-300'}`}>
                      {Math.round(day.percentage)}%
                    </span>
                  )}
                </div>
              </div>

              {/* Date Number */}
              <span className={`text-xs font-semibold ${day.isToday ? 'text-emerald-800 dark:text-emerald-300 font-bold' : 'text-slate-600 dark:text-slate-400'}`}>
                {day.fullDateString.split(', ')[1] || day.date.slice(-2)}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
