import { useState } from 'react';
import { Link } from 'react-router-dom';
import { resetProgress } from '../../lib/store';
import { EXAM } from '../../data/examPlan';

export function MorePage() {
  const [confirming, setConfirming] = useState(false);

  return (
    <div>
      <div className="page-title">Ещё</div>

      <div className="card">
        <h2>О структуре экзамена</h2>
        <p className="small">{EXAM.form}</p>
        {EXAM.groups.map((g) => (
          <p className="small" key={g.group}>
            <b>{g.numbers}</b> — {g.desc} ({g.count} × {g.pointsEach} б.)
          </p>
        ))}
        <p className="small muted">
          Общая длительность — {EXAM.totalMinutes} минут, максимум — {EXAM.maxScore} баллов.
        </p>
      </div>

      <div className="card">
        <h2>Разделы приложения</h2>
        <p className="small">📚 <Link to="/temy">Все 29 тем программы</Link> — конспекты, термины, формулы, ошибки</p>
        <p className="small">🧮 <Link to="/formuly">Шпаргалка формул</Link></p>
        <p className="small">📖 <Link to="/literatura">Литература</Link> — 28 источников из программы</p>
        <p className="small">📊 <Link to="/progress">Прогресс</Link> — статистика по темам и история пробных экзаменов</p>
      </div>

      <div className="card">
        <h2>Как пользоваться</h2>
        <p className="small muted">
          1. Читайте конспект темы и отмечайте её изученной.<br />
          2. Решайте вопросы темы в тренажёре (сразу видно разбор).<br />
          3. Повторяйте ошибки в режиме «Только мои ошибки».<br />
          4. Регулярно проходите пробный экзамен в реальном формате с таймером.<br />
          5. Прогресс хранится в браузере (localStorage) — данные не покидают устройство.
        </p>
      </div>

      <div className="card">
        <h2>Сброс прогресса</h2>
        {!confirming ? (
          <button className="btn secondary full" onClick={() => setConfirming(true)}>
            Сбросить весь прогресс
          </button>
        ) : (
          <>
            <p className="small" style={{ marginBottom: 8 }}>
              Удалить отметки «изучена», ответы на вопросы и результаты пробных экзаменов? Действие необратимо.
            </p>
            <button
              className="btn full"
              style={{ background: 'var(--err)' }}
              onClick={() => {
                resetProgress();
                setConfirming(false);
              }}
            >
              Да, удалить всё
            </button>
            <button className="btn secondary full" style={{ marginTop: 8 }} onClick={() => setConfirming(false)}>
              Отмена
            </button>
          </>
        )}
      </div>

      <p className="muted small" style={{ textAlign: 'center', padding: '8px 0 20px' }}>
        Подготовка к ВИ «Экономика и управление» · РЭУ им. Г.В. Плеханова
      </p>
    </div>
  );
}
