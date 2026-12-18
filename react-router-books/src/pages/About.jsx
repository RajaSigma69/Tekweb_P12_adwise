function About() {
  const techStack = ['React', 'Vite', 'React Router DOM', 'Tailwind CSS', 'JSONPlaceholder API'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Tentang ValenBooks</h1>
        <p className="text-slate-600 leading-relaxed mb-4">
          <strong>ValenBooks</strong> adalah website katalog buku digital berbasis Single Page
          Application (SPA) yang dibuat untuk memenuhi Tugas Praktikum 12 mata kuliah Teknologi Web.
        </p>
        <p className="text-slate-600 leading-relaxed mb-8">
          Website ini mengimplementasikan client-side routing menggunakan React Router DOM, layout
          bersama via nested routes, halaman detail dinamis berbasis URL parameters, serta hook{' '}
          <code className="text-blue-600">useEffect</code> untuk pengambilan data.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-3">Profil Pembuat</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700">
            <p><strong>Nama:</strong> Valentino</p>
            <p><strong>NIM:</strong> 2500016044</p>
            <p><strong>Program Studi:</strong> Sistem Informasi</p>
            <p><strong>Institusi:</strong> Universitas Ahmad Dahlan (FAST)</p>
          </div>
        </div>

        <h2 className="text-lg font-bold text-slate-900 mb-3">Teknologi yang Digunakan</h2>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech, index) => (
            <span
              key={index}
              className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold px-3.5 py-1.5 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;