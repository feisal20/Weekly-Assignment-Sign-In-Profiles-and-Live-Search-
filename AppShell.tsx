import { Compass, Home, Users } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { getEnabledModules } from '../modules';
import { useAuth } from '../auth/AuthProvider';
import { Link } from 'react-router-dom';

export function AppShell() {
  const enabledModules = getEnabledModules();
  const { user, logout } = useAuth();
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand"><span className="brand-mark">c.</span><span>commonplace</span></NavLink>
        <nav className="top-navigation" aria-label="Main navigation">
          <NavLink to="/" end><Home size={17} /> <span>Home</span></NavLink>
          <NavLink to="/communities"><Users size={17} /> <span>Communities</span></NavLink>
          {enabledModules.map((module) => <NavLink key={module.id} to={module.path}>{module.icon ? <module.icon size={17} /> : <Compass size={17} />}<span>{module.navigationLabel ?? module.name}</span></NavLink>)}
        </nav>
        <div className="header-account">{user ? <><Link className="header-profile" to="/profile">{user.name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()} <span>{user.name}</span></Link><button className="header-auth-button" type="button" onClick={logout}>Sign out</button></> : <><Link className="header-auth-link" to="/login">Sign in</Link><Link className="header-auth-button" to="/register">Sign up</Link></>}</div>
      </header>
      <main className="page-container"><Outlet /></main>
      <footer className="footer">A place to find your people. <span>© {new Date().getFullYear()} commonplace</span></footer>
    </div>
  );
}
