export interface QuranSurah {
  name: string;
  scope: string;
}

export interface TajweedTopic {
  title: string;
  summary: string;
}

export interface QuizOption {
  value: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctValue: string;
}

export interface QuizBlock {
  id: string;
  title: string;
  type: 'mcq' | 'tf';
  questions: QuizQuestion[];
}

export interface EssayQuestion {
  id: string;
  prompt: string;
}

export interface LessonData {
  id: string;
  lessonNumber: string;
  title: string;
  keyPoints: string[];
  quizzes: QuizBlock[];
}

export interface UnitData {
  id: string;
  numberLabel: string;
  title: string;
  lessons: LessonData[];
}

export interface BranchExamData {
  id: string;
  title: string;
  mcq: QuizBlock;
  tf: QuizBlock;
  essays: EssayQuestion[];
}

export interface BranchData {
  id: 'tawheed' | 'hadith' | 'fiqh';
  title: string;
  subtitle: string;
  units: UnitData[];
  exam: BranchExamData;
}

export const TF_OPTIONS: QuizOption[] = [
  {value: 'true', label: 'صح (✓)'},
  {value: 'false', label: 'خطأ (✗)'},
];
