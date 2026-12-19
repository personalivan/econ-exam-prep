import { Link } from 'react-router-dom';
import { TOPICS } from '../../data/topics';
import { QUESTIONS } from '../../data/questions';
import { getStore, topicStats } from '../../lib/store';
import { SECTION_TITLES } from '../../types';
import type { Section } from '../../types';

function fmtDate(ts: number) {
  return new Date(ts).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ProgressPage() {
  const store = getStore();
  const wrong = Object.entries(store.answers).filter(([, r]) => !r.correct);
  const answeredAll = Object.keys(store.answers).length;

  // верных ответов по разделам
  const bySection = (sec: Section) => {
    const qs = QUESTIONS.filter((q) => q.topic >= TOPICS.find((t) => t.id && t.section === sec)!.id);
    let ans = 0;
    let cor = 0;
    for (const q of qs) {
      const r = store.answers[q.id];
      if (r) {
        ans++;
        if (r.correct) cor++;
      }
    }
    return { ans, cor };
  };

  const sections: Section[] = ['econ', 'mgmt', 'fin'];
  const studiedCount = Object.values(store.studied).filter(Boolean).length;

  return (
    <div>
      <div className="page-title">Мой прогресс</div>

      <div className="stat-grid">
        <div className="stat">
          <div className="v">{studiedCount}/29</div>
          <div className="l">тем изучено</div>
        </div>
        <div className="stat">
          <div className="v">
            {answeredAll}/{QUESTIONS.length}
          </div>
          <div className="l">вопросов отвечено</div>
        </div>
        <div className="stat">
          <div className="v">{wrong.length}</div>
          <div className="l">ошибок с последней попытки</div>
        </div>
      </div>

      {sections.map((sec) => {
        const s = bySection(sec);
        return (
          <div className="card" key={sec}>
            <div className="row spread">
              <b className="small">{SECTION_TITLES[sec]}</b>
              <span className="small">
                {s.ans > 0 ? `${Math.round((s.cor / s.ans) * 100)}% верно` : 'нет данных'}
              </span>
            </div>
            <div className="pbar" style={{ marginTop: 6 }}>
              <div style={{ width: `${s.ans ? (s.cor / s.ans) * 100 : 0}%` }} />
            </div>
          </div>
        );
      })}

      <h2 className="section-h">По темам</h2>
      {TOPICS.map((t) => {
        const st = topicStats(t.id);
        const pct = st.answered ? Math.round((st.correct / st.answered) * 100) : null;
        return (
          <Link to={`/tema/${t.id}`} className="list-item" key={t.id}>
            <div className={`num${store.studied[t.id] ? ' done' : ''}`}>{t.id}</div>
            <div className="body">
              <div className="title">{t.title}</div>
              <div className="sub">
                {store.studied[t.id] ? 'изучена · ' : ''}
                {st.answered > 0
                  ? `верно ${st.correct}/${st.answered} (${pct}%)`
                  : `не тренировалась · ${st.total} вопросов`}
              </div>
            </div>
            {pct !== null && pct < 60 && <span className="chip bad">слабо</span>}
            {pct !== null && pct >= 80 && <span className="chip ok">уверенно</span>}
          </Link>
        );
      })}

      <h2 className="section-h">История пробных экзаменов</h2>
      {store.exams.length === 0 ? (
        <div className="empty">Пока нет попыток. Пройдите пробный экзамен — результат появится здесь.</div>
      ) : (
        store.exams.map((e, i) => (
          <div className="card" key={i}>
            <div className="row spread">
              <b>{e.earned} / {e.max} баллов</b>
              <span className="muted small">{fmtDate(e.at)}</span>
            </div>
            <p className="small muted" style={{ margin: '4px 0 6px' }}>
              {e.percent}% · А: {e.byGroup.A.earned}/{e.byGroup.A.max} · Б: {e.byGroup.B.earned}/{e.byGroup.B.max} · В:{' '}
              {e.byGroup.V.earned}/{e.byGroup.V.max}
            </p>
            <div className="pbar">
              <div style={{ width: `${e.percent}%` }} />
            </div>
          </div>
        ))
      )}
    </div>
  );
}
