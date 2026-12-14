
import { useEffect, useState } from 'react';
import api from '../services/api';

function Pesanan() {
  const [pesanan, setPesanan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    ambilPesanan();
  }, []);

  const ambilPesanan = async () => {
    try {
      const response = await api.get('/pesanan-galon');
      const hasil = response.data;
      setPesanan(Array.isArray(hasil) ? hasil : hasil.data || []);
    } catch (err) {
      setError('Gagal mengambil data pesanan. Pastikan backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Data Pesanan Galon</h1>
      <p className="npm-text">NPM: 2428240155</p>

      <div className="content-card">
        {loading && <p>Memuat data...</p>}

        {error && <p className="message-error">{error}</p>}

        {!loading && !error && (
          <>
            {pesanan.length > 0 ? (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>No. Pesanan</th>
                      <th>Nama Pelanggan</th>
                      <th>Jumlah Galon</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pesanan.map((item) => (
                      <tr key={item._id}>
                        <td>{item.noPesanan}</td>
                        <td>{item.namaPelanggan}</td>
                        <td>{item.jumlahGalon}</td>
                        <td>{item.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="empty-message">Belum ada data pesanan.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Pesanan;
