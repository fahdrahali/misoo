import { Link, NavLink } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.svg';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="container header__content">
        <Link to="/" className="logo">
          <img src={logo} alt="Misoo" />
        </Link>
        <nav className="nav">
          <NavLink to="/" end>
            Shop
          </NavLink>
          <NavLink to="/cart">Cart</NavLink>
          {user && <NavLink to="/profile">Profile</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
        </nav>
        <div className="header__actions">
          {user ? (
            <button type="button" onClick={logout} className="btn btn--ghost">
              Sign out
            </button>
          ) : (
            <NavLink to="/login" className="btn btn--ghost">
              Sign in
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
