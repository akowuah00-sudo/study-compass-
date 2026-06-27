export type PreparationType = 
  | 'University Exams' 
  | 'Standardized Tests/SAT' 
  | 'Coding Bootcamp' 
  | 'Custom';

export type IntensityLevel = 'Casual' | 'Balanced' | 'Intensive';

export interface OnboardingData {
  prepType: PreparationType;
  customPrep?: string;
  subjects: string[];
  constraints: string[];
  intensity: IntensityLevel;
  goalHours: number; // e.g. 2 for Casual, 3.5 for Balanced, 6 for Intensive
  completed: boolean;
}

export type BlockStatus = 'scheduled' | 'in_progress' | 'completed' | 'skipped';

export interface StudyBlock {
  id: string;
  timeString: string; // e.g. "9:00 AM - 10:30 AM"
  startTime: string; // "09:00"
  endTime: string; // "10:30"
  subject: string;
  topic: string;
  durationMinutes: number;
  status: BlockStatus;
  priority: 'high' | 'medium' | 'low';
  notes?: string;
}

export interface DayProgress {
  date: string; // "YYYY-MM-DD"
  dayName: string; // "Mon", "Tue", etc.
  fullDateString: string; // "Monday, Oct 14"
  isToday: boolean;
  totalBlocks: number;
  completedBlocks: number;
  percentage: number;
}

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'rebalance';
  title: string;
  message: string;
}

export interface BurnoutMetric {
  score: number; // 0 to 100 (100 is excellent balance, <40 is high burnout risk)
  status: 'Optimal Balance' | 'Moderate Strain' | 'High Burnout Risk';
  message: string;
  recommendation: string;
}
