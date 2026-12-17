
import { useEffect, useState } from 'react';
import api from '../services/api';

function Depot() {
  const [depots, setDepots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editId, setEditId] = useState(null);

  const [user] = useState(() => {
    return JSON.parse(localStorage.getItem('user') || 'null');
  });

  const [form, setForm] = useState({
    kode: '',
    nama: '',
  });

  const ambilDepot = async () => {
    try {
      const response = await api.get('/depot');
      const hasil = response.data;
      setDepots(Array.isArray(hasil) ? hasil : hasil.data || []);
    } catch (err) {
      setError('Gagal mengambil data depot.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    ambilDepot();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setForm({
      kode: '',
      nama: '',
    });
    setEditId(null);
  };

  const handleEdit = (depot) => {
    setEditId(depot._id);
    setForm({
      kode: depot.kode,
      nama: depot.nama,
    });

    setError('');
    setSuccess('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const yakin = window.confirm('Yakin ingin menghapus depot ini?');

    if (!yakin) return;

    try {
      await api.delete(`/depot/${id}`);
      setSuccess('Depot berhasil dihapus!');
      setError('');
      await ambilDepot();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal menghapus depot.'
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.kode.trim() || !form.nama.trim()) {
      setError('Kode dan nama depot wajib diisi.');
      return;
    }

    try {
      if (editId) {
        await api.put(`/depot/${editId}`, form);
        setSuccess('Depot berhasil diperbarui!');
      } else {
        await api.post('/depot', form);
        setSuccess('Depot berhasil ditambahkan!');
      }

      resetForm();
      await ambilDepot();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal menyimpan depot.'
      );
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Data Depot Air Minum</h1>
      <p className="npm-text">NPM: 2428240155</p>

      {user && (
        <div className="content-card">
          <h2>{editId ? 'Edit Depot' : 'Tambah Depot'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Kode Depot</label>
              <input
                type="text"
                name="kode"
                value={form.kode}
                onChange={handleChange}
                placeholder="Masukkan kode depot"
                required
              />
            </div>

            <div className="form-group">
              <label>Nama Depot</label>
              <input
                type="text"
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Masukkan nama depot"
                required
              />
            </div>

            <button type="submit" className="btn-primary">
              {editId ? 'Simpan Perubahan' : 'Simpan Depot'}
            </button>

            {editId && (
              <button
                type="button"
                className="btn-primary"
                onClick={resetForm}
              >
                Batal
              </button>
            )}
          </form>
        </div>
      )}

      <div className="content-card">
        <h2>Daftar Depot</h2>

        {error && <p className="message-error">{error}</p>}
        {success && <p className="message-success">{success}</p>}

        {loading && <p>Memuat data...</p>}

        {!loading && depots.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Kode Depot</th>
                  <th>Nama Depot</th>
                  {user && <th>Aksi</th>}
                </tr>
              </thead>

              <tbody>
                {depots.map((depot) => (
                  <tr key={depot._id}>
                    <td>{depot.kode}</td>
                    <td>{depot.nama}</td>

                    {user && (
                      <td>
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => handleEdit(depot)}
                        >
                          Edit
                        </button>

                        {user.role === 'admin' && (
                          <button
                            type="button"
                            className="btn-primary"
                            onClick={() => handleDelete(depot._id)}
                          >
                            Hapus
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : !loading ? (
          <p className="empty-message">Belum ada data depot.</p>
        ) : null}
      </div>
    </div>
  );
}

export default Depot;
