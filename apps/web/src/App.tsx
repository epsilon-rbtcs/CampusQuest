import { APP_NAME } from '@campusquest/shared';
import { useEffect, useState } from 'react';
import Navbar, { type TabId, type UserRole } from './components/Navbar';
import AdminPage from './features/admin/AdminPage';
import EatsPage from './features/eats/EatsPage';
import ExplorePage from './features/explore/ExplorePage';
import MapPage from './features/map/MapPage';
import ProfilePage from './features/profile/ProfilePage';

interface AppProps {
  initialPath?: string;
  initialRole?: UserRole;
}

const VALID_TABS: ReadonlySet<string> = new Set<TabId>([
  'explore',
  'map',
  'eats',
  'profile',
  'admin',
]);

function resolveTab(pathname: string, role: UserRole): TabId {
  const segment = pathname.replace(/^\/+|\/+$/g, '').split('/')[0] ?? '';
  if (!VALID_TABS.has(segment)) {
    return 'explore';
  }
  if (segment === 'admin' && role !== 'moderator') {
    return 'explore';
  }
  return segment as TabId;
}

function getBrowserPath(fallback?: string): string {
  if (fallback !== undefined) {
    return fallback;
  }
  if (typeof window !== 'undefined') {
    return window.location.pathname;
  }
  return '/explore';
}

export default function App({ initialPath, initialRole = 'student' }: AppProps) {
  const [night, setNight] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.localStorage.getItem('campusquest-theme');
      if (saved) return saved === 'night';
    } catch {
      // Storage can be unavailable in private browsing.
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  const toggleTheme = () => {
    setNight(!night);
    try {
      window.localStorage.setItem('campusquest-theme', night ? 'day' : 'night');
    } catch {
      // Keep the toggle usable for this session.
    }
  };

  const [role, setRole] = useState<UserRole>(initialRole);
  const [pathname, setPathname] = useState<string>(() => getBrowserPath(initialPath));

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    if (role !== 'moderator' && pathname.startsWith('/admin')) {
      window.history.replaceState(null, '', '/explore');
    }
  }, [pathname, role]);

  const activeTab = resolveTab(pathname, role);

  const navigate = (nextPath: `/${TabId}`) => {
    setPathname(nextPath);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
  };

  const handleRoleChange = (nextRole: UserRole) => {
    setRole(nextRole);
    if (nextRole !== 'moderator' && pathname.startsWith('/admin')) {
      navigate('/explore');
    }
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'explore':
        return <ExplorePage onOpenMap={() => navigate('/map')} />;
      case 'map':
        return <MapPage />;
      case 'eats':
        return <EatsPage />;
      case 'profile':
        return <ProfilePage role={role} />;
      case 'admin':
        return <AdminPage />;
    }
  };

  return (
    <div data-theme={night ? 'night' : 'day'} className="quest-shell min-h-dvh bg-surface text-ink">
      <Navbar
        appName={APP_NAME}
        night={night}
        onToggleTheme={toggleTheme}
        activeTab={activeTab}
        role={role}
        onNavigate={navigate}
        onRoleChange={handleRoleChange}
      />

      <main className="mx-auto max-w-6xl px-5 pt-6 pb-28 sm:px-8 sm:pt-10 lg:pb-12">
        {renderPage()}
      </main>
    </div>
  );
}
