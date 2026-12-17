
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.post('/auth/login', form);
      const token = response.data.token || response.data.data?.token;

      if (!token) {
        setError('Token tidak ditemukan pada respons login.');
        return;
      }

      localStorage.setItem('token', token);

      const userResponse = await api.get('/auth/me');
      localStorage.setItem('user', JSON.stringify(userResponse.data));

      navigate('/');
    } catch (err) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      setError(
        err.response?.data?.message ||
        'Login gagal. Periksa username dan password.'
      );
    }
  };

  return (
    <div className="form-container">
      <h1>Login</h1>
      <p className="npm-text">NPM: 2428240155</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Masukkan username"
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
            placeholder="Masukkan password"
            required
          />
        </div>

        <button type="submit" className="btn-primary">
          Login
        </button>
      </form>

      {error && <p className="message-error">{error}</p>}

      <p className="form-link">
        Belum punya akun? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;
