
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Dashboard hanya untuk admin */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Depot dapat diakses admin dan pelanggan */}
        <Route
          path="/depot"
          element={
            <ProtectedRoute allowedRoles={['admin', 'user']}>
              <Depot />
            </ProtectedRoute>
          }
        />

        {/* Pesanan dapat diakses admin dan pelanggan */}
        <Route
          path="/pesanan"
          element={
            <ProtectedRoute allowedRoles={['admin', 'user']}>
              <Pesanan />
            </ProtectedRoute>
          }
        />

        {/* Data pelanggan hanya untuk admin */}
        <Route
          path="/pelanggan"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Pelanggan />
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
