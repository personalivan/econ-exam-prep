import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TOPICS } from '../../data/topics';
import { getStore, topicStats } from '../../lib/store';
import { SECTION_TITLES } from '../../types';
import type { Section } from '../../types';

export function TopicsPage() {
  const [filter, setFilter] = useState<Section | 'all'>('all');
  const store = getStore();
  const topics = TOPICS.filter((t) => filter === 'all' || t.section === filter);

  return (
    <div>
      <div className="page-title">Темы программы</div>
      <div className="filters">
        <select value={filter} onChange={(e) => setFilter(e.target.value as Section | 'all')}>
          <option value="all">Все разделы (29 тем)</option>
          <option value="econ">Экономическая теория (1–15)</option>
          <option value="mgmt">Менеджмент (16–24)</option>
          <option value="fin">Финансы (25–29)</option>
        </select>
      </div>
      <div>
        {topics.map((t) => {
          const st = topicStats(t.id);
          const studied = store.studied[t.id];
          return (
            <Link to={`/tema/${t.id}`} key={t.id} className="list-item">
              <div className={`num${studied ? ' done' : ''}`}>{t.id}</div>
              <div className="body">
                <div className="title">{t.title}</div>
                <div className="sub">
                  {SECTION_TITLES[t.section]} · терминов: {t.terms.length} · вопросов: {st.total}
                  {st.answered > 0 && ` · верно ${st.correct}/${st.answered}`}
                </div>
              </div>
              {studied && <span className="chip ok">изучена</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
