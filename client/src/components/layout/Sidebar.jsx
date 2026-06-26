import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, BarChart2, Settings, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { path: '/tasks', icon: CheckSquare, label: 'Tasks' },
  { path: '/analytics', icon: BarChart2, label: 'Analytics' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

const Sidebar = ({ collapsed, onToggle }) => {
  const location = useLocation();

  return (
    <aside
      className="relative flex flex-col h-full shrink-0 z-20 bg-brushed-metal transition-all duration-300"
      style={{
        width: collapsed ? 64 : 220,
        borderRight: '1px solid var(--border-strong)',
        boxShadow: '2px 0 10px rgba(0,0,0,0.5), inset -1px 0 1px rgba(255,255,255,0.2)',
      }}
    >
      {/* Engraved Logo */}
      <div
        className="flex items-center gap-3 px-4 h-16 shrink-0"
        style={{
          borderBottom: '1px solid var(--border-strong)',
          boxShadow: '0 1px 0 rgba(255,255,255,0.1)',
        }}
      >
        <div
          className="flex items-center justify-center w-8 h-8 rounded-full shrink-0"
          style={{
            background: 'linear-gradient(180deg, #60A5FA, #3B82F6)',
            boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,0.5)',
            border: '1px solid #1D4ED8',
          }}
        >
          <Zap size={16} className="text-white" style={{ filter: 'drop-shadow(0 -1px 1px rgba(0,0,0,0.5))' }} />
        </div>

        {!collapsed && (
          <span
            className="text-[17px] font-bold tracking-tight whitespace-nowrap overflow-hidden"
            style={{
              color: 'var(--text-primary)',
              textShadow: 'var(--text-emboss)',
            }}
          >
            TaskFlow
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-3 overflow-y-auto">
        {NAV_ITEMS.map(({ path, icon: Icon, label, exact }) => {
          const isActive = exact ? location.pathname === path : location.pathname.startsWith(path);

          return (
            <NavLink key={path} to={path}>
              <div
                className="relative flex items-center gap-3 px-3 py-2.5 rounded-md font-bold transition-all cursor-pointer select-none group"
                style={{
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  background: isActive ? 'var(--surface-recessed)' : 'var(--surface)',
                  color: isActive ? 'var(--light-blue)' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--border-strong)' : 'var(--border-strong)',
                  boxShadow: isActive ? 'var(--shadow-recessed)' : 'var(--shadow-btn)',
                  textShadow: isActive ? 'var(--text-engrave)' : 'var(--text-emboss)',
                }}
                title={collapsed ? label : undefined}
              >
                {/* Status LED for active item */}
                <div
                  className={`absolute left-2 led-light ${isActive ? 'on blue' : 'off'}`}
                  style={{ display: collapsed ? 'none' : 'block' }}
                />

                <Icon
                  size={16}
                  strokeWidth={2.5}
                  style={{
                    marginLeft: collapsed ? 0 : 20,
                    filter: isActive ? 'drop-shadow(0 1px 2px rgba(96,165,250,0.4))' : 'drop-shadow(0 1px 1px rgba(255,255,255,0.8))',
                  }}
                />

                {!collapsed && (
                  <span className="whitespace-nowrap overflow-hidden">
                    {label}
                  </span>
                )}
              </div>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Settings */}
      <div
        className="px-3 py-4 shrink-0"
        style={{
          borderTop: '1px solid var(--border-strong)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)',
        }}
      >
        <button
          onClick={onToggle}
          className="btn-skeuo w-full"
          style={{ height: 36, padding: '0 12px', justifyContent: collapsed ? 'center' : 'flex-start' }}
        >
          {collapsed ? <ChevronRight size={16} /> : (
            <>
              <ChevronLeft size={16} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
