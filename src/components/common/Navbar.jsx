import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { FiActivity, FiLogOut, FiMenu, FiMoon, FiSun, FiUser, FiX } from 'react-icons/fi';
import { FaDumbbell } from 'react-icons/fa';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = user
    ? [
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'Workouts', to: '/workouts' },
        { label: 'Diet', to: '/diet' },
        { label: 'Exercises', to: '/exercises' },
        { label: 'Plans', to: '/plans' },
      ]
    : [
        { label: 'Services', to: '/about' },
        { label: 'Trainers', to: '/trainers' },
        { label: 'Plans', to: '/plans' },
        { label: 'Contact', to: '/contact' },
      ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] transition-all duration-300 ${
      isActive
        ? 'bg-primary-600 text-white shadow-glow'
        : 'text-slate-300 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 py-2 font-tech shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-14 items-center justify-between gap-5">
          <Link to={user ? '/dashboard' : '/'} className="group flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary-400/35 bg-gradient-to-br from-primary-600 to-primary-500 text-white shadow-[0_12px_30px_rgba(124,58,237,0.28)] transition-transform duration-300 group-hover:-translate-y-0.5">
              <FaDumbbell size={18} />
            </div>
            <div>
              <span className="block text-xl font-black leading-none tracking-tight text-white transition-colors group-hover:text-primary-100">GYMVERSE</span>
              <span className="mt-1 block text-[10px] font-black uppercase tracking-[0.28em] text-primary-300">Elite Fitness</span>
            </div>
          </Link>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={navLinkClass}>
                  {item.label}
                </NavLink>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-primary-500/50 hover:text-primary-300"
              aria-label="Toggle theme"
            >
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-4 text-white transition-all hover:border-primary-500/50"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary-600 to-primary-400 text-sm font-black">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[130px] truncate text-xs font-black uppercase tracking-widest">{user.name}</span>
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-4 w-64 overflow-hidden rounded-3xl border border-white/10 bg-[#181818]/95 p-3 shadow-luxury backdrop-blur-2xl">
                    <div className="border-b border-white/10 px-4 py-4">
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary-300">Signed in</p>
                      <p className="mt-1 truncate text-sm font-black text-white">{user.email}</p>
                    </div>
                    <Link to="/profile" onClick={handleLinkClick} className="mt-2 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-slate-200 hover:bg-white/10 hover:text-white">
                      <FiUser /> Account
                    </Link>
                    <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-primary-300 hover:bg-primary-500/10">
                      <FiLogOut /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-widest text-slate-200 hover:text-white">
                  Login
                </Link>
                <Link to="/register" className="btn-primary rounded-full px-6 py-2.5">
                  Join Now <FiActivity />
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <button type="button" onClick={toggleTheme} className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-200">
              {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <button type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="rounded-full bg-primary-600 p-3 text-white shadow-glow">
              {mobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#080808]/95 px-5 py-6 shadow-luxury lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={handleLinkClick} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
            {user && (
              <Link to="/profile" onClick={handleLinkClick} className="rounded-full px-4 py-3 text-[11px] font-black uppercase tracking-[0.16em] text-slate-300">
                Account
              </Link>
            )}
          </div>
          <div className="mt-5 grid gap-3">
            {user ? (
              <button onClick={handleLogout} className="btn-secondary justify-center rounded-full">Logout</button>
            ) : (
              <>
                <Link to="/login" onClick={handleLinkClick} className="btn-secondary justify-center rounded-full">Login</Link>
                <Link to="/register" onClick={handleLinkClick} className="btn-primary justify-center rounded-full">Start Training</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
