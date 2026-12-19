import { QUESTIONS } from '../data/questions';
import { TOPICS } from '../data/topics';
import type { QGroup, Question, Section } from '../types';

export function topicById(id: number) {
  return TOPICS.find((t) => t.id === id);
}

export function questionsByTopic(topicId: number): Question[] {
  return QUESTIONS.filter((q) => q.topic === topicId);
}

export function pickQuestions(opts: {
  section?: Section | 'all';
  topic?: number | 'all';
  group?: QGroup | 'all';
  count?: number;
  onlyIds?: string[];
}): Question[] {
  let pool = QUESTIONS.slice();
  if (opts.onlyIds) {
    const set = new Set(opts.onlyIds);
    pool = pool.filter((q) => set.has(q.id));
  }
  if (opts.topic && opts.topic !== 'all') pool = pool.filter((q) => q.topic === opts.topic);
  else if (opts.section && opts.section !== 'all') {
    const ids = new Set(TOPICS.filter((t) => t.section === opts.section).map((t) => t.id));
    pool = pool.filter((q) => ids.has(q.topic));
  }
  if (opts.group && opts.group !== 'all') pool = pool.filter((q) => q.group === opts.group);
  // перемешивание (Фишер–Йетс)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return opts.count ? pool.slice(0, opts.count) : pool;
}

/** Собрать вариант экзамена: 17×A + 6×B + 6×V, перемешанных в порядке группы */
export function buildExam(): Question[] {
  const pick = (group: QGroup, count: number) => pickQuestions({ group, count });
  return [...pick('A', 17), ...pick('B', 6), ...pick('V', 6)];
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function shuffleOptions(q: Question): { options: string[]; correct: number; mapping: number[] } {
  const idx = shuffle(q.options.map((_, i) => i));
  return {
    options: idx.map((i) => q.options[i]),
    correct: idx.indexOf(q.correct),
    mapping: idx, // mapping[позиция на экране] = исходный индекс варианта
  };
}

export const GROUP_POINTS: Record<QGroup, number> = { A: 2, B: 5, V: 6 };

/** Подсчёт баллов по официальной схеме: A=2, B=5, V=6 (макс. 100) */
export function scoreExam(variant: Question[], answers: Record<string, number>): {
  earned: number;
  max: number;
  percent: number;
  byGroup: Record<QGroup, { earned: number; max: number; correct: number; total: number }>;
} {
  let earned = 0;
  const max = variant.reduce((s, q) => s + GROUP_POINTS[q.group], 0);
  const byGroup: Record<QGroup, { earned: number; max: number; correct: number; total: number }> = {
    A: { earned: 0, max: 0, correct: 0, total: 0 },
    B: { earned: 0, max: 0, correct: 0, total: 0 },
    V: { earned: 0, max: 0, correct: 0, total: 0 },
  };
  for (const q of variant) {
    const g = byGroup[q.group];
    g.max += GROUP_POINTS[q.group];
    g.total += 1;
    if (answers[q.id] === q.correct) {
      earned += GROUP_POINTS[q.group];
      g.earned += GROUP_POINTS[q.group];
      g.correct += 1;
    }
  }
  return { earned, max, percent: Math.round((earned / max) * 100), byGroup };
}
