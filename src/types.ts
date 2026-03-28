export interface CareerOption {
  label: string;
  subOptions?: CareerOption[];
  description?: string;
  salary?: string;
  rating?: number;
  scope?: string;
  definition?: string;
  domains?: string[];
  colleges?: string[];
  currentAffairs?: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard' | 'Challenging';
  options: {
    text: string;
    score: number; // 0 to 1 scale of compatibility
    category?: string; // For mapping to career paths
  }[];
}

export type AcademicLevel = '10th' | '12th' | 'pg';
export type Stream = 'science' | 'commerce' | 'arts' | 'polytechnic';

export type Slide = 'landing' | 'main' | 'academics' | 'interests' | 'quiz-select' | 'quiz-active' | 'quiz-result' | 'discovery-quiz' | 'discovery-result' | 'timetable' | 'roadmaps' | 'mock-tests';

export interface TimetableEntry {
  id: string;
  type: 'college' | 'school' | 'tuition' | 'study';
  startTime: string;
  endTime: string;
  label: string;
}

export interface RoadmapStep {
  title: string;
  description: string;
  duration?: string;
}

export interface Roadmap {
  id: string;
  course: string;
  steps: RoadmapStep[];
}

export interface MockTest {
  id: string;
  topic: string;
  subject: string;
  questions: QuizQuestion[];
}
