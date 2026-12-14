import compass from '../../../../assets/sprites/quest-compass.png';
import RetroButton from './RetroButton';

export type TabId = 'explore' | 'map' | 'eats' | 'profile' | 'admin';
export type UserRole = 'student' | 'moderator';

export interface NavItem {
  id: TabId;
  label: string;
  path: `/${TabId}`;
  moderatorOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'explore', label: 'Explore', path: '/explore' },
  { id: 'map', label: 'Map', path: '/map' },
  { id: 'eats', label: 'Eats', path: '/eats' },
  { id: 'profile', label: 'Profile', path: '/profile' },
  { id: 'admin', label: 'Admin', path: '/admin', moderatorOnly: true },
];

interface NavbarProps {
  appName: string;
  night: boolean;
  onToggleTheme: () => void;
  activeTab: TabId;
  role: UserRole;
  onNavigate: (path: `/${TabId}`) => void;
  onRoleChange: (role: UserRole) => void;
}

function TabIcon({ id }: { id: TabId }) {
  const cls = 'h-5 w-5 shrink-0';
  switch (id) {
    case 'explore':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
    case 'map':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M12 21s-6-5.6-6-10a6 6 0 1 1 12 0c0 4.4-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    case 'eats':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M4 3v7a4 4 0 0 0 4 4v7" />
          <path d="M8 3v7" />
          <path d="M16 3v18" />
          <path d="M20 3v6a4 4 0 0 1-4 4" />
        </svg>
      );
    case 'profile':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={cls}
          aria-hidden="true"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'admin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M12 3 5 6v6c0 5 3.2 8.4 7 9 3.8-.6 7-4 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.8 1.8 3.5-3.8" />
        </svg>
      );
  }
}

export default function Navbar({
  appName,
  night,
  onToggleTheme,
  activeTab,
  role,
  onNavigate,
  onRoleChange,
}: NavbarProps) {
  const visibleItems = NAV_ITEMS.filter((item) => !item.moderatorOnly || role === 'moderator');

  return (
    <header className="sticky top-0 z-30 border-b-4 border-pixel bg-card">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-4 sm:px-8">
        <a
          href="/explore"
          className="flex items-center gap-2"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/explore');
          }}
        >
          <img src={compass} alt="" className="pixel-art size-8 sm:size-12" />
          <h1 className="font-pixel text-[10px] sm:text-base">
            <span className="sr-only">{appName}</span>
            <span aria-hidden="true">
              CampusQuest
              <span className="mt-2 block text-[8px] text-muted sm:text-[10px]">
                Jhalwa Edition
              </span>
            </span>
          </h1>
        </a>
        <nav
          aria-label="Primary navigation"
          className="fixed inset-x-0 bottom-0 flex justify-evenly border-t-4 border-pixel bg-card pb-[env(safe-area-inset-bottom)] lg:static lg:gap-1 lg:border-0 lg:pb-0"
        >
          {visibleItems.map((item) => (
            <a
              key={item.id}
              href={item.path}
              aria-current={activeTab === item.id ? 'page' : undefined}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(item.path);
              }}
              className="flex flex-1 flex-col items-center justify-center gap-1 py-3 text-xs font-bold text-muted hover:text-ink aria-[current=page]:bg-highlight aria-[current=page]:text-[#182537] lg:flex-none lg:flex-row lg:gap-2 lg:px-2 lg:whitespace-nowrap lg:text-sm xl:px-3"
            >
              <TabIcon id={item.id} />
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <div
            className="flex border-2 border-pixel text-xs font-bold"
            role="group"
            aria-label="Active role preview"
          >
            {(['student', 'moderator'] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={role === value}
                onClick={() => onRoleChange(value)}
                className="cursor-pointer px-1.5 py-2.5 hover:underline aria-pressed:bg-ink aria-pressed:text-card sm:px-3"
              >
                {value === 'student' ? 'Student' : 'Mod'}
              </button>
            ))}
          </div>
          <RetroButton
            variant="neutral"
            aria-label="Night mode"
            aria-pressed={night}
            onClick={onToggleTheme}
            className="grid size-8 place-items-center p-0"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-5" fill="currentColor">
              <path
                d={
                  night
                    ? 'M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM5 5h6v6H5zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2z'
                    : 'M6 1h4v2H8v5h2v2h5v2h-2v2h-3v1H5v-2H3v-2H1V6h2V3h3z'
                }
              />
            </svg>
          </RetroButton>
        </div>
      </div>
    </header>
  );
}
