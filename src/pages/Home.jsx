
import { Link } from 'react-router-dom';

function Home() {
  const token = localStorage.getItem('token');

  return (
    <div className="page-container home-page">

      <div className="home-hero">
        <p className="home-label">DEPOT AIR MINUM</p>

        <h1>Selamat Datang!</h1>

        <p>
          Kelola informasi depot air minum dan pesanan galon
          dengan lebih mudah melalui satu aplikasi.
        </p>

        <div className="home-buttons">
          <Link to="/depot" className="home-button">
            Lihat Data Depot
          </Link>

          <Link to="/pesanan" className="home-button home-button-outline">
            Lihat Pesanan
          </Link>
        </div>
      </div>

      <div className="home-section">
        <h2>Menu Aplikasi</h2>
        <p className="home-subtitle">
          Pilih menu untuk mengakses fitur aplikasi.
        </p>

        <div className="home-menu-grid">
          <Link to="/depot" className="home-menu-card">
            <div className="home-icon">🏪</div>
            <h3>Data Depot</h3>
            <p>Melihat dan mengelola informasi depot air minum.</p>
            <span>Buka Menu →</span>
          </Link>

          <Link to="/pesanan" className="home-menu-card">
            <div className="home-icon">📋</div>
            <h3>Data Pesanan</h3>
            <p>Melihat dan mengelola pesanan galon pelanggan.</p>
            <span>Buka Menu →</span>
          </Link>

          {token && (
            <Link to="/dashboard" className="home-menu-card">
              <div className="home-icon">📊</div>
              <h3>Dashboard Staf</h3>
              <p>Melihat ringkasan data depot dan pesanan.</p>
              <span>Buka Menu →</span>
            </Link>
          )}

          {!token && (
            <Link to="/login" className="home-menu-card">
              <div className="home-icon">🔐</div>
              <h3>Login</h3>
              <p>Masuk ke akun untuk menggunakan aplikasi.</p>
              <span>Masuk Sekarang →</span>
            </Link>
          )}
        </div>
      </div>

      <div className="home-footer">
        <p>Depot Air Minum | NPM: 2428240155</p>
      </div>

    </div>
  );
}

export default Home;
