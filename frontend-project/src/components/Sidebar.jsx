import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [openMenu, setOpenMenu] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Farmer', path: '/dashboard/farmer' },
    { label: 'Cooperative', path: '/dashboard/cooperative' },
    { label: 'Delivery', path: '/dashboard/delivery' },
    { label: 'Reports', path: '/dashboard/reports' },
  ];

  const renderNavItems = (onClick = () => {}) => (
    <div className="space-y-2">
      {navItems.map((item) => {
        const active = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => {
              navigate(item.path);
              onClick();
            }}
            className={`block w-full rounded-md px-4 py-3 text-left text-sm font-semibold transition ${
              active
                ? 'bg-amber-400 text-emerald-950'
                : 'text-emerald-50 hover:bg-emerald-800 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <>
      <aside className="app-sidebar hidden min-h-screen w-64 shrink-0 flex-col bg-emerald-950 text-white md:flex">
        <div className="border-b border-emerald-800 p-6">
          <button onClick={() => navigate('/dashboard')} className="text-left">
            <h1 className="text-2xl font-bold">CCSMS</h1>
            <p className="mt-1 text-xs text-emerald-200">Crop Sales Management</p>
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          {renderNavItems()}

          <div className="border-t border-emerald-800 pt-4">
            <p className="mb-3 truncate text-sm text-emerald-100">{user?.username}</p>
            <button
              onClick={handleLogout}
              className="w-full rounded-md bg-amber-500 px-4 py-2 text-sm font-bold text-emerald-950 hover:bg-amber-400"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <header className="app-sidebar bg-emerald-950 text-white md:hidden">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={() => navigate('/dashboard')} className="text-left text-xl font-bold">
            CCSMS
          </button>
          <button
            onClick={() => setOpenMenu((value) => !value)}
            className="rounded-md border border-emerald-700 px-3 py-2 text-sm font-semibold"
          >
            Menu
          </button>
        </div>

        {openMenu && (
          <div className="space-y-3 border-t border-emerald-800 px-4 py-4">
            {renderNavItems(() => setOpenMenu(false))}
            <button
              onClick={handleLogout}
              className="w-full rounded-md bg-amber-500 px-4 py-2 text-left text-sm font-bold text-emerald-950"
            >
              Logout
            </button>
          </div>
        )}
      </header>
    </>
  );
};

export default Sidebar;
