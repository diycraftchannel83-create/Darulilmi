import {
  AlertTriangle,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  Edit3,
  GraduationCap,
  Layers,
  Plus,
  Search,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import type {
  AcademicClass,
  AcademicYear,
  Course,
  GradeRecord,
  KrsRecord,
  Lecturer,
  Student,
  StudyProgram,
} from '../types/siakad';
import {
  calculateGradeMetrics,
  findScheduleConflicts,
  getMaxSksByIps,
  getPredikatIpk,
} from '../utils/academicLogic';
import { apiFetch } from '../utils/apiClient';
import { exportKrsPdf, exportTranscriptPdf } from '../utils/exportReports';

const FALLBACK_PRODI_OPTIONS = ['Manajemen Pendidikan Islam (MPI)'];

const DAYS_OPTIONS: Course['hari'][] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

// =========================================================================
// 0. MASTER PROGRAM STUDI (PRODI)
// =========================================================================
interface MasterProdiPanelProps {
  prodiList: StudyProgram[];
  lecturers: Lecturer[];
  students: Student[];
  onViewLecturer?: (lecturer: Lecturer) => void;
  onFeedback: (msg: string) => void;
  onRefresh: () => Promise<void>;
}

export const MasterProdiPanel: React.FC<MasterProdiPanelProps> = ({
  prodiList,
  lecturers,
  students,
  onViewLecturer,
  onFeedback,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Aktif' | 'Nonaktif'>('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [kode, setKode] = useState('');
  const [nama, setNama] = useState('');
  const [jenjang, setJenjang] = useState<StudyProgram['jenjang']>('S1');
  const [akreditasi, setAkreditasi] = useState('Baik Sekali');
  const [ketuaProdiId, setKetuaProdiId] = useState(lecturers[0]?.id || 'lec-1');
  const [gelarLulusan, setGelarLulusan] = useState('S.Pd.');
  const [kuotaMahasiswa, setKuotaMahasiswa] = useState(90);
  const [status, setStatus] = useState<'Aktif' | 'Nonaktif'>('Aktif');
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return prodiList.filter((p) => /manajemen pendidikan islam/i.test(p.nama.replace(/\s*\(MPI\)\s*$/i, '').trim()) && (p.kode.toUpperCase() === 'MPI' || /manajemen pendidikan islam/i.test(p.nama))).filter((p) => {
      const sOk = statusFilter === 'Semua' || p.status === statusFilter;
      const qOk =
        !q ||
        p.kode.toLowerCase().includes(q) ||
        p.nama.toLowerCase().includes(q) ||
        p.akreditasi.toLowerCase().includes(q);
      return sOk && qOk;
    });
  }, [prodiList, search, statusFilter]);

  const openModal = (item?: StudyProgram) => {
    setErrMsg('');
    if (item) {
      setEditingId(item.id);
      setKode(item.kode);
      setNama(item.nama);
      setJenjang(item.jenjang);
      setAkreditasi(item.akreditasi);
      setKetuaProdiId(item.ketuaProdiId);
      setGelarLulusan(item.gelarLulusan);
      setKuotaMahasiswa(item.kuotaMahasiswa);
      setStatus(item.status);
    } else {
      setEditingId(null);
      setKode('');
      setNama('');
      setJenjang('S1');
      setAkreditasi('Baik');
      setKetuaProdiId(lecturers[0]?.id || 'lec-1');
      setGelarLulusan('S.Pd.');
      setKuotaMahasiswa(90);
      setStatus('Aktif');
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrMsg('');
    try {
      const payload = {
        kode,
        nama,
        jenjang,
        akreditasi,
        ketuaProdiId,
        gelarLulusan,
        kuotaMahasiswa: Number(kuotaMahasiswa),
        status,
      };
      if (editingId) {
        await apiFetch(`/api/prodi/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onFeedback(`Program Studi ${kode.toUpperCase()} berhasil diperbarui.`);
      } else {
        await apiFetch('/api/prodi', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        onFeedback(`Program Studi ${kode.toUpperCase()} berhasil ditambahkan.`);
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Gagal menyimpan program studi.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: StudyProgram) => {
    await apiFetch(`/api/prodi/${item.id}`, { method: 'DELETE' });
    onFeedback(`Program Studi ${item.kode} telah dihapus.`);
    await onRefresh();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-emerald-700" />
            Master Data Program Studi (1)
          </h2>
          <p className="text-xs text-slate-500">
            Kelola daftar Program Studi, jenjang, akreditasi BAN-PT/LAMDIK, Ketua Prodi, dan kuota.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'Semua' | 'Aktif' | 'Nonaktif')}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            <option value="Semua">Semua Status</option>
            <option value="Aktif">Aktif</option>
            <option value="Nonaktif">Nonaktif</option>
          </select>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode / prodi..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>
          <span className="text-xs text-emerald-800 font-semibold px-3 py-1.5 rounded-lg bg-emerald-50">Saat ini hanya tersedia MPI</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4">Kode</th>
              <th className="py-3 px-4">Program Studi</th>
              <th className="py-3 px-4">Jenjang / Gelar</th>
              <th className="py-3 px-4">Akreditasi</th>
              <th className="py-3 px-4">Ketua Program Studi</th>
              <th className="py-3 px-4 text-right">Mhs / Kuota</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-sm text-slate-500">
                  Tidak ada Program Studi yang sesuai filter.
                </td>
              </tr>
            ) : (
              filtered.map((p) => {
                const normalizeProdiName = (value: string) => value.trim().toLowerCase().replace(/\s*\(mpi\)\s*$/i, '').replace(/\s+/g, ' ');
                const kaprodiById = lecturers.find((l) => l.id === p.ketuaProdiId);
                const kaprodiCandidates = lecturers.filter((l) => /ketua\s*prodi/i.test(l.jabatanFungsional || '') && normalizeProdiName(l.prodi || '') === normalizeProdiName(p.nama));
                const kaprodi = kaprodiById || (kaprodiCandidates.length === 1 ? kaprodiCandidates[0] : undefined);
                const mhsCount = students.filter((s) => s.prodi === p.nama).length;
                return (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono text-xs font-bold text-emerald-800">
                      {p.kode}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900">{p.nama}</td>
                    <td className="py-3 px-4 text-xs text-slate-700">
                      <span className="font-semibold">{p.jenjang}</span> · Gelar {p.gelarLulusan}
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold text-emerald-700">
                      {p.akreditasi}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      {kaprodi ? (
                        onViewLecturer ? (
                          <button
                            type="button"
                            onClick={() => onViewLecturer(kaprodi)}
                            className="font-semibold text-emerald-700 hover:underline text-left"
                          >
                            {kaprodi.nama}, {kaprodi.gelar}
                          </button>
                        ) : (
                          <span>
                            {kaprodi.nama}, {kaprodi.gelar}
                          </span>
                        )
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                      {mhsCount} / {p.kuotaMahasiswa}
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold">
                      <span
                        className={p.status === 'Aktif' ? 'text-emerald-700' : 'text-slate-500'}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openModal(p)}
                        className="text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(p)}
                        className="text-xs font-semibold text-red-600 hover:underline"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"

        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? 'Sunting Program Studi' : 'Tambah Program Studi Baru'}
            </h3>
            {errMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {errMsg}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Kode Prodi *</label>
                <input
                  type="text"
                  required
                  value={kode}
                  onChange={(e) => setKode(e.target.value)}
                  placeholder="PAI"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono uppercase"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Jenjang</label>
                <select
                  value={jenjang}
                  onChange={(e) => setJenjang(e.target.value as StudyProgram['jenjang'])}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="S1">S1 (Sarjana)</option>
                  <option value="S2">S2 (Magister)</option>
                  <option value="D3">D3 (Diploma)</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Nama Program Studi *</label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Pendidikan Agama Islam (PAI)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Peringkat Akreditasi</label>
                <input
                  type="text"
                  value={akreditasi}
                  onChange={(e) => setAkreditasi(e.target.value)}
                  placeholder="Baik Sekali / Unggul"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Gelar Lulusan</label>
                <input
                  type="text"
                  value={gelarLulusan}
                  onChange={(e) => setGelarLulusan(e.target.value)}
                  placeholder="S.Pd."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Ketua Program Studi</label>
                <select
                  value={ketuaProdiId}
                  onChange={(e) => setKetuaProdiId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="">Pilih dosen Ketua Prodi</option>
                  {lecturers.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nama}{l.gelar ? `, ${l.gelar}` : ''} — {l.prodi || 'Prodi belum diisi'}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Kuota Mahasiswa / Angkatan</label>
                <input
                  type="number"
                  min={10}
                  max={1000}
                  value={kuotaMahasiswa}
                  onChange={(e) => setKuotaMahasiswa(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Status Program Studi</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'Aktif' | 'Nonaktif')}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Nonaktif">Nonaktif</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60"
              >
                {saving ? 'Menyimpan...' : 'Simpan Program Studi'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};


/**
 * Master Tahun Akademik dengan delapan semester turunan.
 * Data disimpan melalui collection API agar kompatibel dengan state JSON MySQL.
 */
export const MasterAcademicYearsPanel: React.FC<{
  onFeedback: (msg: string) => void;
}> = ({ onFeedback }) => {
  const [items, setItems] = useState<AcademicYear[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tahunAkademik, setTahunAkademik] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadItems = async () => {
    setLoading(true);
    try {
      const response = await apiFetch<{ academicYears?: AcademicYear[] }>('/api/academic-years');
      setItems(Array.isArray(response.academicYears) ? response.academicYears : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat tahun akademik.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void loadItems(); }, []);

  const openForm = (item?: AcademicYear) => {
    setError('');
    setEditingId(item?.id || null);
    setTahunAkademik(item?.tahunAkademik || '');
    setIsActive(Boolean(item?.isActive));
    setModalOpen(true);
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        tahunAkademik: tahunAkademik.trim(),
        semesters: [1, 2, 3, 4, 5, 6, 7, 8],
        isActive,
      };
      if (editingId) {
        await apiFetch(`/api/academic-years/${editingId}`, {
          method: 'PUT', body: JSON.stringify(payload),
        });
      } else {
        await apiFetch('/api/academic-years', {
          method: 'POST', body: JSON.stringify(payload),
        });
      }
      setModalOpen(false);
      onFeedback(`Tahun Akademik ${payload.tahunAkademik} berhasil disimpan.`);
      await loadItems();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan tahun akademik.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: AcademicYear) => {
    if (!window.confirm(`Hapus Tahun Akademik ${item.tahunAkademik}?`)) return;
    try {
      await apiFetch(`/api/academic-years/${item.id}`, { method: 'DELETE' });
      onFeedback(`Tahun Akademik ${item.tahunAkademik} berhasil dihapus.`);
      await loadItems();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus tahun akademik.');
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-700" />
            Master Tahun Akademik ({items.length})
          </h2>
          <p className="text-xs text-slate-500">Kelola tahun akademik beserta semester 1–8.</p>
        </div>
        <button type="button" onClick={() => openForm()} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800">
          <Plus className="w-3.5 h-3.5" /> Tambah Tahun Akademik
        </button>
      </div>
      {error && <div className="mx-5 mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">{error}</div>}
      <div className="p-5 space-y-4">
        {loading ? (
          <p className="py-8 text-center text-sm text-slate-500">Memuat tahun akademik...</p>
        ) : items.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">Belum ada tahun akademik. Tambahkan tahun akademik untuk membuat daftar semester 1–8.</div>
        ) : items.map((item) => (
          <div key={item.id} className="rounded-xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900">{item.tahunAkademik}</h3>
                {item.isActive && <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">Tahun Aktif</span>}
              </div>
              <div className="flex items-center gap-3 text-xs">
                <button type="button" onClick={() => openForm(item)} className="font-semibold text-emerald-700 hover:underline">Edit</button>
                <button type="button" onClick={() => void remove(item)} className="font-semibold text-red-600 hover:underline">Hapus</button>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                <div key={semester} className="rounded-lg border border-emerald-100 bg-emerald-50/70 px-3 py-3 text-center">
                  <span className="block text-[10px] text-emerald-700">Semester</span>
                  <span className="text-lg font-bold text-emerald-900">{semester}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4" role="presentation">
          <form onSubmit={save} onClick={(event) => event.stopPropagation()} className="bg-white rounded-xl border border-slate-200 p-6 w-full max-w-md space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Tahun Akademik' : 'Tambah Tahun Akademik'}</h3>
            {error && <p className="text-xs text-red-600">{error}</p>}
            <div>
              <label className="block text-xs font-medium mb-1">Tahun Akademik *</label>
              <input required value={tahunAkademik} onChange={(event) => setTahunAkademik(event.target.value)} placeholder="2026/2027" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={isActive} onChange={(event) => setIsActive(event.target.checked)} />
              Jadikan Tahun Akademik Aktif
            </label>
            <p className="text-xs text-slate-500">Setiap tahun akademik otomatis memiliki semester 1, 2, 3, 4, 5, 6, 7, dan 8.</p>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold">Batal</button>
              <button type="submit" disabled={saving} className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold disabled:opacity-60">{saving ? 'Menyimpan...' : 'Simpan'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 1. MASTER KELAS
// =========================================================================
interface MasterClassesPanelProps {
  classes: AcademicClass[];
  lecturers: Lecturer[];
  prodiList: StudyProgram[];
  onViewLecturer?: (lecturer: Lecturer) => void;
  onFeedback: (msg: string) => void;
  onRefresh: () => Promise<void>;
}

export const MasterClassesPanel: React.FC<MasterClassesPanelProps> = ({
  classes,
  lecturers,
  prodiList,
  onViewLecturer,
  onFeedback,
  onRefresh,
}) => {
  const prodiOptions =
    prodiList.length > 0 ? prodiList.map((p) => p.nama) : FALLBACK_PRODI_OPTIONS;
  const [search, setSearch] = useState('');
  const [prodiFilter, setProdiFilter] = useState('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [kode, setKode] = useState('');
  const [nama, setNama] = useState('');
  const [prodi, setProdi] = useState(prodiOptions[0]);
  const [semester, setSemester] = useState(1);
  const [tahunAkademik, setTahunAkademik] = useState('2026/2027 Ganjil');
  const [waliDosenId, setWaliDosenId] = useState(lecturers[0]?.id || 'lec-1');
  const [ruangDefault, setRuangDefault] = useState('Gedung Tarbiyah - 201');
  const [kapasitas, setKapasitas] = useState(40);
  const [status, setStatus] = useState<'Aktif' | 'Nonaktif'>('Aktif');
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return classes.filter((c) => {
      const pOk = prodiFilter === 'Semua' || c.prodi === prodiFilter;
      const qOk =
        !q ||
        c.kode.toLowerCase().includes(q) ||
        c.nama.toLowerCase().includes(q) ||
        c.ruangDefault.toLowerCase().includes(q);
      return pOk && qOk;
    });
  }, [classes, search, prodiFilter]);

  const getLecturerName = (id: string) => {
    const l = lecturers.find((item) => item.id === id);
    return l ? `${l.nama}, ${l.gelar}` : '-';
  };

  const openModal = (item?: AcademicClass) => {
    setErrMsg('');
    if (item) {
      setEditingId(item.id);
      setKode(item.kode);
      setNama(item.nama);
      setProdi(item.prodi);
      setSemester(item.semester);
      setTahunAkademik(item.tahunAkademik);
      setWaliDosenId(item.waliDosenId);
      setRuangDefault(item.ruangDefault);
      setKapasitas(item.kapasitas);
      setStatus(item.status);
    } else {
      setEditingId(null);
      setKode('');
      setNama('');
      setProdi(prodiOptions[0]);
      setSemester(1);
      setTahunAkademik('2026/2027 Ganjil');
      setWaliDosenId(lecturers[0]?.id || 'lec-1');
      setRuangDefault('Gedung Tarbiyah - 101');
      setKapasitas(40);
      setStatus('Aktif');
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrMsg('');
    try {
      const payload = {
        kode,
        nama,
        prodi,
        semester: Number(semester),
        tahunAkademik,
        waliDosenId,
        ruangDefault,
        kapasitas: Number(kapasitas),
        status,
      };
      if (editingId) {
        await apiFetch(`/api/classes/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onFeedback(`Data kelas ${kode.toUpperCase()} berhasil diperbarui.`);
      } else {
        await apiFetch('/api/classes', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        onFeedback(`Kelas baru ${kode.toUpperCase()} berhasil ditambahkan.`);
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Gagal menyimpan data kelas.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: AcademicClass) => {
    await apiFetch(`/api/classes/${item.id}`, { method: 'DELETE' });
    onFeedback(`Kelas ${item.kode} telah dihapus dari Master Data.`);
    await onRefresh();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-emerald-700" />
            Master Data Kelas Perkuliahan ({classes.length})
          </h2>
          <p className="text-xs text-slate-500">
            Kelola rombongan belajar, wali kelas dosen PA, ruang default, dan kapasitas kelas.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={prodiFilter}
            onChange={(e) => setProdiFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            <option value="Semua">Semua Prodi</option>
            {prodiOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode / kelas..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>
          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Kelas
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4">Kode</th>
              <th className="py-3 px-4">Nama Kelas & Prodi</th>
              <th className="py-3 px-4">Smt / Tahun</th>
              <th className="py-3 px-4">Dosen Wali</th>
              <th className="py-3 px-4">Ruang Default</th>
              <th className="py-3 px-4 text-right">Kapasitas</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-sm text-slate-500">
                  Tidak ada data kelas yang sesuai filter.
                </td>
              </tr>
            ) : (
              filtered.map((cls) => (
                <tr key={cls.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono text-xs font-bold text-emerald-800">
                    {cls.kode}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-medium text-slate-900 block">{cls.nama}</span>
                    <span className="text-xs text-slate-500">{cls.prodi}</span>
                  </td>
                  <td className="py-3 px-4 text-xs">
                    <span className="font-semibold text-slate-900">Semester {cls.semester}</span>
                    <span className="block text-slate-500">{cls.tahunAkademik}</span>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-700">
                    {(() => {
                      const wali = lecturers.find((l) => l.id === cls.waliDosenId);
                      if (!wali) return '-';
                      return onViewLecturer ? (
                        <button
                          type="button"
                          onClick={() => onViewLecturer(wali)}
                          className="font-semibold text-emerald-700 hover:underline text-left"
                        >
                          {wali.nama}, {wali.gelar}
                        </button>
                      ) : (
                        getLecturerName(cls.waliDosenId)
                      );
                    })()}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-600">{cls.ruangDefault}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-xs font-semibold">
                    {cls.kapasitas} mhs
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold">
                    <span
                      className={
                        cls.status === 'Aktif' ? 'text-emerald-700' : 'text-slate-500'
                      }
                    >
                      {cls.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openModal(cls)}
                      className="text-xs font-semibold text-emerald-700 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(cls)}
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"

        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? 'Sunting Data Kelas' : 'Tambah Kelas Baru'}
            </h3>
            {errMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {errMsg}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Kode Kelas *</label>
                <input
                  type="text"
                  required
                  value={kode}
                  onChange={(e) => setKode(e.target.value)}
                  placeholder="PAI-5D"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono uppercase"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Semester</label>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={semester}
                  onChange={(e) => setSemester(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Nama Kelas *</label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Kelas Reguler PAI Semester 5 D"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Program Studi</label>
                <select
                  value={prodi}
                  onChange={(e) => setProdi(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {prodiOptions.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Tahun Akademik</label>
                <input
                  type="text"
                  value={tahunAkademik}
                  onChange={(e) => setTahunAkademik(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Kapasitas Mahasiswa</label>
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={kapasitas}
                  onChange={(e) => setKapasitas(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Dosen Wali / PA</label>
                <select
                  value={waliDosenId}
                  onChange={(e) => setWaliDosenId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {lecturers.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nama}, {l.gelar}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status Kelas</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'Aktif' | 'Nonaktif')}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Nonaktif">Nonaktif</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Ruang Default</label>
                <input
                  type="text"
                  value={ruangDefault}
                  onChange={(e) => setRuangDefault(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60"
              >
                {saving ? 'Menyimpan...' : 'Simpan Kelas'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 2. MASTER MATA KULIAH (FULL CRUD + TERHUBUNG KELAS)
// =========================================================================
interface MasterCoursesPanelProps {
  courses: Course[];
  classes: AcademicClass[];
  lecturers: Lecturer[];
  prodiList: StudyProgram[];
  onViewLecturer?: (lecturer: Lecturer) => void;
  onFeedback: (msg: string) => void;
  onRefresh: () => Promise<void>;
}

export const MasterCoursesPanel: React.FC<MasterCoursesPanelProps> = ({
  courses,
  classes,
  lecturers,
  prodiList,
  onViewLecturer,
  onFeedback,
  onRefresh,
}) => {
  const prodiOptions =
    prodiList.length > 0 ? prodiList.map((p) => p.nama) : FALLBACK_PRODI_OPTIONS;
  const [search, setSearch] = useState('');
  const [prodiFilter, setProdiFilter] = useState('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [kode, setKode] = useState('');
  const [nama, setNama] = useState('');
  const [sks, setSks] = useState(3);
  const [semester, setSemester] = useState(1);
  const [prodi, setProdi] = useState(prodiOptions[0]);
  const [kelas, setKelas] = useState(classes[0]?.kode || 'PAI-5A');
  const [hari, setHari] = useState<Course['hari']>('Senin');
  const [jamMulai, setJamMulai] = useState('08:00');
  const [jamSelesai, setJamSelesai] = useState('10:30');
  const [ruang, setRuang] = useState('Gedung Tarbiyah - 101');
  const [dosenId, setDosenId] = useState(lecturers[0]?.id || 'lec-1');
  const [kuota, setKuota] = useState(40);
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      const pOk = prodiFilter === 'Semua' || c.prodi === prodiFilter;
      const qOk =
        !q ||
        c.kode.toLowerCase().includes(q) ||
        c.nama.toLowerCase().includes(q) ||
        c.kelas.toLowerCase().includes(q);
      return pOk && qOk;
    });
  }, [courses, search, prodiFilter]);

  const getLecturerName = (id: string) => {
    const l = lecturers.find((item) => item.id === id);
    return l ? `${l.nama}, ${l.gelar}` : '-';
  };

  const openModal = (c?: Course) => {
    if (c) {
      setEditingId(c.id);
      setKode(c.kode);
      setNama(c.nama);
      setSks(c.sks);
      setSemester(c.semester);
      setProdi(c.prodi);
      setKelas(c.kelas);
      setHari(c.hari);
      setJamMulai(c.jamMulai);
      setJamSelesai(c.jamSelesai);
      setRuang(c.ruang);
      setDosenId(c.dosenId);
      setKuota(c.kuota);
    } else {
      setEditingId(null);
      setKode('');
      setNama('');
      setSks(3);
      setSemester(1);
      setProdi(prodiOptions[0]);
      setKelas(classes[0]?.kode || 'PAI-5A');
      setHari('Senin');
      setJamMulai('08:00');
      setJamSelesai('10:30');
      setRuang(classes[0]?.ruangDefault || 'Gedung Tarbiyah - 101');
      setDosenId(lecturers[0]?.id || 'lec-1');
      setKuota(classes[0]?.kapasitas || 40);
    }
    setModalOpen(true);
  };

  const handleClassPick = (clsCode: string) => {
    setKelas(clsCode);
    const matched = classes.find((c) => c.kode === clsCode);
    if (matched && !editingId) {
      setProdi(matched.prodi);
      setSemester(matched.semester);
      setRuang(matched.ruangDefault);
      setKuota(matched.kapasitas);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        kode,
        nama,
        sks: Number(sks),
        semester: Number(semester),
        prodi,
        kelas,
        hari,
        jamMulai,
        jamSelesai,
        ruang,
        dosenId,
        kuota: Number(kuota),
      };
      if (editingId) {
        await apiFetch(`/api/courses/${editingId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        onFeedback(`Mata kuliah ${kode.toUpperCase()} berhasil diperbarui.`);
      } else {
        await apiFetch('/api/courses', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        onFeedback(`Mata kuliah & jadwal ${kode.toUpperCase()} berhasil ditambahkan.`);
      }
      setModalOpen(false);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (c: Course) => {
    await apiFetch(`/api/courses/${c.id}`, { method: 'DELETE' });
    onFeedback(`Mata kuliah ${c.kode} telah dihapus.`);
    await onRefresh();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-700" />
            Kurikulum, Mata Kuliah & Jadwal ({courses.length})
          </h2>
          <p className="text-xs text-slate-500">
            Atur mata kuliah, bobot SKS, penempatan kelas, dosen pengampu, dan jadwal mingguan.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={prodiFilter}
            onChange={(e) => setProdiFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium"
          >
            <option value="Semua">Semua Prodi</option>
            {prodiOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kode / MK / kelas..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg"
            />
          </div>
          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Tambah Mata Kuliah
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4">Kode</th>
              <th className="py-3 px-4">Mata Kuliah</th>
              <th className="py-3 px-4">Kelas / Smt</th>
              <th className="py-3 px-4 text-right">SKS</th>
              <th className="py-3 px-4">Jadwal & Ruang</th>
              <th className="py-3 px-4">Dosen Pengampu</th>
              <th className="py-3 px-4 text-right">Kuota</th>
              <th className="py-3 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="py-3 px-4 font-mono text-xs font-bold text-slate-800">{c.kode}</td>
                <td className="py-3 px-4 font-medium text-slate-900">
                  {c.nama}
                  <span className="block text-xs font-normal text-slate-500">{c.prodi}</span>
                </td>
                <td className="py-3 px-4 text-xs">
                  <span className="font-mono font-semibold text-emerald-800">{c.kelas}</span>
                  <span className="block text-slate-500">Semester {c.semester}</span>
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
                  {c.sks}
                </td>
                <td className="py-3 px-4 text-xs text-slate-700">
                  <span className="font-semibold">{c.hari}</span>,{' '}
                  <span className="font-mono tabular-nums">
                    {c.jamMulai}-{c.jamSelesai}
                  </span>
                  <span className="block text-slate-500">{c.ruang}</span>
                </td>
                <td className="py-3 px-4 text-xs text-slate-700">
                  {(() => {
                    const lec = lecturers.find((l) => l.id === c.dosenId);
                    if (!lec) return '-';
                    return onViewLecturer ? (
                      <button
                        type="button"
                        onClick={() => onViewLecturer(lec)}
                        className="font-semibold text-emerald-700 hover:underline text-left"
                      >
                        {lec.nama}, {lec.gelar}
                      </button>
                    ) : (
                      getLecturerName(c.dosenId)
                    );
                  })()}
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                  {c.terisi}/{c.kuota}
                </td>
                <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openModal(c)}
                    className="text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(c)}
                    className="text-xs font-semibold text-red-600 hover:underline"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"

        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? 'Sunting Mata Kuliah & Jadwal' : 'Tambah Mata Kuliah Baru'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Kode MK *</label>
                <input
                  type="text"
                  required
                  value={kode}
                  onChange={(e) => setKode(e.target.value)}
                  placeholder="PAI509"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono uppercase"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">SKS *</label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={sks}
                  onChange={(e) => setSks(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Semester</label>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={semester}
                  onChange={(e) => setSemester(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-medium mb-1">Nama Mata Kuliah *</label>
                <input
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Program Studi</label>
                <select
                  value={prodi}
                  onChange={(e) => setProdi(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {prodiOptions.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Kelas</label>
                {classes.length > 0 ? (
                  <select
                    value={classes.some((c) => c.kode === kelas) ? kelas : '__custom__'}
                    onChange={(e) => {
                      if (e.target.value !== '__custom__') handleClassPick(e.target.value);
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  >
                    {classes.map((cl) => (
                      <option key={cl.id} value={cl.kode}>
                        {cl.kode}
                      </option>
                    ))}
                    {!classes.some((c) => c.kode === kelas) && (
                      <option value="__custom__">{kelas}</option>
                    )}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={kelas}
                    onChange={(e) => setKelas(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                )}
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Hari</label>
                <select
                  value={hari}
                  onChange={(e) => setHari(e.target.value as Course['hari'])}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {DAYS_OPTIONS.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Jam Mulai</label>
                <input
                  type="time"
                  value={jamMulai}
                  onChange={(e) => setJamMulai(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Jam Selesai</label>
                <input
                  type="time"
                  value={jamSelesai}
                  onChange={(e) => setJamSelesai(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Ruang Perkuliahan</label>
                <input
                  type="text"
                  value={ruang}
                  onChange={(e) => setRuang(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Kuota Kelas</label>
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={kuota}
                  onChange={(e) => setKuota(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-medium mb-1">Dosen Pengampu</label>
                <select
                  value={dosenId}
                  onChange={(e) => setDosenId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {lecturers.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nama}, {l.gelar}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60"
              >
                {saving ? 'Menyimpan...' : 'Simpan Mata Kuliah'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 2B. MASTER JADWAL KULIAH
// =========================================================================
interface MasterSchedulesPanelProps {
  courses: Course[];
  classes: AcademicClass[];
  lecturers: Lecturer[];
  prodiList: StudyProgram[];
  onViewLecturer?: (lecturer: Lecturer) => void;
  onFeedback: (msg: string) => void;
  onRefresh: () => Promise<void>;
}

function timesOverlap(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export const MasterSchedulesPanel: React.FC<MasterSchedulesPanelProps> = ({
  courses,
  classes,
  lecturers,
  prodiList,
  onViewLecturer,
  onFeedback,
  onRefresh,
}) => {
  const prodiOptions =
    prodiList.length > 0 ? prodiList.map((p) => p.nama) : FALLBACK_PRODI_OPTIONS;

  const [viewMode, setViewMode] = useState<'kalender' | 'tabel'>('kalender');
  const [prodiFilter, setProdiFilter] = useState('Semua');
  const [dayFilter, setDayFilter] = useState<string>('Semua');
  const [search, setSearch] = useState('');

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [schHari, setSchHari] = useState<Course['hari']>('Senin');
  const [schJamMulai, setSchJamMulai] = useState('08:00');
  const [schJamSelesai, setSchJamSelesai] = useState('10:30');
  const [schRuang, setSchRuang] = useState('');
  const [schKelas, setSchKelas] = useState('');
  const [schDosenId, setSchDosenId] = useState('');
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses
      .filter((c) => {
        const pOk = prodiFilter === 'Semua' || c.prodi === prodiFilter;
        const dOk = dayFilter === 'Semua' || c.hari === dayFilter;
        const lec = lecturers.find((l) => l.id === c.dosenId);
        const qOk =
          !q ||
          c.kode.toLowerCase().includes(q) ||
          c.nama.toLowerCase().includes(q) ||
          c.ruang.toLowerCase().includes(q) ||
          c.kelas.toLowerCase().includes(q) ||
          (lec ? lec.nama.toLowerCase().includes(q) : false);
        return pOk && dOk && qOk;
      })
      .sort((a, b) => {
        const da = DAYS_OPTIONS.indexOf(a.hari);
        const db = DAYS_OPTIONS.indexOf(b.hari);
        return da !== db ? da - db : a.jamMulai.localeCompare(b.jamMulai);
      });
  }, [courses, lecturers, prodiFilter, dayFilter, search]);

  const scheduleConflicts = useMemo(() => {
    const issues: string[] = [];
    for (let i = 0; i < courses.length; i++) {
      for (let j = i + 1; j < courses.length; j++) {
        const a = courses[i];
        const b = courses[j];
        if (a.hari !== b.hari) continue;
        if (!timesOverlap(a.jamMulai, a.jamSelesai, b.jamMulai, b.jamSelesai)) continue;
        if (a.ruang.trim().toLowerCase() === b.ruang.trim().toLowerCase()) {
          issues.push(
            `Bentrok Ruang (${a.ruang}) hari ${a.hari}: ${a.kode} (${a.jamMulai}-${a.jamSelesai}) vs ${b.kode} (${b.jamMulai}-${b.jamSelesai})`
          );
        }
        if (a.dosenId === b.dosenId) {
          const lec = lecturers.find((l) => l.id === a.dosenId);
          issues.push(
            `Bentrok Dosen (${lec ? lec.nama : a.dosenId}) hari ${a.hari}: ${a.kode} vs ${b.kode}`
          );
        }
      }
    }
    return issues;
  }, [courses, lecturers]);

  const modalConflictWarnings = useMemo(() => {
    if (!editingCourse) return [];
    const warns: string[] = [];
    for (const other of courses) {
      if (other.id === editingCourse.id) continue;
      if (other.hari !== schHari) continue;
      if (!timesOverlap(schJamMulai, schJamSelesai, other.jamMulai, other.jamSelesai)) continue;
      if (other.ruang.trim().toLowerCase() === schRuang.trim().toLowerCase()) {
        warns.push(`Ruang ${schRuang} bentrok dengan ${other.kode} (${other.jamMulai}-${other.jamSelesai})`);
      }
      if (other.dosenId === schDosenId) {
        warns.push(`Dosen pengampu bentrok mengajar ${other.kode} (${other.jamMulai}-${other.jamSelesai})`);
      }
    }
    return warns;
  }, [editingCourse, courses, schHari, schJamMulai, schJamSelesai, schRuang, schDosenId]);

  const openScheduleModal = (c: Course) => {
    setErrMsg('');
    setEditingCourse(c);
    setSchHari(c.hari);
    setSchJamMulai(c.jamMulai);
    setSchJamSelesai(c.jamSelesai);
    setSchRuang(c.ruang);
    setSchKelas(c.kelas);
    setSchDosenId(c.dosenId);
    setEditModalOpen(true);
  };

  const handleSaveSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse) return;
    setErrMsg('');
    setSaving(true);
    try {
      await apiFetch(`/api/courses/${editingCourse.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          hari: schHari,
          jamMulai: schJamMulai,
          jamSelesai: schJamSelesai,
          ruang: schRuang,
          kelas: schKelas,
          dosenId: schDosenId,
        }),
      });
      setEditModalOpen(false);
      onFeedback(
        `Jadwal kuliah ${editingCourse.kode} (${editingCourse.nama}) diperbarui ke ${schHari} ${schJamMulai}-${schJamSelesai}.`
      );
      await onRefresh();
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Gagal memperbarui jadwal kuliah.');
    } finally {
      setSaving(false);
    }
  };

  const renderLecturerButton = (dosenId: string) => {
    const lec = lecturers.find((l) => l.id === dosenId);
    if (!lec) return <span className="text-slate-500">-</span>;
    if (!onViewLecturer) {
      return (
        <span>
          {lec.nama}, {lec.gelar}
        </span>
      );
    }
    return (
      <button
        type="button"
        onClick={() => onViewLecturer(lec)}
        className="font-semibold text-emerald-700 hover:underline text-left"
      >
        {lec.nama}, {lec.gelar}
      </button>
    );
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-700" />
            Master Jadwal Perkuliahan Kampus ({filtered.length} Jadwal)
          </h2>
          <p className="text-xs text-slate-500">
            Atur hari, jam kuliah, ruang kelas, serta dosen pengampu dengan deteksi bentrok otomatis.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setViewMode('kalender')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                viewMode === 'kalender' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Kalender Mingguan
            </button>
            <button
              type="button"
              onClick={() => setViewMode('tabel')}
              className={`px-2.5 py-1 text-xs font-medium rounded-md ${
                viewMode === 'tabel' ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              Tabel Jadwal
            </button>
          </div>
          <select
            value={prodiFilter}
            onChange={(e) => setProdiFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium"
          >
            <option value="Semua">Semua Prodi</option>
            {prodiOptions.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            value={dayFilter}
            onChange={(e) => setDayFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium"
          >
            <option value="Semua">Semua Hari</option>
            {DAYS_OPTIONS.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari MK / ruang / dosen..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      {scheduleConflicts.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Terdeteksi {scheduleConflicts.length} Bentrok Jadwal:</p>
            <ul className="mt-1 list-disc pl-4 space-y-0.5">
              {scheduleConflicts.map((msg) => (
                <li key={msg}>{msg}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {viewMode === 'kalender' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {DAYS_OPTIONS.filter((d) => dayFilter === 'Semua' || d === dayFilter).map((day) => {
            const dayItems = filtered.filter((c) => c.hari === day);
            return (
              <div
                key={day}
                className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col"
              >
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-slate-900">{day}</h3>
                  <span className="text-xs font-mono text-slate-500">{dayItems.length} sesi</span>
                </div>
                {dayItems.length === 0 ? (
                  <p className="py-8 text-xs text-slate-400 text-center">Tidak ada jadwal</p>
                ) : (
                  <div className="mt-3 space-y-2.5">
                    {dayItems.map((c) => (
                      <div
                        key={c.id}
                        className="p-3 rounded-lg border border-emerald-200/80 bg-emerald-50/40 space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-emerald-800 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {c.jamMulai} - {c.jamSelesai}
                          </span>
                          <button
                            type="button"
                            onClick={() => openScheduleModal(c)}
                            className="text-[11px] font-semibold text-emerald-700 hover:underline"
                          >
                            Atur Jadwal
                          </button>
                        </div>
                        <p className="text-xs font-bold text-slate-900">
                          <span className="font-mono text-slate-600 mr-1">{c.kode}</span>
                          {c.nama}
                        </p>
                        <p className="text-[11px] text-slate-600">
                          Kelas {c.kelas} · {c.ruang} · {c.sks} SKS
                        </p>
                        <div className="text-[11px] pt-0.5">{renderLecturerButton(c.dosenId)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Hari</th>
                  <th className="py-3 px-4">Jam Kuliah</th>
                  <th className="py-3 px-4">Mata Kuliah</th>
                  <th className="py-3 px-4">Kelas</th>
                  <th className="py-3 px-4">Ruang</th>
                  <th className="py-3 px-4">Dosen Pengampu</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-900">{c.hari}</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-xs text-emerald-800 font-semibold">
                      {c.jamMulai} - {c.jamSelesai}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs text-slate-500 mr-1.5">{c.kode}</span>
                      <span className="font-medium text-slate-900">{c.nama}</span>
                      <span className="block text-xs text-slate-500">{c.prodi}</span>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">{c.kelas}</td>
                    <td className="py-3 px-4 text-xs text-slate-700">{c.ruang}</td>
                    <td className="py-3 px-4 text-xs">{renderLecturerButton(c.dosenId)}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openScheduleModal(c)}
                        className="text-xs font-semibold text-emerald-700 hover:underline"
                      >
                        Ubah Jadwal
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {editModalOpen && editingCourse && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"

        >
          <form
            onSubmit={handleSaveSchedule}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4"
          >
            <div>
              <h3 className="text-lg font-bold text-slate-900">Atur Jadwal Kuliah</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                <span className="font-mono font-semibold">{editingCourse.kode}</span> —{' '}
                {editingCourse.nama} ({editingCourse.sks} SKS)
              </p>
            </div>
            {errMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {errMsg}
              </div>
            )}
            {modalConflictWarnings.length > 0 && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p className="font-bold">Peringatan Potensi Bentrok:</p>
                <ul className="list-disc pl-4 mt-1 space-y-0.5">
                  {modalConflictWarnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Hari Kuliah</label>
                <select
                  value={schHari}
                  onChange={(e) => setSchHari(e.target.value as Course['hari'])}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {DAYS_OPTIONS.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Kelas</label>
                {classes.length > 0 ? (
                  <select
                    value={classes.some((cl) => cl.kode === schKelas) ? schKelas : '__custom__'}
                    onChange={(e) => {
                      if (e.target.value !== '__custom__') setSchKelas(e.target.value);
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  >
                    {classes.map((cl) => (
                      <option key={cl.id} value={cl.kode}>
                        {cl.kode}
                      </option>
                    ))}
                    {!classes.some((cl) => cl.kode === schKelas) && (
                      <option value="__custom__">{schKelas}</option>
                    )}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={schKelas}
                    onChange={(e) => setSchKelas(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                )}
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Jam Mulai</label>
                <input
                  type="time"
                  value={schJamMulai}
                  onChange={(e) => setSchJamMulai(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Jam Selesai</label>
                <input
                  type="time"
                  value={schJamSelesai}
                  onChange={(e) => setSchJamSelesai(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Ruang Kuliah</label>
                <input
                  type="text"
                  required
                  value={schRuang}
                  onChange={(e) => setSchRuang(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Dosen Pengampu</label>
                <select
                  value={schDosenId}
                  onChange={(e) => setSchDosenId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  {lecturers.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nama}, {l.gelar}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60"
              >
                {saving ? 'Menyimpan...' : 'Simpan Jadwal'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 3. MASTER KRS
// =========================================================================
interface MasterKrsPanelProps {
  krsList: KrsRecord[];
  students: Student[];
  courses: Course[];
  lecturers: Lecturer[];
  prodiList: StudyProgram[];
  onViewStudent?: (student: Student) => void;
  onFeedback: (msg: string) => void;
  onRefresh: () => Promise<void>;
}

export const MasterKrsPanel: React.FC<MasterKrsPanelProps> = ({
  krsList,
  students,
  courses,
  lecturers,
  prodiList,
  onViewStudent,
  onFeedback,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('semua');
  const [batchBusy, setBatchBusy] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingKrsId, setEditingKrsId] = useState<string | null>(null);
  const [krsStuId, setKrsStuId] = useState(students[0]?.id || '');
  const [krsSemester, setKrsSemester] = useState(5);
  const [krsTahun, setKrsTahun] = useState('2026/2027 Ganjil');
  const [krsCourseIds, setKrsCourseIds] = useState<string[]>([]);
  const [krsStatus, setKrsStatus] = useState<KrsRecord['status']>('disetujui');
  const [krsNote, setKrsNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const rows = Array.isArray(krsList) ? krsList : [];
    return rows.filter((k) => {
      if (!k || typeof k !== 'object') return false;
      const sOk = statusFilter === 'semua' || String(k.status ?? '') === statusFilter;
      const qOk =
        !q ||
        String(k.nim ?? '').toLowerCase().includes(q) ||
        String(k.studentName ?? '').toLowerCase().includes(q) ||
        String(k.prodi ?? '').toLowerCase().includes(q);
      return sOk && qOk;
    });
  }, [krsList, search, statusFilter]);

  const safeKrsList = Array.isArray(krsList) ? krsList.filter((k) => k && typeof k === 'object') : [];
  const safeStudents = Array.isArray(students) ? students : [];
  const safeCourses = Array.isArray(courses) ? courses : [];
  const pendingCount = safeKrsList.filter((k) => k.status === 'menunggu_pa').length;

  const selectedStudent = safeStudents.find((s) => s.id === krsStuId) || safeStudents[0];
  const { maxSks, ruleLabel } = selectedStudent
    ? getMaxSksByIps(selectedStudent.ipsSebelumnya, krsSemester)
    : { maxSks: 24, ruleLabel: 'Maks. 24 SKS' };
  const normalizedKrsCourseIds = (Array.isArray(krsCourseIds) ? krsCourseIds : [])
    .map((ref) => String(ref ?? '').trim())
    .filter(Boolean);
  const selectedCourses = safeCourses.filter((course) =>
    normalizedKrsCourseIds.includes(String(course.id)) ||
    normalizedKrsCourseIds.includes(String(course.kode))
  );
  const selectedCourseIds = selectedCourses.map((course) => course.id);
  const totalSelectedSks = selectedCourses.reduce((sum, course) => sum + (Number(course.sks) || 0), 0);
  const scheduleConflicts = findScheduleConflicts(selectedCourses);

  const openModal = (rec?: KrsRecord) => {
    setErrMsg('');
    if (rec) {
      setEditingKrsId(rec.id);
      setKrsStuId(rec.studentId);
      setKrsSemester(rec.semester);
      setKrsTahun(rec.tahunAkademik);
      const storedCourseRefs = Array.isArray(rec.courseIds) ? rec.courseIds : [];
      const resolvedCourseIds = storedCourseRefs
        .map((ref: unknown) => {
          if (typeof ref === 'string' || typeof ref === 'number') return String(ref);
          if (ref && typeof ref === 'object') {
            const item = ref as Record<string, unknown>;
            return String(item.id ?? item.courseId ?? item.kode ?? item.code ?? '');
          }
          return '';
        })
        .map((ref) => safeCourses.find((course) => course.id === ref || course.kode === ref)?.id || '')
        .filter(Boolean);
      setKrsCourseIds(Array.from(new Set(resolvedCourseIds)));
      setKrsStatus(rec.status);
      setKrsNote(rec.catatanPA);
    } else {
      const firstStu = safeStudents[0];
      setEditingKrsId(null);
      setKrsStuId(firstStu?.id || '');
      setKrsSemester(firstStu?.semesterAktif || 1);
      setKrsTahun('2026/2027 Ganjil');
      setKrsCourseIds([]);
      setKrsStatus('disetujui');
      setKrsNote('');
    }
    setModalOpen(true);
  };

  const toggleCourse = (courseId: string) => {
    setKrsCourseIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleSaveKrs = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg('');
    setSaving(true);
    try {
      await apiFetch('/api/krs/admin', {
        method: 'POST',
        body: JSON.stringify({
          id: editingKrsId || undefined,
          studentId: krsStuId,
          semester: Number(krsSemester),
          tahunAkademik: krsTahun,
          courseIds: krsCourseIds,
          status: krsStatus,
          catatanPA: krsNote,
        }),
      });
      setModalOpen(false);
      onFeedback('Data KRS mahasiswa berhasil disimpan.');
      await onRefresh();
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Gagal menyimpan KRS.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickValidate = async (id: string, decision: 'disetujui' | 'ditolak') => {
    await apiFetch(`/api/krs/${id}/validate`, {
      method: 'POST',
      body: JSON.stringify({ decision }),
    });
    onFeedback(
      `KRS mahasiswa berhasil ${decision === 'disetujui' ? 'disetujui' : 'ditolak'}.`
    );
    await onRefresh();
  };

  const handleBatchAutoValidate = async () => {
    setBatchBusy(true);
    try {
      const res = await apiFetch<{ approvedCount: number; flaggedCount: number }>(
        '/api/krs/auto-validate-batch',
        { method: 'POST' }
      );
      onFeedback(
        `Validasi otomatis selesai: ${res.approvedCount} disetujui, ${res.flaggedCount} ditolak.`
      );
      await onRefresh();
    } finally {
      setBatchBusy(false);
    }
  };

  const handleDelete = async (rec: KrsRecord) => {
    const recordId = String(rec?.id ?? '').trim();
    if (!recordId) {
      onFeedback('KRS tidak dapat dihapus karena ID data tidak ditemukan. Data lain tetap aman.');
      return;
    }
    try {
      await apiFetch(`/api/krs/${encodeURIComponent(recordId)}`, { method: 'DELETE' });
      onFeedback(`Data KRS ${String(rec.studentName ?? rec.nim ?? recordId)} (Semester ${rec.semester ?? '-'}) telah dihapus.`);
      try {
        await onRefresh();
      } catch (refreshError) {
        // Jangan biarkan kegagalan pemuatan ulang setelah penghapusan merusak seluruh halaman admin.
        onFeedback(`KRS berhasil dihapus, tetapi data terbaru belum termuat. Silakan tekan Muat Ulang. ${refreshError instanceof Error ? refreshError.message : ''}`);
      }
    } catch (error) {
      onFeedback(error instanceof Error ? `Gagal menghapus KRS: ${error.message}` : 'Gagal menghapus KRS. Data tidak diubah.');
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4 text-emerald-700" />
            Master Data KRS Online Mahasiswa ({safeKrsList.length})
          </h2>
          <p className="text-xs text-slate-500">
            Kelola rencana studi mahasiswa, validasi otomatis SKS/UKT/jadwal, dan persetujuan PA.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium"
          >
            <option value="semua">Semua Status</option>
            <option value="disetujui">Disetujui PA</option>
            <option value="menunggu_pa">Menunggu PA</option>
            <option value="ditolak">Ditolak</option>
            <option value="draft">Draft</option>
          </select>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari NIM / mahasiswa..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg"
            />
          </div>
          {pendingCount > 0 && (
            <button
              type="button"
              disabled={batchBusy}
              onClick={handleBatchAutoValidate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {batchBusy ? 'Memproses...' : `Validasi Massal (${pendingCount})`}
            </button>
          )}
          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Input KRS Baru
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
              <th className="py-3 px-4">NIM & Mahasiswa</th>
              <th className="py-3 px-4">Prodi / Dosen Pengampu</th>
              <th className="py-3 px-4 text-right">IPS Lalu</th>
              <th className="py-3 px-4 text-right">Beban SKS</th>
              <th className="py-3 px-4">Mata Kuliah Diambil</th>
              <th className="py-3 px-4">Status PA</th>
              <th className="py-3 px-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                  Belum ada data KRS yang sesuai.
                </td>
              </tr>
            ) : (
              filtered.map((k) => {
                const courseIds = Array.isArray(k.courseIds) ? k.courseIds : [];
                const resolvedCourses = courseIds
                  .map((cid) => safeCourses.find((c) => c.id === String(cid) || c.kode === String(cid)))
                  .filter((course): course is Course => Boolean(course));
                const mkNames = resolvedCourses.map((course) => course.kode || course.nama).join(', ');
                const courseLecturers = Array.from(new Set(
                  resolvedCourses
                    .map((course) => {
                      const lecturer = Array.isArray(lecturers)
                        ? lecturers.find((item) => item.id === course.dosenId)
                        : undefined;
                      return lecturer ? lecturer.nama + (lecturer.gelar ? ', ' + lecturer.gelar : '') : '';
                    })
                    .filter(Boolean)
                ));
                const lecturerNames = courseLecturers.length
                  ? courseLecturers.join(', ')
                  : 'Belum ditentukan';
                const stuObj = safeStudents.find((s) => s.id === k.studentId);
                return (
                  <tr key={k.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs text-slate-500 block">{String(k.nim ?? '-')}</span>
                      {stuObj && onViewStudent ? (
                        <button
                          type="button"
                          onClick={() => onViewStudent(stuObj)}
                          className="font-semibold text-emerald-700 hover:underline text-left"
                        >
                          {k.studentName}
                        </button>
                      ) : (
                        <span className="font-medium text-slate-900">{String(k.studentName ?? '-')}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-xs">
                      <span className="text-slate-700 block">{String(k.prodi ?? '-')}</span>
                      <span className="text-slate-600 block mt-1">{lecturerNames}</span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                      {((Number(k.ipsSebelumnya ?? 0) || 0).toFixed(2))}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-xs font-semibold text-emerald-800">
                      {Number(k.totalSks ?? 0)} / {Number(k.maxSksAllowed ?? 24)} SKS
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 max-w-xs">
                      <span className="font-mono text-[11px] block truncate">{mkNames}</span>
                      <span className="text-[11px] text-slate-400">
                        {courseIds.length} mata kuliah
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold">
                      <span
                        className={
                          k.status === 'disetujui'
                            ? 'text-emerald-700'
                            : k.status === 'menunggu_pa'
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }
                      >
                        {k.status === 'disetujui'
                          ? 'Disetujui PA'
                          : k.status === 'menunggu_pa'
                          ? 'Menunggu PA'
                          : k.status === 'ditolak'
                          ? 'Ditolak'
                          : 'Draft'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                      {k.status !== 'disetujui' && (
                        <button
                          type="button"
                          onClick={() => void handleQuickValidate(k.id, 'disetujui')}
                          title="Setujui KRS"
                          className="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-700 hover:underline"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Setujui
                        </button>
                      )}
                      {k.status === 'menunggu_pa' && (
                        <button
                          type="button"
                          onClick={() => void handleQuickValidate(k.id, 'ditolak')}
                          title="Tolak KRS"
                          className="inline-flex items-center gap-0.5 text-xs font-semibold text-amber-700 hover:underline"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Tolak
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => void exportKrsPdf(
                          k,
                          safeStudents.find((student) => student.id === k.studentId),
                          safeCourses,
                          Array.isArray(lecturers) ? lecturers : [],
                          Array.isArray(prodiList) ? prodiList : []
                        ).catch((error) => onFeedback(error instanceof Error ? `Gagal membuat PDF KRS: ${error.message}` : 'Gagal membuat PDF KRS.'))}
                        className="text-xs font-semibold text-emerald-700 hover:underline"
                        title="Unduh KRS PDF A4"
                      >
                        Cetak PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => openModal(k)}
                        className="text-xs font-semibold text-slate-700 hover:text-emerald-700 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(k)}
                        className="text-xs font-semibold text-red-600 hover:underline"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"

        >
          <form
            onSubmit={handleSaveKrs}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-xl max-w-3xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {editingKrsId ? 'Sunting Data KRS Mahasiswa' : 'Input KRS Mahasiswa'}
                </h3>
                <p className="text-xs text-slate-500">
                  {ruleLabel} · Terpilih: <strong>{totalSelectedSks}</strong> / {maxSks} SKS
                </p>
              </div>
              <span
                className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md ${
                  totalSelectedSks > maxSks
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                {totalSelectedSks} / {maxSks} SKS
              </span>
            </div>

            {errMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {errMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Mahasiswa *</label>
                <select
                  value={krsStuId}
                  disabled={Boolean(editingKrsId)}
                  onChange={(e) => {
                    const st = students.find((s) => s.id === e.target.value);
                    setKrsStuId(e.target.value);
                    if (st) setKrsSemester(st.semesterAktif);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nim} — {s.nama} ({s.prodi})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Semester</label>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={krsSemester}
                  onChange={(e) => setKrsSemester(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Tahun Akademik</label>
                <input
                  type="text"
                  value={krsTahun}
                  onChange={(e) => setKrsTahun(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status Persetujuan PA</label>
                <select
                  value={krsStatus}
                  onChange={(e) => setKrsStatus(e.target.value as KrsRecord['status'])}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                >
                  <option value="disetujui">Disetujui PA</option>
                  <option value="menunggu_pa">Menunggu Validasi PA</option>
                  <option value="ditolak">Ditolak</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Catatan Dosen PA</label>
                <input
                  type="text"
                  value={krsNote}
                  onChange={(e) => setKrsNote(e.target.value)}
                  placeholder="Catatan opsional..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            {scheduleConflicts.length > 0 && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Peringatan Bentrok Jadwal: </span>
                  {scheduleConflicts.join('; ')}
                </div>
              </div>
            )}

            <div className="border border-slate-200 rounded-xl max-h-60 overflow-y-auto divide-y divide-slate-100">
              {courses.map((c) => {
                const checked = selectedCourseIds.includes(c.id);
                return (
                  <label
                    key={c.id}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 cursor-pointer hover:bg-slate-50 ${
                      checked ? 'bg-emerald-50/50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCourse(c.id)}
                        className="w-4 h-4 rounded border-slate-300 text-emerald-700"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          <span className="font-mono text-emerald-800 mr-1.5">{c.kode}</span>
                          {c.nama}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Kelas {c.kelas} · {c.hari} {c.jamMulai}-{c.jamSelesai} · {c.prodi}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-700 shrink-0">
                      {c.sks} SKS
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving || krsCourseIds.length === 0}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-50"
              >
                {saving ? 'Menyimpan...' : 'Simpan KRS'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 4. MASTER KHS (KARTU HASIL STUDI & NILAI)
// =========================================================================
interface MasterKhsPanelProps {
  grades: GradeRecord[];
  students: Student[];
  courses: Course[];
  onViewStudent?: (student: Student) => void;
  onFeedback: (msg: string) => void;
  onRefresh: () => Promise<void>;
}

export const MasterKhsPanel: React.FC<MasterKhsPanelProps> = ({
  grades,
  students,
  courses,
  onViewStudent,
  onFeedback,
  onRefresh,
}) => {
  const [studentFilter, setStudentFilter] = useState<string>('semua');
  const [semesterFilter, setSemesterFilter] = useState<string>('semua');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingGradeId, setEditingGradeId] = useState<string | null>(null);
  const [grdStuId, setGrdStuId] = useState(students[0]?.id || '');
  const [grdCourseId, setGrdCourseId] = useState(courses[0]?.id || '');
  const [grdSemester, setGrdSemester] = useState(5);
  const [grdTahun, setGrdTahun] = useState('2026/2027 Ganjil');
  const [grdTugas, setGrdTugas] = useState(85);
  const [grdUts, setGrdUts] = useState(82);
  const [grdUas, setGrdUas] = useState(88);
  const [grdPublished, setGrdPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errMsg, setErrMsg] = useState('');

  const availableSemesters = useMemo(
    () => Array.from(new Set(grades.map((g) => g.semester))).sort((a, b) => a - b),
    [grades]
  );

  const filteredGrades = useMemo(() => {
    return grades
      .filter((g) => {
        const stOk = studentFilter === 'semua' || g.studentId === studentFilter;
        const smOk = semesterFilter === 'semua' || String(g.semester) === semesterFilter;
        return stOk && smOk;
      })
      .sort((a, b) => a.semester - b.semester || a.courseCode.localeCompare(b.courseCode));
  }, [grades, studentFilter, semesterFilter]);

  const selectedStudent =
    studentFilter !== 'semua' ? students.find((s) => s.id === studentFilter) || null : null;

  const totalSksShown = filteredGrades.reduce((sum, g) => sum + g.sks, 0);
  const totalMutuShown = filteredGrades.reduce((sum, g) => sum + g.bobotMutu * g.sks, 0);
  const ipsCalculated = totalSksShown > 0 ? totalMutuShown / totalSksShown : 0;

  const liveMetrics = calculateGradeMetrics(grdTugas, grdUts, grdUas);

  const openModal = (g?: GradeRecord) => {
    setErrMsg('');
    if (g) {
      setEditingGradeId(g.id);
      setGrdStuId(g.studentId);
      setGrdCourseId(g.courseId);
      setGrdSemester(g.semester);
      setGrdTahun(g.tahunAkademik);
      setGrdTugas(g.tugas);
      setGrdUts(g.uts);
      setGrdUas(g.uas);
      setGrdPublished(g.published);
    } else {
      const targetStu =
        selectedStudent || students[0];
      setEditingGradeId(null);
      setGrdStuId(targetStu?.id || '');
      setGrdCourseId(courses[0]?.id || '');
      setGrdSemester(targetStu?.semesterAktif || 1);
      setGrdTahun('2026/2027 Ganjil');
      setGrdTugas(85);
      setGrdUts(82);
      setGrdUas(88);
      setGrdPublished(true);
    }
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrMsg('');
    setSaving(true);
    try {
      if (editingGradeId) {
        await apiFetch(`/api/grades/${editingGradeId}`, {
          method: 'PUT',
          body: JSON.stringify({
            semester: Number(grdSemester),
            tahunAkademik: grdTahun,
            tugas: Number(grdTugas),
            uts: Number(grdUts),
            uas: Number(grdUas),
            published: grdPublished,
          }),
        });
        onFeedback('Nilai KHS berhasil diperbarui dan IPK/IPS mahasiswa dihitung ulang.');
      } else {
        await apiFetch('/api/grades', {
          method: 'POST',
          body: JSON.stringify({
            studentId: grdStuId,
            courseId: grdCourseId,
            semester: Number(grdSemester),
            tahunAkademik: grdTahun,
            tugas: Number(grdTugas),
            uts: Number(grdUts),
            uas: Number(grdUas),
            published: grdPublished,
          }),
        });
        onFeedback('Entri nilai KHS baru berhasil disimpan dan IPK/IPS mahasiswa diperbarui.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : 'Gagal menyimpan nilai KHS.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (g: GradeRecord) => {
    await apiFetch(`/api/grades/${g.id}`, { method: 'DELETE' });
    onFeedback(`Entri nilai KHS ${g.courseCode} telah dihapus.`);
    await onRefresh();
  };

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-700" />
            Master Data KHS & Nilai Mahasiswa ({grades.length} Entri)
          </h2>
          <p className="text-xs text-slate-500">
            Kelola Kartu Hasil Studi (KHS) per mahasiswa & semester, bobot nilai otomatis, serta
            ekspor PDF berkop surat resmi.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={studentFilter}
            onChange={(e) => setStudentFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium"
          >
            <option value="semua">Semua Mahasiswa</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nim} — {s.nama}
              </option>
            ))}
          </select>
          <select
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium"
          >
            <option value="semua">Semua Semester</option>
            {availableSemesters.map((smt) => (
              <option key={smt} value={String(smt)}>
                Semester {smt}
              </option>
            ))}
          </select>
          {selectedStudent && (
            <button
              type="button"
              onClick={() => void exportTranscriptPdf(selectedStudent, filteredGrades)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh KHS PDF
            </button>
          )}
          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Input Nilai KHS
          </button>
        </div>
      </div>

      {selectedStudent && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">
              {semesterFilter === 'semua'
                ? 'IPK Terhitung (Filter)'
                : `IPS Semester ${semesterFilter}`}
            </p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-700">
              {((Number(ipsCalculated ?? 0) || 0).toFixed(2))}
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Total SKS Ditampilkan</p>
            <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900">
              {totalSksShown} SKS
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Predikat Akademik ({selectedStudent.nama})</p>
            <p className="mt-1 text-base font-bold text-slate-900">
              {getPredikatIpk(selectedStudent.ipkKumulatif)}
            </p>
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Mahasiswa</th>
                <th className="py-3 px-4">Smt</th>
                <th className="py-3 px-4">Mata Kuliah</th>
                <th className="py-3 px-4 text-right">SKS</th>
                <th className="py-3 px-4 text-right">Tugas / UTS / UAS</th>
                <th className="py-3 px-4 text-right">Akhir</th>
                <th className="py-3 px-4 text-center">Huruf</th>
                <th className="py-3 px-4 text-right">Mutu</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredGrades.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-sm text-slate-500">
                    Belum ada data nilai KHS untuk filter ini.
                  </td>
                </tr>
              ) : (
                filteredGrades.map((g) => {
                  const st = students.find((s) => s.id === g.studentId);
                  return (
                    <tr key={g.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 text-xs">
                        <span className="font-mono text-slate-500 block">{st?.nim || '-'}</span>
                        {st && onViewStudent ? (
                          <button
                            type="button"
                            onClick={() => onViewStudent(st)}
                            className="font-semibold text-emerald-700 hover:underline text-left"
                          >
                            {st.nama}
                          </button>
                        ) : (
                          <span className="font-medium text-slate-900">{st?.nama || g.studentId}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-xs">{g.semester}</td>
                      <td className="py-3 px-4 text-xs">
                        <span className="font-mono font-semibold text-slate-700 mr-1.5">
                          {g.courseCode}
                        </span>
                        <span className="font-medium text-slate-900">{g.courseName}</span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                        {g.sks}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-600">
                        {g.tugas} / {g.uts} / {g.uas}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
                        {((Number(g.nilaiAkhir ?? 0) || 0).toFixed(1))}
                      </td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-emerald-700">
                        {g.nilaiHuruf}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                        {((Number(g.bobotMutu ?? 0) * Number(g.sks ?? 0)).toFixed(2))}
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold">
                        <span className={g.published ? 'text-emerald-700' : 'text-amber-700'}>
                          {g.published ? 'Terbit' : 'Draf'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openModal(g)}
                          className="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-700 hover:underline"
                        >
                          <Edit3 className="w-3 h-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(g)}
                          className="inline-flex items-center gap-0.5 text-xs font-semibold text-red-600 hover:underline"
                        >
                          <Trash2 className="w-3 h-3" />
                          Hapus
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"

        >
          <form
            onSubmit={handleSave}
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900">
              {editingGradeId ? 'Sunting Nilai KHS' : 'Tambah Nilai KHS Mahasiswa'}
            </h3>
            {errMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                {errMsg}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Mahasiswa *</label>
                <select
                  value={grdStuId}
                  disabled={Boolean(editingGradeId)}
                  onChange={(e) => setGrdStuId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nim} — {s.nama}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Mata Kuliah *</label>
                <select
                  value={grdCourseId}
                  disabled={Boolean(editingGradeId)}
                  onChange={(e) => setGrdCourseId(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.kode} — {c.nama} ({c.sks} SKS)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Semester</label>
                <input
                  type="number"
                  min={1}
                  max={14}
                  value={grdSemester}
                  onChange={(e) => setGrdSemester(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Tahun Akademik</label>
                <input
                  type="text"
                  value={grdTahun}
                  onChange={(e) => setGrdTahun(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Tugas (20%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={grdTugas}
                  onChange={(e) => setGrdTugas(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">UTS (35%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={grdUts}
                  onChange={(e) => setGrdUts(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">UAS (45%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={grdUas}
                  onChange={(e) => setGrdUas(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
              <div>
                <span className="text-emerald-900 font-medium">Kalkulasi Otomatis KHS: </span>
                <span className="font-mono font-bold text-emerald-950">
                  Nilai {((Number(liveMetrics.nilaiAkhir ?? 0) || 0).toFixed(1))} · Huruf {liveMetrics.nilaiHuruf} · Bobot{' '}
                  {((Number(liveMetrics.bobotMutu ?? 0) || 0).toFixed(2))}
                </span>
              </div>
              <label className="flex items-center gap-1.5 font-medium text-emerald-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={grdPublished}
                  onChange={(e) => setGrdPublished(e.target.checked)}
                  className="rounded border-emerald-400 text-emerald-700"
                />
                Terbitkan ke KHS
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60"
              >
                {saving ? 'Menyimpan...' : 'Simpan Nilai KHS'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
