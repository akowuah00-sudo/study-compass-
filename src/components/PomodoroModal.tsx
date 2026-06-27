import React, { useState, useEffect } from 'react';
import { StudyBlock } from '../types';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  X, 
  CheckCircle2, 
  Flame, 
  Volume2, 
  VolumeX, 
  Sparkles,
  Coffee,
  Brain
} from 'lucide-react';

interface PomodoroModalProps {
  block: StudyBlock | null;
  onClose: () => void;
  onComplete: (blockId: string) => void;
}

export const PomodoroModal: React.FC<PomodoroModalProps> = ({ block, onClose, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60); // 25 minutes
  const [isActive, setIsActive] = useState<boolean>(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Reset timer when block changes or modal opens
  useEffect(() => {
    if (block) {
      setTimeLeft(25 * 60);
      setIsActive(false);
      setMode('focus');
    }
  }, [block]);

  // Timer interval countdown
  useEffect(() => {
    let interval: any = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      if (mode === 'focus') {
        setMode('break');
        setTimeLeft(5 * 60); // 5 minute break
      } else {
        setMode('focus');
        setTimeLeft(25 * 60);
      }
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode]);

  if (!block) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalTime = mode === 'focus' ? 25 * 60 : 5 * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
        
        {/* Top Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-emerald-500/10 blur-xl pointer-events-none" />
          
          <div className="flex items-center space-x-3 relative z-10">
            <div className={`p-2.5 rounded-xl ${mode === 'focus' ? 'bg-emerald-500 text-slate-950' : 'bg-teal-400 text-slate-950'}`}>
              {mode === 'focus' ? <Brain className="w-5 h-5 animate-pulse" /> : <Coffee className="w-5 h-5 animate-bounce" />}
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Section C: Focus Mode
              </span>
              <h3 className="font-extrabold text-lg text-white">
                {mode === 'focus' ? '25-Minute Deep Study' : '5-Minute Cognitive Recharge'}
              </h3>
            </div>
          </div>

          <div className="flex items-center space-x-2 relative z-10">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
              title={soundEnabled ? 'Mute soft ticking' : 'Enable sound'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body & Topic Details */}
        <div className="p-6 sm:p-8 flex-1 flex flex-col items-center text-center">
          
          {/* Active Block Info */}
          <div className="w-full mb-8 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-left">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-1">
              <span>{block.subject}</span>
              <span>{block.timeString}</span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg line-clamp-2">
              {block.topic}
            </h4>
          </div>

          {/* Pomodoro Timer Circular Dial */}
          <div className="relative my-4 flex items-center justify-center">
            {/* Soft ticking visual rings */}
            {isActive && (
              <div className="absolute inset-0 rounded-full border-2 border-emerald-500/30 animate-ping pointer-events-none" style={{ animationDuration: '2s' }} />
            )}
            
            <svg className="w-64 h-64 sm:w-72 sm:h-72 transform -rotate-90">
              <circle
                cx="144"
                cy="144"
                r="120"
                stroke="currentColor"
                strokeWidth="10"
                className="text-slate-100 dark:text-slate-800"
                fill="transparent"
              />
              <circle
                cx="144"
                cy="144"
                r="120"
                stroke="currentColor"
                strokeWidth="10"
                strokeDasharray={2 * Math.PI * 120}
                strokeDashoffset={2 * Math.PI * 120 - (2 * Math.PI * 120 * progress) / 100}
                strokeLinecap="round"
                className={`transition-all duration-1000 ease-linear ${mode === 'focus' ? 'text-emerald-500' : 'text-teal-400'}`}
                fill="transparent"
              />
            </svg>

            {/* Centered Digital Display */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="font-mono text-5xl sm:text-6xl font-black tracking-tight text-slate-900 dark:text-white">
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-2 flex items-center gap-1">
                {isActive ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Ticking Active</span>
                  </>
                ) : (
                  <span>Paused</span>
                )}
              </span>
            </div>
          </div>

          {/* Mode Switch Pills */}
          <div className="flex space-x-2 my-4 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl">
            <button
              onClick={() => { setMode('focus'); setTimeLeft(25 * 60); setIsActive(false); }}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${mode === 'focus' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
            >
              Focus (25m)
            </button>
            <button
              onClick={() => { setMode('break'); setTimeLeft(5 * 60); setIsActive(false); }}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${mode === 'break' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'}`}
            >
              Break (5m)
            </button>
          </div>

          {/* Action Control Buttons (Large, rounded, crisp hover/active animations) */}
          <div className="flex items-center justify-center space-x-4 w-full mt-6">
            <button
              onClick={() => setIsActive(!isActive)}
              className={`flex-1 max-w-xs px-8 py-4 rounded-2xl font-black text-base shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center space-x-2 ${
                isActive
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/25'
                  : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-emerald-600/30'
              }`}
            >
              {isActive ? (
                <>
                  <Pause className="w-5 h-5 fill-current" />
                  <span>Pause Session</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>Start Focus</span>
                </>
              )}
            </button>

            <button
              onClick={() => { setIsActive(false); setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60); }}
              className="p-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Direct Complete Button inside Modal */}
          <div className="w-full pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => onComplete(block.id)}
              className="w-full py-3.5 rounded-2xl border-2 border-emerald-500/30 hover:border-emerald-500 bg-emerald-50/50 hover:bg-emerald-50 dark:bg-emerald-950/30 dark:hover:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200 font-bold text-sm transition-all flex items-center justify-center space-x-2 group"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 transition-transform group-hover:scale-110" />
              <span>Mark Topic Done & Close</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
