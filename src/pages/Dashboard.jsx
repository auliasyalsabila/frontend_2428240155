
import { useEffect, useState } from 'react';
import api from '../services/api';

function Dashboard() {
  const [totalDepot, setTotalDepot] = useState(0);
  const [totalPesanan, setTotalPesanan] = useState(0);
  const [menunggu, setMenunggu] = useState(0);
  const [diproses, setDiproses] = useState(0);
  const [selesai, setSelesai] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    ambilRingkasan();
  }, []);

  const ambilRingkasan = async () => {
    try {
      const [depotResponse, pesananResponse] = await Promise.all([
        api.get('/depot'),
        api.get('/pesanan-galon'),
      ]);

      const depots = Array.isArray(depotResponse.data)
        ? depotResponse.data
        : depotResponse.data.data || [];

      const pesanans = Array.isArray(pesananResponse.data)
        ? pesananResponse.data
        : pesananResponse.data.data || [];

      setTotalDepot(depots.length);
      setTotalPesanan(pesanans.length);
      setMenunggu(pesanans.filter(p => p.status === 'Menunggu').length);
      setDiproses(pesanans.filter(p => p.status === 'Diproses').length);
      setSelesai(pesanans.filter(p => p.status === 'Selesai').length);
    } catch (err) {
      setError('Gagal mengambil ringkasan data.');
    } finally {
      setLoading(false);
    }
  };

  const kartu = [
    { judul: 'Total Depot', jumlah: totalDepot },
    { judul: 'Total Pesanan', jumlah: totalPesanan },
    { judul: 'Menunggu', jumlah: menunggu },
    { judul: 'Diproses', jumlah: diproses },
    { judul: 'Selesai', jumlah: selesai },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard Staf</h1>
      <p className="npm-text">NPM: 2428240155</p>

      {loading && <p>Memuat dashboard...</p>}
      {error && <p className="message-error">{error}</p>}

      {!loading && !error && (
        <div className="dashboard-grid">
          {kartu.map((item) => (
            <div className="content-card" key={item.judul}>
              <h3>{item.judul}</h3>
              <h1>{item.jumlah}</h1>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
