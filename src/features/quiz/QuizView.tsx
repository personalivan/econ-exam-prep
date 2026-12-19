import { useMemo } from 'react';
import type { Question } from '../../types';
import { shuffleOptions } from '../../lib/questions';

interface Props {
  q: Question;
  /** выбранный вариант (если уже отвечен — показываем результат) */
  selected: number | null;
  onSelect: (index: number) => void;
  /** показывать ли правильный ответ и объяснение сразу */
  instantFeedback: boolean;
  /** фиксированное перемешивание вариантов (для экзамена, чтобы не менялось при ререндере) */
  mixId?: string;
}

export function QuizView({ q, selected, onSelect, instantFeedback, mixId }: Props) {
  const mixed = useMemo(() => shuffleOptions(q), [q.id, mixId]);
  const answered = instantFeedback && selected !== null;
  const isCorrect = selected === q.correct;

  return (
    <div>
      <div className="qmeta">
        <span className="chip gray">{q.group}</span>
        <span className="muted small">Тема {q.topic}</span>
      </div>
      <div className="q-text">{q.text}</div>
      <div>
        {mixed.options.map((opt, i) => {
          const orig = mixed.mapping[i];
          let cls = 'opt';
          if (selected === orig) cls += ' selected';
          if (answered) {
            if (orig === q.correct) cls += ' correct';
            else if (selected === orig) cls += ' wrong';
          }
          return (
            <button
              key={i}
              className={cls}
              disabled={answered}
              onClick={() => onSelect(orig)}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={`explanation ${isCorrect ? 'ok' : 'err'}`}>
          <b>{isCorrect ? '✓ Верно. ' : '✗ Неверно. '}</b>
          {q.explanation}
        </div>
      )}
    </div>
  );
}
