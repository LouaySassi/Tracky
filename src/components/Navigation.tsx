import { NavLink } from 'react-router-dom';
import { Home, BarChart3 } from 'lucide-react';

export function Navigation() {
  return (
    <nav className="bg-background-secondary border-b border-border sticky top-0 z-50 backdrop-blur-lg bg-background-secondary/95">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center shadow-md">
                <span className="text-white text-lg font-bold">💰</span>
              </div>
              <h1 className="text-xl font-bold text-text-primary">
                Tracky
              </h1>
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
                  `.trim().replace(/\s+/g, ' ')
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
                  `.trim().replace(/\s+/g, ' ')
                }
              >
                <BarChart3 className="w-5 h-5" />
                <span>Analytics</span>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}