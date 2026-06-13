export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  created_at: string;
  avatar?: string;
}

export type Difficulty = 'Oson' | 'O\'rta' | 'Qiyin';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  objectives: string[];
  key_terms: { term: string; definition: string }[];
  difficulty: Difficulty;
  duration: number;
  category: string;
  status: 'draft' | 'published';
  created_by: string;
  created_at: string;
  updated_at: string;
  order: number;
}

export interface Question {
  id: string;
  quiz_id: string;
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
  points: number;
}

export interface Quiz {
  id: string;
  category: string;
  title: string;
  description: string;
  created_at: string;
  questions?: Question[];
}

export interface Task {
  id: string;
  lesson_id: string;
  title: string;
  type: 'multiple_choice' | 'matching' | 'fill_blank' | 'ordering' | 'true_false';
  question: string;
  options: string[];
  correct_answer: string | string[];
  explanation: string;
}

export interface Progress {
  id: string;
  user_id: string;
  lesson_id: string;
  status: 'not_started' | 'in_progress' | 'completed';
  score: number;
  completed_at?: string;
}

export interface TestResult {
  id: string;
  user_id: string;
  quiz_id: string;
  score: number;
  percentage: number;
  answers: Record<string, string>;
  created_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
}
