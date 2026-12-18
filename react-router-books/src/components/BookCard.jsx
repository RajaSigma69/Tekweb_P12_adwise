import { Link } from 'react-router-dom';
import { formatRupiah } from '../data/books';

function BookCard({ book }) {
  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-200 overflow-hidden flex flex-col">
      <div
        className={`h-40 bg-gradient-to-br ${book.color} p-5 flex flex-col justify-between text-white`}
      >
        <span className="self-start text-xs font-bold uppercase tracking-wider bg-black/25 px-3 py-1 rounded-full">
          {book.category}
        </span>
        <div>
          <p className="text-xs opacity-85">{book.author}</p>
          <h3 className="text-lg font-extrabold leading-tight line-clamp-1">
            {book.title}
          </h3>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span>Terbit: {book.year}</span>
          <span className="font-semibold text-amber-600">Rating {book.rating}/5</span>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1 line-clamp-3">
          {book.summary}
        </p>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <span className="text-base font-bold text-emerald-600">
            {formatRupiah(book.price)}
          </span>
          <Link
            to={`/books/${book.id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            Lihat Detail
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BookCard;