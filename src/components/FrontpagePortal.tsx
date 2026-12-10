import logo from "../assets/images/logo.png";
import DOMPurify from 'dompurify';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  Search,
  UserPlus,
  X,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import type { CampusNotification, FrontpageArticle } from '../types/siakad';

interface FrontpagePortalProps {
  tahunAkademikAktif: string;
  stats: {
    totalMahasiswa: number;
    totalDosen: number;
    totalMataKuliah: number;
    totalProdi: number;
  };
  articles: FrontpageArticle[];
  announcements: CampusNotification[];
  onOpenAuth: () => void;
  onOpenPmb: () => void;
  isLoggedIn: boolean;
  onEnterDashboard: () => void;
}

const CATEGORIES = [
  'Semua',
  'Akademik',
  'Riset & Inovasi',
  'Kemahasiswaan',
  'Beasiswa',
  'Pengumuman',
] as const;

export const FrontpagePortal: React.FC<FrontpagePortalProps> = ({
  tahunAkademikAktif,
  stats,
  articles,
  announcements,
  onOpenAuth,
  onOpenPmb,
  isLoggedIn,
  onEnterDashboard,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<FrontpageArticle | null>(null);

  // Defend this UI boundary too: malformed or legacy API payloads must not
  // take down the entire public portal.
  const safeStats = stats && typeof stats === 'object'
    ? stats
    : { totalMahasiswa: 0, totalDosen: 0, totalMataKuliah: 0, totalProdi: 0 };
  const safeArticles = Array.isArray(articles) ? articles : [];
  const safeAnnouncements = Array.isArray(announcements) ? announcements : [];

  const featuredArticle = useMemo(
    () => safeArticles.find((a) => a?.featured) || safeArticles[0] || null,
    [safeArticles]
  );

  const filteredArticles = useMemo(() => {
    return safeArticles.filter((a) => {
      const catOk = selectedCategory === 'Semua' || a.kategori === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const qOk =
        !q ||
        a.judul.toLowerCase().includes(q) ||
        a.ringkasan.toLowerCase().includes(q) ||
        a.penulis.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [safeArticles, selectedCategory, searchQuery]);

  const formatDate = (value?: string | null) => {
    if (typeof value !== 'string' || !value.trim()) return 'Tanggal belum tersedia';
    // Support ISO timestamps and legacy SQL datetime values (YYYY-MM-DD HH:mm:ss).
    const normalized = value.trim().includes(' ') && !value.trim().includes('T')
      ? value.trim().replace(' ', 'T')
      : value.trim();
    const parsed = new Date(normalized);
    if (Number.isNaN(parsed.getTime())) return 'Tanggal belum tersedia';
    return parsed.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#beranda"
            className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-emerald-950 whitespace-nowrap shrink-0 font-display"
          >
            <img
              src={logo}
              alt="Logo STIT Darul Ilmi Tasikmalaya"
              className="w-9 h-9 object-contain shrink-0"
            />
            <span>STIT Darul Ilmi Tasikmalaya</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a
              href="#beranda"
              className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </a>
            <button
              type="button"
              onClick={onOpenPmb}
              className="hover:text-emerald-800 font-semibold text-emerald-700 transition-colors whitespace-nowrap shrink-0"
            >
              Pendaftaran PMB
            </button>
            <a
              href="#artikel"
              className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
            >
              Berita Kampus
            </a>
            <a
              href="#layanan"
              className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
            >
              Layanan SIAKAD
            </a>
            <a
              href="#pengumuman"
              className="hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0"
            >
              Pengumuman
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            {isLoggedIn ? (
              <button
                onClick={onEnterDashboard}
                className="px-4 py-2 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                Buka Dasbor SIAKAD
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="px-4 py-2 text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
              >
                Masuk SIAKAD
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section id="beranda" className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-emerald-700 mb-3">
                  Portal Akademik Resmi STIT Darul Ilmi Tasikmalaya · Tahun Akademik{' '}
                  {tahunAkademikAktif}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
                  Sistem Informasi Akademik Terpadu STIT Darul Ilmi Tasikmalaya
                </h1>
                <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl">
                  Kelola pengisian KRS online hingga 24 SKS dengan validasi otomatis Dosen PA,
                  pantau jadwal kuliah, akses Perpustakaan Online, transkrip nilai berkop surat
                  resmi, serta pendaftaran calon mahasiswa baru dalam satu portal hijau terpadu.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    onClick={isLoggedIn ? onEnterDashboard : onOpenAuth}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    {isLoggedIn ? 'Masuk ke Ruang Kerja' : 'Masuk Portal SIAKAD'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenPmb}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-emerald-700 bg-emerald-50 text-emerald-800 text-sm font-semibold hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    <UserPlus className="w-4 h-4" />
                    Daftar Calon Mahasiswa Baru (PMB)
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-emerald-200 bg-slate-100">
                  <img
                    src="/src/assets/images/campus_hero_architecture_1796863476594.jpg"
                    alt="Kampus STIT Darul Ilmi Tasikmalaya"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/45 to-transparent p-6">
                    <p className="text-xs font-medium text-emerald-200">
                      Kampus Resmi di Kecamatan Jamanis dan Terdaftar di PDDIKTI
                    </p>
                    <p className="mt-1 text-base font-semibold text-white">
                      {featuredArticle
                        ? featuredArticle.judul
                        : 'Integrasi Akademik, Perpustakaan Digital, dan Layanan PMB Online'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-column Academic Strip below hero split */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs font-medium text-slate-500">Mahasiswa Terdaftar</p>
                <p className="mt-1 text-2xl font-bold text-emerald-900 font-mono tabular-nums">
                  {safeStats.totalMahasiswa ?? 0}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Dosen & Pembimbing PA</p>
                <p className="mt-1 text-2xl font-bold text-emerald-900 font-mono tabular-nums">
                  {safeStats.totalDosen ?? 0}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Mata Kuliah Aktif</p>
                <p className="mt-1 text-2xl font-bold text-emerald-900 font-mono tabular-nums">
                  {safeStats.totalMataKuliah ?? 0}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Program Studi</p>
                <p className="mt-1 text-2xl font-bold text-emerald-900 font-mono tabular-nums">
                  {safeStats.totalProdi ?? 0}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Layanan Utama SIAKAD */}
        <section id="layanan" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 [text-wrap:balance]">
              Layanan Terintegrasi untuk Mahasiswa, Dosen, dan Admin
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Setiap alur akademik STIT Darul Ilmi Tasikmalaya terhubung secara langsung dengan
              notifikasi waktu nyata, perpustakaan digital, dan laporan berkop surat resmi.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <GraduationCap className="w-6 h-6 text-emerald-700" />
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                KRS Online & Validasi PA
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Penghitungan kuota maksimal hingga 24 SKS otomatis sesuai IPS semester lalu beserta
                deteksi bentrok jadwal dan validasi PA.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <BookOpen className="w-6 h-6 text-emerald-700" />
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Perpustakaan Online Terpadu
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Mahasiswa dan dosen yang telah masuk dapat membaca serta mengunduh buku ajar,
                jurnal tarbiyah, dan modul perkuliahan secara daring.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <FileText className="w-6 h-6 text-emerald-700" />
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Transkrip, UKT & Kop Surat
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Seluruh transkrip nilai, kuitansi UKT, formulir PMB, dan rekapitulasi PDF dicetak
                menggunakan kop surat resmi berlogo kampus.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <Bell className="w-6 h-6 text-emerald-700" />
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                Pendaftaran PMB & Notifikasi
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Calon mahasiswa dapat mendaftar online dengan isian biodata lengkap, dan hasilnya
                dapat langsung ditinjau oleh Admin serta Dosen.
              </p>
            </div>
          </div>
        </section>

        {/* Berita & Artikel Frontpage */}
        <section id="artikel" className="bg-white border-y border-slate-200 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Artikel & Kabar Kampus Terbaru
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Diterbitkan langsung melalui editor teks kaya pada Dasbor Admin STIT Darul Ilmi.
                </p>
              </div>

              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari artikel kampus..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-white text-emerald-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredArticles.length === 0 ? (
              <div className="mt-8 border border-slate-200 rounded-xl p-10 text-center bg-slate-50">
                <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="mt-3 text-sm font-medium text-slate-700">
                  Tidak ada artikel yang cocok dengan pencarian Anda.
                </p>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col hover:border-emerald-300 transition-colors"
                  >
                    <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                      <img
                        src={article.coverImage}
                        alt={article.judul}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-emerald-700">{article.kategori}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatDate(article.publishedAt)}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold text-slate-900 leading-snug">
                        {article.judul}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 line-clamp-3 flex-1">
                        {article.ringkasan}
                      </p>
                      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                        <span className="text-xs text-slate-500 truncate">{article.penulis}</span>
                        <button
                          onClick={() => setActiveArticle(article)}
                          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0"
                        >
                          Baca Selengkapnya
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Pengumuman Penting Kampus */}
        <section id="pengumuman" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Papan Pengumuman Penting</h2>
              <p className="mt-1 text-sm text-slate-600">
                Informasi resmi pimpinan dan biro akademik STIT Darul Ilmi Tasikmalaya.
              </p>
            </div>
            <button
              onClick={isLoggedIn ? onEnterDashboard : onOpenAuth}
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              Masuk untuk Notifikasi Real-Time
            </button>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
            {safeAnnouncements.length === 0 ? (
              <div className="p-6 text-sm text-slate-500">
                Belum ada pengumuman publik saat ini.
              </div>
            ) : (
              safeAnnouncements.map((item) => (
                <div
                  key={item.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-emerald-800 capitalize">
                        Prioritas {item.prioritas}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.pengirim}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(item.createdAt)}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-slate-900">
                      {item.judul}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.pesan}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <footer className="bg-emerald-950 text-emerald-100 py-8 border-t border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2.5">
            <img
              src={logo}
              alt="Logo STIT Darul Ilmi"
              className="w-7 h-7 object-contain bg-white rounded p-0.5"
            />
            <p>
              © 2026 STIT Darul Ilmi Tasikmalaya · Jl. Cirahayu Sindangraja Jamanis Tasikmalaya
              Jawa Barat 46175.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#beranda" className="hover:text-white transition-colors">
              Beranda
            </a>
            <button onClick={onOpenPmb} className="hover:text-white transition-colors">
              Pendaftaran PMB
            </button>
            <a href="#artikel" className="hover:text-white transition-colors">
              Berita Kampus
            </a>
            <button onClick={onOpenAuth} className="hover:text-white transition-colors">
              Portal Masuk
            </button>
          </div>
        </div>
      </footer>

      {/* Modal Pembaca Artikel */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-xl border border-slate-200 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-emerald-700">{activeArticle.kategori}</span>
                <span aria-hidden="true">·</span>
                <span>{formatDate(activeArticle.publishedAt)}</span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                aria-label="Tutup artikel"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
                {activeArticle.judul}
              </h2>
              <p className="mt-2 text-xs text-slate-500">Oleh {activeArticle.penulis}</p>
              <div className="mt-5 aspect-[16/9] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={activeArticle.coverImage}
                  alt={activeArticle.judul}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="article-prose mt-6"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(activeArticle.kontenHtml),
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
