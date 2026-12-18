import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="text-8xl font-extrabold text-slate-200 mb-2">404</h1>
      <h2 className="text-2xl font-bold text-slate-900 mb-3">Halaman Tidak Ditemukan</h2>
      <p className="text-slate-600 mb-8">
        URL yang Anda akses tidak tersedia di aplikasi ValenBooks.
      </p>
      <Link
        to="/"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition"
      >
        Kembali ke Home
      </Link>
    </div>
  );
}

export default NotFound;