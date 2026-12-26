import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  CheckSquare,
  Database,
  FileCheck2,
  GitBranch,
  Home,
  LayoutDashboard,
  Menu,
  Presentation,
  Settings,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_GROUPS = [
  {
    title: 'Product',
    items: [
      { to: '/', label: 'Overview', icon: Home },
      { to: '/app', label: 'Workspace', icon: LayoutDashboard },
      { to: '/features', label: 'Features (F1–F8)', icon: CheckSquare },
    ],
  },
  {
    title: 'Governance & AI',
    items: [
      { to: '/audit', label: 'Audit & Eval', icon: Activity },
      { to: '/admin', label: 'Admin Controls', icon: Settings },
      { to: '/data', label: 'Data & Lineage', icon: Database },
      { to: '/security', label: 'Security & RBAC', icon: ShieldCheck },
      { to: '/architecture', label: 'Architecture', icon: GitBranch },
    ],
  },
  {
    title: 'Executive',
    items: [
      { to: '/presentation', label: 'Slide Deck', icon: Presentation },
      { to: '/pitchdeck', label: 'Pitch & $100M Plan', icon: BarChart3 },
    ],
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { activeRfp, state, lastToast, dismissToast } = useApp();
  const location = useLocation();
  const isLanding = location.pathname === '/';

  // Clean public marketing top bar on `/` for optimal first impression while keeping mobile menu accessible
  if (isLanding) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
            >
              <FileCheck2 className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <span>BidPulse AI</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
              <Link to="/app" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
                Workspace
              </Link>
              <Link to="/features" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
                Features
              </Link>
              <Link to="/audit" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
                Audit
              </Link>
              <Link to="/architecture" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
                Architecture
              </Link>
              <Link to="/pitchdeck" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
                Pitch Deck
              </Link>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/demo-user"
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                Open Demo
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen((v) => !v)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
                aria-label="Toggle navigation menu"
              >
                {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {drawerOpen && (
            <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
              <div className="space-y-4">
                {NAV_GROUPS.map((group) => (
                  <div key={group.title}>
                    <p className="mb-1.5 px-2 text-xs font-semibold text-slate-500">
                      {group.title}
                    </p>
                    <div className="grid grid-cols-1 gap-1">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setDrawerOpen(false)}
                            className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <Icon className="h-4 w-4 text-slate-500" aria-hidden="true" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <p className="font-display text-sm font-bold text-slate-900">BidPulse AI</p>
              <p className="mt-1 text-xs text-slate-600">
                Dhaka · PPR 2008 &amp; USAID ADS 303 compliant demo workspace · Synthetic data only
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600">
              <Link to="/features" className="hover:text-slate-900">Features</Link>
              <Link to="/data" className="hover:text-slate-900">Data &amp; Lineage</Link>
              <Link to="/security" className="hover:text-slate-900">Security &amp; RBAC</Link>
              <Link to="/audit" className="hover:text-slate-900">Responsible AI</Link>
              <Link to="/presentation" className="hover:text-slate-900">Presentation</Link>
              <Link to="/pitchdeck" className="hover:text-slate-900">Pitch Deck</Link>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // Authenticated-feel (zero-login) Workspace Shell for all app/governance/deck routes
  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
        <Link
          to="/"
          onClick={() => setDrawerOpen(false)}
          className="flex items-center gap-2 font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap"
        >
          <FileCheck2 className="h-5 w-5 text-blue-700" aria-hidden="true" />
          <span>BidPulse AI</span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="mb-2 px-3 text-xs font-semibold text-slate-500">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-blue-50 text-blue-800'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-200 p-4 space-y-2">
        <p className="text-xs font-medium text-slate-500">Quick demo presets</p>
        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/demo-user"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-center text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Demo User
          </Link>
          <Link
            to="/demo-admin"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-center text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Demo Admin
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-200">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 w-72 max-w-[85vw] border-r border-slate-200 shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col lg:pl-64 min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden shrink-0"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {activeRfp.title}
              </p>
              <p className="truncate text-xs text-slate-500">
                Role: {state.settings.activeRole} · Threshold {state.settings.goThreshold} · {activeRfp.budgetLabel}
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <Link
              to="/demo-user"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              Demo User
            </Link>
            <Link
              to="/demo-admin"
              className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Demo Admin
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {lastToast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg max-w-md"
          >
            <span>{lastToast}</span>
            <button
              type="button"
              onClick={dismissToast}
              className="rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
