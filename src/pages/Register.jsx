
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: '',
    noHp: '',
    alamat: '',
    noRumah: '',
    username: '',
    password: '',
    konfirmasiPassword: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.password.length < 8) {
      setError('Password minimal 8 karakter.');
      return;
    }

    if (form.password !== form.konfirmasiPassword) {
      setError('Konfirmasi password tidak sesuai.');
      return;
    }

    try {
      await api.post('/auth/register', {
        nama: form.nama,
        noHp: form.noHp,
        alamat: form.alamat,
        noRumah: form.noRumah,
        username: form.username,
        password: form.password,
      });

      setSuccess('Registrasi berhasil! Silakan login.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registrasi gagal.');
    }
  };

  return (
    <div className="form-container">
      <h1>Register</h1>
      <p className="npm-text">NPM: 2428240155</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nama Lengkap</label>
          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama lengkap"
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

        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Buat username"
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Minimal 8 karakter"
            required
          />
        </div>

        <div className="form-group">
          <label>Konfirmasi Password</label>
          <input
            type="password"
            name="konfirmasiPassword"
            value={form.konfirmasiPassword}
            onChange={handleChange}
            placeholder="Ulangi password"
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          Daftar
        </button>
      </form>

      {error && <p className="message-error">{error}</p>}
      {success && <p className="message-success">{success}</p>}

      <p className="form-link">
        Sudah punya akun? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default Register;
