import React, { useState } from 'react';
import { OnboardingData, PreparationType, IntensityLevel } from '../types';
import { 
  GraduationCap, 
  BookOpen, 
  Code2, 
  Sparkles, 
  Check, 
  Plus, 
  X, 
  Clock, 
  Calendar, 
  Flame, 
  ArrowRight, 
  ArrowLeft,
  Zap,
  ShieldCheck,
  CheckSquare,
  Square
} from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
  initialData?: OnboardingData;
  onCancel?: () => void;
}

const PREP_OPTIONS: { id: PreparationType; label: string; icon: React.ReactNode; desc: string }[] = [
  { id: 'University Exams', label: 'University Exams', icon: <GraduationCap className="w-6 h-6" />, desc: 'Midterms, Finals, Lab reports & Thesis prep' },
  { id: 'Standardized Tests/SAT', label: 'Standardized Tests/SAT', icon: <BookOpen className="w-6 h-6" />, desc: 'SAT, GRE, MCAT, LSAT, or IELTS' },
  { id: 'Coding Bootcamp', label: 'Coding Bootcamp', icon: <Code2 className="w-6 h-6" />, desc: 'Full-Stack mastery, Algo drills & Portfolio building' },
  { id: 'Custom', label: 'Custom Goal', icon: <Sparkles className="w-6 h-6" />, desc: 'Self-paced learning, certifications & side projects' },
];

const DEFAULT_SUBJECTS = [
  'Frontend Web Dev',
  'Python OOP',
  'Civil Engineering',
  'Mathematics',
  'Data Structures & Algo',
  'Organic Chemistry',
  'Macroeconomics',
  'Constitutional Law'
];

const DEFAULT_CONSTRAINTS = [
  'In Class: Tue/Wed/Thu 4pm-7pm',
  'Sports Practice: Fri/Sat mornings',
  'Part-time Work: Mon/Wed 9am-1pm',
  'Club Meetings: Thu 6pm-8pm',
  'Commute / Transit: Daily 8am & 5pm'
];

const INTENSITY_OPTIONS: { id: IntensityLevel; label: string; hours: string; numHours: number; desc: string; icon: React.ReactNode; badge: string }[] = [
  { id: 'Casual', label: 'Casual Pacing', hours: '1 - 2 hours/day', numHours: 1.5, desc: 'Gentle steady progress with zero stress. Great for maintaining habits.', icon: <Clock className="w-5 h-5 text-sky-500" />, badge: 'Low Burnout Risk' },
  { id: 'Balanced', label: 'Balanced Rhythm', hours: '3 - 4 hours/day', numHours: 3.5, desc: 'The sweet spot for deep cognitive retention and adequate rest.', icon: <Zap className="w-5 h-5 text-emerald-500" />, badge: 'Recommended' },
  { id: 'Intensive', label: 'Intensive Sprint', hours: '5+ hours/day', numHours: 6.0, desc: 'High-focus preparation for upcoming deadlines with strict Pomodoro breaks.', icon: <Flame className="w-5 h-5 text-amber-500" />, badge: 'Requires Breaks' },
];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete, initialData, onCancel }) => {
  const [step, setStep] = useState<number>(1);
  const [prepType, setPrepType] = useState<PreparationType>(initialData?.prepType || 'Coding Bootcamp');
  const [customPrep, setCustomPrep] = useState<string>(initialData?.customPrep || '');
  
  const [subjects, setSubjects] = useState<string[]>(initialData?.subjects || ['Frontend Web Dev', 'Python OOP']);
  const [newSubject, setNewSubject] = useState<string>('');

  const [constraints, setConstraints] = useState<string[]>(initialData?.constraints || ['In Class: Tue/Wed/Thu 4pm-7pm']);
  const [newConstraint, setNewConstraint] = useState<string>('');

  const [intensity, setIntensity] = useState<IntensityLevel>(initialData?.intensity || 'Balanced');

  const toggleSubject = (sub: string) => {
    if (subjects.includes(sub)) {
      if (subjects.length > 1) {
        setSubjects(subjects.filter(s => s !== sub));
      }
    } else {
      setSubjects([...subjects, sub]);
    }
  };

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSubject.trim() && !subjects.includes(newSubject.trim())) {
      setSubjects([...subjects, newSubject.trim()]);
      setNewSubject('');
    }
  };

  const toggleConstraint = (c: string) => {
    if (constraints.includes(c)) {
      setConstraints(constraints.filter(item => item !== c));
    } else {
      setConstraints([...constraints, c]);
    }
  };

  const handleAddConstraint = (e: React.FormEvent) => {
    e.preventDefault();
    if (newConstraint.trim() && !constraints.includes(newConstraint.trim())) {
      setConstraints([...constraints, newConstraint.trim()]);
      setNewConstraint('');
    }
  };

  const handleFinalSubmit = () => {
    const selectedIntensity = INTENSITY_OPTIONS.find(i => i.id === intensity) || INTENSITY_OPTIONS[1];
    onComplete({
      prepType,
      customPrep: prepType === 'Custom' ? customPrep : undefined,
      subjects,
      constraints,
      intensity,
      goalHours: selectedIntensity.numHours,
      completed: true
    });
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gradient-to-br from-slate-50 via-emerald-50/20 to-teal-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950/30 transition-colors duration-500">
      <div className="max-w-2xl w-full bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 p-6 sm:p-10 relative overflow-hidden">
        
        {/* Top Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-slate-100 dark:bg-slate-800">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500 ease-out"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Step Header */}
        <div className="flex items-center justify-between mt-2 mb-8">
          <div className="flex items-center space-x-2">
            <span className="text-xs uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
              Step {step} of 4
            </span>
            <span className="text-xs font-semibold text-slate-400">Schedule Generator</span>
          </div>
          {onCancel && (
            <button 
              onClick={onCancel}
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors underline"
            >
              Cancel & Exit
            </button>
          )}
        </div>

        {/* Step 1: Preparation Type */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                What are you preparing for?
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
                StudyCompass calibrates cognitive load and spacing intervals based on your exam format.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {PREP_OPTIONS.map((opt) => {
                const selected = prepType === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setPrepType(opt.id)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between ${
                      selected 
                        ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 shadow-lg shadow-emerald-500/10' 
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-start justify-between w-full">
                      <div className={`p-3 rounded-xl ${selected ? 'bg-emerald-500 text-white' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-sm'}`}>
                        {opt.icon}
                      </div>
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${selected ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                        {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <div className="mt-4">
                      <h3 className="font-bold text-slate-900 dark:text-white text-base">{opt.label}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{opt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {prepType === 'Custom' && (
              <div className="pt-2 animate-fade-in">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Describe your target achievement:
                </label>
                <input
                  type="text"
                  placeholder="e.g. AWS Solutions Architect Exam, Master's Thesis"
                  value={customPrep}
                  onChange={(e) => setCustomPrep(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>
            )}
          </div>
        )}

        {/* Step 2: Active Subjects */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Select your active subjects/topics
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
                Pick from our popular tags or type your custom course titles below.
              </p>
            </div>

            {/* Selected Pills */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 min-h-[5rem]">
              <div className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
                Active Study Focus ({subjects.length} selected)
              </div>
              <div className="flex flex-wrap gap-2">
                {subjects.map((sub) => (
                  <span 
                    key={sub}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold shadow-sm group"
                  >
                    <span>{sub}</span>
                    {subjects.length > 1 && (
                      <button
                        onClick={() => toggleSubject(sub)}
                        className="ml-2 hover:bg-emerald-700 p-0.5 rounded-full"
                        title="Remove"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Popular Defaults */}
            <div>
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300 mb-3 uppercase tracking-wider">
                Quick Recommendations
              </div>
              <div className="flex flex-wrap gap-2">
                {DEFAULT_SUBJECTS.map((tag) => {
                  const active = subjects.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleSubject(tag)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                        active
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      {active ? '✓ ' : '+ '}{tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add Custom Subject */}
            <form onSubmit={handleAddSubject} className="flex gap-2">
              <input
                type="text"
                placeholder="Add custom topic (e.g. Quantum Computing)"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-700 text-white font-semibold text-sm hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors flex items-center gap-1 shrink-0"
              >
                <Plus className="w-4 h-4" /> Add
              </button>
            </form>
          </div>
        )}

        {/* Step 3: Fixed Constraints */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Input your fixed constraints
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
                Check off blocks of time you are BUSY. StudyCompass automatically avoids scheduling around these windows.
              </p>
            </div>

            <div className="space-y-3">
              {DEFAULT_CONSTRAINTS.map((cons) => {
                const checked = constraints.includes(cons);
                return (
                  <div
                    key={cons}
                    onClick={() => toggleConstraint(cons)}
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                      checked
                        ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/30 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="text-emerald-600 dark:text-emerald-400">
                        {checked ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5 text-slate-400" />}
                      </div>
                      <span className={`text-sm font-medium ${checked ? 'text-slate-900 dark:text-white font-semibold' : 'text-slate-600 dark:text-slate-400'}`}>
                        {cons}
                      </span>
                    </div>
                    <Calendar className="w-4 h-4 text-slate-400" />
                  </div>
                );
              })}

              {/* Custom Constraints List */}
              {constraints.filter(c => !DEFAULT_CONSTRAINTS.includes(c)).map((customC) => (
                <div
                  key={customC}
                  className="flex items-center justify-between p-4 rounded-2xl border border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30"
                >
                  <div className="flex items-center space-x-3.5">
                    <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400 cursor-pointer" onClick={() => toggleConstraint(customC)} />
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">{customC}</span>
                  </div>
                  <button onClick={() => toggleConstraint(customC)} className="text-slate-400 hover:text-rose-500">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add Custom Busy Block */}
            <form onSubmit={handleAddConstraint} className="flex gap-2 pt-2">
              <input
                type="text"
                placeholder="e.g. Lab Assistant: Mon/Wed 10am-12pm"
                value={newConstraint}
                onChange={(e) => setNewConstraint(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-700 text-white font-semibold text-sm hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors flex items-center gap-1 shrink-0"
              >
                <Plus className="w-4 h-4" /> Add Busy Time
              </button>
            </form>
          </div>
        )}

        {/* Step 4: Daily Study Goal */}
        {step === 4 && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Select your Daily Study Goal
              </h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
                Our burnout prevention engine adapts daily task volume to your selected pacing.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {INTENSITY_OPTIONS.map((opt) => {
                const isSelected = intensity === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setIntensity(opt.id)}
                    className={`p-6 rounded-3xl border-2 cursor-pointer transition-all duration-300 relative ${
                      isSelected
                        ? 'border-emerald-500 bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent dark:from-emerald-950/60 shadow-xl shadow-emerald-500/10 scale-[1.02]'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 bg-slate-50/50 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-3.5 rounded-2xl ${isSelected ? 'bg-emerald-600 text-white shadow-md' : 'bg-white dark:bg-slate-800 shadow-sm'}`}>
                          {opt.icon}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">{opt.label}</h3>
                            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-100 dark:bg-emerald-900/80 text-emerald-800 dark:text-emerald-300">
                              {opt.hours}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{opt.desc}</p>
                        </div>
                      </div>

                      <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Anti-Burnout Pledge Box */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                <strong>Burnout Safeguard:</strong> StudyCompass will never penalize skipped sessions. Unfinished tasks are automatically distributed across lighter future study blocks.
              </p>
            </div>
          </div>
        )}

        {/* Bottom Actions Footer */}
        <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-100 dark:border-slate-800">
          <div>
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-5 py-3 rounded-2xl font-bold text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center space-x-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : <div />}
          </div>

          <div>
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-base shadow-lg shadow-emerald-600/30 transition-all hover:scale-105 active:scale-95 flex items-center space-x-2"
              >
                <span>Continue</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 text-white font-extrabold text-base shadow-xl shadow-emerald-500/30 transition-all hover:scale-105 active:scale-95 flex items-center space-x-2 animate-pulse"
              >
                <Sparkles className="w-5 h-5" />
                <span>Generate Smart Schedule</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
