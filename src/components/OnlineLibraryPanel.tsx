import {
  BookOpen,
  Download,
  Eye,
  FileText,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import type { Course, LibraryResource, StudyProgram } from '../types/siakad';
import { apiFetch, getAuthToken } from '../utils/apiClient';

interface OnlineLibraryPanelProps {
  resources: LibraryResource[];
  prodiList: StudyProgram[];
  courses: Course[];
  canUpload: boolean;
  isAdmin: boolean;
  onRefresh: () => Promise<void>;
}

const CATEGORIES: Array<LibraryResource['kategori'] | 'Semua'> = [
  'Semua',
  'Buku Ajar',
  'Jurnal Ilmiah',
  'Modul Kuliah',
  'Skripsi & Karya Ilmiah',
  'Panduan Akademik',
];

export const OnlineLibraryPanel: React.FC<OnlineLibraryPanelProps> = ({
  resources,
  prodiList,
  courses,
  canUpload,
  isAdmin,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [previewItem, setPreviewItem] = useState<LibraryResource | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [editingResourceId, setEditingResourceId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Upload form state
  const [judul, setJudul] = useState('');
  const [penulis, setPenulis] = useState('');
  const [kategori, setKategori] = useState<LibraryResource['kategori']>('Modul Kuliah');
  const safeResources = Array.isArray(resources) ? resources : [];
  const safeProdiList = Array.isArray(prodiList) ? prodiList : [];
  const safeCourses = Array.isArray(courses) ? courses : [];
  const availableProdi = useMemo(
    () => safeProdiList.filter((item) => item && item.status === 'Aktif' && typeof item.nama === 'string' && item.nama.trim()),
    [safeProdiList],
  );
  const [prodi, setProdi] = useState('');
  const [mataKuliahTerkait, setMataKuliahTerkait] = useState<string[]>([]);
  useEffect(() => {
    if (availableProdi.length > 0 && !availableProdi.some((item) => item.nama === prodi)) {
      setProdi(availableProdi[0].nama);
    }
  }, [availableProdi, prodi]);
  const [tahunTerbit, setTahunTerbit] = useState('2026');
  const [deskripsi, setDeskripsi] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState<LibraryResource['fileType']>('PDF');
  const [fileSizeLabel, setFileSizeLabel] = useState('250 KB');
  const [contentBody, setContentBody] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [mimeType, setMimeType] = useState<string | undefined>(undefined);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return safeResources.filter((r) => {
      if (selectedCategory !== 'Semua' && r.kategori !== selectedCategory) return false;
      if (!q) return true;
      return (
        r.judul.toLowerCase().includes(q) ||
        r.penulis.toLowerCase().includes(q) ||
        r.prodi.toLowerCase().includes(q) ||
        r.deskripsi.toLowerCase().includes(q)
      );
    });
  }, [safeResources, search, selectedCategory]);

  const handleDownload = async (item: LibraryResource) => {
    setDownloadingId(item.id);
    setStatusMessage(null);
    try {
      const token = getAuthToken();
      const res = await fetch(`/api/library/${item.id}/download`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) {
        throw new Error('Gagal mengunduh file dari server perpustakaan.');
      }
      const blob = await res.blob();
      const disposition = res.headers.get('Content-Disposition') || '';
      const encodedName = disposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
      const quotedName = disposition.match(/filename="([^"]+)"/i)?.[1];
      let downloadName = encodedName ? decodeURIComponent(encodedName) : (quotedName || item.fileName || 'dokumen');
      // Keep the saved extension aligned with the actual PDF resource type.
      if (item.fileType?.toUpperCase() === 'PDF' && !/\.pdf$/i.test(downloadName)) {
        downloadName = downloadName.replace(/\.[^.]+$/, '') + '.pdf';
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = downloadName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      await onRefresh();
      setStatusMessage(`Berhasil mengunduh "${item.judul}".`);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Gagal mengunduh berkas.');
    } finally {
      setDownloadingId(null);
    }
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 50 * 1024 * 1024) {
      setStatusMessage('Ukuran file maksimal 50 MB.');
      e.target.value = '';
      return;
    }
    setFileName(file.name);
    setMimeType(file.type || 'application/octet-stream');
    const kb = Math.max(1, Math.round(file.size / 1024));
    setFileSizeLabel(kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);
    const ext = file.name.split('.').pop()?.toUpperCase();
    if (ext === 'PDF' || ext === 'TXT' || ext === 'DOCX') {
      setFileType(ext);
    } else {
      setFileType('LAINNYA');
    }

    setSelectedFile(file);
  };

  const openEdit = (item: LibraryResource) => {
    setEditingResourceId(item.id);
    setJudul(item.judul || '');
    setPenulis(item.penulis || '');
    setKategori(item.kategori);
    setProdi(item.prodi || '');
    setMataKuliahTerkait(item.mataKuliahTerkait || []);
    setTahunTerbit(String(item.tahunTerbit || 2026));
    setDeskripsi(item.deskripsi || '');
    setFileName(item.fileName || '');
    setFileType(item.fileType || 'PDF');
    setFileSizeLabel(item.fileSizeLabel || '');
    setContentBody(item.contentBody || '');
    setSelectedFile(null);
    setMimeType(undefined);
    setUploadOpen(true);
  };

  const resetForm = () => {
    setEditingResourceId(null); setJudul(''); setPenulis(''); setKategori('Modul Kuliah');
    setProdi(availableProdi[0]?.nama || ''); setMataKuliahTerkait([]); setTahunTerbit('2026');
    setDeskripsi(''); setFileName(''); setFileType('PDF'); setFileSizeLabel('250 KB');
    setContentBody(''); setSelectedFile(null); setMimeType(undefined);
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);
    try {
      const metadata = {
        judul, penulis, kategori, prodi, mataKuliahTerkait,
        tahunTerbit: Number(tahunTerbit) || 2026, deskripsi,
        fileName: fileName || `${judul.toLowerCase().replace(/\\s+/g, '_')}.txt`,
        fileType, fileSizeLabel, contentBody, mimeType,
      };
      if (selectedFile) {
        const form = new FormData();
        form.append('file', selectedFile);
        form.append('judul', judul);
        form.append('penulis', penulis);
        form.append('kategori', kategori);
        form.append('prodi', prodi);
        form.append('mataKuliahTerkait', JSON.stringify(mataKuliahTerkait));
        form.append('tahunTerbit', String(Number(tahunTerbit) || 2026));
        form.append('deskripsi', deskripsi);
        form.append('contentBody', contentBody);
        if (editingResourceId) form.append('resourceId', editingResourceId);
        await apiFetch('/api/library/upload', { method: 'POST', body: form });
      } else {
        await apiFetch(editingResourceId ? `/api/library/${editingResourceId}` : '/api/library', {
          method: editingResourceId ? 'PUT' : 'POST',
          body: JSON.stringify(metadata),
        });
      }
      const wasEditing = Boolean(editingResourceId);
      setUploadOpen(false);
      resetForm();
      await onRefresh();
      setStatusMessage(wasEditing ? 'Data koleksi perpustakaan berhasil diperbarui.' : 'Koleksi baru berhasil ditambahkan ke Perpustakaan Online.');
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Gagal mengunggah dokumen.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/api/library/${id}`, { method: 'DELETE' });
      await onRefresh();
      setStatusMessage('Koleksi perpustakaan berhasil dihapus.');
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Gagal menghapus koleksi.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-700" />
            <h2 className="text-lg font-bold text-slate-900">
              Perpustakaan Online STIT Darul Ilmi Tasikmalaya
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">
            Akses buku ajar, jurnal tarbiyah, modul perkuliahan, dan panduan akademik untuk
            Mahasiswa & Dosen.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul, penulis, prodi..."
              className="pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>
          {canUpload && (
            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold"
            >
              <Plus className="w-4 h-4" />
              Unggah File Pustaka
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              selectedCategory === cat
                ? 'bg-emerald-700 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {statusMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
          {statusMessage}
        </div>
      )}

      {/* Grid of Library Files */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.length === 0 ? (
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-xl p-8 text-center text-slate-500 text-sm">
            Tidak ada dokumen perpustakaan yang cocok dengan pencarian Anda.
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-emerald-300 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-semibold text-emerald-700">
                    {item.kategori} · {item.tahunTerbit}
                  </span>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {item.fileType} · {item.fileSizeLabel}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-snug">{item.judul}</h3>
                <p className="text-xs text-slate-600">
                  Penulis: <span className="font-medium text-slate-800">{item.penulis}</span> ·{' '}
                  {item.prodi}
                </p>
                {item.mataKuliahTerkait?.length ? <p className="text-xs text-emerald-700">Mata kuliah terkait: {item.mataKuliahTerkait.join(', ')}</p> : null}
                <p className="text-sm text-slate-600 line-clamp-2">{item.deskripsi}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-500 tabular-nums">
                  Diunduh {item.downloadCount} kali
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Baca Ringkasan
                  </button>
                  <button
                    type="button"
                    disabled={downloadingId === item.id}
                    onClick={() => void handleDownload(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold disabled:opacity-60"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {downloadingId === item.id ? 'Mengunduh...' : 'Unduh File'}
                  </button>
                  {canUpload && (
                    <button type="button" onClick={() => openEdit(item)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold" title="Edit Koleksi">
                      <FileText className="w-3.5 h-3.5" /> Edit
                    </button>
                  )}
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => void handleDelete(item.id)}
                      className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                      title="Hapus Koleksi"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Preview */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-2xl max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5" />
                <div>
                  <h3 className="text-base font-bold">{previewItem.judul}</h3>
                  <p className="text-xs text-emerald-100">
                    {previewItem.penulis} · {previewItem.kategori} · {previewItem.tahunTerbit}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="p-1 rounded-lg hover:bg-emerald-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <p className="text-sm text-slate-700 bg-emerald-50/60 border border-emerald-200 rounded-xl p-4">
                {previewItem.deskripsi}
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                {previewItem.contentBody}
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                File: {previewItem.fileName} ({previewItem.fileSizeLabel})
              </span>
              <button
                type="button"
                onClick={() => void handleDownload(previewItem)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
              >
                <Download className="w-4 h-4" />
                Unduh Dokumen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Upload Pustaka Online */}
      {uploadOpen && canUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Upload className="w-4 h-4" />
                <h3 className="text-base font-bold">{editingResourceId ? 'Edit Koleksi Perpustakaan Online' : 'Unggah Koleksi Perpustakaan Online'}</h3>
              </div>
              <button
                type="button"
                onClick={() => { setUploadOpen(false); resetForm(); }}
                className="p-1 rounded-lg hover:bg-emerald-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="flex-1 overflow-y-auto p-6 space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Judul Buku / Modul / Jurnal *
                </label>
                <input
                  type="text"
                  required
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Penulis</label>
                  <input
                    type="text"
                    value={penulis}
                    onChange={(e) => setPenulis(e.target.value)}
                    placeholder="Nama Dosen / Penulis"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Kategori</label>
                  <select
                    value={kategori}
                    onChange={(e) =>
                      setKategori(e.target.value as LibraryResource['kategori'])
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="Buku Ajar">Buku Ajar</option>
                    <option value="Jurnal Ilmiah">Jurnal Ilmiah</option>
                    <option value="Modul Kuliah">Modul Kuliah</option>
                    <option value="Skripsi & Karya Ilmiah">Skripsi & Karya Ilmiah</option>
                    <option value="Panduan Akademik">Panduan Akademik</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Program Studi Terkait
                  </label>
                  <select
                    value={prodi}
                    onChange={(e) => setProdi(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
    {availableProdi.map((item) => (
                      <option key={item.id} value={item.nama}>{item.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Tahun Terbit
                  </label>
                  <input
                    type="number"
                    value={tahunTerbit}
                    onChange={(e) => setTahunTerbit(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Mata Kuliah Terkait</label>
                <div className="max-h-36 overflow-y-auto rounded-lg border border-slate-200 p-3 space-y-2">
                  {safeCourses.filter((course) => !prodi || course.prodi === prodi).length === 0 ? (
                    <p className="text-xs text-slate-500">Belum ada mata kuliah terdaftar untuk program studi ini.</p>
                  ) : safeCourses.filter((course) => !prodi || course.prodi === prodi).map((course) => (
                    <label key={course.id} className="flex items-center gap-2 text-xs text-slate-700">
                      <input type="checkbox" checked={mataKuliahTerkait.includes(course.nama)} onChange={(e) => setMataKuliahTerkait((current) => e.target.checked ? [...current, course.nama] : current.filter((name) => name !== course.nama))} />
                      <span>{course.kode} — {course.nama}</span>
                    </label>
                  ))}
                </div>
                <p className="mt-1 text-[11px] text-slate-500">Pilih satu atau lebih mata kuliah yang relevan dengan buku atau materi.</p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Pilih Berkas Lokal (PDF/DOCX/TXT, maks 50 MB — Opsional)
                </label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={handleFilePick}
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-emerald-800 file:font-semibold hover:file:bg-emerald-100"
                />
                {fileName && (
                  <p className="text-xs text-emerald-700 mt-1">
                    Berkas dipilih: {fileName} ({fileSizeLabel})
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Deskripsi Singkat
                </label>
                <textarea
                  rows={2}
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Ringkasan / Isi Materi Online (Untuk Pratinjau Baca Langsung)
                </label>
                <textarea
                  rows={4}
                  value={contentBody}
                  onChange={(e) => setContentBody(e.target.value)}
                  placeholder="Tuliskan ringkasan bab atau isi materi agar mahasiswa dapat langsung membacanya..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setUploadOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                >
                  {saving ? 'Menyimpan...' : editingResourceId ? 'Simpan Perubahan' : 'Simpan ke Perpustakaan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
