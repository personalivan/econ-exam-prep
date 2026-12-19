// Типы данных приложения
export type Section = 'econ' | 'mgmt' | 'fin';
export type QGroup = 'A' | 'B' | 'V';

export const SECTION_TITLES: Record<Section, string> = {
  econ: 'Экономическая теория',
  mgmt: 'Менеджмент',
  fin: 'Финансы',
};

export const GROUP_TITLES: Record<QGroup, string> = {
  A: 'Группа А — базовый уровень (2 балла)',
  B: 'Группа Б — средний уровень (5 баллов)',
  V: 'Группа В — повышенный уровень (6 баллов)',
};

export interface Term {
  term: string;
  def: string;
}

export interface Formula {
  name: string;
  expr: string;
  note?: string;
}

export interface VideoItem {
  title: string;
  url: string;
  channel?: string;
}

export interface TopicContent {
  id: number; // 1..29 — номер темы по программе
  title: string;
  section: Section;
  summary: string; // конспект (markdown-lite: ##, **, списки «-»)
  terms: Term[];
  formulas: Formula[];
  pitfalls: string[]; // типичные ошибки на экзамене
  reading: string[]; // что читать (со ссылкой на источники из literature.ts по id «[1]»)
  videos: VideoItem[];
}

export interface Question {
  id: string;
  topic: number;
  group: QGroup;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface LiteratureItem {
  id: number;
  author: string;
  title: string;
  year: number;
  publisher: string;
  url?: string;
  section: Section | 'all'; // к какому разделу относится
}
