import { NavLink } from 'react-router-dom';

function Navbar() {
  const navClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-semibold transition ${
      isActive
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="text-xl font-extrabold text-white tracking-tight">
          Valen<span className="text-blue-400">Books</span>
        </NavLink>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/books" className={navClass}>
            Katalog Buku
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;