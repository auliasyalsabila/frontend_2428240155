
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import Home from './pages/Home';
import Depot from './pages/Depot';
import Pesanan from './pages/Pesanan';
import Pelanggan from './pages/Pelanggan';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              {user?.role === 'admin'
                ? <Dashboard />
                : <Navigate to="/" replace />}
            </ProtectedRoute>
          }
        />

        <Route
          path="/depot"
          element={
            <ProtectedRoute>
              <Depot />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pesanan"
          element={
            <ProtectedRoute>
              <Pesanan />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pelanggan"
          element={
            <ProtectedRoute>
              {user?.role === 'admin'
                ? <Pelanggan />
                : <Navigate to="/" replace />}
            </ProtectedRoute>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
