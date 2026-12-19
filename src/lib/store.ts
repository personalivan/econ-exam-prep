// Прогресс пользователя — в localStorage
import { QUESTIONS } from '../data/questions';
import type { QGroup } from '../types';

export interface AnswerRecord {
  correct: boolean;
  at: number; // timestamp
  chosen: number;
}

export interface ExamResult {
  at: number;
  earned: number;
  max: number;
  percent: number;
  byGroup: Record<QGroup, { earned: number; max: number; correct: number; total: number }>;
}

export interface Store {
  answers: Record<string, AnswerRecord>; // по questionId — последняя попытка
  exams: ExamResult[];
  studied: Record<number, boolean>; // отмеченные как изученные темы
}

const KEY = 'econ-exam-prep-v1';

const empty: Store = { answers: {}, exams: [], studied: {} };

export function loadStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...empty };
    return { ...empty, ...JSON.parse(raw) } as Store;
  } catch {
    return { ...empty };
  }
}

let store: Store | null = null;

export function getStore(): Store {
  if (!store) store = loadStore();
  return store;
}

function save() {
  if (store) localStorage.setItem(KEY, JSON.stringify(store));
}

export function recordAnswer(questionId: string, chosen: number, correct: boolean) {
  const s = getStore();
  s.answers[questionId] = { correct, at: Date.now(), chosen };
  save();
}

export function toggleStudied(topicId: number) {
  const s = getStore();
  s.studied[topicId] = !s.studied[topicId];
  save();
}

export function addExamResult(r: ExamResult) {
  const s = getStore();
  s.exams.unshift(r);
  save();
}

export function resetProgress() {
  store = { ...empty, answers: {}, exams: [], studied: {} };
  save();
}

/** Статистика по теме: отвечено/верно */
export function topicStats(topicId: number): { answered: number; correct: number; total: number } {
  const s = getStore();
  const qs = QUESTIONS.filter((q) => q.topic === topicId);
  let answered = 0;
  let correct = 0;
  for (const q of qs) {
    const r = s.answers[q.id];
    if (r) {
      answered++;
      if (r.correct) correct++;
    }
  }
  return { answered, correct, total: qs.length };
}

/** ID вопросов, отвеченных неверно хотя бы раз (и ещё не «закрытых» верным повтором) */
export function wrongQuestionIds(): string[] {
  const s = getStore();
  return Object.entries(s.answers)
    .filter(([, r]) => !r.correct)
    .map(([id]) => id);
}
