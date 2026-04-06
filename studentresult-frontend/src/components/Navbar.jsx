import { Link, useNavigate, useLocation } from 'react-router-dom';
import { GraduationCap, LogOut, LayoutDashboard, ShieldCheck, Home } from 'lucide-react';
import { getSession, clearSession } from '../services/api';

const Navbar = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const user      = getSession();

  const handleLogout = () => {
    clearSession();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      background: 'rgba(15,23,42,0.9)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      padding: '0 2rem',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', color: 'var(--text-primary)', textDecoration: 'none' }}>
        <div style={{ background: 'var(--accent-primary)', padding: '0.4rem', borderRadius: '8px', display: 'flex' }}>
          <GraduationCap size={20} color="white" />
        </div>
        <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em' }}>EduResult</span>
      </Link>

      {/* Nav Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        <NavLink to="/"          icon={<Home size={15} />}          label="Home"      active={isActive('/')} />
        {user?.role === 'STUDENT' && (
          <NavLink to="/dashboard" icon={<LayoutDashboard size={15} />} label="My Results" active={isActive('/dashboard')} />
        )}
        {user?.role === 'ADMIN' && (
          <NavLink to="/admin"     icon={<ShieldCheck size={15} />}     label="Admin"     active={isActive('/admin')} />
        )}
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {user ? (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user.username}</span>
              <span style={{
                fontSize: '0.65rem',
                fontWeight: 600,
                padding: '0.1rem 0.4rem',
                borderRadius: '4px',
                background: user.role === 'ADMIN' ? 'rgba(234,179,8,0.15)' : 'rgba(99,102,241,0.15)',
                color: user.role === 'ADMIN' ? '#EAB308' : 'var(--accent-primary)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>{user.role}</span>
            </div>
            <button onClick={handleLogout} className="btn-secondary" style={{ padding: '0.5rem 0.875rem', fontSize: '0.875rem', gap: '0.375rem' }}>
              <LogOut size={15} /> Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>Sign In</Link>
        )}
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, label, active }) => (
  <Link to={to} style={{
    display: 'flex', alignItems: 'center', gap: '0.375rem',
    padding: '0.4rem 0.75rem', borderRadius: '6px', fontSize: '0.875rem',
    fontWeight: active ? 600 : 400,
    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
    background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
    textDecoration: 'none', transition: 'all 0.2s',
  }}>
    {icon} {label}
  </Link>
);

export default Navbar;
