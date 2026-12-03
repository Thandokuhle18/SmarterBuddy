import {
  Award,
  BookOpen,
  Compass,
  Home,
  Pencil,
  Settings,
  Sun,
  type LucideIcon,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { tokens } from '../../theme/tokens';

type AppNavIcon = 'home' | 'book' | 'award' | 'compass';
const icons: Record<AppNavIcon, LucideIcon> = {
  home: Home,
  book: BookOpen,
  award: Award,
  compass: Compass,
};

export type AppNavItem = { label: string; href: string; icon: AppNavIcon; end?: boolean };
type AppShellProps = {
  children: ReactNode;
  greeting: string;
  showNavigation?: boolean;
  navItems: AppNavItem[];
};

export function AppShell({ children, greeting, navItems, showNavigation = true }: AppShellProps) {
  return (
    <div className="app-shell">
      <svg
        className="app-shell__hills"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="app-shell__hill app-shell__hill--back"
          d="M0 260c180-126 336-112 502 0s299 134 477 28 297-139 461-38v270H0z"
        />
        <path
          className="app-shell__hill app-shell__hill--middle"
          d="M0 326c220-92 368-80 540 16s327 112 505 14 255-112 395-56v220H0z"
        />
        <path
          className="app-shell__hill app-shell__hill--front"
          d="M0 390c198-70 371-48 555 24s328 80 508 10 266-78 377-44v140H0z"
        />
      </svg>
      {showNavigation && (
        <nav className="app-shell__navigation" aria-label="Main navigation">
          {navItems.map(({ label, href, icon, end = true }) => {
            const Icon = icons[icon];
            return (
              <NavLink
                className={({ isActive }) => `app-shell__nav-link${isActive ? ' is-active' : ''}`}
                key={href}
                to={href}
                end={end}
              >
                <Icon aria-hidden="true" size={tokens.icon.size} strokeWidth={tokens.icon.stroke} />
                <span>{label}</span>
              </NavLink>
            );
          })}
        </nav>
      )}
      <div className="app-shell__content">
        {greeting && (
          <header className="app-shell__topbar">
            {showNavigation ? (
              <div className="app-shell__greeting">{greeting}</div>
            ) : (
              <h1 className="app-shell__greeting">{greeting}</h1>
            )}
            <div className="app-shell__topbar-chips" aria-hidden="true">
              <span>
                <Pencil size={tokens.icon.size} strokeWidth={tokens.icon.stroke} />
              </span>
              <span>
                <Sun size={tokens.icon.size} strokeWidth={tokens.icon.stroke} />
              </span>
              <span>
                <Settings size={tokens.icon.size} strokeWidth={tokens.icon.stroke} />
              </span>
            </div>
          </header>
        )}
        <main className="app-shell__main">{children}</main>
      </div>
    </div>
  );
}
