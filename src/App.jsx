import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// 1. Import Layout secara normal (karena ini kerangka utama)
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';

// 2. Import Pages menggunakan React Lazy (Sesuai tugas pertemuan 8)
const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

export default function App() {
  return (
    <BrowserRouter>
      {/* 3. Suspense membungkus aplikasi untuk menampilkan loading state 
             saat halaman sedang di-load oleh React Lazy */}
      <Suspense 
        fallback={
          <div className="min-h-screen bg-green-50 flex items-center justify-center">
            <p className="text-2xl font-bold text-green-700 animate-pulse">Memuat SEMAWIT...</p>
          </div>
        }
      >
        <Routes>
          {/* Rute Auth (Membungkus halaman Login) */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
          </Route>

          {/* Rute Utama (Membungkus halaman Dashboard) */}
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          {/* Redirect otomatis ke /login jika url tidak ditemukan */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}