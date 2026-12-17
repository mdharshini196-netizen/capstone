import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand">Women Support Portal</Link>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/resources">Resources</NavLink>
          {token ? (
            <>
              <NavLink to="/admin">Dashboard</NavLink>
              <button className="link-btn" onClick={handleLogout}>Log out</button>
            </>
          ) : (
            <NavLink to="/admin/login">Admin login</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
