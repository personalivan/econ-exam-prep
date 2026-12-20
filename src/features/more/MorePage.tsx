import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from '../../components/Icon';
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
        <div className="more-list">
          {(
            [
              { to: '/temy', icon: 'book' as IconName, t: 'Все 29 тем программы', d: 'конспекты, термины, формулы, ошибки' },
              { to: '/formuly', icon: 'calculator' as IconName, t: 'Шпаргалка формул', d: 'все формулы на одной странице' },
              { to: '/literatura', icon: 'cap' as IconName, t: 'Литература', d: '28 источников из программы' },
              { to: '/progress', icon: 'chart' as IconName, t: 'Прогресс', d: 'статистика по темам и история экзаменов' },
            ] as const
          ).map((it) => (
            <Link key={it.to} to={it.to}>
              <span className="mi">
                <Icon name={it.icon} size={18} />
              </span>
              <span className="mt">
                <span className="mt-t">{it.t}</span>
                <span className="mt-d">{it.d}</span>
              </span>
              <Icon name="arrowRight" size={15} />
            </Link>
          ))}
        </div>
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
