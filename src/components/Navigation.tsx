import { NavLink } from 'react-router-dom';
import { Home, BarChart3, Calendar } from 'lucide-react';

export function Navigation() {
  // Calculate days until payday (25th)
  const now = new Date();
  const currentDay = now.getDate();
  const payday = 25;
  const daysUntilPayday =
    currentDay <= payday
      ? payday - currentDay
      : payday +
        (new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() -
          currentDay);

  return (
    <nav className="bg-background-secondary border-b border-border sticky top-0 z-50 backdrop-blur-lg bg-background-secondary/95">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img
                src="/icon.png"
                alt="Tracky Logo"
                className="w-8 h-8 rounded-lg"
              />
              <h1 className="text-xl font-bold text-text-primary">Tracky</h1>
            </div>

            {/* Navigation Links */}
            <div className="flex gap-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `
                    flex items-center gap-2 px-4 py-2 rounded-lg
                    font-medium transition-all duration-200
                    ${
                      isActive
                        ? 'bg-brand-primary text-white shadow-md'
                        : 'text-text-secondary hover:text-text-primary hover:bg-background-hover'
                    }
                  `
                    .trim()
                    .replace(/\s+/g, ' ')
                }
              >
                <Home className="w-5 h-5" />
                <span>Dashboard</span>
              </NavLink>
              <NavLink
                to="/analytics"
                className={({ isActive }) =>
                  `
                    flex items-center gap-2 px-4 py-2 rounded-lg
                    font-medium transition-all duration-200
                    ${
                      isActive
                        ? 'bg-brand-primary text-white shadow-md'
                        : 'text-text-secondary hover:text-text-primary hover:bg-background-hover'
                    }
                  `
                    .trim()
                    .replace(/\s+/g, ' ')
                }
              >
                <BarChart3 className="w-5 h-5" />
                <span>Analytics</span>
              </NavLink>
            </div>
          </div>

          {/* Payday Countdown */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-success-bg border border-success/30 rounded-lg">
            <Calendar className="w-4 h-4 text-success" />
            <div className="text-sm">
              <span className="text-text-tertiary">Payday in </span>
              <span className="font-bold text-success">{daysUntilPayday}d</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}