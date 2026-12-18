import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { books } from '../data/books';

function Home() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect dengan dependency array [] untuk fetch API publik JSONPlaceholder
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/comments?_limit=3')
      .then((res) => {
        if (!res.ok) throw new Error('Gagal memuat ulasan pembaca');
        return res.json();
      })
      .then((data) => {
        setReviews(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-semibold px-4 py-1 rounded-full mb-4">
            Single Page Application &bull; React Router DOM
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Temukan Buku Referensi Terbaik untuk Developer
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Jelajahi kurasi {books.length} buku pilihan seputar pemrograman, pengembangan web,
            UI/UX, dan produktivitas dengan navigasi instan tanpa reload halaman.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/books"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-xl shadow-lg transition"
            >
              Jelajahi Katalog Buku
            </Link>
            <Link
              to="/about"
              className="border border-slate-400 hover:bg-white hover:text-slate-900 text-white font-semibold px-7 py-3 rounded-xl transition"
            >
              Tentang Pembuat
            </Link>
          </div>
        </div>
      </section>

      {/* Ringkasan Fitur */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Navigasi SPA Cepat</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Perpindahan halaman Home, Katalog, Detail Buku, dan About berlangsung mulus
              menggunakan React Router tanpa me-reload seluruh dokumen HTML.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Pencarian &amp; Filter</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cari judul buku atau nama penulis secara real-time dan saring katalog berdasarkan
              kategori topik yang diminati.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Fetch API dengan useEffect</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Memuat data ulasan komunitas secara langsung dari JSONPlaceholder API saat komponen
              pertama kali di-mount.
            </p>
          </div>
        </div>
      </section>

      {/* Data dari API Publik */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Ulasan Komunitas Pembaca</h2>
          <p className="text-sm text-slate-500">
            Data diambil secara dinamis dari JSONPlaceholder API
          </p>
        </div>

        {loading && (
          <p className="text-center py-8 text-slate-500 bg-white rounded-xl border border-slate-200">
            Memuat ulasan dari API...
          </p>
        )}

        {error && (
          <p className="text-center py-6 text-red-600 bg-red-50 rounded-xl border border-red-200">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((item) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
              >
                <p className="text-sm font-bold text-blue-600 mb-1 line-clamp-1">
                  {item.email}
                </p>
                <h4 className="text-sm font-semibold text-slate-900 capitalize mb-2 line-clamp-1">
                  {item.name}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  &ldquo;{item.body}&rdquo;
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;