import { Link } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { TOPICS } from '../../data/topics';
import { EXAM } from '../../data/examPlan';
import { getStore, topicStats, wrongQuestionIds } from '../../lib/store';
import { SECTION_TITLES } from '../../types';
import type { Section } from '../../types';

function ProgressBar({ done, total }: { done: number; total: number }) {
  return (
    <div className="pbar" style={{ marginTop: 6 }}>
      <div style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
    </div>
  );
}

function ballov(n: number) {
  const d = n % 10;
  const dd = n % 100;
  if (d === 1 && dd !== 11) return 'балл';
  if (d >= 2 && d <= 4 && (dd < 12 || dd > 14)) return 'балла';
  return 'баллов';
}

export function HomePage() {
  const store = getStore();
  const wrong = wrongQuestionIds().length;
  const studiedCount = Object.values(store.studied).filter(Boolean).length;



  const stats = TOPICS.map((t) => topicStats(t.id));
  const correctTotal = stats.reduce((s, st) => s + st.correct, 0);
  const answeredTotal = stats.reduce((s, st) => s + st.answered, 0);

  // Тема с наименьшим прогрессом для «продолжить обучение»
  const nextTopic =
    TOPICS.find((t) => !(store.studied[t.id] && stats[t.id - 1].answered > 0)) ?? TOPICS[0];
  const lastExam = store.exams[0];

  const bySection = (s: Section) => TOPICS.filter((t) => t.section === s);

  return (
    <div>
      <div className="page-title">Подготовка к ВИ</div>
      <p className="muted">
        Тренажёр по программе вступительного испытания «Экономика и управление» РЭУ им. Г.В. Плеханова
        (магистратура: 38.04.01, 38.04.02, 38.04.08).
      </p>

      <div className="stat-grid">
        <div className="stat">
          <div className="v">{studiedCount}/29</div>
          <div className="l">тем изучено</div>
        </div>
        <div className="stat">
          <div className="v">{answeredTotal ? Math.round((correctTotal / answeredTotal) * 100) : 0}%</div>
          <div className="l">верных ответов</div>
        </div>
        <div className="stat">
          <div className="v">{wrong || '—'}</div>
          <div className="l">ошибок на повтор</div>
        </div>
      </div>

      {lastExam && (
        <div className="card">
          <h2>Последняя проба экзамена</h2>
          <p>
            <b>{lastExam.earned}</b> из {lastExam.max} баллов ({lastExam.percent}%)
          </p>
          <ProgressBar done={lastExam.earned} total={lastExam.max} />
        </div>
      )}

      <Link to={`/tema/${nextTopic.id}`} className="btn full" style={{ marginTop: 12 }}>
        Продолжить: тема {nextTopic.id}. {nextTopic.title}
      </Link>

      <div className="row wrap" style={{ marginTop: 10 }}>
        <Link to="/trener" className="btn secondary" style={{ flex: 1 }}>
          <Icon name="target" size={17} /> Тренажёр
        </Link>
        <Link to="/ekzamen" className="btn secondary" style={{ flex: 1 }}>
          <Icon name="clipboard" size={17} /> Проба экзамена
        </Link>
        {wrong > 0 && (
          <Link to="/trener" className="btn danger" style={{ flex: 1 }}>
            Повторить ошибки ({wrong})
          </Link>
        )}
      </div>

      <div className="card">
        <h2>Как устроен экзамен</h2>
        <p className="muted">{EXAM.form}. {EXAM.totalQuestions} заданий, {EXAM.totalMinutes} минут, максимум {EXAM.maxScore} баллов.</p>
        {EXAM.groups.map((g) => (
          <p key={g.group} className="small">
            <b>{g.numbers}</b> — {g.count} заданий × {g.pointsEach} = {g.pointsTotal} {ballov(g.pointsTotal)}. {g.desc}
          </p>
        ))}
      </div>

      {(['econ', 'mgmt', 'fin'] as Section[]).map((s) => {
        const topics = bySection(s);
        const done = topics.filter((t) => store.studied[t.id]).length;
        return (
          <div key={s}>
            <div className="row spread" style={{ marginTop: 18 }}>
              <span className="section-tag">{SECTION_TITLES[s]}</span>
              <span className="muted small">
                {done} из {topics.length}
              </span>
            </div>
            <ProgressBar done={done} total={topics.length} />
          </div>
        );
      })}
    </div>
  );
}
