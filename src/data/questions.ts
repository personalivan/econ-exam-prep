import type { Question } from '../types';
import { QUESTIONS_ECON_1 } from './questionsEcon1';
import { QUESTIONS_ECON_2 } from './questionsEcon2';
import { QUESTIONS_ECON_3 } from './questionsEcon3';
import { QUESTIONS_MGMT } from './questionsMgmt';
import { QUESTIONS_FIN } from './questionsFin';

export const QUESTIONS: Question[] = [
  ...QUESTIONS_ECON_1,
  ...QUESTIONS_ECON_2,
  ...QUESTIONS_ECON_3,
  ...QUESTIONS_MGMT,
  ...QUESTIONS_FIN,
];
