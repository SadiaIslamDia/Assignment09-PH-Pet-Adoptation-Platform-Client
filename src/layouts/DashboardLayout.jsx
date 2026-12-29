import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ClipboardList,
  Heart,
  Home,
  ListChecks,
  LogOut,
  Menu,
  PawPrint,
  PlusCircle,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from '../components/common/ThemeToggle';

const sidebarLinks = [
  { to: '/dashboard/my-requests', label: 'My Requests', icon: ClipboardList },
  { to: '/dashboard/add-pet', label: 'Add Pet', icon: PlusCircle },
  { to: '/dashboard/my-listings', label: 'My Listings', icon: ListChecks },
  { to: '/dashboard/wishlist', label: 'Wishlist', icon: Heart },
];

export default function DashboardLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success('Signed out successfully');
      navigate('/');
    } catch {
      toast.error('Failed to sign out');
    }
  };

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'bg-teal-600 text-white shadow-sm'
        : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800'
    }`;

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <Link
          to="/"
          className="mb-6 flex items-center gap-2.5 px-2 font-bold text-stone-900 dark:text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
            <PawPrint className="h-5 w-5" />
          </span>
          <span className="text-lg">HappyTails</span>
        </Link>

        <nav className="space-y-1.5" aria-label="Dashboard navigation">
          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setDrawerOpen(false)}
                className={navClass}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-stone-200 pt-4 dark:border-stone-800">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-left text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/50"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-stone-50 dark:bg-stone-950">
      <aside className="hidden w-64 shrink-0 border-r border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900 lg:block">
        {sidebarContent}
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-stone-950/50"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 bg-white shadow-xl dark:bg-stone-900">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close dashboard menu"
              className="absolute right-3 top-4 rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-stone-200 bg-white px-4 dark:border-stone-800 dark:bg-stone-900 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open dashboard menu"
              className="rounded-lg border border-stone-200 p-2 text-stone-700 dark:border-stone-700 dark:text-stone-200 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-stone-600 dark:text-stone-400">
              Signed in as{' '}
              <strong className="text-stone-900 dark:text-stone-100">
                {user?.displayName || user?.email}
              </strong>
            </span>
          </div>
          <ThemeToggle />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
