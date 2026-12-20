import { NavLink } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

const items: Array<{ to: string; icon: IconName; label: string; end?: boolean }> = [
  { to: '/', icon: 'home', label: 'Главная', end: true },
  { to: '/temy', icon: 'book', label: 'Темы' },
  { to: '/trener', icon: 'target', label: 'Тренажёр' },
  { to: '/ekzamen', icon: 'clipboard', label: 'Экзамен' },
  { to: '/esche', icon: 'grid', label: 'Ещё' },
];

export function BottomNav() {
  return (
    <nav className="bottom-nav">
      <div className="inner">
        {items.map((it) => (
          <NavLink key={it.to} to={it.to} end={it.end} className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="n-ico">
              <Icon name={it.icon} size={21} />
            </span>
            <span>{it.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
