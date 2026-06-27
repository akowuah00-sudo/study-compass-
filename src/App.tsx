import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  OnboardingData, 
  StudyBlock, 
  DayProgress, 
  ToastMessage, 
  BurnoutMetric 
} from './types';
import { 
  initialOnboardingData, 
  initialTodayBlocks, 
  generateWeekSchedule, 
  initialBurnoutMetric 
} from './data/mockData';

import { Navbar } from './components/Navbar';
import { OnboardingFlow } from './components/OnboardingFlow';
import { BurnoutBanner } from './components/BurnoutBanner';
import { WeekAtAGlance } from './components/WeekAtAGlance';
import { TodayTimeline } from './components/TodayTimeline';
import { PomodoroModal } from './components/PomodoroModal';
import { AnalyticsModal } from './components/AnalyticsModal';
import { ToastContainer } from './components/ToastContainer';

export default function App() {
  // Theme State (default dark mode = false or true depending on user preference, let's default to false/light or check class)
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Core App State
  const [onboarding, setOnboarding] = useState<OnboardingData>(initialOnboardingData);
  const [todayBlocks, setTodayBlocks] = useState<StudyBlock[]>(initialTodayBlocks);
  const [weekDays, setWeekDays] = useState<DayProgress[]>(generateWeekSchedule());
  const [streak, setStreak] = useState<number>(7);
  const [burnoutMetric, setBurnoutMetric] = useState<BurnoutMetric>(initialBurnoutMetric);

  // Modals & Active Session State
  const [activePomodoroBlock, setActivePomodoroBlock] = useState<StudyBlock | null>(null);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState<boolean>(false);

  // Notifications State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { ...toast, id }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync dark mode class on HTML document root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Recalculate Week's Today Progress Ring when todayBlocks change
  useEffect(() => {
    const total = todayBlocks.length;
    const completed = todayBlocks.filter((b) => b.status === 'completed').length;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

    setWeekDays((prevDays) =>
      prevDays.map((day) =>
        day.isToday
          ? {
              ...day,
              totalBlocks: total,
              completedBlocks: completed,
              percentage: pct,
            }
          : day
      )
    );

    // If 100% done today and total > 0, celebrate!
    if (pct === 100 && total > 0) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
      setStreak((prev) => prev + 1);
      setBurnoutMetric({
        score: 95,
        status: 'Optimal Balance',
        message: 'Masterful execution! You achieved 100% of your daily goal.',
        recommendation: 'Rest up and enjoy the rest of your evening guilt-free.',
      });
    }
  }, [todayBlocks]);

  // Handlers for Timeline Actions
  const handleStartTimer = (block: StudyBlock) => {
    setActivePomodoroBlock(block);
    // Mark as in progress if it was scheduled
    if (block.status === 'scheduled') {
      setTodayBlocks((prev) =>
        prev.map((b) => (b.id === block.id ? { ...b, status: 'in_progress' } : b))
      );
    }
  };

  const handleCompleteBlock = (id: string) => {
    setTodayBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'completed' } : b))
    );
    addToast({
      type: 'success',
      title: 'Topic Mastered!',
      message: 'Great focus session. Your daily progress ring has been updated.',
    });
  };

  const handleSkipBlock = (block: StudyBlock) => {
    setTodayBlocks((prev) =>
      prev.map((b) => (b.id === block.id ? { ...b, status: 'skipped' } : b))
    );
    // Trigger exact required prompt notification:
    addToast({
      type: 'rebalance',
      title: 'Smart Re-balancing Triggered',
      message: 'No worries! StudyCompass has automatically re-balanced your schedule. This topic will be prioritized tomorrow.',
    });

    setBurnoutMetric((prev) => ({
      ...prev,
      score: Math.min(100, prev.score + 4),
      message: 'Workload intelligently reduced for healthy cognitive recovery.',
    }));
  };

  const handleResetBlock = (id: string) => {
    setTodayBlocks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'scheduled' } : b))
    );
  };

  const handleOnboardingComplete = (newData: OnboardingData) => {
    setOnboarding(newData);
    addToast({
      type: 'success',
      title: 'Schedule Generated!',
      message: `Calibrated for ${newData.prepType} at ${newData.intensity} intensity.`,
    });
  };

  const handleResetDemo = () => {
    setTodayBlocks(initialTodayBlocks);
    setWeekDays(generateWeekSchedule());
    setOnboarding(initialOnboardingData);
    setStreak(7);
    setBurnoutMetric(initialBurnoutMetric);
    addToast({
      type: 'info',
      title: 'Demo Reloaded',
      message: 'All realistic dashboard data restored.',
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-emerald-500 selection:text-white transition-colors duration-300 font-sans">
      
      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Navigation Header */}
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
        streak={streak}
        onResetDemo={handleResetDemo}
        onOpenAnalytics={() => setIsAnalyticsOpen(true)}
        onOpenOnboarding={() => setOnboarding({ ...onboarding, completed: false })}
        intensity={onboarding.intensity}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Conditional Rendering between Onboarding (Schedule Generator) and Dashboard */}
        {!onboarding.completed ? (
          <OnboardingFlow
            initialData={onboarding}
            onComplete={handleOnboardingComplete}
            onCancel={() => setOnboarding({ ...onboarding, completed: true })}
          />
        ) : (
          <div className="animate-fade-in space-y-2">
            
            {/* Top Burnout Prevention Banner */}
            <BurnoutBanner
              metric={burnoutMetric}
              streak={streak}
              intensity={onboarding.intensity}
              onOpenAnalytics={() => setIsAnalyticsOpen(true)}
            />

            {/* Section B: Week-at-a-Glance Strip */}
            <WeekAtAGlance weekDays={weekDays} />

            {/* Section A: Today View Timeline Checklist */}
            <TodayTimeline
              blocks={todayBlocks}
              onStartTimer={handleStartTimer}
              onCompleteBlock={handleCompleteBlock}
              onSkipBlock={handleSkipBlock}
              onResetBlock={handleResetBlock}
            />

          </div>
        )}

      </main>

      {/* Section C: Focus Mode / Pomodoro Modal */}
      <PomodoroModal
        block={activePomodoroBlock}
        onClose={() => setActivePomodoroBlock(null)}
        onComplete={(id) => {
          handleCompleteBlock(id);
          setActivePomodoroBlock(null);
        }}
      />

      {/* AI Wellness Analytics Modal */}
      <AnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        metric={burnoutMetric}
        onboarding={onboarding}
        weekDays={weekDays}
      />

    </div>
  );
}
