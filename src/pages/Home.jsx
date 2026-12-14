
function Home() {
  return (
    <div className="page-container">
      <div className="content-card">
        <p className="npm-text">NPM: 2428240155</p>

        <h1 className="page-title">
          Selamat Datang!
        </h1>

        <p className="page-description">
          Aplikasi Depot Air Minum merupakan aplikasi untuk
          mengelola informasi depot air minum dan pesanan galon.
        </p>

        <h3 style={{ color: '#5b1728', marginBottom: '15px' }}>
          Menu Aplikasi
        </h3>

        <p className="page-description">
          <strong>Data Depot</strong><br />
          Melihat informasi depot air minum.
        </p>

        <p className="page-description">
          <strong>Data Pesanan</strong><br />
          Melihat informasi pesanan galon pelanggan.
        </p>

        <p className="page-description">
          <strong>Login dan Register</strong><br />
          Mengakses akun untuk menggunakan aplikasi.
        </p>
      </div>
    </div>
  );
}

export default Home;
