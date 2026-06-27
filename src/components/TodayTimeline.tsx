import React from 'react';
import { StudyBlock } from '../types';
import { subjectColorMap } from '../data/mockData';
import { 
  Play, 
  CheckCircle2, 
  SkipForward, 
  Clock, 
  CheckCircle, 
  RotateCcw, 
  AlertTriangle,
  Sparkles,
  BookOpen,
  ArrowRight
} from 'lucide-react';

interface TodayTimelineProps {
  blocks: StudyBlock[];
  onStartTimer: (block: StudyBlock) => void;
  onCompleteBlock: (id: string) => void;
  onSkipBlock: (block: StudyBlock) => void;
  onResetBlock: (id: string) => void;
}

export const TodayTimeline: React.FC<TodayTimelineProps> = ({
  blocks,
  onStartTimer,
  onCompleteBlock,
  onSkipBlock,
  onResetBlock,
}) => {
  const currentDateFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date());

  const completedCount = blocks.filter(b => b.status === 'completed').length;
  const totalCount = blocks.length;

  return (
    <section className="mb-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800 gap-4 mb-8">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Section A: Today's Generated Study Blocks
            </h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{currentDateFormatted}</span>
          </p>
        </div>

        {/* Progress Counter Pill */}
        <div className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-800/80 p-2 sm:px-4 sm:py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700/80 shrink-0 self-start sm:self-auto">
          <div className="text-right">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Progress</div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">
              {completedCount} of {totalCount} Blocks Done
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-base shadow-md">
            {Math.round((completedCount / (totalCount || 1)) * 100)}%
          </div>
        </div>
      </div>

      {/* Sequential Timeline List */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-teal-400 before:to-slate-200 dark:before:to-slate-800">
        {blocks.map((block, index) => {
          const colorStyles = subjectColorMap[block.subject] || subjectColorMap['default'];
          const isCompleted = block.status === 'completed';
          const isSkipped = block.status === 'skipped';
          const isInProgress = block.status === 'in_progress';

          return (
            <div key={block.id} className="relative group transition-all duration-300 animate-fade-in">
              {/* Timeline Bullet Node */}
              <div
                className={`absolute -left-[27px] sm:-left-[35px] top-6 w-6 h-6 rounded-full border-4 transition-transform duration-300 flex items-center justify-center ${
                  isCompleted
                    ? 'bg-emerald-500 border-white dark:border-slate-900 scale-110 shadow-md shadow-emerald-500/30'
                    : isInProgress
                    ? 'bg-sky-500 border-white dark:border-slate-900 animate-pulse scale-125'
                    : isSkipped
                    ? 'bg-amber-400 border-white dark:border-slate-900'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                }`}
              >
                {isCompleted && <CheckCircle className="w-3 h-3 text-white fill-emerald-500" />}
              </div>

              {/* Card Container */}
              <div
                className={`rounded-3xl border-2 transition-all duration-300 p-5 sm:p-7 ${
                  isCompleted
                    ? 'border-emerald-500/40 bg-emerald-50/30 dark:bg-emerald-950/20 opacity-80'
                    : isInProgress
                    ? 'border-sky-500 bg-sky-50/40 dark:bg-sky-950/30 shadow-xl shadow-sky-500/10 ring-2 ring-sky-500/20'
                    : isSkipped
                    ? 'border-amber-300 dark:border-amber-900/60 bg-amber-50/20 dark:bg-amber-950/10 opacity-70 border-dashed'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 shadow-md'
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  
                  {/* Left Metadata & Topic */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {/* Time Badge */}
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg font-mono text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                        <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{block.timeString}</span>
                      </span>

                      {/* Subject Tag */}
                      <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold border ${colorStyles.bg} ${colorStyles.text} ${colorStyles.border}`}>
                        {block.subject}
                      </span>

                      {/* Status Badge */}
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200">
                          ✓ Completed
                        </span>
                      )}
                      {isInProgress && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-900 text-sky-800 dark:text-sky-200 animate-pulse">
                          ● Active Session
                        </span>
                      )}
                      {isSkipped && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                          ↪ Re-balanced for Tomorrow
                        </span>
                      )}
                    </div>

                    {/* Topic Title */}
                    <h3 className={`text-lg sm:text-xl font-extrabold tracking-tight mt-1 ${isCompleted ? 'line-through text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                      {block.topic}
                    </h3>

                    {/* Notes */}
                    {block.notes && (
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800 flex items-start gap-2">
                        <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                        <span>{block.notes}</span>
                      </p>
                    )}
                  </div>

                  {/* Right Action Buttons (Large, rounded, crisp hover/active animations) */}
                  <div className="flex flex-wrap items-center gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
                    
                    {/* Start Timer Button (Opens Section C Focus Mode) */}
                    {!isCompleted && !isSkipped && (
                      <button
                        onClick={() => onStartTimer(block)}
                        className="flex-1 sm:flex-initial px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center space-x-2 group/btn"
                      >
                        <Play className="w-4 h-4 fill-white transition-transform group-hover/btn:scale-110" />
                        <span>Start Timer</span>
                      </button>
                    )}

                    {/* Complete Button */}
                    {!isCompleted ? (
                      <button
                        onClick={() => onCompleteBlock(block.id)}
                        className="px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center space-x-2 shadow-md"
                        title="Mark as Completed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Complete</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => onResetBlock(block.id)}
                        className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs transition-colors flex items-center space-x-1.5"
                        title="Undo completion"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Undo</span>
                      </button>
                    )}

                    {/* Skip Button (Triggers smart rebalancing logic) */}
                    {!isCompleted && !isSkipped && (
                      <button
                        onClick={() => onSkipBlock(block)}
                        className="px-5 py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 text-slate-600 dark:text-slate-300 hover:text-amber-700 dark:hover:text-amber-300 font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center space-x-1.5"
                        title="Skip & Auto Re-balance"
                      >
                        <SkipForward className="w-4 h-4" />
                        <span>Skip</span>
                      </button>
                    )}

                    {isSkipped && (
                      <button
                        onClick={() => onResetBlock(block.id)}
                        className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold text-xs transition-colors flex items-center space-x-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Restore</span>
                      </button>
                    )}

                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Burnout Prevention Affirmation Card */}
      <div className="mt-10 p-6 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/30 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="p-3 rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
            <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base">
              Smart Scheduler Guarantee
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tasks you don't get to today will never turn red or create backlogs. They gently glide into tomorrow's queue.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
