import { OnboardingData, StudyBlock, DayProgress, BurnoutMetric } from '../types';

export const initialOnboardingData: OnboardingData = {
  prepType: 'Coding Bootcamp',
  subjects: ['Frontend Web Dev', 'Python OOP', 'Data Structures & Algo', 'System Design Basics'],
  constraints: ['In Class: Mon/Wed/Fri 2pm-5pm', 'Sports Practice: Tue/Thu mornings'],
  intensity: 'Balanced',
  goalHours: 3.5,
  completed: true,
};

export const initialTodayBlocks: StudyBlock[] = [
  {
    id: 'block-1',
    timeString: '9:00 AM - 10:30 AM',
    startTime: '09:00',
    endTime: '10:30',
    subject: 'Python OOP',
    topic: 'Inheritance, Polymorphism & Dunder Methods Practice',
    durationMinutes: 90,
    status: 'completed',
    priority: 'high',
    notes: 'Reviewed super() initialization and Method Resolution Order (MRO).'
  },
  {
    id: 'block-2',
    timeString: '11:00 AM - 12:15 PM',
    startTime: '11:00',
    endTime: '12:15',
    subject: 'Frontend Web Dev',
    topic: 'React Custom Hooks & LocalStorage Syncing',
    durationMinutes: 75,
    status: 'in_progress',
    priority: 'high',
    notes: 'Working on useDebounce and state persistence.'
  },
  {
    id: 'block-3',
    timeString: '1:30 PM - 2:45 PM',
    startTime: '13:30',
    endTime: '14:45',
    subject: 'Data Structures & Algo',
    topic: 'Two Pointer Technique & Sliding Window Problems',
    durationMinutes: 75,
    status: 'scheduled',
    priority: 'medium',
    notes: 'Solve 3 LeetCode medium problems on arrays.'
  },
  {
    id: 'block-4',
    timeString: '3:15 PM - 4:15 PM',
    startTime: '15:15',
    endTime: '16:15',
    subject: 'System Design Basics',
    topic: 'Client-Server Architecture & REST API Caching',
    durationMinutes: 60,
    status: 'scheduled',
    priority: 'low',
    notes: 'Read chapter 4 of Designing Data-Intensive Applications.'
  }
];

export const generateWeekSchedule = (): DayProgress[] => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1; // 0 is Mon, 6 is Sun
  
  return days.map((dayName, idx) => {
    let percentage = 0;
    let total = 4;
    let completed = 0;

    if (idx < todayIndex) {
      // Past days in week
      percentage = idx % 2 === 0 ? 100 : 75;
      completed = idx % 2 === 0 ? 4 : 3;
    } else if (idx === todayIndex) {
      // Today
      percentage = 25; // 1 out of 4 done initially
      completed = 1;
    } else {
      // Future days
      percentage = 0;
      completed = 0;
    }

    return {
      date: `2026-06-${22 + idx}`,
      dayName,
      fullDateString: `${dayName}, Jun ${22 + idx}`,
      isToday: idx === todayIndex,
      totalBlocks: total,
      completedBlocks: completed,
      percentage
    };
  });
};

export const initialBurnoutMetric: BurnoutMetric = {
  score: 86,
  status: 'Optimal Balance',
  message: 'Your workload pacing is healthy with adequate break intervals.',
  recommendation: 'Remember to take a 10-minute walk after your 1:30 PM algorithm block!'
};

export const subjectColorMap: Record<string, { bg: string; text: string; border: string; badgeBg: string }> = {
  'Python OOP': { bg: 'bg-emerald-500/10 dark:bg-emerald-500/15', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-500/30 dark:border-emerald-500/40', badgeBg: 'bg-emerald-500 text-white' },
  'Frontend Web Dev': { bg: 'bg-sky-500/10 dark:bg-sky-500/15', text: 'text-sky-700 dark:text-sky-300', border: 'border-sky-500/30 dark:border-sky-500/40', badgeBg: 'bg-sky-500 text-white' },
  'Data Structures & Algo': { bg: 'bg-amber-500/10 dark:bg-amber-500/15', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-500/30 dark:border-amber-500/40', badgeBg: 'bg-amber-500 text-white' },
  'System Design Basics': { bg: 'bg-purple-500/10 dark:bg-purple-500/15', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-500/30 dark:border-purple-500/40', badgeBg: 'bg-purple-500 text-white' },
  'default': { bg: 'bg-slate-500/10 dark:bg-slate-500/15', text: 'text-slate-700 dark:text-slate-300', border: 'border-slate-500/30 dark:border-slate-500/40', badgeBg: 'bg-slate-600 text-white' }
};
