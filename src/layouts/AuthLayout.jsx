import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    // Tambahkan w-full di sini 👇
    <div className="min-h-screen w-full bg-[#1A4731] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Ornamen latar belakang */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-yellow-400 opacity-5 rounded-full blur-3xl"></div>
      
      {/* Posisi Outlet persis di tengah */}
      <div className="z-10 w-full max-w-md">
        <Outlet />
      </div>
    </div>
  );
}