import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { books, formatRupiah } from '../data/books';

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const found = books.find((item) => item.id === Number(id));
    setBook(found || null);
  }, [id]);

  if (!book) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Buku Tidak Ditemukan</h2>
        <p className="text-slate-600 mb-6">
          Buku dengan ID &ldquo;{id}&rdquo; tidak tersedia di dalam katalog.
        </p>
        <button
          type="button"
          onClick={() => navigate('/books')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl transition"
        >
          Kembali ke Katalog
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/books" className="hover:text-blue-600">
          Katalog Buku
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-800 font-medium">{book.title}</span>
      </nav>

      {/* Kartu Detail */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-3">
        <div
          className={`bg-gradient-to-br ${book.color} text-white p-8 flex flex-col justify-between min-h-[260px]`}
        >
          <span className="self-start text-xs font-bold uppercase tracking-wider bg-black/25 px-3 py-1 rounded-full">
            {book.category}
          </span>
          <div>
            <p className="text-sm opacity-90 mb-1">{book.author}</p>
            <h2 className="text-2xl font-extrabold leading-snug">{book.title}</h2>
          </div>
          <div className="text-xs opacity-85 pt-4 border-t border-white/20 flex justify-between">
            <span>Tahun: {book.year}</span>
            <span>{book.pages} halaman</span>
          </div>
        </div>

        <div className="md:col-span-2 p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h1 className="text-3xl font-extrabold text-slate-900">{book.title}</h1>
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
              Rating {book.rating} / 5.0
            </span>
          </div>

          <p className="text-slate-500 text-sm mb-4">
            Penulis: <strong className="text-slate-800">{book.author}</strong> &bull; Kategori:{' '}
            <strong className="text-slate-800">{book.category}</strong>
          </p>

          <p className="text-2xl font-extrabold text-emerald-600 mb-6">
            {formatRupiah(book.price)}
          </p>

          <h3 className="text-base font-bold text-slate-900 mb-2">Ringkasan Buku</h3>
          <p className="text-slate-600 leading-relaxed mb-6">{book.summary}</p>

          <h3 className="text-base font-bold text-slate-900 mb-2">Poin Utama yang Dipelajari</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 mb-8">
            {book.highlights.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
            >
              &larr; Kembali
            </button>
            <Link
              to="/books"
              className="border border-slate-300 hover:bg-slate-100 text-slate-700 text-sm font-semibold px-5 py-2.5 rounded-xl transition"
            >
              Lihat Semua Buku
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;