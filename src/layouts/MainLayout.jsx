import { Outlet, Link, useLocation } from 'react-router-dom';

export default function MainLayout() {
  const location = useLocation(); // Untuk mendeteksi menu yang sedang aktif

  return (
    <div className="flex h-screen bg-[#F4F7F6] font-sans overflow-hidden">
      
      {/* SISI KIRI: Sidebar */}
      <aside className="w-[280px] bg-white border-r border-gray-200 flex flex-col h-full shadow-sm z-20">
        {/* Logo */}
        <div className="p-6 text-center">
          <h1 className="text-2xl font-extrabold text-[#1A4731] tracking-widest">SEMAWIT</h1>
        </div>

        {/* Profil Card */}
        <div className="px-6 mb-6">
          <div className="border border-gray-200 rounded-xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl overflow-hidden">
              👨‍💻
            </div>
            <div>
              <p className="font-bold text-sm text-gray-800">Jefri KUD</p>
              <p className="text-xs text-gray-500">Admin Koperasi</p>
            </div>
          </div>
        </div>

        {/* Menu Navigasi */}
        <nav className="flex-1 px-4 flex flex-col gap-2 overflow-y-auto">
          <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${location.pathname === '/dashboard' ? 'bg-[#1A4731] text-white shadow-md' : 'text-gray-600 hover:bg-green-50 hover:text-green-800'}`}>
            🏠 Dashboard
          </Link>
          <Link to="#" className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-600 hover:bg-green-50 hover:text-green-800 transition-all">
            👥 Data Petani
          </Link>
          <Link to="#" className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-600 hover:bg-green-50 hover:text-green-800 transition-all">
            📝 Input Panen
          </Link>
          <Link to="#" className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-600 hover:bg-green-50 hover:text-green-800 transition-all">
            💰 Harga Referensi
          </Link>
          <Link to="#" className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-600 hover:bg-green-50 hover:text-green-800 transition-all">
            🗂️ Riwayat & Export
          </Link>
        </nav>

        {/* Tombol Keluar (Merah) */}
        <div className="p-6 mt-auto">
          <Link to="/login" className="flex items-center justify-center w-full bg-[#EF4444] text-white font-bold py-3 rounded-xl hover:bg-red-600 transition-all shadow-sm">
            Keluar Aplikasi
          </Link>
        </div>
      </aside>

      {/* SISI KANAN: Konten Utama */}
      <main className="flex-1 h-full overflow-y-auto p-8">
        <Outlet />
      </main>
      
    </div>
  );
}