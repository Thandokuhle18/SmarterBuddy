import { Home, Award, Compass } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router-dom';
const tabs: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: 'Home', href: '/home', Icon: Home },
  { label: 'Progress', href: '/progress', Icon: Award },
  { label: 'Careers', href: '/careers', Icon: Compass },
];
export function TabBar({ active = 'Home', hidden = false }: { active?: string; hidden?: boolean }) {
  if (hidden) return null;
  return (
    <nav className="tab-bar" aria-label="Main navigation">
      {tabs.map(({ label, href, Icon }) => (
        <NavLink key={label} to={href} className={label === active ? 'is-active' : ''}>
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
