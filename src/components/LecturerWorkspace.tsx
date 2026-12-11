import {
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Printer,
  GraduationCap,
  MapPin,
  Save,
  Sparkles,
  User,
  XCircle,
} from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import type {
  CascadingAddress,
  Course,
  GradeRecord,
  KrsRecord,
  Lecturer,
  LecturerEducation,
  LibraryResource,
  PmbApplication,
  Student,
  StudyProgram,
} from '../types/siakad';
import { calculateGradeMetrics } from '../utils/academicLogic';
import campusLogoUrl from '../assets/images/logo.png';
import { apiFetch } from '../utils/apiClient';
import { CascadingAddressInput } from './CascadingAddressInput';
import { OnlineLibraryPanel } from './OnlineLibraryPanel';
import { PhotoUploadField, processProfilePhotoFile } from './PhotoUploadField';
import { PmbViewerPanel } from './PmbViewerPanel';

export type LecturerTab =
  | 'ringkasan'
  | 'validasi_krs'
  | 'input_nilai'
  | 'jadwal'
  | 'perpustakaan'
  | 'pmb'
  | 'profil';

interface LecturerWorkspaceProps {
  activeTab: LecturerTab;
  onSelectTab: (tab: LecturerTab) => void;
  userName: string;
  lecturer: Lecturer | null;
  courses: Course[];
  prodiList: StudyProgram[];
  students: Student[];
  krsList: KrsRecord[];
  grades: GradeRecord[];
  libraryResources: LibraryResource[];
  pmbApplications: PmbApplication[];
  onViewStudent: (student: Student) => void;
  onRefresh: () => Promise<void>;
}

interface ScoreDraft {
  tugas: number;
  uts: number;
  uas: number;
}

const DEFAULT_LECTURER_ADDRESS: CascadingAddress = {
  alamatJalan: '',
  rtRw: '',
  kelurahanDesa: 'Sukamenak',
  kecamatan: 'Purbaratu',
  kabupatenKota: 'Kota Tasikmalaya',
  provinsi: 'Jawa Barat',
  kodePos: '46196',
};

const EMPTY_EDUCATION: LecturerEducation = {
  sma: { namaSekolah: '', jurusan: '', tahunLulus: '' },
  s1: { perguruanTinggi: '', programStudi: '', tahunLulus: '' },
  s2: { perguruanTinggi: '', programStudi: '', tahunLulus: '' },
  s3: { perguruanTinggi: '', programStudi: '', tahunLulus: '' },
};

export const LecturerWorkspace: React.FC<LecturerWorkspaceProps> = ({
  activeTab,
  onSelectTab,
  userName,
  lecturer,
  courses,
  prodiList,
  students,
  krsList,
  grades,
  libraryResources,
  pmbApplications,
  onViewStudent,
  onRefresh,
}) => {
  const myCourses = useMemo(
    () => (lecturer ? courses.filter((c) => c.dosenId === lecturer.id) : courses),
    [courses, lecturer]
  );

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    () => myCourses[0]?.id || courses[0]?.id || ''
  );
  const [scoreDrafts, setScoreDrafts] = useState<Record<string, ScoreDraft>>({});
  const [savingGrades, setSavingGrades] = useState(false);
  const [gradeFeedback, setGradeFeedback] = useState('');

  const [paNotes, setPaNotes] = useState<Record<string, string>>({});
  const [batchBusy, setBatchBusy] = useState(false);
  const [krsFeedback, setKrsFeedback] = useState('');
  const [viewingKrs, setViewingKrs] = useState<KrsRecord | null>(null);

  // Profile, personal info, bottom-up address & SMA-S3 Education History
  const [jenisKelamin, setJenisKelamin] = useState<'Laki-laki' | 'Perempuan'>(
    lecturer?.jenisKelamin || 'Laki-laki'
  );
  const [tempatLahir, setTempatLahir] = useState(lecturer?.tempatLahir || '');
  const [tanggalLahir, setTanggalLahir] = useState(lecturer?.tanggalLahir || '');
  const [agama, setAgama] = useState(lecturer?.agama || 'Islam');
  const [telepon, setTelepon] = useState(lecturer?.telepon || '');
  const [alamat, setAlamat] = useState<CascadingAddress>(
    lecturer?.alamat || DEFAULT_LECTURER_ADDRESS
  );
  const [riwayatPendidikan, setRiwayatPendidikan] = useState<LecturerEducation>(
    lecturer?.riwayatPendidikan || EMPTY_EDUCATION
  );
  const [photoUrl, setPhotoUrl] = useState(lecturer?.photoUrl || '');
  const [quickPhotoBusy, setQuickPhotoBusy] = useState(false);
  const [quickPhotoError, setQuickPhotoError] = useState('');
  const quickPhotoInputRef = useRef<HTMLInputElement | null>(null);

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');

  useEffect(() => {
    if (!selectedCourseId && (myCourses[0]?.id || courses[0]?.id)) {
      setSelectedCourseId(myCourses[0]?.id || courses[0]?.id || '');
    }
  }, [myCourses, courses, selectedCourseId]);

  useEffect(() => {
    if (lecturer) {
      setPhotoUrl(lecturer.photoUrl || '');
      setJenisKelamin(lecturer.jenisKelamin || 'Laki-laki');
      setTempatLahir(lecturer.tempatLahir || '');
      setTanggalLahir(lecturer.tanggalLahir || '');
      setAgama(lecturer.agama || 'Islam');
      setTelepon(lecturer.telepon || '');
      setAlamat(lecturer.alamat || DEFAULT_LECTURER_ADDRESS);
      setRiwayatPendidikan(lecturer.riwayatPendidikan || EMPTY_EDUCATION);
    }
  }, [lecturer?.id, lecturer?.photoUrl]);

  const enrolledStudentsForCourse = useMemo(() => {
    const course = courses.find((c) => c.id === selectedCourseId);
    if (!course) return [];
    const krsStudentIds = new Set(
      krsList.filter((k) => Array.isArray(k.courseIds) && k.courseIds.includes(course.id)).map((k) => k.studentId)
    );
    const gradedStudentIds = new Set(
      grades.filter((g) => g.courseId === course.id).map((g) => g.studentId)
    );
    return students.filter(
      (s) =>
        krsStudentIds.has(s.id) ||
        gradedStudentIds.has(s.id) ||
        (s.prodi === course.prodi && s.semesterAktif === course.semester)
    );
  }, [courses, selectedCourseId, krsList, grades, students]);

  useEffect(() => {
    const nextDrafts: Record<string, ScoreDraft> = {};
    for (const st of enrolledStudentsForCourse) {
      const existing = grades.find(
        (g) => g.studentId === st.id && g.courseId === selectedCourseId
      );
      nextDrafts[st.id] = {
        tugas: existing?.tugas ?? 80,
        uts: existing?.uts ?? 78,
        uas: existing?.uas ?? 82,
      };
    }
    setScoreDrafts(nextDrafts);
  }, [selectedCourseId, enrolledStudentsForCourse.length, grades]);

  const pendingKrs = krsList.filter((k) => k.status === 'menunggu_pa');
  const adviseeStudents = lecturer
    ? students.filter((s) => s.dosenPaId === lecturer.id)
    : students;

  const handlePrintKrs = (krs: KrsRecord) => {
    const student = students.find((item) => item.id === krs.studentId);
    const escapeHtml = (value: unknown) => String(value ?? '-').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[char] || char));
    const courseRows = (Array.isArray(krs.courseIds) ? krs.courseIds : []).map((courseId, index) => {
      const course = courses.find((item) => item.id === courseId);
      return `<tr><td>${index + 1}</td><td>${escapeHtml(course?.kode || '-')}</td><td>${escapeHtml(course?.nama || 'Mata kuliah tidak ditemukan')}</td><td class="center">${escapeHtml(course?.sks ?? '-')}</td><td>${escapeHtml(course ? course.hari + ', ' + course.jamMulai + '–' + course.jamSelesai : '-')}</td><td>${escapeHtml(course?.ruang || '-')}</td></tr>`;
    }).join('');
    const statusLabel = krs.status === 'disetujui' ? 'Disetujui' : krs.status === 'ditolak' ? 'Ditolak' : krs.status === 'menunggu_pa' ? 'Menunggu Persetujuan Dosen PA' : 'Draft';
    const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Kartu Rencana Studi - ${escapeHtml(krs.nim)}</title><style>
      @page{size:A4 portrait;margin:14mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#111;font-size:10pt;margin:0}
      .kop{position:relative;min-height:34mm;padding:0 0 8mm 27mm;margin:0 0 7mm;border-bottom:0.9mm solid #047857}
      .kop:after{content:"";position:absolute;left:0;right:0;bottom:-1.5mm;border-bottom:0.35mm solid #eab308}
      .logo{position:absolute;left:0;top:0;width:22mm;height:22mm;object-fit:contain}
      .koptext{text-align:center;width:100%;color:#0f172a}.koptext h1{font-size:11pt;line-height:1.2;color:#064e3b;margin:1mm 0 1.5mm;font-weight:700;text-transform:uppercase}
      .koptext h2{font-size:14.5pt;line-height:1.2;color:#047857;margin:0 0 1.5mm;font-weight:700}
      .koptext p{font-size:8.5pt;line-height:1.2;margin:1mm 0;color:#0f172a}
      h3{font-size:11pt;text-align:center;margin:16px 0 10px;text-decoration:underline}.section{font-weight:bold;background:#f0f0f0;padding:6px;margin:12px 0 6px}
      table{width:100%;border-collapse:collapse}td,th{border:1px solid #555;padding:6px 5px;vertical-align:top}th{background:#eee;text-align:center}.info td{border:0;padding:3px 4px}.info td:first-child{width:155px}.center{text-align:center}
      .signatures{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin-top:42px;text-align:center;page-break-inside:avoid}.sign{min-height:112px}.sign .space{height:68px}.note{font-size:8pt;margin-top:12px}
      </style></head><body>
      <header class="kop"><img class="logo" src="${campusLogoUrl}" onerror="this.style.display='none'"><div class="koptext"><h1>SEKOLAH TINGGI ILMU TARBIYAH</h1><h2>STIT DARUL ILMI TASIKMALAYA</h2><p>SK Menteri Agama Republik Indonesia No. 536 Tahun 2026</p><p>Alamat: Jl. Cirahayu Sindangraja Jamanis Tasikmalaya Jawa Barat 46175</p></div></header>
      <h3>KARTU RENCANA STUDI MAHASISWA</h3>
      <div class="section">IDENTITAS DAN STATUS MAHASISWA</div><table class="info">
      <tr><td>Nama Mahasiswa</td><td>: <b>${escapeHtml(student?.nama || krs.studentName)}</b></td><td>NIM</td><td>: ${escapeHtml(student?.nim || krs.nim)}</td></tr>
      <tr><td>Program Studi</td><td>: ${escapeHtml(student?.prodi || krs.prodi)}</td><td>Status Akademik</td><td>: ${escapeHtml(student?.statusAkademik || '-')}</td></tr>
      <tr><td>Angkatan / Tahun Masuk</td><td>: ${escapeHtml(student?.angkatan || student?.tahunMasuk || '-')}</td><td>Semester Aktif</td><td>: ${escapeHtml(student?.semesterAktif || krs.semester)}</td></tr>
      <tr><td>Tahun Akademik</td><td>: ${escapeHtml(krs.tahunAkademik)}</td><td>Status Pengajuan KRS</td><td>: ${escapeHtml(statusLabel)}</td></tr>
      <tr><td>IPS Sebelumnya</td><td>: ${Number(krs.ipsSebelumnya || 0).toFixed(2)}</td><td>IPK Kumulatif</td><td>: ${student && Number.isFinite(Number(student.ipkKumulatif)) ? Number(student.ipkKumulatif).toFixed(2) : '-'}</td></tr>
      <tr><td>Total SKS Lulus</td><td>: ${escapeHtml(student?.totalSksLulus ?? '-')}</td><td>Tanggal Pengajuan</td><td>: ${escapeHtml(krs.submittedAt ? new Date(krs.submittedAt).toLocaleDateString('id-ID') : '-')}</td></tr>
      </table>
      <div class="section">DAFTAR MATA KULIAH YANG DIAJUKAN</div>
      <table><thead><tr><th style="width:28px">No.</th><th style="width:75px">Kode</th><th>Mata Kuliah</th><th style="width:42px">SKS</th><th>Jadwal</th><th style="width:65px">Ruang</th></tr></thead><tbody>${courseRows || '<tr><td colspan="6" class="center">Tidak ada mata kuliah.</td></tr>'}</tbody><tfoot><tr><th colspan="3">TOTAL SKS DIAJUKAN</th><th class="center">${escapeHtml(krs.totalSks)}</th><th colspan="2"></th></tr></tfoot></table>
      <p class="note">Batas pengambilan: ${escapeHtml(krs.maxSksAllowed)} SKS. Dokumen ini merupakan cetakan data pengajuan KRS dari Sistem Informasi Akademik STIT Darul Ilmi Tasikmalaya.</p>
      <div class="signatures"><div class="sign">Mengetahui,<br><b>Dosen Pembimbing Akademik / Dosen Wali</b><div class="space"></div><b><u>${escapeHtml(lecturer ? lecturer.nama + (lecturer.gelar ? ', ' + lecturer.gelar : '') : userName)}</u></b><br>NIDN. ${escapeHtml(lecturer?.nidn || '-')}</div><div class="sign">Tasikmalaya, ${new Date().toLocaleDateString('id-ID')}<br><b>Ketua Program Studi MPI</b><div class="space"></div><b><u>................................................</u></b><br>NIDN. ................................</div></div>
      <script>window.onload=()=>{window.print();};</script></body></html>`;
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) {
      window.alert('Jendela cetak diblokir browser. Izinkan pop-up untuk situs ini, lalu coba kembali.');
      return;
    }
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
  };

  const handleBatchAutoValidate = async () => {
    setBatchBusy(true);
    setKrsFeedback('');
    try {
      const res = await apiFetch<{ approvedCount: number; flaggedCount: number }>(
        '/api/krs/auto-validate-batch',
        { method: 'POST' }
      );
      await onRefresh();
      setKrsFeedback(
        `Validasi otomatis selesai: ${res.approvedCount} KRS disetujui otomatis, ${res.flaggedCount} KRS ditolak karena syarat belum terpenuhi.`
      );
    } catch (err) {
      setKrsFeedback(err instanceof Error ? err.message : 'Gagal menjalankan validasi otomatis.');
    } finally {
      setBatchBusy(false);
    }
  };

  const handleManualValidate = async (krsId: string, decision: 'disetujui' | 'ditolak') => {
    setKrsFeedback('');
    try {
      await apiFetch(`/api/krs/${krsId}/validate`, {
        method: 'POST',
        body: JSON.stringify({
          decision,
          catatanPA: paNotes[krsId] || '',
        }),
      });
      await onRefresh();
      setKrsFeedback(
        `KRS berhasil ${decision === 'disetujui' ? 'disetujui' : 'ditolak'} dan notifikasi terkirim ke mahasiswa.`
      );
    } catch (err) {
      setKrsFeedback(err instanceof Error ? err.message : 'Gagal memvalidasi KRS.');
    }
  };

  const handleSaveGradesBatch = async () => {
    if (!selectedCourseId) return;
    setSavingGrades(true);
    setGradeFeedback('');
    try {
      const entries = enrolledStudentsForCourse.map((st) => {
        const d = scoreDrafts[st.id] || { tugas: 0, uts: 0, uas: 0 };
        return {
          studentId: st.id,
          tugas: Number(d.tugas),
          uts: Number(d.uts),
          uas: Number(d.uas),
          published: true,
        };
      });
      const res = await apiFetch<{ updatedCount: number }>('/api/grades/batch', {
        method: 'POST',
        body: JSON.stringify({ courseId: selectedCourseId, entries }),
      });
      await onRefresh();
      setGradeFeedback(
        `Berhasil menyimpan & mempublikasikan nilai untuk ${res.updatedCount} mahasiswa. IPK & IPS telah diperbarui otomatis.`
      );
    } catch (err) {
      setGradeFeedback(err instanceof Error ? err.message : 'Gagal menyimpan nilai.');
    } finally {
      setSavingGrades(false);
    }
  };

  const handleQuickPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !lecturer) return;
    setQuickPhotoError('');
    setQuickPhotoBusy(true);
    try {
      const compressed = await processProfilePhotoFile(file);
      await apiFetch(`/api/lecturers/${lecturer.id}`, {
        method: 'PUT',
        body: JSON.stringify({ photoUrl: compressed }),
      });
      setPhotoUrl(compressed);
      await onRefresh();
    } catch (err) {
      setQuickPhotoError(err instanceof Error ? err.message : 'Gagal mengunggah foto.');
    } finally {
      setQuickPhotoBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lecturer) return;
    setSavingProfile(true);
    setProfileMsg('');
    try {
      await apiFetch(`/api/lecturers/${lecturer.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          photoUrl,
          jenisKelamin,
          tempatLahir,
          tanggalLahir,
          agama,
          telepon,
          alamat,
          riwayatPendidikan,
        }),
      });
      await onRefresh();
      setProfileMsg(
        'Foto profil, biodata dosen, alamat berjenjang, dan riwayat pendidikan SMA–S3 berhasil disimpan.'
      );
    } catch (err) {
      setProfileMsg(err instanceof Error ? err.message : 'Gagal menyimpan profil.');
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="space-y-6">
      {activeTab === 'ringkasan' && (
        <>
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              {lecturer && (
                <div className="relative shrink-0">
                  <input
                    ref={quickPhotoInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleQuickPhotoUpload}
                    className="hidden"
                  />
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-emerald-600/25 bg-emerald-50 flex items-center justify-center">
                    {lecturer.photoUrl ? (
                      <img
                        src={lecturer.photoUrl}
                        alt={lecturer.nama}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-emerald-700/70" />
                    )}
                  </div>
                  <button
                    type="button"
                    disabled={quickPhotoBusy}
                    onClick={() => quickPhotoInputRef.current?.click()}
                    title="Unggah / Ganti Foto Profil"
                    className="mt-1.5 w-full inline-flex items-center justify-center gap-1 px-2 py-1 rounded-md border border-emerald-300 bg-white text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50 disabled:opacity-60"
                  >
                    <Camera className="w-3 h-3" />
                    {quickPhotoBusy ? '...' : lecturer.photoUrl ? 'Ganti' : 'Foto'}
                  </button>
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-medium text-emerald-700">
                  Portal Dosen & Pembimbing Akademik · NIDN{' '}
                  <span className="font-mono">{lecturer?.nidn || '-'}</span>
                </p>
                <h1 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">
                  {lecturer?.nama || userName}{lecturer?.gelar?.trim() ? `, ${lecturer.gelar.trim()}` : ''}
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  {lecturer?.prodi || 'STIT Darul Ilmi Tasikmalaya'} ·{' '}
                  {lecturer?.jabatanFungsional || 'Dosen Pengampu'}
                </p>
                {quickPhotoError && (
                  <p className="mt-1 text-xs font-medium text-red-600">{quickPhotoError}</p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                onClick={() => onSelectTab('validasi_krs')}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                Validasi KRS Bimbingan ({pendingKrs.length})
              </button>
              <button
                onClick={() => onSelectTab('perpustakaan')}
                className="px-4 py-2 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 text-sm font-semibold hover:bg-emerald-100 transition-colors whitespace-nowrap"
              >
                Perpustakaan Online
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Mata Kuliah Diampu</p>
              <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900">
                {myCourses.length} MK
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Mahasiswa Bimbingan PA</p>
              <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900">
                {adviseeStudents.length} Mahasiswa
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Antrean Validasi KRS</p>
              <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-700">
                {pendingKrs.length} Pengajuan
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Calon Mahasiswa (PMB)</p>
              <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-700">
                {pmbApplications.length} Pendaftar
              </p>
            </div>
          </div>
        </>
      )}

      {activeTab === 'validasi_krs' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Validasi KRS Mahasiswa Bimbingan PA
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Sistem memvalidasi batas SKS sesuai IPS lalu, bentrok jadwal, kuota kelas, dan
                status pembayaran UKT.
              </p>
            </div>
            <button
              type="button"
              disabled={batchBusy || pendingKrs.length === 0}
              onClick={handleBatchAutoValidate}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              {batchBusy
                ? 'Memvalidasi...'
                : `Validasi Otomatis Massal (${pendingKrs.length})`}
            </button>
          </div>

          {krsFeedback && (
            <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800">
              {krsFeedback}
            </div>
          )}

          {pendingKrs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <ClipboardCheck className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="mt-2 text-sm text-slate-600">
                Belum ada pengajuan KRS yang menunggu persetujuan Anda.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingKrs.map((krs) => (
                <div
                  key={krs.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-700">{krs.nim}</span>
                        <span aria-hidden="true">·</span>
                        <span>{krs.prodi}</span>
                        <span aria-hidden="true">·</span>
                        <span>Semester {krs.semester}</span>
                      </div>
                      <h3 className="mt-0.5 text-base font-bold text-slate-900">
                        {(() => {
                          const stuObj = students.find((s) => s.id === krs.studentId);
                          return stuObj ? (
                            <button
                              type="button"
                              onClick={() => onViewStudent(stuObj)}
                              className="text-emerald-800 hover:underline text-left"
                            >
                              {krs.studentName}
                            </button>
                          ) : (
                            krs.studentName
                          );
                        })()}
                      </h3>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <div>
                        <span className="text-slate-500 block">IPS Lalu / Kuota</span>
                        <span className="font-mono font-semibold text-slate-900">
                          {((Number(krs.ipsSebelumnya ?? 0) || 0).toFixed(2))} ({krs.totalSks}/{krs.maxSksAllowed} SKS)
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Status</span>
                        <span
                          className={`font-semibold ${
                            krs.status === 'disetujui'
                              ? 'text-emerald-700'
                              : krs.status === 'menunggu_pa'
                              ? 'text-amber-700'
                              : 'text-red-700'
                          }`}
                        >
                          {krs.status === 'disetujui'
                            ? 'Disetujui PA'
                            : krs.status === 'menunggu_pa'
                            ? 'Menunggu PA'
                            : 'Ditolak'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {(Array.isArray(krs.validationChecks) ? krs.validationChecks : []).map((chk) => (
                      <div
                        key={chk.code}
                        className={`p-2.5 rounded-lg border text-xs ${
                          chk.passed
                            ? 'border-emerald-200 bg-emerald-50/40 text-emerald-900'
                            : 'border-red-200 bg-red-50/40 text-red-900'
                        }`}
                      >
                        <p className="font-semibold">{chk.label}</p>
                        <p className="text-slate-600 mt-0.5">{chk.detail}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
                    <input
                      type="text"
                      value={paNotes[krs.id] ?? krs.catatanPA}
                      onChange={(e) =>
                        setPaNotes((prev) => ({ ...prev, [krs.id]: e.target.value }))
                      }
                      placeholder="Catatan Dosen PA..."
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                    <div className="flex items-center gap-2 shrink-0">
                      <button type="button" onClick={() => setViewingKrs(krs)} title="Lihat rincian mata kuliah yang diajukan mahasiswa" className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-sky-700 text-white text-xs font-bold shadow-sm hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-1 whitespace-nowrap"><Eye className="w-4 h-4" /> Lihat KRS</button>
                      <button type="button" onClick={() => handlePrintKrs(krs)} title="Cetak KRS ukuran A4" className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold shadow-sm hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 whitespace-nowrap"><Printer className="w-4 h-4" /> Cetak KRS</button>
                      <button
                        type="button"
                        onClick={() => handleManualValidate(krs.id, 'disetujui')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Setujui
                      </button>
                      <button
                        type="button"
                        onClick={() => handleManualValidate(krs.id, 'ditolak')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-300 text-red-700 text-xs font-semibold hover:bg-red-50"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Tolak
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'input_nilai' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">Input Nilai Mahasiswa Online</h1>
              <p className="mt-1 text-sm text-slate-600">
                Bobot otomatis: Tugas (20%) + UTS (35%) + UAS (45%). IPK mahasiswa diperbarui
                otomatis saat disimpan.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedCourseId}
                onChange={(e) => {
                  setSelectedCourseId(e.target.value);
                  setGradeFeedback('');
                }}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.kode} — {c.nama} ({c.kelas})
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={savingGrades || enrolledStudentsForCourse.length === 0}
                onClick={handleSaveGradesBatch}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 disabled:opacity-50 whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                {savingGrades ? 'Menyimpan...' : 'Simpan & Publikasikan Nilai'}
              </button>
            </div>
          </div>

          {gradeFeedback && (
            <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800">
              {gradeFeedback}
            </div>
          )}

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">NIM</th>
                    <th className="py-3 px-4">Nama Mahasiswa</th>
                    <th className="py-3 px-4 text-right">Tugas (20%)</th>
                    <th className="py-3 px-4 text-right">UTS (35%)</th>
                    <th className="py-3 px-4 text-right">UAS (45%)</th>
                    <th className="py-3 px-4 text-right">Nilai Akhir</th>
                    <th className="py-3 px-4 text-center">Huruf</th>
                    <th className="py-3 px-4 text-right">Bobot</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {enrolledStudentsForCourse.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-sm text-slate-500">
                        Belum ada mahasiswa yang mengambil mata kuliah ini.
                      </td>
                    </tr>
                  ) : (
                    enrolledStudentsForCourse.map((st) => {
                      const draft = scoreDrafts[st.id] || { tugas: 80, uts: 80, uas: 80 };
                      const calc = calculateGradeMetrics(draft.tugas, draft.uts, draft.uas);
                      return (
                        <tr key={st.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-mono text-xs text-slate-700">{st.nim}</td>
                          <td className="py-3 px-4 font-medium text-slate-900">
                            <button
                              type="button"
                              onClick={() => onViewStudent(st)}
                              className="font-semibold text-emerald-700 hover:underline text-left"
                            >
                              {st.nama}
                            </button>
                            <span className="block text-xs font-normal text-slate-500">
                              {st.prodi}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={draft.tugas}
                              onChange={(e) =>
                                setScoreDrafts((prev) => ({
                                  ...prev,
                                  [st.id]: { ...draft, tugas: Number(e.target.value) },
                                }))
                              }
                              className="w-20 rounded-md border border-slate-300 px-2 py-1 text-right font-mono tabular-nums text-sm"
                            />
                          </td>
                          <td className="py-3 px-4 text-right">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={draft.uts}
                              onChange={(e) =>
                                setScoreDrafts((prev) => ({
                                  ...prev,
                                  [st.id]: { ...draft, uts: Number(e.target.value) },
                                }))
                              }
                              className="w-20 rounded-md border border-slate-300 px-2 py-1 text-right font-mono tabular-nums text-sm"
                            />
                          </td>
                          <td className="py-3 px-4 text-right">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={draft.uas}
                              onChange={(e) =>
                                setScoreDrafts((prev) => ({
                                  ...prev,
                                  [st.id]: { ...draft, uas: Number(e.target.value) },
                                }))
                              }
                              className="w-20 rounded-md border border-slate-300 px-2 py-1 text-right font-mono tabular-nums text-sm"
                            />
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
                            {((Number(calc.nilaiAkhir ?? 0) || 0).toFixed(1))}
                          </td>
                          <td className="py-3 px-4 text-center font-mono font-bold text-emerald-700">
                            {calc.nilaiHuruf}
                          </td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700">
                            {((Number(calc.bobotMutu ?? 0) || 0).toFixed(2))}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'jadwal' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <h1 className="text-xl font-bold text-slate-900">Jadwal Mengajar Dosen</h1>
            <p className="mt-1 text-sm text-slate-600">
              Daftar kelas perkuliahan yang Anda ampu pada semester aktif.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Hari</th>
                  <th className="py-3 px-4">Jam</th>
                  <th className="py-3 px-4">Kode</th>
                  <th className="py-3 px-4">Mata Kuliah</th>
                  <th className="py-3 px-4">Kelas</th>
                  <th className="py-3 px-4">Ruang</th>
                  <th className="py-3 px-4 text-right">Peserta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myCourses.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-900">{c.hari}</td>
                    <td className="py-3 px-4 font-mono tabular-nums text-xs">
                      {c.jamMulai} - {c.jamSelesai}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">{c.kode}</td>
                    <td className="py-3 px-4 font-medium text-slate-900">{c.nama}</td>
                    <td className="py-3 px-4 font-mono text-xs">{c.kelas}</td>
                    <td className="py-3 px-4 text-xs text-slate-700">{c.ruang}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                      {c.terisi}/{c.kuota}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'perpustakaan' && (
        <OnlineLibraryPanel
          resources={libraryResources}
          prodiList={prodiList}
          courses={courses}
          canUpload={true}
          isAdmin={false}
          onRefresh={onRefresh}
        />
      )}

      {activeTab === 'pmb' && (
        <PmbViewerPanel
          applications={pmbApplications}
          isAdmin={false}
          onRefresh={onRefresh}
        />
      )}

      {activeTab === 'profil' && lecturer && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 max-w-5xl"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
            <MapPin className="w-5 h-5 text-emerald-700" />
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Biodata Dosen, Alamat Berjenjang & Riwayat Pendidikan (SMA–S3)
              </h1>
              <p className="text-xs text-slate-500">
                Lengkapi biodata pribadi, alamat berjenjang dari bawah ke provinsi, serta riwayat
                pendidikan SMA, S1, S2, dan S3.
              </p>
            </div>
          </div>

          {profileMsg && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
              {profileMsg}
            </div>
          )}

          <PhotoUploadField value={photoUrl} onChange={setPhotoUrl} name={lecturer.nama} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">NIDN</label>
              <input
                type="text"
                disabled
                value={lecturer.nidn}
                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Nama & Gelar</label>
              <input
                type="text"
                disabled
                value={`${lecturer.nama}, ${lecturer.gelar}`}
                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Program Studi</label>
              <input
                type="text"
                disabled
                value={lecturer.prodi}
                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Jenis Kelamin</label>
              <select
                value={jenisKelamin}
                onChange={(e) => setJenisKelamin(e.target.value as 'Laki-laki' | 'Perempuan')}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Tempat Lahir</label>
              <input
                type="text"
                value={tempatLahir}
                onChange={(e) => setTempatLahir(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Tanggal Lahir</label>
              <input
                type="date"
                value={tanggalLahir}
                onChange={(e) => setTanggalLahir(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Agama</label>
              <select
                value={agama}
                onChange={(e) => setAgama(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                <option value="Islam">Islam</option>
                <option value="Kristen">Kristen</option>
                <option value="Katolik">Katolik</option>
                <option value="Hindu">Hindu</option>
                <option value="Buddha">Buddha</option>
                <option value="Konghucu">Konghucu</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Telepon / WhatsApp Aktif
              </label>
              <input
                type="text"
                value={telepon}
                onChange={(e) => setTelepon(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Email Kampus</label>
              <input
                type="text"
                disabled
                value={lecturer.email}
                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <CascadingAddressInput value={alamat} onChange={setAlamat} />

          {/* Riwayat Pendidikan SMA hingga S3 */}
          <div className="space-y-4 pt-2 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-emerald-700" />
              <h2 className="text-sm font-bold text-slate-900">
                Riwayat Pendidikan Dosen (SMA / Sederajat hingga S3)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* SMA */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-slate-50/60">
                <p className="text-xs font-bold text-emerald-800">1. Jenjang SMA / MA / Sederajat</p>
                <input
                  type="text"
                  placeholder="Nama Sekolah SMA/MA"
                  value={riwayatPendidikan.sma.namaSekolah}
                  onChange={(e) =>
                    setRiwayatPendidikan((prev) => ({
                      ...prev,
                      sma: { ...prev.sma, namaSekolah: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Jurusan"
                    value={riwayatPendidikan.sma.jurusan}
                    onChange={(e) =>
                      setRiwayatPendidikan((prev) => ({
                        ...prev,
                        sma: { ...prev.sma, jurusan: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Tahun Lulus"
                    value={riwayatPendidikan.sma.tahunLulus}
                    onChange={(e) =>
                      setRiwayatPendidikan((prev) => ({
                        ...prev,
                        sma: { ...prev.sma, tahunLulus: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              {/* S1 */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-slate-50/60">
                <p className="text-xs font-bold text-emerald-800">2. Jenjang Sarjana (S1)</p>
                <input
                  type="text"
                  placeholder="Nama Perguruan Tinggi S1"
                  value={riwayatPendidikan.s1.perguruanTinggi}
                  onChange={(e) =>
                    setRiwayatPendidikan((prev) => ({
                      ...prev,
                      s1: { ...prev.s1, perguruanTinggi: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Program Studi S1"
                    value={riwayatPendidikan.s1.programStudi}
                    onChange={(e) =>
                      setRiwayatPendidikan((prev) => ({
                        ...prev,
                        s1: { ...prev.s1, programStudi: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Tahun Lulus"
                    value={riwayatPendidikan.s1.tahunLulus}
                    onChange={(e) =>
                      setRiwayatPendidikan((prev) => ({
                        ...prev,
                        s1: { ...prev.s1, tahunLulus: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              {/* S2 */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-slate-50/60">
                <p className="text-xs font-bold text-emerald-800">3. Jenjang Magister (S2)</p>
                <input
                  type="text"
                  placeholder="Nama Perguruan Tinggi S2"
                  value={riwayatPendidikan.s2.perguruanTinggi}
                  onChange={(e) =>
                    setRiwayatPendidikan((prev) => ({
                      ...prev,
                      s2: { ...prev.s2, perguruanTinggi: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Program Studi S2"
                    value={riwayatPendidikan.s2.programStudi}
                    onChange={(e) =>
                      setRiwayatPendidikan((prev) => ({
                        ...prev,
                        s2: { ...prev.s2, programStudi: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Tahun Lulus"
                    value={riwayatPendidikan.s2.tahunLulus}
                    onChange={(e) =>
                      setRiwayatPendidikan((prev) => ({
                        ...prev,
                        s2: { ...prev.s2, tahunLulus: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>

              {/* S3 */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-slate-50/60">
                <p className="text-xs font-bold text-emerald-800">4. Jenjang Doktoral (S3)</p>
                <input
                  type="text"
                  placeholder="Nama Perguruan Tinggi S3"
                  value={riwayatPendidikan.s3.perguruanTinggi}
                  onChange={(e) =>
                    setRiwayatPendidikan((prev) => ({
                      ...prev,
                      s3: { ...prev.s3, perguruanTinggi: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Program Studi S3"
                    value={riwayatPendidikan.s3.programStudi}
                    onChange={(e) =>
                      setRiwayatPendidikan((prev) => ({
                        ...prev,
                        s3: { ...prev.s3, programStudi: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Tahun Lulus"
                    value={riwayatPendidikan.s3.tahunLulus}
                    onChange={(e) =>
                      setRiwayatPendidikan((prev) => ({
                        ...prev,
                        s3: { ...prev.s3, tahunLulus: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingProfile}
              className="px-5 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 disabled:opacity-60"
            >
              {savingProfile ? 'Menyimpan...' : 'Simpan Profil & Riwayat Pendidikan'}
            </button>
          </div>
        </form>
      )}
      {viewingKrs && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" role="dialog" aria-modal="true" aria-labelledby="krs-view-title" onClick={(e) => { if (e.target === e.currentTarget) setViewingKrs(null); }}>
          <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4"><div><h2 id="krs-view-title" className="text-lg font-bold text-slate-900">Detail Pengajuan KRS</h2><p className="text-xs text-slate-500">{viewingKrs.studentName} · {viewingKrs.nim}</p></div><button type="button" onClick={() => setViewingKrs(null)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Tutup"><XCircle className="h-5 w-5" /></button></div>
            <div className="space-y-5 p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg bg-slate-50 p-3"><p className="text-[11px] text-slate-500">Program Studi</p><p className="text-sm font-semibold">{viewingKrs.prodi}</p></div>
                <div className="rounded-lg bg-slate-50 p-3"><p className="text-[11px] text-slate-500">Semester</p><p className="text-sm font-semibold">{viewingKrs.semester}</p></div>
                <div className="rounded-lg bg-slate-50 p-3"><p className="text-[11px] text-slate-500">Tahun Akademik</p><p className="text-sm font-semibold">{viewingKrs.tahunAkademik || '-'}</p></div>
                <div className="rounded-lg bg-slate-50 p-3"><p className="text-[11px] text-slate-500">Total SKS</p><p className="text-sm font-semibold">{viewingKrs.totalSks} SKS</p></div>
              </div>
              <section><h3 className="mb-2 text-sm font-bold">Mata Kuliah yang Diajukan</h3><div className="overflow-x-auto rounded-lg border border-slate-200"><table className="w-full min-w-[560px] text-left text-xs"><thead className="bg-slate-50"><tr><th className="px-3 py-2">Kode</th><th className="px-3 py-2">Mata Kuliah</th><th className="px-3 py-2">SKS</th><th className="px-3 py-2">Jadwal</th><th className="px-3 py-2">Ruang</th></tr></thead><tbody className="divide-y divide-slate-100">
                {(Array.isArray(viewingKrs.courseIds) ? viewingKrs.courseIds : []).map((courseId) => { const course = courses.find((item) => item.id === courseId); return <tr key={courseId}><td className="px-3 py-2 font-mono">{course?.kode || '-'}</td><td className="px-3 py-2">{course?.nama || 'Mata kuliah tidak ditemukan'}</td><td className="px-3 py-2">{course?.sks ?? '-'}</td><td className="px-3 py-2">{course ? course.hari + ', ' + course.jamMulai + '–' + course.jamSelesai : '-'}</td><td className="px-3 py-2">{course?.ruang || '-'}</td></tr>; })}
                {(!Array.isArray(viewingKrs.courseIds) || viewingKrs.courseIds.length === 0) && <tr><td colSpan={5} className="px-3 py-5 text-center">Tidak ada data mata kuliah.</td></tr>}
              </tbody></table></div></section>
              <section><h3 className="mb-2 text-sm font-bold">Hasil Pemeriksaan Sistem</h3><div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(Array.isArray(viewingKrs.validationChecks) ? viewingKrs.validationChecks : []).map((check) => <div key={check.code} className={check.passed ? 'rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs' : 'rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs'}><p className="font-semibold">{check.label}</p><p className="mt-1">{check.detail}</p></div>)}
                {(!Array.isArray(viewingKrs.validationChecks) || viewingKrs.validationChecks.length === 0) && <p className="text-xs text-slate-500">Belum tersedia rincian pemeriksaan otomatis.</p>}
              </div></section>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3"><div className="text-xs"><span className="text-slate-500">IPS sebelumnya</span><p className="font-semibold">{Number(viewingKrs.ipsSebelumnya || 0).toFixed(2)}</p></div><div className="text-xs"><span className="text-slate-500">Batas SKS</span><p className="font-semibold">{viewingKrs.maxSksAllowed} SKS</p></div><div className="text-xs"><span className="text-slate-500">Tanggal pengajuan</span><p className="font-semibold">{viewingKrs.submittedAt ? new Date(viewingKrs.submittedAt).toLocaleString('id-ID') : '-'}</p></div></div>
              {viewingKrs.catatanPA && <div className="rounded-lg border border-slate-200 p-3 text-xs"><p className="font-semibold">Catatan PA</p><p>{viewingKrs.catatanPA}</p></div>}
            </div>
            <div className="flex justify-end border-t border-slate-200 px-5 py-4"><button type="button" onClick={() => setViewingKrs(null)} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white">Tutup</button></div>
          </div>
        </div>
      )}
    </div>
  );
};
