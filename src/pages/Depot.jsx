
import { useEffect, useState } from 'react';
import api from '../services/api';

function Depot() {
  const [depots, setDepots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    ambilDepot();
  }, []);

  const ambilDepot = async () => {
    try {
      const response = await api.get('/depot');
      const hasil = response.data;
      setDepots(Array.isArray(hasil) ? hasil : hasil.data || []);
    } catch (err) {
      setError('Gagal mengambil data depot. Pastikan backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Data Depot Air Minum</h1>
      <p className="npm-text">NPM: 2428240155</p>

      <div className="content-card">
        {loading && <p>Memuat data...</p>}

        {error && <p className="message-error">{error}</p>}

        {!loading && !error && (
          <>
            {depots.length > 0 ? (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Kode Depot</th>
                      <th>Nama Depot</th>
                    </tr>
                  </thead>
                  <tbody>
                    {depots.map((depot) => (
                      <tr key={depot._id}>
                        <td>{depot.kode}</td>
                        <td>{depot.nama}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="empty-message">Belum ada data depot.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Depot;
