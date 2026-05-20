import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="bg-white rounded-[32px] shadow-2xl p-8 md:p-10 text-center w-full">
      <h1 className="text-4xl font-extrabold text-[#1A4731] mb-2 tracking-tight">SEMAWIT</h1>
      <p className="text-gray-500 font-medium mb-8 text-lg">Sistem Manajemen Hasil Panen</p>
      
      <form className="flex flex-col gap-6 text-left">
        {/* Input No HP yang besar dan jelas */}
        <div>
          <label className="block text-lg font-bold text-gray-800 mb-2">Nomor WhatsApp</label>
          <input 
            type="tel" 
            placeholder="Contoh: 0812..." 
            className="w-full p-4 text-xl bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#1A4731] focus:bg-white transition-colors"
          />
        </div>
        
        {/* Input Password yang besar */}
        <div>
          <label className="block text-lg font-bold text-gray-800 mb-2">Kata Sandi</label>
          <input 
            type="password" 
            placeholder="Masukkan kata sandi" 
            className="w-full p-4 text-xl bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#1A4731] focus:bg-white transition-colors"
          />
        </div>

        {/* Tombol Aksi Raksasa dengan warna kontras */}
        <Link 
          to="/dashboard" 
          className="w-full bg-[#1A4731] text-yellow-400 text-2xl font-bold py-5 rounded-2xl mt-4 shadow-[0_8px_20px_rgba(26,71,49,0.3)] hover:bg-[#0B2416] transition-all text-center"
        >
          Masuk
        </Link>
      </form>

      <div className="mt-8 text-gray-500 font-medium">
        Belum punya akun? <Link to="/login" className="text-[#1A4731] font-bold underline">Daftar di sini</Link>
      </div>
    </div>
  );
}