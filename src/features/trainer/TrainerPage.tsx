import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { pickQuestions } from '../../lib/questions';
import { recordAnswer, wrongQuestionIds } from '../../lib/store';
import { QuizView } from '../quiz/QuizView';
import { TOPICS } from '../../data/topics';
import { SECTION_TITLES } from '../../types';
import type { QGroup, Question, Section } from '../../types';

type Mode = 'setup' | 'session' | 'result';

export function TrainerPage() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState<Mode>('setup');
  const [section, setSection] = useState<Section | 'all'>('all');
  const [topic, setTopic] = useState<number | 'all'>('all');
  const [group, setGroup] = useState<QGroup | 'all'>('all');
  const [count, setCount] = useState(10);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [qs, setQs] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  // если пришли со страницы темы (?tema=N) — сразу настраиваем
  useEffect(() => {
    const t = params.get('tema');
    if (t) {
      const id = Number(t);
      if (TOPICS.some((x) => x.id === id)) {
        setTopic(id);
        const sec = TOPICS.find((x) => x.id === id)!.section;
        setSection(sec);
      }
    }
  }, [params]);

  const available = useMemo(() => {
    let pool = pickQuestions({ section, topic, group });
    if (onlyWrong) {
      const wrong = new Set(wrongQuestionIds());
      pool = pool.filter((q) => wrong.has(q.id));
    }
    return pool;
  }, [section, topic, group, onlyWrong]);

  const start = () => {
    const picked = pickQuestions({ section, topic, group, count: Math.min(count, available.length) });
    setQs(picked);
    setIdx(0);
    setSel(null);
    setCorrectCount(0);
    setMode('session');
  };

  if (mode === 'setup') {
    return (
      <div>
        <div className="page-title">Тренажёр</div>
        <div className="card">
          <h2>Настройка сессии</h2>
          <div className="filters">
            <select
              value={section}
              onChange={(e) => {
                setSection(e.target.value as Section | 'all');
                setTopic('all');
              }}
            >
              <option value="all">Все разделы</option>
              <option value="econ">{SECTION_TITLES.econ}</option>
              <option value="mgmt">{SECTION_TITLES.mgmt}</option>
              <option value="fin">{SECTION_TITLES.fin}</option>
            </select>
            <select value={String(topic)} onChange={(e) => setTopic(e.target.value === 'all' ? 'all' : Number(e.target.value))}>
              <option value="all">Все темы раздела</option>
              {TOPICS.filter((t) => section === 'all' || t.section === section).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.id}. {t.title}
                </option>
              ))}
            </select>
            <select value={group} onChange={(e) => setGroup(e.target.value as QGroup | 'all')}>
              <option value="all">Все уровни</option>
              <option value="A">Группа А — базовые</option>
              <option value="B">Группа Б — расчётные</option>
              <option value="V">Группа В — комплексные</option>
            </select>
            <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
              <option value={5}>5 вопросов</option>
              <option value={10}>10 вопросов</option>
              <option value={20}>20 вопросов</option>
              <option value={50}>50 вопросов</option>
              <option value={999}>Все доступные</option>
            </select>
          </div>
          <label className="row small" style={{ margin: '10px 0' }}>
            <input type="checkbox" checked={onlyWrong} onChange={(e) => setOnlyWrong(e.target.checked)} />
            Только мои ошибки
          </label>
          <p className="muted small">
            Доступно вопросов: <b>{available.length}</b>
          </p>
          <button className="btn full" onClick={start} disabled={available.length === 0}>
            Начать тренировку
          </button>
          {available.length === 0 && (
            <p className="muted small">Нет вопросов под эти фильтры{onlyWrong ? ' — снимите «только мои ошибки»' : ''}.</p>
          )}
        </div>
      </div>
    );
  }

  const q = qs[idx];

  if (mode === 'session' && q) {
    return (
      <div>
        <div className="row spread">
          <span className="chip">{`Вопрос ${idx + 1} из ${qs.length}`}</span>
          <span className="chip ok">Верно: {correctCount}</span>
        </div>
        <div className="pbar" style={{ margin: '10px 0' }}>
          <div style={{ width: `${(idx / qs.length) * 100}%` }} />
        </div>
        <QuizView
          q={q}
          selected={sel}
          instantFeedback
          onSelect={(i) => {
            if (sel !== null) return;
            setSel(i);
            const ok = i === q.correct;
            if (ok) setCorrectCount((c) => c + 1);
            recordAnswer(q.id, i, ok);
          }}
        />
        <button
          className="btn full"
          style={{ marginTop: 10 }}
          disabled={sel === null}
          onClick={() => {
            if (idx + 1 >= qs.length) {
              setMode('result');
            } else {
              setIdx((i) => i + 1);
              setSel(null);
            }
          }}
        >
          {idx + 1 >= qs.length ? 'Завершить' : 'Дальше →'}
        </button>
        <button className="btn secondary full" style={{ marginTop: 8 }} onClick={() => setMode('setup')}>
          Прервать
        </button>
      </div>
    );
  }

  // result
  const pct = Math.round((correctCount / qs.length) * 100);
  return (
    <div>
      <div className="page-title">Сессия завершена</div>
      <div className="stat-grid">
        <div className="stat">
          <div className="v">{pct}%</div>
          <div className="l">верных</div>
        </div>
        <div className="stat">
          <div className="v">
            {correctCount}/{qs.length}
          </div>
          <div className="l">ответов</div>
        </div>
      </div>
      <div className="card">
        <h2>{pct >= 80 ? '🎉 Отличный результат!' : pct >= 60 ? '👍 Неплохо, но есть над чем поработать' : '💪 Повторите тему и попробуйте снова'}</h2>
        <p className="muted small">Прогресс сохранён. Ошибки можно повторить через режим «Только мои ошибки».</p>
      </div>
      <button className="btn full" onClick={() => setMode('setup')}>
        Новая сессия
      </button>
    </div>
  );
}
