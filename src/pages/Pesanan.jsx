
import { useEffect, useState } from 'react';
import api from '../services/api';

function Pesanan() {
  const [pesanan, setPesanan] = useState([]);
  const [depot, setDepot] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editId, setEditId] = useState(null);

  const [user] = useState(() => {
    return JSON.parse(localStorage.getItem('user') || 'null');
  });

  const [form, setForm] = useState({
    noPesanan: '',
    namaPelanggan: '',
    jumlahGalon: 1,
    status: 'Menunggu',
    alamat: {
      jalan: '',
      rt: '',
    },
    depotId: '',
  });

  const ambilPesanan = async () => {
    try {
      const response = await api.get('/pesanan-galon');
      const hasil = response.data;
      setPesanan(Array.isArray(hasil) ? hasil : hasil.data || []);
    } catch (err) {
      setError('Gagal mengambil data pesanan.');
    } finally {
      setLoading(false);
    }
  };

  const ambilDepot = async () => {
    try {
      const response = await api.get('/depot');
      setDepot(response.data);
    } catch (err) {
      setError('Gagal mengambil data depot.');
    }
  };

  useEffect(() => {
    ambilPesanan();
    ambilDepot();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith('alamat.')) {
      const field = name.split('.')[1];

      setForm((prev) => ({
        ...prev,
        alamat: {
          ...prev.alamat,
          [field]: value,
        },
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const resetForm = () => {
    setForm({
      noPesanan: '',
      namaPelanggan: '',
      jumlahGalon: 1,
      status: 'Menunggu',
      alamat: {
        jalan: '',
        rt: '',
      },
      depotId: '',
    });

    setEditId(null);
  };

  const handleEdit = (item) => {
    setEditId(item._id);

    setForm({
      noPesanan: item.noPesanan || '',
      namaPelanggan: item.namaPelanggan || '',
      jumlahGalon: item.jumlahGalon || 1,
      status: item.status || 'Menunggu',
      alamat: {
        jalan: item.alamat?.jalan || '',
        rt: item.alamat?.rt || '',
      },
      depotId: item.depotId?._id || item.depotId || '',
    });

    setError('');
    setSuccess('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const yakin = window.confirm('Yakin ingin menghapus pesanan ini?');

    if (!yakin) return;

    try {
      await api.delete(`/pesanan-galon/${id}`);
      setSuccess('Pesanan berhasil dihapus!');
      setError('');
      await ambilPesanan();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal menghapus pesanan.'
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.noPesanan.trim() || !form.namaPelanggan.trim()) {
      setError('Nomor pesanan dan nama pelanggan wajib diisi.');
      return;
    }

    if (Number(form.jumlahGalon) < 1) {
      setError('Jumlah galon minimal 1.');
      return;
    }

    if (!form.depotId) {
      setError('Silakan pilih depot.');
      return;
    }

    const data = {
      ...form,
      jumlahGalon: Number(form.jumlahGalon),
    };

    try {
      if (editId) {
        await api.put(`/pesanan-galon/${editId}`, data);
        setSuccess('Pesanan berhasil diperbarui!');
      } else {
        await api.post('/pesanan-galon', data);
        setSuccess('Pesanan berhasil ditambahkan!');
      }

      resetForm();
      await ambilPesanan();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Gagal menyimpan pesanan.'
      );
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Data Pesanan Galon</h1>
      <p className="npm-text">NPM: 2428240155</p>

      <div className="content-card">
        <h2>{editId ? 'Edit Pesanan' : 'Tambah Pesanan'}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nomor Pesanan</label>
            <input
              name="noPesanan"
              value={form.noPesanan}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Nama Pelanggan</label>
            <input
              name="namaPelanggan"
              value={form.namaPelanggan}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Jumlah Galon</label>
            <input
              type="number"
              name="jumlahGalon"
              min="1"
              value={form.jumlahGalon}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <input
              name="status"
              value={form.status}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Alamat Jalan</label>
            <input
              name="alamat.jalan"
              value={form.alamat.jalan}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>RT</label>
            <input
              name="alamat.rt"
              value={form.alamat.rt}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Depot</label>
            <select
              name="depotId"
              value={form.depotId}
              onChange={handleChange}
              required
            >
              <option value="">Pilih Depot</option>
              {depot.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.kode} - {item.nama}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn-primary">
            {editId ? 'Simpan Perubahan' : 'Simpan Pesanan'}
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

        {error && <p className="message-error">{error}</p>}
        {success && <p className="message-success">{success}</p>}
      </div>

      <div className="content-card">
        <h2>Daftar Pesanan</h2>

        {loading && <p>Memuat data...</p>}

        {!loading && pesanan.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>No. Pesanan</th>
                  <th>Nama Pelanggan</th>
                  <th>Jumlah Galon</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {pesanan.map((item) => (
                  <tr key={item._id}>
                    <td>{item.noPesanan}</td>
                    <td>{item.namaPelanggan}</td>
                    <td>{item.jumlahGalon}</td>
                    <td>{item.status}</td>
                    <td>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>

                      {user?.role === 'admin' && (
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => handleDelete(item._id)}
                        >
                          Hapus
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : !loading ? (
          <p className="empty-message">Belum ada data pesanan.</p>
        ) : null}
      </div>
    </div>
  );
}

export default Pesanan;
