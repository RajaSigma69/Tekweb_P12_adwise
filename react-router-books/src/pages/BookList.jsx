import { useState, useEffect } from 'react';
import { books as initialBooks } from '../data/books';
import BookCard from '../components/BookCard';

function BookList() {
  const [bookData, setBookData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // useEffect dengan dependency array [] untuk simulasi loading katalog
  useEffect(() => {
    const timer = setTimeout(() => {
      setBookData(initialBooks);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const categories = ['Semua', 'Pemrograman', 'Web Dev', 'UI/UX', 'Pengembangan Diri'];

  const filteredBooks = bookData.filter((book) => {
    const matchCategory =
      selectedCategory === 'Semua' || book.category === selectedCategory;
    const keyword = search.toLowerCase();
    const matchSearch =
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword);
    return matchCategory && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Katalog Buku</h1>
        <p className="text-slate-600">
          Pilih buku untuk melihat ringkasan lengkap, detail penerbitan, dan poin pembelajaran.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari judul buku atau nama penulis..."
          className="w-full md:w-80 px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Buku */}
      {loading ? (
        <div className="text-center py-16 text-slate-500">Memuat katalog buku...</div>
      ) : filteredBooks.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-300">
          <p className="text-slate-600 font-semibold mb-2">Buku tidak ditemukan</p>
          <p className="text-sm text-slate-500">
            Ubah kata kunci pencarian atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default BookList;