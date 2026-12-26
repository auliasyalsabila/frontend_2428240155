
import { useEffect, useState } from 'react';
import api from '../services/api';

function Dashboard() {
  const [ringkasan, setRingkasan] = useState({
    totalDepot: 0,
    totalPelanggan: 0,
    totalPesanan: 0,
  });

  const [pesananTerbaru, setPesananTerbaru] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    ambilRingkasan();
  }, []);

  const ambilRingkasan = async () => {
    try {
      const [depotResponse, pelangganResponse, pesananResponse] =
        await Promise.all([
          api.get('/depot'),
          api.get('/pelanggan'),
          api.get('/pesanan-galon?page=1&limit=5&sort=-createdAt'),
        ]);

      const depots = Array.isArray(depotResponse.data)
        ? depotResponse.data
        : depotResponse.data.data || [];

      const pelangganData = pelangganResponse.data;
      const pesananData = pesananResponse.data;

      setRingkasan({
        totalDepot: depots.length,
        totalPelanggan: pelangganData.total ?? pelangganData.data?.length ?? 0,
        totalPesanan: pesananData.total ?? pesananData.data?.length ?? 0,
      });

      setPesananTerbaru(pesananData.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Gagal mengambil ringkasan data.'
      );
    } finally {
      setLoading(false);
    }
  };

  const formatTanggal = (tanggal) => {
    if (!tanggal) return '-';

    return new Date(tanggal).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const kartu = [
    { judul: 'Total Depot', jumlah: ringkasan.totalDepot },
    { judul: 'Total Pelanggan', jumlah: ringkasan.totalPelanggan },
    { judul: 'Total Pesanan', jumlah: ringkasan.totalPesanan },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard Staf</h1>
      <p className="npm-text">NPM: 2428240155</p>

      {loading && <p>Memuat dashboard...</p>}

      {error && <p className="message-error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="dashboard-grid">
            {kartu.map((item) => (
              <div className="content-card" key={item.judul}>
                <h3>{item.judul}</h3>
                <h1>{item.jumlah}</h1>
              </div>
            ))}
          </div>

          <div className="content-card">
            <h2>Pesanan Terbaru</h2>

            {pesananTerbaru.length === 0 ? (
              <p>Belum ada pesanan.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>No. Pesanan</th>
                      <th>Nama Pelanggan</th>
                      <th>Jumlah Galon</th>
                      <th>Cabang Depot</th>
                      <th>Tanggal</th>
                    </tr>
                  </thead>

                  <tbody>
                    {pesananTerbaru.map((pesanan) => (
                      <tr key={pesanan._id}>
                        <td>{pesanan.noPesanan}</td>
                        <td>
                          {pesanan.pelangganId?.nama || '-'}
                        </td>
                        <td>{pesanan.jumlahGalon}</td>
                        <td>
                          {pesanan.depotId?.nama || '-'}
                        </td>
                        <td>
                          {formatTanggal(pesanan.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
