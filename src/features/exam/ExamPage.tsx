import { useEffect, useRef, useState } from 'react';
import { buildExam, scoreExam } from '../../lib/questions';
import { addExamResult, recordAnswer } from '../../lib/store';
import { EXAM } from '../../data/examPlan';
import { QuizView } from '../quiz/QuizView';
import { Icon } from '../../components/Icon';
import type { Question } from '../../types';

type Mode = 'intro' | 'run' | 'review';

function fmt(sec: number) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamPage() {
  const [mode, setMode] = useState<Mode>('intro');
  const [variant, setVariant] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(EXAM.totalMinutes * 60);
  const [reviewQ, setReviewQ] = useState<Question | null>(null);
  const [askFinish, setAskFinish] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const answersRef = useRef<Record<string, number>>({});

  const finish = (finalAnswers: Record<string, number>) => {
    if (timerRef.current) clearInterval(timerRef.current);
    const res = scoreExam(variant, finalAnswers);
    addExamResult({ at: Date.now(), ...res });
    setMode('review');
  };

  const start = () => {
    const v = buildExam();
    setVariant(v);
    setAnswers({});
    answersRef.current = {};
    setIdx(0);
    setLeft(EXAM.totalMinutes * 60);
    setMode('run');
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          clearInterval(timerRef.current!);
          // авто-финиш: считаем по последним зафиксированным ответам
          const res = scoreExam(v, answersRef.current);
          addExamResult({ at: Date.now(), ...res });
          setMode('review');
          return 0;
        }
        return l - 1;
      });
    }, 1000);
  };

  useEffect(() => () => void (timerRef.current && clearInterval(timerRef.current)), []);

  if (mode === 'intro') {
    return (
      <div>
        <div className="page-title">Проба экзамена</div>
        <div className="card">
          <h2>Формат</h2>
          <p className="muted">{EXAM.form}</p>
          <p>
            {EXAM.totalQuestions} заданий · {EXAM.totalMinutes} минут · максимум {EXAM.maxScore} баллов:
          </p>
          {EXAM.groups.map((g) => (
            <p className="small" key={g.group}>
              <b>{g.numbers}</b> ({g.count} шт. × {g.pointsEach} б.) — {g.desc}
            </p>
          ))}
          <p className="muted small">
            Виртуальный вариант формируется случайным образом из банка вопросов (группа А — базовые, Б —
            расчётные, В — комплексные). Обратная связь — после завершения.
          </p>
        </div>
        <button className="btn full" onClick={start}>
          Начать экзамен (таймер 2:15:00)
        </button>
      </div>
    );
  }

  if (mode === 'run') {
    const q = variant[idx];
    const answeredCount = Object.keys(answers).length;
    const low = left < 15 * 60;
    return (
      <div>
        <div className="row spread">
          <span className="chip">{`Задание ${idx + 1} из ${variant.length}`}</span>
          <span className={`timer${low ? ' low' : ''}`}>
            <Icon name="clock" size={14} /> {fmt(left)}
          </span>
          <span className="muted small">отвечено {answeredCount}</span>
        </div>

        <div className="exam-nav">
          {variant.map((v, i) => (
            <button
              key={v.id}
              className={`${answers[v.id] !== undefined ? 'answered' : ''} ${i === idx ? 'current' : ''}`}
              onClick={() => setIdx(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <QuizView
          q={q}
          selected={answers[q.id] ?? null}
          instantFeedback={false}
          mixId={`exam-${q.id}`}
          onSelect={(i) => {
            setAnswers((a) => ({ ...a, [q.id]: i }));
            answersRef.current = { ...answersRef.current, [q.id]: i };
            recordAnswer(q.id, i, i === q.correct);
          }}
        />

        <div className="row wrap" style={{ marginTop: 12 }}>
          <button className="btn secondary" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0}>
            ← Назад
          </button>
          <button
            className="btn secondary"
            onClick={() => setIdx((i) => Math.min(variant.length - 1, i + 1))}
            disabled={idx === variant.length - 1}
          >
            Дальше →
          </button>
          <button
            className="btn"
            style={{ flex: 1 }}
            onClick={() => {
              if (Object.keys(answers).length < variant.length) setAskFinish(true);
              else finish(answers);
            }}
          >
            Завершить и проверить
          </button>
        </div>

        {askFinish && (
          <div className="modal-overlay" onClick={() => setAskFinish(false)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <p style={{ margin: '0 0 12px', fontWeight: 600 }}>
                Ответили не на все задания ({Object.keys(answers).length} из {variant.length}). Завершить экзамен?
              </p>
              <div className="row">
                <button className="btn secondary" style={{ flex: 1 }} onClick={() => setAskFinish(false)}>
                  Продолжить
                </button>
                <button
                  className="btn"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setAskFinish(false);
                    finish(answers);
                  }}
                >
                  Завершить
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // review
  const res = scoreExam(variant, answers);
  if (reviewQ) {
    return (
      <div>
        <div className="row spread">
          <span className="chip gray">Разбор</span>
          <span className="muted small">
            Ваш ответ: {answers[reviewQ.id] !== undefined ? 'выбран вариант' : 'нет ответа'}
          </span>
        </div>
        <QuizView
          q={reviewQ}
          selected={answers[reviewQ.id] ?? -1}
          instantFeedback
          mixId={`rev-${reviewQ.id}`}
          onSelect={() => {}}
        />
        <button className="btn secondary full" style={{ marginTop: 10 }} onClick={() => setReviewQ(null)}>
          ← К результатам
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="page-title">Результат</div>
      <div className="stat-grid">
        <div className="stat">
          <div className="v">{res.earned}</div>
          <div className="l">из {res.max} баллов</div>
        </div>
        <div className="stat">
          <div className="v">{res.percent}%</div>
          <div className="l">результат</div>
        </div>
      </div>
      {EXAM.groups.map((g) => {
        const gr = res.byGroup[g.group];
        return (
          <div className="card" key={g.group}>
            <div className="row spread">
              <b>Группа {g.group}</b>
              <span>
                {gr.earned} / {gr.max} баллов
              </span>
            </div>
            <p className="muted small">
              Верно {gr.correct} из {gr.total} заданий
            </p>
            <div className="pbar">
              <div style={{ width: `${gr.max ? (gr.earned / gr.max) * 100 : 0}%` }} />
            </div>
          </div>
        );
      })}
      <div className="card">
        <h2>Разбор заданий</h2>
        <p className="muted small">Нажмите на номер задания, чтобы увидеть вопрос и объяснение.</p>
        <div className="exam-nav">
          {variant.map((v, i) => {
            const ok = answers[v.id] === v.correct;
            return (
              <button
                key={v.id}
                style={{ width: 40, height: 40, borderRadius: 8, cursor: 'pointer' }}
                className={ok ? '' : ''}
                onClick={() => setReviewQ(v)}
              >
                <span style={{ color: ok ? 'var(--ok)' : 'var(--err)', fontWeight: 700 }}>{ok ? '✓' : '✗'}</span>
                <div className="small">{i + 1}</div>
              </button>
            );
          })}
        </div>
      </div>
      <button className="btn full" onClick={() => setMode('intro')}>
        Новый экзамен
      </button>
    </div>
  );
}
