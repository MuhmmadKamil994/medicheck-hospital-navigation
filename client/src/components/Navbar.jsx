import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';

function PinIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="#0E7C7B" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
    </svg>
  );
}

const linkCls = ({ isActive }) =>
  `mc-link pb-[3px] ${
    isActive
      ? 'text-ink font-bold border-b-[2.5px] border-amber'
      : 'text-muted hover:text-ink'
  }`;

/**
 * Sticky navbar with a mobile hamburger menu.
 * Guests see Login / Create account; users see avatar + Logout.
 */
export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const initials = user?.fullName
    ? user.fullName.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="no-print sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-line shadow-[0_2px_14px_rgba(11,79,108,.06)]">
      <div className="max-w-[1080px] mx-auto flex items-center justify-between px-5 min-[860px]:px-7 py-[13px]">
        <Link to="/" className="flex items-center gap-[11px]" aria-label="MediCheck home" onClick={closeMenu}>
          <Logo />
          <span className="leading-none">
            <span className="block font-extrabold text-[22px] text-ink-deep">MediCheck</span>
            <span className="block text-[9.5px] font-bold tracking-[1.4px] text-faint mt-[3px]">
              SYMPTOMS → RIGHT HOSPITAL
            </span>
          </span>
        </Link>

        <nav className="hidden min-[860px]:flex gap-[26px] text-sm font-medium" aria-label="Primary">
          <NavLink to="/" end className={linkCls}>Symptom Checker</NavLink>
          <NavLink to="/hospitals" className={linkCls}>Find Hospitals</NavLink>
          <a href="/#how-it-works" className="mc-link text-muted hover:text-ink">How It Works</a>
          <NavLink to="/dashboard" className={linkCls}>My Dashboard</NavLink>
        </nav>

        <div className="flex items-center gap-[12px]">
          <span className="hidden min-[860px]:flex items-center gap-[6px] text-[13px] font-semibold text-ink bg-sand border border-amber-line px-[14px] py-[7px] rounded-full">
            <PinIcon /> Bahawalpur
          </span>

          {isAuthenticated ? (
            <div className="hidden min-[860px]:flex items-center gap-2">
              <Link
                to="/dashboard"
                className="w-9 h-9 rounded-full bg-amber text-white flex items-center justify-center font-bold text-sm mc-btn hover:bg-ink"
                title={user?.fullName || 'My dashboard'}
              >
                {initials}
              </Link>
              <button
                onClick={handleLogout}
                className="mc-btn text-[13.5px] font-semibold text-muted hover:text-ink px-3 py-[9px] shadow-none bg-transparent"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden min-[860px]:flex items-center gap-2">
              <Link
                to="/login"
                className="mc-btn text-[13.5px] font-bold text-white bg-ink px-[22px] py-[11px] rounded-[10px] shadow-none hover:bg-ink-deep"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="mc-btn text-[13.5px] font-bold text-white bg-amber px-[20px] py-[11px] rounded-[10px] hover:bg-ink"
              >
                Create account
              </Link>
            </div>
          )}

          <button
            type="button"
            className="min-[860px]:hidden w-11 h-11 grid place-items-center rounded-[10px] border border-line text-ink-deep text-[22px] leading-none"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="min-[860px]:hidden border-t border-line bg-white px-5 py-4 flex flex-col gap-1 text-[15px] font-semibold mc-pop"
          aria-label="Mobile"
        >
          <NavLink to="/" end className="py-2.5 text-ink" onClick={closeMenu}>Symptom Checker</NavLink>
          <NavLink to="/hospitals" className="py-2.5 text-ink" onClick={closeMenu}>Find Hospitals</NavLink>
          <a href="/#how-it-works" className="py-2.5 text-ink" onClick={closeMenu}>How It Works</a>
          <NavLink to="/dashboard" className="py-2.5 text-ink" onClick={closeMenu}>My Dashboard</NavLink>
          <div className="border-t border-line mt-2 pt-4 flex gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={closeMenu} className="mc-btn flex-1 bg-amber text-white py-3 rounded-[10px] text-center">
                  {user?.fullName || 'My dashboard'}
                </Link>
                <button onClick={handleLogout} className="mc-btn flex-1 border-2 border-amber text-ink bg-white py-3 rounded-[10px] shadow-none">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={closeMenu} className="mc-btn flex-1 border-2 border-amber text-ink bg-white py-3 rounded-[10px] text-center shadow-none">
                  Login
                </Link>
                <Link to="/register" onClick={closeMenu} className="mc-btn flex-1 bg-amber text-white py-3 rounded-[10px] text-center">
                  Create account
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
