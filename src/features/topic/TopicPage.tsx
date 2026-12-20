import { Link, useNavigate, useParams } from 'react-router-dom';
import { TOPICS } from '../../data/topics';
import { LITERATURE } from '../../data/literature';
import { toggleStudied, getStore, topicStats } from '../../lib/store';
import { renderMarkdown } from '../../lib/md';
import { SECTION_TITLES } from '../../types';
import { TopicTrainerLink } from './TopicTrainerLink';
import { Icon } from '../../components/Icon';

export function TopicPage() {
  const { id } = useParams();
  const topic = TOPICS.find((t) => t.id === Number(id));
  const navigate = useNavigate();

  if (!topic) {
    return (
      <div className="empty">
        Тема не найдена. <Link to="/temy">К списку тем</Link>
      </div>
    );
  }

  const store = getStore();
  const st = topicStats(topic.id);
  const studied = !!store.studied[topic.id];
  const litIds = topic.reading
    .map((r) => (r.match(/\[(\d+)\]/g) ?? []).map((m) => Number(m.replace(/\D/g, ''))))
    .flat();
  const lit = LITERATURE.filter((l) => litIds.includes(l.id));

  return (
    <div>
      <button className="btn secondary" onClick={() => navigate(-1)}>
        ← Назад
      </button>
      <div className="page-title">
        {topic.id}. {topic.title}
      </div>
      <div className="row wrap" style={{ marginBottom: 8 }}>
        <span className="chip">{SECTION_TITLES[topic.section]}</span>
        <span className="muted small">
          {topic.terms.length} терминов · {topic.formulas.length} формул
          {st.total > 0 && ` · ${st.total} вопросов`}
        </span>
      </div>

      <button
        className={`btn full ${studied ? 'secondary' : ''}`}
        onClick={() => toggleStudied(topic.id)}
        key={`studied-${String(studied)}`}
      >
        {studied ? '✓ Отмечена как изученная (нажмите, чтобы снять)' : 'Отметить тему изученной'}
      </button>

      <div className="card summary">
        <h2>Конспект</h2>
        {renderMarkdown(topic.summary)}
      </div>

      <div className="card">
        <h2>Ключевые термины</h2>
        {topic.terms.map((t) => (
          <details className="term" key={t.term}>
            <summary>{t.term}</summary>
            <div className="def">{t.def}</div>
          </details>
        ))}
      </div>

      {topic.formulas.length > 0 && (
        <div className="card">
          <h2>Формулы темы</h2>
          {topic.formulas.map((f) => (
            <div className="formula" key={f.name}>
              <div className="small muted">{f.name}</div>
              <div className="expr">{f.expr}</div>
              {f.note && <div className="small muted">{f.note}</div>}
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <h2>Типичные ошибки на экзамене</h2>
        {topic.pitfalls.map((p, i) => (
          <div className="pitfall" key={i}>
            <Icon name="alert" size={15} /> {p}
          </div>
        ))}
      </div>

      {topic.videos.length > 0 && (
        <div className="card">
          <h2>Видео по теме</h2>
          {topic.videos.map((v) => (
            <p key={v.url} className="video-line">
              <Icon name="play" size={16} />{' '}
              <a href={v.url} target="_blank" rel="noreferrer">{v.title}</a>
              {v.channel === 'поиск' && <span className="muted small"> (подборка видео по запросу)</span>}
            </p>
          ))}
        </div>
      )}

      <div className="card">
        <h2>Что читать</h2>
        <ul>
          {topic.reading.map((r, i) => (
            <li key={i} className="small">{r}</li>
          ))}
        </ul>
        {lit.filter((l) => l.url).length > 0 && (
          <p className="small muted">
            Ссылки на источники:{' '}
            {lit
              .filter((l) => l.url)
              .map((l) => (
                <span key={l.id}>
                  [<a href={l.url} target="_blank" rel="noreferrer" className="link-external">{l.id}</a>]{' '}
                </span>
              ))}
          </p>
        )}
      </div>

      <TopicTrainerLink topicId={topic.id} />
    </div>
  );
}
