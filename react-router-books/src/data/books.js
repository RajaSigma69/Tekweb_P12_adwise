export const books = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Pemrograman',
    year: 2008,
    pages: 464,
    rating: 4.8,
    price: 245000,
    color: 'from-blue-600 to-indigo-700',
    summary:
      'Panduan praktis menulis kode yang bersih, mudah dibaca, dan mudah dipelihara untuk proyek perangkat lunak skala kecil maupun besar.',
    highlights: [
      'Penamaan variabel, fungsi, dan class yang jelas',
      'Memecah fungsi panjang menjadi unit kecil yang terfokus',
      'Teknik refactoring dan pengujian kode secara konsisten',
    ],
  },
  {
    id: 2,
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    category: 'Web Dev',
    year: 2024,
    pages: 472,
    rating: 4.7,
    price: 195000,
    color: 'from-amber-500 to-orange-600',
    summary:
      'Membahas JavaScript modern mulai dari dasar sintaks, fungsi tingkat tinggi, asynchronous programming, manipulasi DOM, hingga Node.js.',
    highlights: [
      'Pemahaman mendalam ES6+, closure, dan promise',
      'Latihan proyek nyata di setiap akhir bab',
      'Pengelolaan event dan interaksi DOM pada browser',
    ],
  },
  {
    id: 3,
    title: 'Refactoring UI',
    author: 'Adam Wathan & Steve Schoger',
    category: 'UI/UX',
    year: 2018,
    pages: 218,
    rating: 4.9,
    price: 320000,
    color: 'from-teal-500 to-emerald-600',
    summary:
      'Buku desain antarmuka karya pencipta Tailwind CSS yang menyajikan panduan visual praktis bagi developer untuk menghasilkan UI modern.',
    highlights: [
      'Membangun hierarki visual, tipografi, dan sistem spacing',
      'Menyusun palet warna yang seimbang dan mudah dibaca',
      'Penggunaan shadow, border, dan komponen kartu modern',
    ],
  },
  {
    id: 4,
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    category: 'Pemrograman',
    year: 2019,
    pages: 352,
    rating: 4.9,
    price: 275000,
    color: 'from-purple-600 to-violet-700',
    summary:
      'Kumpulan prinsip pengembangan perangkat lunak profesional untuk menciptakan kode yang fleksibel, efisien, dan bebas duplikasi.',
    highlights: [
      'Prinsip DRY (Dont Repeat Yourself) dan ortogonalitas',
      'Strategi debugging sistematis dan otomasi alur kerja',
      'Pola pikir adaptif dalam menghadapi perubahan kebutuhan sistem',
    ],
  },
  {
    id: 5,
    title: 'Learning React',
    author: 'Alex Banks & Eve Porcello',
    category: 'Web Dev',
    year: 2020,
    pages: 310,
    rating: 4.6,
    price: 230000,
    color: 'from-sky-500 to-cyan-600',
    summary:
      'Panduan terstruktur membangun aplikasi web modern dengan React functional components, Hooks, state management, dan React Router.',
    highlights: [
      'Arsitektur komponen dan pola lifting state up',
      'Penggunaan useState dan useEffect untuk data dinamis',
      'Implementasi navigasi SPA menggunakan React Router',
    ],
  },
  {
    id: 6,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Pengembangan Diri',
    year: 2018,
    pages: 320,
    rating: 4.8,
    price: 118000,
    color: 'from-rose-500 to-pink-600',
    summary:
      'Metode membangun kebiasaan kecil yang konsisten untuk menghasilkan peningkatan produktivitas belajar dan kinerja jangka panjang.',
    highlights: [
      'Empat hukum pembentukan kebiasaan positif',
      'Merancang lingkungan belajar agar bebas distraksi',
      'Teknik menjaga konsistensi belajar pemrograman harian',
    ],
  },
];

export const formatRupiah = (angka) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka);