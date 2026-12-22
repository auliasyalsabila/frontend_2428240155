
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>Depot Air Minum</h2>
        <small>NPM: 2428240155</small>
      </div>

      <div className="navbar-menu">
        <Link to="/">Home</Link>

        {token && user?.role === 'admin' && (
          <Link to="/dashboard">Dashboard</Link>
        )}

        {token && (
          <>
            <Link to="/depot">Depot</Link>
            <Link to="/pesanan">Pesanan</Link>
          </>
        )}

        {token && user?.role === 'admin' && (
          <Link to="/pelanggan">Pelanggan</Link>
        )}

        {!token ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
