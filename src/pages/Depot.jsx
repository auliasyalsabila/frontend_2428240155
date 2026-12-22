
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

  const isAdmin = user?.role === 'admin';

  const [form, setForm] = useState({
    nama: '',
    alamat: '',
  });

  const ambilDepot = async () => {
    try {
      const response = await api.get('/depot');
      const hasil = response.data;
      setDepots(Array.isArray(hasil) ? hasil : hasil.data || []);
      setError('');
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
      nama: '',
      alamat: '',
    });
    setEditId(null);
  };

  const handleEdit = (depot) => {
    setEditId(depot._id);

    setForm({
      nama: depot.nama || '',
      alamat: depot.alamat || '',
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

    if (!form.nama.trim() || !form.alamat.trim()) {
      setError('Nama dan alamat depot wajib diisi.');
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

      {isAdmin && (
        <div className="content-card">
          <h2>{editId ? 'Edit Depot' : 'Tambah Depot'}</h2>

          <form onSubmit={handleSubmit}>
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

            <div className="form-group">
              <label>Alamat Depot</label>
              <textarea
                name="alamat"
                value={form.alamat}
                onChange={handleChange}
                placeholder="Masukkan alamat lengkap depot"
                rows="4"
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
                  <th>Alamat Depot</th>
                  {isAdmin && <th>Aksi</th>}
                </tr>
              </thead>

              <tbody>
                {depots.map((depot) => (
                  <tr key={depot._id}>
                    <td>{depot.kode}</td>
                    <td>{depot.nama}</td>
                    <td>{depot.alamat || 'Alamat belum tersedia'}</td>

                    {isAdmin && (
                      <td>
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => handleEdit(depot)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => handleDelete(depot._id)}
                        >
                          Hapus
                        </button>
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
