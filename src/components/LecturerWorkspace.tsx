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
  AssignmentSubmission,
  PmbApplication,
  Student,
  StudyProgram,
} from '../types/siakad';
import { calculateGradeMetrics } from '../utils/academicLogic';
import { exportKrsUsingActiveTemplate } from './ReportCenterPanel';
import { apiFetch, setAuthToken } from '../utils/apiClient';
import { CascadingAddressInput } from './CascadingAddressInput';
import { OnlineLibraryPanel } from './OnlineLibraryPanel';
import { AssignmentPanel } from './AssignmentPanel';
import { PhotoUploadField, processProfilePhotoFile } from './PhotoUploadField';
import { PmbViewerPanel } from './PmbViewerPanel';
import { ReportCenterPanel } from './ReportCenterPanel';

export type LecturerTab =
  | 'ringkasan'
  | 'laporan'
  | 'validasi_krs'
  | 'input_nilai'
  | 'tugas'
  | 'jadwal'
  | 'perpustakaan'
  | 'pmb'
  | 'profil';

interface LecturerWorkspaceProps {
  activeTab: LecturerTab;
  onSelectTab: (tab: LecturerTab) => void;
  userName: string;
  loginUsername?: string;
  lecturer: Lecturer | null;
  lecturers: Lecturer[];
  courses: Course[];
  prodiList: StudyProgram[];
  students: Student[];
  krsList: KrsRecord[];
  grades: GradeRecord[];
  libraryResources: LibraryResource[];
  assignmentSubmissions: AssignmentSubmission[];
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
  loginUsername = '',
  lecturer,
  lecturers,
  courses,
  prodiList,
  students,
  krsList,
  grades,
  libraryResources,
  assignmentSubmissions,
  pmbApplications,
  onViewStudent,
  onRefresh,
}) => {
  // Akun dosen hanya melihat dan mengelola mata kuliah yang ditugaskan kepadanya.
  const myCourses = useMemo(
    () => (lecturer ? courses.filter((c) => c.dosenId === lecturer.id) : []),
    [courses, lecturer]
  );

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    () => myCourses[0]?.id || ''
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
  const [credentialUsername, setCredentialUsername] = useState(loginUsername);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [credentialBusy, setCredentialBusy] = useState(false);
  const [credentialMsg, setCredentialMsg] = useState('');

  useEffect(() => {
    if (!myCourses.some((course) => course.id === selectedCourseId)) {
      setSelectedCourseId(myCourses[0]?.id || '');
    }
  }, [myCourses, selectedCourseId]);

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
    const course = myCourses.find((c) => c.id === selectedCourseId);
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
  }, [myCourses, selectedCourseId, krsList, grades, students]);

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

  // Penugasan PA dapat tersimpan pada biodata mahasiswa dan/atau snapshot KRS.
  // Gabungkan keduanya agar daftar bimbingan tetap akurat untuk data lama yang belum sinkron.
  const adviseeStudents = useMemo(() => {
    if (!lecturer) return [];
    const lecturerKeys = new Set(
      [lecturer.id, lecturer.userId, lecturer.nidn]
        .filter((value): value is string => Boolean(value))
        .map((value) => value.trim().toLowerCase())
    );
    const assignedStudentIds = new Set(
      krsList
        .filter((krs) =>
          lecturerKeys.has(String(krs.dosenPaId || '').trim().toLowerCase())
        )
        .map((krs) => krs.studentId)
    );
    return students.filter((student) => {
      const assignedPa = String(student.dosenPaId || '').trim().toLowerCase();
      return lecturerKeys.has(assignedPa) || assignedStudentIds.has(student.id);
    });
  }, [lecturer, students, krsList]);
  const adviseeStudentIds = new Set(adviseeStudents.map((student) => student.id));
  // Semua dosen dapat melihat seluruh KRS. Daftar pending milik PA tetap dipisahkan
  // agar hitungan validasi massal hanya mencakup mahasiswa bimbingan dosen yang login.
  const visiblePendingKrs = krsList
    .filter((k) => k.status === 'menunggu_pa')
    .sort((a, b) => new Date(b.submittedAt || 0).getTime() - new Date(a.submittedAt || 0).getTime());
  const pendingKrs = visiblePendingKrs.filter((k) => adviseeStudentIds.has(k.studentId));
  const approvedKrs = krsList
    .filter((k) => k.status === 'disetujui')
    .sort((a, b) => {
      const dateA = new Date(a.validatedAt || a.submittedAt || 0).getTime();
      const dateB = new Date(b.validatedAt || b.submittedAt || 0).getTime();
      return dateB - dateA;
    });

  const handlePrintKrs = (krs: KrsRecord) => {
    void exportKrsUsingActiveTemplate(krs.id).catch((error) => {
      window.alert(error instanceof Error ? `Gagal mencetak KRS menggunakan template aktif: ${error.message}` : 'Gagal mencetak KRS menggunakan template aktif.');
    });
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

  const handleSaveCredentials = async () => {
    setCredentialMsg('');
    if (newPassword !== confirmPassword) { setCredentialMsg('Konfirmasi password baru tidak sama.'); return; }
    setCredentialBusy(true);
    try {
      const result = await apiFetch<{ token: string; username: string }>('/api/auth/credentials', {
        method: 'POST',
        body: JSON.stringify({ username: credentialUsername, currentPassword, newPassword }),
      });
      setAuthToken(result.token);
      setCredentialUsername(result.username);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setCredentialMsg('ID Pengguna dan password berhasil diperbarui. Kredensial lama sudah tidak berlaku.');
    } catch (err) {
      setCredentialMsg(err instanceof Error ? err.message : 'Gagal memperbarui akun.');
    } finally { setCredentialBusy(false); }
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
      {activeTab === 'laporan' && <ReportCenterPanel role="dosen" />}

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
                Daftar KRS Mahasiswa
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Semua dosen dapat melihat pengajuan dan riwayat KRS mahasiswa. Persetujuan atau penolakan tetap hanya dapat dilakukan oleh Dosen PA yang ditugaskan.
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

          {visiblePendingKrs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <ClipboardCheck className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="mt-2 text-sm text-slate-600">
                Belum ada pengajuan KRS mahasiswa yang menunggu persetujuan.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visiblePendingKrs.map((krs) => {
                const canValidateKrs = adviseeStudentIds.has(krs.studentId);
                return (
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
                    {canValidateKrs ? (
                      <input
                        type="text"
                        value={paNotes[krs.id] ?? krs.catatanPA}
                        onChange={(e) =>
                          setPaNotes((prev) => ({ ...prev, [krs.id]: e.target.value }))
                        }
                        placeholder="Catatan Dosen PA..."
                        className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      />
                    ) : (
                      <p className="flex-1 text-xs text-slate-500">Mode lihat saja — KRS ini bukan mahasiswa bimbingan PA Anda.</p>
                    )}
                    <div className="flex items-center gap-2 shrink-0">
                      <button type="button" onClick={() => setViewingKrs(krs)} title="Lihat rincian mata kuliah yang diajukan mahasiswa" className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-sky-700 text-white text-xs font-bold shadow-sm hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-1 whitespace-nowrap"><Eye className="w-4 h-4" /> Lihat KRS</button>
                      <button type="button" onClick={() => handlePrintKrs(krs)} title="Cetak KRS ukuran A4" className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold shadow-sm hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 whitespace-nowrap"><Printer className="w-4 h-4" /> Cetak KRS</button>
                      {canValidateKrs && (
                        <>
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
                        </>
                      )}
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          )}

          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">KRS yang Sudah Disetujui</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Riwayat seluruh KRS mahasiswa yang telah mendapat persetujuan Dosen PA.
                </p>
              </div>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {approvedKrs.length} KRS disetujui
              </span>
            </div>
            {approvedKrs.length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-slate-500">
                Belum ada KRS mahasiswa yang disetujui.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Mahasiswa</th>
                      <th className="px-4 py-3">Semester / Tahun Akademik</th>
                      <th className="px-4 py-3 text-right">Beban SKS</th>
                      <th className="px-4 py-3">Tanggal Disetujui</th>
                      <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {approvedKrs.map((krs) => (
                      <tr key={krs.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3">
                          <span className="block font-mono text-xs text-slate-500">{krs.nim}</span>
                          <span className="font-semibold text-slate-900">{krs.studentName}</span>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-700">
                          Semester {krs.semester}<br />
                          <span className="text-slate-500">{krs.tahunAkademik}</span>
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-xs font-semibold text-emerald-800">
                          {Number(krs.totalSks ?? 0)} SKS
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">
                          {krs.validatedAt && !Number.isNaN(new Date(krs.validatedAt).getTime())
                            ? new Date(krs.validatedAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })
                            : 'Tanggal tidak tersedia'}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setViewingKrs(krs)}
                            className="mr-3 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:underline"
                          >
                            <Eye className="h-3.5 w-3.5" /> Lihat
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePrintKrs(krs)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
                          >
                            <Printer className="h-3.5 w-3.5" /> Cetak
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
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
                {myCourses.map((c) => (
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

      {activeTab === 'tugas' && (
        <AssignmentPanel
          role="dosen"
          courses={myCourses}
          submissions={assignmentSubmissions}
          onRefresh={onRefresh}
        />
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

          <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
            <div><h2 className="text-sm font-bold text-slate-900">Pengaturan Akun Login</h2><p className="text-xs text-slate-600">Ubah ID Pengguna dan password untuk masuk ke dashboard dosen. Password lama tidak ditampilkan.</p></div>
            {credentialMsg && <p className="rounded-lg border border-emerald-200 bg-white p-2 text-xs text-emerald-800">{credentialMsg}</p>}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="text-xs font-medium text-slate-700">ID Pengguna / Username<input value={credentialUsername} onChange={e=>setCredentialUsername(e.target.value)} autoComplete="username" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" required /></label>
              <label className="text-xs font-medium text-slate-700">Password Saat Ini<input type="password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} autoComplete="current-password" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" required /></label>
              <label className="text-xs font-medium text-slate-700">Password Baru<input type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} autoComplete="new-password" minLength={8} placeholder="Minimal 8 karakter" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" required /></label>
              <label className="text-xs font-medium text-slate-700">Konfirmasi Password Baru<input type="password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} autoComplete="new-password" minLength={8} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" required /></label>
            </div>
            <button type="button" disabled={credentialBusy || !credentialUsername.trim() || !currentPassword || !newPassword || !confirmPassword} onClick={handleSaveCredentials} className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50">{credentialBusy ? 'Menyimpan...' : 'Simpan Perubahan Akun'}</button>
          </section>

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
