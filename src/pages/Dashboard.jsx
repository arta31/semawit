export default function Dashboard() {
  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6">
      
      {/* 1. Header & Tanggal */}
      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-1">Dashboard</h2>
          <p className="text-gray-500 font-medium">Ringkasan aktivitas KUD hari ini, <span className="font-bold text-gray-700">Senin, 10 Mei 2026</span></p>
        </div>
        <button className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition">
          🔔
        </button>
      </div>

      {/* 2. Grid Layout (Kiri: 4 Card, Kanan: Grafik & Log) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* KOLOM KIRI (4 Card Statistik) */}
        <div className="flex flex-col gap-4">
          
          {/* Card 1: Total Petani */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex justify-between items-start">
            <div>
              <p className="text-gray-500 font-semibold mb-1">Total Petani Anggota</p>
              <h3 className="text-3xl font-extrabold text-gray-800">45 Orang</h3>
              <p className="text-sm font-bold text-green-600 mt-2">+3 dari bulan lalu</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl">👥</div>
          </div>

          {/* Card 2: Total Panen */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex justify-between items-start">
            <div>
              <p className="text-gray-500 font-semibold mb-1">Total Panen (Bulanan)</p>
              <h3 className="text-3xl font-extrabold text-gray-800">12.4 Ton</h3>
              <p className="text-sm font-bold text-green-600 mt-2">+12% dari bulan lalu</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl">🚜</div>
          </div>

          {/* Card 3: Tabungan Pupuk */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex justify-between items-start">
            <div className="w-full">
              <p className="text-gray-500 font-semibold mb-1">Total Tabungan Pupuk</p>
              <h3 className="text-2xl font-extrabold text-gray-800 mb-2">Rp 18.5 Juta</h3>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div className="bg-[#1A4731] h-2.5 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs font-bold text-gray-400 mt-2 text-right">85% Terkumpul</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl ml-4">🌱</div>
          </div>

          {/* Card 4: Tabungan Racun */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex justify-between items-start">
            <div>
              <p className="text-gray-500 font-semibold mb-1">Harga TBS Saat Ini</p>
              <h3 className="text-3xl font-extrabold text-gray-800">Rp 2.850<span className="text-sm text-gray-400">/Kg</span></h3>
              <p className="text-sm font-bold text-green-600 mt-2">Sesuai Disbun Riau</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl">💰</div>
          </div>

        </div>

        {/* KOLOM KANAN (Grafik dan Log Aktivitas) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Bagian Atas: Card Grafik */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-1">Grafik Total Panen KUD</h3>
            <p className="text-sm text-gray-500 mb-6">Statistik hasil panen dalam 6 bulan terakhir</p>
            
            {/* Placeholder Grafik (Karena kita belum install library Chart.js/Recharts) */}
            <div className="w-full h-64 bg-gradient-to-t from-green-50 to-white border-b-2 border-l-2 border-gray-100 flex items-end justify-around pb-4 relative rounded-lg">
               {/* Mockup Garis Chart Sederhana */}
               <div className="w-1/6 h-[30%] bg-[#1A4731]/80 rounded-t-sm hover:h-[35%] transition-all"></div>
               <div className="w-1/6 h-[50%] bg-[#1A4731]/80 rounded-t-sm hover:h-[55%] transition-all"></div>
               <div className="w-1/6 h-[40%] bg-[#1A4731]/80 rounded-t-sm hover:h-[45%] transition-all"></div>
               <div className="w-1/6 h-[80%] bg-[#1A4731] rounded-t-sm shadow-lg hover:h-[85%] transition-all"></div>
               <div className="w-1/6 h-[60%] bg-[#1A4731]/80 rounded-t-sm hover:h-[65%] transition-all"></div>
               <div className="w-1/6 h-[70%] bg-[#1A4731]/80 rounded-t-sm hover:h-[75%] transition-all"></div>
            </div>
            <div className="flex justify-around text-xs text-gray-400 font-bold mt-3">
              <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
            </div>
          </div>

          {/* Bagian Bawah: Log Aktivitas Terakhir */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Log Aktivitas Terakhir</h3>
            
            <div className="flex flex-col gap-5">
              {/* Item Log 1 */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xl">📝</div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Input Data Panen - Pak Mulyadi</p>
                  <p className="text-xs text-gray-500">Baru saja • 1.2 Ton</p>
                </div>
              </div>
              
              {/* Item Log 2 */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-xl">💬</div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Kirim Notifikasi WA - Ibu Sulastri</p>
                  <p className="text-xs text-gray-500">10 menit yang lalu • Berhasil Terkirim</p>
                </div>
              </div>

              {/* Item Log 3 */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-xl">💰</div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Pembaruan Harga Referensi</p>
                  <p className="text-xs text-gray-500">1 jam yang lalu • Oleh Jefri</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}