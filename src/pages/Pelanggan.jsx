
import { useEffect, useState } from 'react';
import api from '../services/api';

function Pelanggan() {
  const [pelanggan, setPelanggan] = useState([]);
  const [form, setForm] = useState({
    nama: '',
    noHp: '',
    alamat: '',
    noRumah: '',
  });

  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const ambilPelanggan = async () => {
    try {
      const response = await api.get('/pelanggan');
      setPelanggan(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Gagal mengambil data pelanggan.'
      );
    }
  };

  useEffect(() => {
    ambilPelanggan();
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
      noHp: '',
      alamat: '',
      noRumah: '',
    });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editId) {
        await api.put(`/pelanggan/${editId}`, form);
        setSuccess('Data pelanggan berhasil diperbarui.');
      } else {
        await api.post('/pelanggan', form);
        setSuccess('Pelanggan berhasil ditambahkan.');
      }

      resetForm();
      await ambilPelanggan();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Gagal menyimpan data pelanggan.'
      );
    }
  };

  const handleEdit = (item) => {
    setForm({
      nama: item.nama || '',
      noHp: item.noHp || '',
      alamat: item.alamat || '',
      noRumah: item.noRumah || '',
    });

    setEditId(item._id);
    setError('');
    setSuccess('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus pelanggan ini?')) return;

    setError('');
    setSuccess('');

    try {
      await api.delete(`/pelanggan/${id}`);
      setSuccess('Data pelanggan berhasil dihapus.');
      await ambilPelanggan();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Gagal menghapus pelanggan.'
      );
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Data Pelanggan</h1>
      <p className="npm-text">NPM: 2428240155</p>

      <div className="content-card">
        <h2>{editId ? 'Edit Pelanggan' : 'Tambah Pelanggan'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nama Pelanggan</label>
            <input
              type="text"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan nama pelanggan"
              required
            />
          </div>

          <div className="form-group">
            <label>Nomor HP</label>
            <input
              type="tel"
              name="noHp"
              value={form.noHp}
              onChange={handleChange}
              placeholder="Masukkan nomor HP"
              required
            />
          </div>

          <div className="form-group">
            <label>Alamat</label>
            <input
              type="text"
              name="alamat"
              value={form.alamat}
              onChange={handleChange}
              placeholder="Masukkan alamat"
              required
            />
          </div>

          <div className="form-group">
            <label>Nomor Rumah</label>
            <input
              type="text"
              name="noRumah"
              value={form.noRumah}
              onChange={handleChange}
              placeholder="Masukkan nomor rumah"
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            {editId ? 'Simpan Perubahan' : 'Tambah Pelanggan'}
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

      {error && <p className="message-error">{error}</p>}
      {success && <p className="message-success">{success}</p>}

      <div className="content-card">
        <h2>Daftar Pelanggan</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID Pelanggan</th>
                <th>Nama</th>
                <th>No. HP</th>
                <th>Alamat</th>
                <th>No. Rumah</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {pelanggan.length > 0 ? (
                pelanggan.map((item) => (
                  <tr key={item._id}>
                    <td>{item.idPelanggan}</td>
                    <td>{item.nama}</td>
                    <td>{item.noHp}</td>
                    <td>{item.alamat}</td>
                    <td>{item.noRumah}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => handleDelete(item._id)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-message">
                    Belum ada data pelanggan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Pelanggan;
