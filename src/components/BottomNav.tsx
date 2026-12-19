import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', icon: '🏠', label: 'Главная', end: true },
  { to: '/temy', icon: '📚', label: 'Темы' },
  { to: '/trener', icon: '🎯', label: 'Тренажёр' },
  { to: '/ekzamen', icon: '📝', label: 'Экзамен' },
  { to: '/esche', icon: '⚙️', label: 'Ещё' },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav">
      <div className="inner">
        {items.map((it) => (
          <NavLink key={it.to} to={it.to} end={it.end} className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="n-ico">{it.icon}</span>
            <span>{it.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
