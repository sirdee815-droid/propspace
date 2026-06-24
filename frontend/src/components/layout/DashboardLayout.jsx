import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/dashboard/listings', label: 'My Listings' },
  { to: '/dashboard/new', label: '+ New Listing' },
  { to: '/dashboard/profile', label: 'Account Settings' },
];

const DashboardLayout = () => (
  <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
    <aside className="w-full md:w-52 shrink-0">
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `px-4 py-2.5 rounded-lg text-sm font-medium transition ${
                isActive ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
    <main className="flex-1">
      <Outlet />
    </main>
  </div>
);

export default DashboardLayout;
