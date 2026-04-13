import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/auth');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <header className="site-header">
      <div className="header-brand">
        <Link to="/">
          <span className="brand-devanagari">कालपत्र</span>
          <span className="brand-english">KaalPatra</span>
        </Link>
      </div>

      <nav className="header-nav">
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/history" className="nav-link">Memory</Link>
      </nav>

      <div className="header-user">
        <span className="user-email">{user?.email}</span>
        <button onClick={handleLogout} className="btn-logout">Sign Out</button>
      </div>
    </header>
  );
};

export default Header;
