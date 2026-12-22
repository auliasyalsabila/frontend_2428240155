
import { useEffect, useState } from 'react';
import api from '../services/api';

function Pesanan() {
  const [pesanan, setPesanan] = useState([]);
  const [pelanggan, setPelanggan] = useState([]);
  const [depot, setDepot] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editId, setEditId] = useState(null);
  const [pesananHapus, setPesananHapus] = useState(null);
  const [menghapus, setMenghapus] = useState(false);

  const [user] = useState(() => {
    return JSON.parse(localStorage.getItem('user') || 'null');
  });

  const isAdmin = user?.role === 'admin';

  const [form, setForm] = useState({
    pelangganId: '',
    jumlahGalon: 1,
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

  // Hanya admin yang perlu mengambil seluruh data pelanggan
  const ambilPelanggan = async () => {
    if (!isAdmin) return;

    try {
      const response = await api.get('/pelanggan');
      setPelanggan(response.data.data || []);
    } catch (err) {
      setError('Gagal mengambil data pelanggan.');
    }
  };

  const ambilDepot = async () => {
    try {
      const response = await api.get('/depot');
      setDepot(response.data.data || response.data);
    } catch (err) {
      setError('Gagal mengambil data depot.');
    }
  };

  useEffect(() => {
    ambilPesanan();
    ambilPelanggan();
    ambilDepot();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm({
      pelangganId: '',
      jumlahGalon: 1,
      depotId: '',
    });

    setEditId(null);
  };

  const handleEdit = (item) => {
    setEditId(item._id);

    setForm({
      pelangganId: item.pelangganId?._id || item.pelangganId || '',
      jumlahGalon: item.jumlahGalon || 1,
      depotId: item.depotId?._id || item.depotId || '',
    });

    setError('');
    setSuccess('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    setPesananHapus(id);
    setError('');
    setSuccess('');
  };

  const konfirmasiHapus = async () => {
    if (!pesananHapus) return;

    setMenghapus(true);

    try {
      await api.delete(`/pesanan-galon/${pesananHapus}`);
      setSuccess('Pesanan berhasil dihapus!');
      setError('');
      setPesananHapus(null);
      await ambilPesanan();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menghapus pesanan.');
      setPesananHapus(null);
    } finally {
      setMenghapus(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (isAdmin && !form.pelangganId) {
      setError('Silakan pilih pelanggan.');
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
      jumlahGalon: Number(form.jumlahGalon),
      depotId: form.depotId,
    };

    // Admin dapat memilih pelanggan.
    // Pelanggan otomatis menggunakan data akun yang login.
    if (isAdmin) {
      data.pelangganId = form.pelangganId;
    }

    try {
      if (editId) {
        await api.put(`/pesanan-galon/${editId}`, data);
        setSuccess('Pesanan berhasil diperbarui!');
      } else {
        const response = await api.post('/pesanan-galon', data);
        setSuccess(
          `Pesanan ${response.data.noPesanan} berhasil ditambahkan!`
        );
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
      <h1 className="page-title">
        {isAdmin ? 'Data Pesanan Galon' : 'Pesan Galon'}
      </h1>

      <p className="npm-text">NPM: 2428240155</p>

      <div className="content-card">
        <h2>{editId ? 'Edit Pesanan' : 'Tambah Pesanan'}</h2>

        <form onSubmit={handleSubmit}>
          {isAdmin && (
            <div className="form-group">
              <label>Nama Pelanggan</label>
              <select
                name="pelangganId"
                value={form.pelangganId}
                onChange={handleChange}
                required
              >
                <option value="">Pilih Pelanggan</option>
                {pelanggan.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.idPelanggan} - {item.nama}
                  </option>
                ))}
              </select>
            </div>
          )}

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
            <label>Cabang Depot</label>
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
        <h2>
          {isAdmin ? 'Daftar Semua Pesanan' : 'Riwayat Pesanan Saya'}
        </h2>

        {loading && <p>Memuat data...</p>}

        {!loading && pesanan.length > 0 ? (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>No. Pesanan</th>

                  {isAdmin && (
                    <>
                      <th>ID Pelanggan</th>
                      <th>Nama Pelanggan</th>
                      <th>No. HP</th>
                      <th>Alamat</th>
                      <th>No. Rumah</th>
                    </>
                  )}

                  <th>Jumlah Galon</th>
                  <th>Depot</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {pesanan.map((item) => (
                  <tr key={item._id}>
                    <td>{item.noPesanan}</td>

                    {isAdmin && (
                      <>
                        <td>{item.pelangganId?.idPelanggan || '-'}</td>
                        <td>{item.pelangganId?.nama || '-'}</td>
                        <td>{item.pelangganId?.noHp || '-'}</td>
                        <td>{item.pelangganId?.alamat || '-'}</td>
                        <td>{item.pelangganId?.noRumah || '-'}</td>
                      </>
                    )}

                    <td>{item.jumlahGalon}</td>

                    <td>
                      {item.depotId
                        ? `${item.depotId.kode} - ${item.depotId.nama}`
                        : '-'}
                    </td>

                    <td>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>

                      {isAdmin && (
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

      {pesananHapus && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            padding: '20px',
          }}
        >
          <div
            style={{
              backgroundColor: '#fff',
              padding: '30px',
              borderRadius: '12px',
              width: '100%',
              maxWidth: '400px',
              textAlign: 'center',
              boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
            }}
          >
            <h3 style={{ color: '#5b1728', marginBottom: '15px' }}>
              Konfirmasi Hapus
            </h3>

            <p style={{ marginBottom: '25px', color: '#555' }}>
              Apakah kamu yakin ingin menghapus pesanan ini?
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '12px',
              }}
            >
              <button
                type="button"
                onClick={() => setPesananHapus(null)}
                disabled={menghapus}
                style={{
                  padding: '10px 20px',
                  border: '1px solid #ccc',
                  borderRadius: '6px',
                  backgroundColor: '#eee',
                  color: '#333',
                  cursor: 'pointer',
                }}
              >
                Batal
              </button>

              <button
                type="button"
                onClick={konfirmasiHapus}
                disabled={menghapus}
                style={{
                  padding: '10px 20px',
                  border: 'none',
                  borderRadius: '6px',
                  backgroundColor: '#5b1728',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                {menghapus ? 'Menghapus...' : 'Ya, Hapus'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Pesanan;
