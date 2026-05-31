import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'DU';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="nav-logo">
          <span>JOB</span><span className="logo-glow">TRACKR</span>
        </div>

        <div className="nav-tabs">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}>
            Dashboard
          </NavLink>
          <NavLink to="/jobs" className={({ isActive }) => `nav-tab ${isActive ? 'active' : ''}`}>
            Applications
          </NavLink>
          <NavLink to="/add" className={({ isActive }) => `nav-tab add-tab ${isActive ? 'active' : ''}`}>
            + Add Job
          </NavLink>
        </div>

        <div className="nav-user">
          <div className="nav-avatar" title={user?.name}>{initials}</div>
          <span className="nav-name">{user?.name?.split(' ')[0]}</span>
          <button className="logout-btn" onClick={handleLogout}>EXIT</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
