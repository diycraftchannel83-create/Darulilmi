import {
  AlertTriangle,
  Award,
  Calendar,
  Camera,
  CheckCircle2,
  CreditCard,
  Download,
  MapPin,
  Printer,
  Send,
  User,
} from 'lucide-react';
import React, { useMemo, useRef, useState } from 'react';
import campusLogo from '../assets/images/logo.png';
import type {
  CascadingAddress,
  Course,
  GradeRecord,
  KrsRecord,
  Lecturer,
  LibraryResource,
  AssignmentSubmission,
  Student,
  StudyProgram,
  TuitionPayment,
} from '../types/siakad';
import {
  findScheduleConflicts,
  formatRupiah,
  getMaxSksByIps,
  getPredikatIpk,
} from '../utils/academicLogic';
import { apiFetch, setAuthToken } from '../utils/apiClient';
import { exportReceiptPdf, exportTranscriptPdf } from '../utils/exportReports';
import { CascadingAddressInput } from './CascadingAddressInput';
import { OnlineLibraryPanel } from './OnlineLibraryPanel';
import { AssignmentPanel } from './AssignmentPanel';
import { PhotoUploadField, processProfilePhotoFile } from './PhotoUploadField';
import { ReportCenterPanel, exportKrsUsingActiveTemplate } from './ReportCenterPanel';

export type StudentTab =
  | 'ringkasan'
  | 'laporan'
  | 'krs'
  | 'tugas'
  | 'jadwal'
  | 'transkrip'
  | 'ektm'
  | 'pembayaran'
  | 'perpustakaan'
  | 'profil';

interface StudentWorkspaceProps {
  activeTab: StudentTab;
  onSelectTab: (tab: StudentTab) => void;
  userName: string;
  loginUsername?: string;
  student: Student | null;
  lecturers: Lecturer[];
  courses: Course[];
  prodiList: StudyProgram[];
  krsList: KrsRecord[];
  grades: GradeRecord[];
  payments: TuitionPayment[];
  libraryResources: LibraryResource[];
  assignmentSubmissions: AssignmentSubmission[];
  onViewLecturer: (lecturer: Lecturer) => void;
  onRefresh: () => Promise<void>;
}

const DAYS_ORDER: Course['hari'][] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

const DEFAULT_STUDENT_ADDRESS: CascadingAddress = {
  alamatJalan: '',
  rtRw: '',
  kelurahanDesa: 'Sukamenak',
  kecamatan: 'Purbaratu',
  kabupatenKota: 'Kota Tasikmalaya',
  provinsi: 'Jawa Barat',
  kodePos: '46196',
};

export const StudentWorkspace: React.FC<StudentWorkspaceProps> = ({
  activeTab,
  onSelectTab,
  userName,
  loginUsername = '',
  student,
  lecturers,
  courses,
  prodiList,
  krsList,
  grades,
  payments,
  libraryResources,
  assignmentSubmissions,
  onViewLecturer,
  onRefresh,
}) => {
  const currentKrs = useMemo(
    () =>
      student
        ? krsList.find((k) => k.studentId === student.id && k.semester === student.semesterAktif) || null
        : null,
    [krsList, student]
  );

  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>(
    () => (Array.isArray(currentKrs?.courseIds) ? currentKrs.courseIds : [])
  );
  const [enableAutoApprove, setEnableAutoApprove] = useState(true);
  const [krsFeedback, setKrsFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [submittingKrs, setSubmittingKrs] = useState(false);
  const [printingKrs, setPrintingKrs] = useState(false);

  const [scheduleView, setScheduleView] = useState<'grid' | 'table'>('grid');
  const [semesterFilter, setSemesterFilter] = useState<string>('semua');

  const [payingInvoice, setPayingInvoice] = useState<TuitionPayment | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('Virtual Account BSI');
  const [payingBusy, setPayingBusy] = useState(false);

  // Full 21-field Biodata state
  const [jenisKelamin, setJenisKelamin] = useState<'Laki-laki' | 'Perempuan'>(
    student?.jenisKelamin || 'Laki-laki'
  );
  const [tempatLahir, setTempatLahir] = useState(student?.tempatLahir || '');
  const [tanggalLahir, setTanggalLahir] = useState(student?.tanggalLahir || '');
  const [agama, setAgama] = useState(student?.agama || 'Islam');
  const [profileTelepon, setProfileTelepon] = useState(student?.telepon || '');
  const [profileAlamat, setProfileAlamat] = useState<CascadingAddress>(
    student?.alamat || DEFAULT_STUDENT_ADDRESS
  );
  const [namaAyah, setNamaAyah] = useState(student?.namaAyah || '');
  const [alamatAyah, setAlamatAyah] = useState(student?.alamatAyah || '');
  const [pekerjaanOrtu, setPekerjaanOrtu] = useState(student?.pekerjaanOrtu || '');
  const [namaIbu, setNamaIbu] = useState(student?.namaIbu || '');
  const [alamatIbu, setAlamatIbu] = useState(student?.alamatIbu || '');
  const [asalSekolah, setAsalSekolah] = useState(student?.asalSekolah || '');
  const [alamatSekolah, setAlamatSekolah] = useState(student?.alamatSekolah || '');
  const [asalJurusan, setAsalJurusan] = useState(student?.asalJurusan || '');
  const [tahunKelulusan, setTahunKelulusan] = useState(student?.tahunKelulusan || '');

  const [photoUrl, setPhotoUrl] = useState(student?.photoUrl || '');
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

  React.useEffect(() => {
    if (currentKrs) {
      setSelectedCourseIds(Array.isArray(currentKrs.courseIds) ? currentKrs.courseIds : []);
    }
  }, [currentKrs?.id]);

  React.useEffect(() => {
    if (student) {
      setPhotoUrl(student.photoUrl || '');
      setJenisKelamin(student.jenisKelamin || 'Laki-laki');
      setTempatLahir(student.tempatLahir || '');
      setTanggalLahir(student.tanggalLahir || '');
      setAgama(student.agama || 'Islam');
      setProfileTelepon(student.telepon || '');
      setProfileAlamat(student.alamat || DEFAULT_STUDENT_ADDRESS);
      setNamaAyah(student.namaAyah || '');
      setAlamatAyah(student.alamatAyah || '');
      setPekerjaanOrtu(student.pekerjaanOrtu || '');
      setNamaIbu(student.namaIbu || '');
      setAlamatIbu(student.alamatIbu || '');
      setAsalSekolah(student.asalSekolah || '');
      setAlamatSekolah(student.alamatSekolah || '');
      setAsalJurusan(student.asalJurusan || '');
      setTahunKelulusan(student.tahunKelulusan || '');
    }
  }, [student?.id, student?.photoUrl]);

  if (!student) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
        <p className="text-sm font-medium text-slate-700">
          Profil akademik mahasiswa belum terhubung dengan akun ini. Hubungi Administrator SIAKAD.
        </p>
      </div>
    );
  }

  const dosenPA = lecturers.find((l) => l.id === student.dosenPaId);
  const { maxSks, ruleLabel } = getMaxSksByIps(student.ipsSebelumnya, student.semesterAktif);
  const selectedCourses = courses.filter((c) => selectedCourseIds.includes(c.id));
  const totalSelectedSks = selectedCourses.reduce((sum, c) => sum + c.sks, 0);
  const conflicts = findScheduleConflicts(selectedCourses);
  const activeSemesterBill = payments.find((p) => p.semester === student.semesterAktif);
  const unpaidCount = payments.filter((p) => p.status !== 'lunas').length;

  const enrolledCourses = currentKrs
    ? courses.filter((c) => Array.isArray(currentKrs.courseIds) && currentKrs.courseIds.includes(c.id))
    : [];
  // Gunakan SKS dari mata kuliah KRS sebagai sumber utama; data totalSks lama
  // menjadi fallback agar KRS yang sudah disetujui tidak tampil 0 ketika field belum tersimpan.
  const currentKrsCourseSks = enrolledCourses.reduce(
    (sum, course) => sum + (Number(course.sks) || 0),
    0
  );
  const currentKrsTotalSks = currentKrs
    ? currentKrsCourseSks || Number(currentKrs.totalSks) || 0
    : totalSelectedSks;

  const renderLecturerName = (dosenId: string) => {
    const l = lecturers.find((item) => item.id === dosenId);
    if (!l) return <span>-</span>;
    return (
      <button
        type="button"
        onClick={() => onViewLecturer(l)}
        className="font-medium text-emerald-700 hover:underline text-left"
      >
        {l.nama}, {l.gelar}
      </button>
    );
  };

  const toggleCourse = (course: Course) => {
    setKrsFeedback(null);
    setSelectedCourseIds((prev) => {
      if (prev.includes(course.id)) {
        return prev.filter((id) => id !== course.id);
      }
      const nextTotal = totalSelectedSks + course.sks;
      if (nextTotal > maxSks) {
        setKrsFeedback({
          type: 'err',
          msg: `Tidak dapat menambah ${course.kode} (${course.sks} SKS): total akan menjadi ${nextTotal} SKS, melebihi batas ${maxSks} SKS Anda.`,
        });
        return prev;
      }
      return [...prev, course.id];
    });
  };

  const handlePrintKrs = async () => {
    if (!currentKrs || currentKrs.status === 'draft') return;
    setPrintingKrs(true);
    setKrsFeedback(null);
    try {
      await exportKrsUsingActiveTemplate(currentKrs.id);
      setKrsFeedback({ type: 'ok', msg: 'Dokumen KRS berhasil dibuat.' });
    } catch (err) {
      setKrsFeedback({
        type: 'err',
        msg: err instanceof Error ? err.message : 'Gagal mencetak KRS.',
      });
    } finally {
      setPrintingKrs(false);
    }
  };

  const handleSubmitKrs = async () => {
    setKrsFeedback(null);
    setSubmittingKrs(true);
    try {
      const res = await apiFetch<{ krs: KrsRecord }>('/api/krs/submit', {
        method: 'POST',
        body: JSON.stringify({
          studentId: student.id,
          courseIds: selectedCourseIds,
          enableAutoApprove,
        }),
      });
      await onRefresh();
      setKrsFeedback({
        type: 'ok',
        msg:
          res.krs.status === 'disetujui'
            ? 'KRS berhasil diajukan dan langsung disetujui otomatis oleh Sistem Dosen PA.'
            : 'KRS berhasil diajukan dan dikirim ke antrean validasi Dosen PA.',
      });
    } catch (err) {
      setKrsFeedback({
        type: 'err',
        msg: err instanceof Error ? err.message : 'Gagal mengajukan KRS.',
      });
    } finally {
      setSubmittingKrs(false);
    }
  };

  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payingInvoice) return;
    setPayingBusy(true);
    try {
      await apiFetch(`/api/payments/${payingInvoice.id}/pay`, {
        method: 'POST',
        body: JSON.stringify({ metode: paymentMethod }),
      });
      await onRefresh();
      setPayingInvoice(null);
    } catch {
      // handled silently
    } finally {
      setPayingBusy(false);
    }
  };

  const handleQuickPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setQuickPhotoError('');
    setQuickPhotoBusy(true);
    try {
      const compressed = await processProfilePhotoFile(file);
      await apiFetch(`/api/students/${student.id}`, {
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
    setSavingProfile(true);
    setProfileMsg('');
    try {
      await apiFetch(`/api/students/${student.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          photoUrl,
          jenisKelamin,
          tempatLahir,
          tanggalLahir,
          agama,
          telepon: profileTelepon,
          alamat: profileAlamat,
          namaAyah,
          alamatAyah,
          pekerjaanOrtu,
          namaIbu,
          alamatIbu,
          asalSekolah,
          alamatSekolah,
          asalJurusan,
          tahunKelulusan,
        }),
      });
      await onRefresh();
      setProfileMsg('Foto profil, biodata mahasiswa, dan alamat berhasil disimpan.');
    } catch (err) {
      setProfileMsg(err instanceof Error ? err.message : 'Gagal menyimpan profil.');
    } finally {
      setSavingProfile(false);
    }
  };

  const publishedGrades = grades
    .filter((g) => g.published)
    .sort((a, b) => a.semester - b.semester || a.courseCode.localeCompare(b.courseCode));
  const availableSemesters = Array.from(new Set(publishedGrades.map((g) => g.semester))).sort(
    (a, b) => a - b
  );
  const filteredGrades =
    semesterFilter === 'semua'
      ? publishedGrades
      : publishedGrades.filter((g) => String(g.semester) === semesterFilter);

  const totalMutuFiltered = filteredGrades.reduce((s, g) => s + g.bobotMutu * g.sks, 0);
  const totalSksFiltered = filteredGrades.reduce((s, g) => s + g.sks, 0);
  const ipsOrIpkFiltered = totalSksFiltered > 0 ? totalMutuFiltered / totalSksFiltered : 0;

  return (
    <div className="space-y-6">
      {activeTab === 'ektm' && (
        <section className="space-y-5">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Kartu Tanda Mahasiswa Elektronik</h1>
            <p className="mt-1 text-sm text-slate-500">
              e-KTM digital milik mahasiswa yang sedang login. Data ditampilkan sesuai profil akademik Anda.
            </p>
          </div>

          <div className="max-w-3xl overflow-hidden rounded-2xl border border-emerald-800/20 bg-white shadow-lg">
            <div className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-green-600 px-6 py-5 text-white">
              <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[18px] border-white/10" />
              <div className="absolute -right-2 -bottom-24 h-48 w-48 rounded-full border-[14px] border-white/10" />
              <div className="relative flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white p-1.5 shadow-sm"><img src={campusLogo} alt="Logo STIT Darul Ilmi" className="h-full w-full object-contain" /></div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-emerald-100">Kartu Tanda Mahasiswa</p>
                  <h2 className="mt-1 text-lg font-extrabold leading-tight">STIT DARUL ILMI</h2>
                  <p className="text-xs text-emerald-100">TASIKMALAYA · JAWA BARAT</p>
                </div>
                <div className="ml-auto hidden rounded-full border border-white/40 px-3 py-1 text-[10px] font-bold tracking-wider sm:block">e-KTM</div>
              </div>
            </div>

            <div className="grid grid-cols-[104px_minmax(0,1fr)] gap-5 p-5 sm:grid-cols-[132px_minmax(0,1fr)] sm:gap-7 sm:p-7">
              <div className="flex flex-col items-center gap-2">
                <div className="h-32 w-24 overflow-hidden rounded-lg border-2 border-emerald-700/20 bg-emerald-50 sm:h-40 sm:w-32">
                  {student.photoUrl ? (
                    <img src={student.photoUrl} alt={student.nama} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-3xl font-bold text-emerald-700">
                      {(student.nama || 'M').trim().charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <span className={`rounded-full px-3 py-1 text-[10px] font-bold ${student.statusAkademik === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  {student.statusAkademik || 'Status tidak tersedia'}
                </span>
              </div>

              <div className="min-w-0 space-y-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Nama Mahasiswa</p>
                  <p className="mt-0.5 break-words text-base font-extrabold uppercase text-slate-900 sm:text-lg">{student.nama}</p>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Nomor Induk Mahasiswa</p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-emerald-800">{student.nim}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Jenis Kelamin</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">{student.jenisKelamin || '-'}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Program Studi</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">{student.prodi}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Angkatan</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">{student.angkatan || student.tahunMasuk || '-'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Semester Aktif</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-800">{student.semesterAktif || '-'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1 border-t border-emerald-100 bg-emerald-50/80 px-5 py-3 text-[10px] text-emerald-900 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <span>Jl. Cirahayu Sindangraja Jamanis, Tasikmalaya, Jawa Barat 46175</span>
              <span className="font-semibold tracking-wider">STIT DARUL ILMI</span>
            </div>
          </div>

          <p className="max-w-3xl text-xs leading-relaxed text-slate-500">
            e-KTM ini merupakan tampilan identitas digital dari data SIAKAD. Pastikan foto dan biodata pada menu Profil sudah benar. Kartu ini belum menggunakan QR verifikasi resmi.
          </p>
        </section>
      )}

      {activeTab === 'laporan' && <ReportCenterPanel role="mahasiswa" />}

      {activeTab === 'ringkasan' && (
        <>
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <div className="relative shrink-0">
                <input
                  ref={quickPhotoInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleQuickPhotoUpload}
                  className="hidden"
                />
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 border-emerald-600/25 bg-emerald-50 flex items-center justify-center">
                  {student.photoUrl ? (
                    <img
                      src={student.photoUrl}
                      alt={student.nama}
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
                  {quickPhotoBusy ? '...' : student.photoUrl ? 'Ganti' : 'Foto'}
                </button>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-emerald-700">
                  {student.prodi} · NIM <span className="font-mono">{student.nim}</span> · Semester{' '}
                  {student.semesterAktif}
                </p>
                <h1 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">
                 {userName}
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Dosen Pembimbing Akademik (PA):{' '}
                  {dosenPA ? (
                    <button
                      type="button"
                      onClick={() => onViewLecturer(dosenPA)}
                      className="font-semibold text-emerald-700 hover:underline"
                    >
                      {dosenPA.nama}, {dosenPA.gelar}
                    </button>
                  ) : (
                    <span className="font-medium text-slate-900">-</span>
                  )}
                </p>
                {quickPhotoError && (
                  <p className="mt-1 text-xs font-medium text-red-600">{quickPhotoError}</p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                onClick={() => onSelectTab('krs')}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                Isi / Cek KRS Online
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('tugas')}
                className="px-4 py-2 rounded-lg bg-amber-500 text-white text-sm font-bold hover:bg-amber-600 transition-colors whitespace-nowrap"
              >
                Upload Tugas
              </button>
              <button
                onClick={() => onSelectTab('perpustakaan')}
                className="px-4 py-2 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 text-sm font-semibold hover:bg-emerald-100 transition-colors whitespace-nowrap"
              >
                Perpustakaan Online
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">IPK Kumulatif</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 font-mono tabular-nums">
                {((Number(student.ipkKumulatif ?? 0) || 0).toFixed(2))}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {getPredikatIpk(student.ipkKumulatif)}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Batas Maksimal SKS</p>
              <p className="mt-2 text-2xl font-bold text-emerald-700 font-mono tabular-nums">
                {maxSks} SKS
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Berdasarkan IPS Lalu {((Number(student.ipsSebelumnya ?? 0) || 0).toFixed(2))}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Status KRS Semester Ini</p>
              <p className="mt-2 text-lg font-bold text-slate-900">
                {currentKrs
                  ? currentKrs.status === 'disetujui'
                    ? 'Disetujui PA'
                    : currentKrs.status === 'menunggu_pa'
                    ? 'Menunggu PA'
                    : 'Perlu Revisi'
                  : 'Belum Diajukan'}
              </p>
              <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
                {currentKrs ? `${currentKrsTotalSks} / ${maxSks} SKS diambil` : '0 SKS'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500">Status Pembayaran UKT</p>
              <p
                className={`mt-2 text-lg font-bold ${
                  unpaidCount === 0 ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {unpaidCount === 0 ? 'Semua Lunas' : `${unpaidCount} Tagihan Aktif`}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {activeSemesterBill
                  ? activeSemesterBill.status === 'lunas'
                    ? `Smt ${student.semesterAktif} Lunas`
                    : `Smt ${student.semesterAktif} Belum Bayar`
                  : 'Tidak ada tunggakan'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">
                  Jadwal Kuliah Minggu Ini ({enrolledCourses.length} MK)
                </h2>
                <button
                  onClick={() => onSelectTab('jadwal')}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  Selengkapnya
                </button>
              </div>
              {enrolledCourses.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Belum ada mata kuliah pada KRS semester aktif. Silakan isi KRS terlebih dahulu.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {enrolledCourses.slice(0, 5).map((c) => (
                    <div key={c.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">{c.nama}</p>
                        <p className="text-xs text-slate-500">
                          <span className="font-mono">{c.kode}</span> · {c.ruang} ·{' '}
                          {renderLecturerName(c.dosenId)}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs font-semibold text-slate-900">{c.hari}</p>
                        <p className="text-xs font-mono tabular-nums text-slate-500">
                          {c.jamMulai} - {c.jamSelesai}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">Hasil Studi Terbaru</h2>
                <button
                  onClick={() => onSelectTab('transkrip')}
                  className="text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  Buka Transkrip
                </button>
              </div>
              {publishedGrades.length === 0 ? (
                <p className="text-sm text-slate-500">Belum ada nilai yang dipublikasikan.</p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {publishedGrades.slice(-5).map((g) => (
                    <div key={g.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {g.courseName}
                        </p>
                        <p className="text-xs text-slate-500">
                          <span className="font-mono">{g.courseCode}</span> · Semester {g.semester}{' '}
                          · {g.sks} SKS
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-sm font-bold font-mono tabular-nums text-emerald-700">
                          {g.nilaiHuruf}
                        </span>
                        <p className="text-xs font-mono tabular-nums text-slate-500">
                          {((Number(g.nilaiAkhir ?? 0) || 0).toFixed(1))}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {activeTab === 'krs' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Kartu Rencana Studi (KRS) Online — Semester {student.semesterAktif}
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  Aturan Kuota Anda: <span className="font-semibold text-slate-900">{ruleLabel}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <p className="text-xs text-slate-500">SKS Dipilih / Maksimal</p>
                  <p className="text-xl font-bold font-mono tabular-nums text-emerald-700">
                    {currentKrs ? currentKrsTotalSks : totalSelectedSks} / {maxSks} SKS
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Status KRS</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {currentKrs
                      ? currentKrs.status === 'disetujui'
                        ? 'Disetujui PA'
                        : currentKrs.status === 'menunggu_pa'
                        ? 'Menunggu Validasi PA'
                        : currentKrs.status === 'ditolak'
                          ? 'Ditolak PA'
                          : 'Draft Baru'
                      : 'Draft Baru'}
                  </p>
                </div>
                {currentKrs && currentKrs.status !== 'draft' && (
                  <button
                    type="button"
                    onClick={() => void handlePrintKrs()}
                    disabled={printingKrs}
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Printer className="h-4 w-4" />
                    {printingKrs ? 'Menyiapkan PDF...' : 'Cetak KRS PDF'}
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-emerald-700 h-2.5 transition-all"
                style={{ width: `${Math.min(100, (totalSelectedSks / maxSks) * 100)}%` }}
              />
            </div>

            {conflicts.length > 0 && (
              <div className="mt-4 p-3 rounded-lg border border-amber-300 bg-amber-50 text-xs text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Peringatan Bentrok Jadwal Terdeteksi:</p>
                  <ul className="mt-1 list-disc pl-4 space-y-0.5">
                    {conflicts.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {krsFeedback && (
              <div
                className={`mt-4 p-3 rounded-lg border text-xs font-medium ${
                  krsFeedback.type === 'ok'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {krsFeedback.msg}
              </div>
            )}

            {currentKrs && (
              <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {(Array.isArray(currentKrs.validationChecks) ? currentKrs.validationChecks : []).map((chk) => (
                  <div
                    key={chk.code}
                    className={`p-3 rounded-lg border text-xs ${
                      chk.passed
                        ? 'border-emerald-200 bg-emerald-50/50 text-emerald-900'
                        : 'border-red-200 bg-red-50/50 text-red-900'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{chk.label}</span>
                    </div>
                    <p className="mt-1 text-slate-600">{chk.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {currentKrs && currentKrs.status !== 'draft' && currentKrs.status !== 'ditolak' ? (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">KRS Semester {currentKrs.semester} — {currentKrs.tahunAkademik}</h2>
                    <p className="mt-1 text-xs text-slate-500">KRS telah diajukan pada {currentKrs.submittedAt ? new Date(currentKrs.submittedAt).toLocaleString('id-ID') : '-'}</p>
                  </div>
                  <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ${currentKrs.status === 'disetujui' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {currentKrs.status === 'disetujui' ? 'Disetujui Dosen PA' : 'Menunggu Persetujuan Dosen PA'}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  {currentKrs.status === 'disetujui'
                    ? 'Pengajuan KRS semester ini telah disetujui. Form pengisian KRS ditutup.'
                    : 'Pengajuan KRS Anda sedang menunggu pemeriksaan dan persetujuan Dosen Pembimbing Akademik. Form pengisian KRS ditutup sampai proses persetujuan selesai.'}
                </p>
                {currentKrs.catatanPA && (
                  <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                    <span className="font-semibold">Catatan Dosen PA: </span>{currentKrs.catatanPA}
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">Mata Kuliah yang Diajukan</h3>
                  <span className="text-sm font-semibold text-emerald-700">{currentKrsTotalSks} SKS</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">Kode</th>
                        <th className="py-3 px-4">Mata Kuliah</th>
                        <th className="py-3 px-4 text-right">SKS</th>
                        <th className="py-3 px-4">Kelas</th>
                        <th className="py-3 px-4">Jadwal & Ruang</th>
                        <th className="py-3 px-4">Dosen Pengampu</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {courses.filter((course) => Array.isArray(currentKrs.courseIds) && currentKrs.courseIds.includes(course.id)).map((course) => (
                        <tr key={course.id}>
                          <td className="py-3 px-4 font-mono text-xs">{course.kode}</td>
                          <td className="py-3 px-4 font-medium text-slate-900">{course.nama}</td>
                          <td className="py-3 px-4 text-right font-mono">{course.sks}</td>
                          <td className="py-3 px-4 text-xs">{course.kelas}</td>
                          <td className="py-3 px-4 text-xs">{course.hari}, {course.jamMulai}-{course.jamSelesai}<span className="block text-slate-500">{course.ruang}</span></td>
                          <td className="py-3 px-4 text-xs">{renderLecturerName(course.dosenId)}</td>
                        </tr>
                      ))}
                      {courses.filter((course) => Array.isArray(currentKrs.courseIds) && currentKrs.courseIds.includes(course.id)).length === 0 && (
                        <tr><td colSpan={6} className="py-6 text-center text-sm text-slate-500">Rincian mata kuliah tidak tersedia pada data penawaran saat ini.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Daftar Mata Kuliah Ditawarkan</h2>
                  <p className="text-xs text-slate-500">
                    {currentKrs?.status === 'ditolak'
                      ? 'Pengajuan sebelumnya ditolak. Perhatikan catatan Dosen PA, perbarui pilihan mata kuliah, lalu ajukan kembali.'
                      : 'Centang mata kuliah untuk dimasukkan ke dalam rencana studi Anda.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input type="checkbox" checked={enableAutoApprove} onChange={(e) => setEnableAutoApprove(e.target.checked)} className="rounded border-slate-300 text-emerald-700" />
                    Validasi Otomatis Dosen PA (jika lolos semua syarat)
                  </label>
                  <button type="button" disabled={submittingKrs || selectedCourseIds.length === 0} onClick={handleSubmitKrs} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-50 whitespace-nowrap">
                    <Send className="w-4 h-4" />
                    {submittingKrs ? 'Memproses...' : 'Ajukan KRS'}
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">Pilih</th>
                      <th className="py-3 px-4">Kode</th>
                      <th className="py-3 px-4">Mata Kuliah</th>
                      <th className="py-3 px-4 text-right">SKS</th>
                      <th className="py-3 px-4">Kelas</th>
                      <th className="py-3 px-4">Jadwal & Ruang</th>
                      <th className="py-3 px-4">Dosen Pengampu</th>
                      <th className="py-3 px-4 text-right">Kuota</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {courses.filter((course) => course.semester === student.semesterAktif && course.prodi === student.prodi).map((course) => {
                      const checked = selectedCourseIds.includes(course.id);
                      const full = course.terisi >= course.kuota;
                      return (
                        <tr key={course.id} className={`hover:bg-slate-50 transition-colors ${checked ? 'bg-emerald-50/50' : ''}`}>
                          <td className="py-3 px-4">
                            <input type="checkbox" checked={checked} disabled={full && !checked} onChange={() => toggleCourse(course)} className="w-4 h-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700" />
                          </td>
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-700">{course.kode}</td>
                          <td className="py-3 px-4 font-medium text-slate-900">{course.nama}<span className="block text-xs font-normal text-slate-500">{course.prodi} · Smt {course.semester}</span></td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">{course.sks}</td>
                          <td className="py-3 px-4 text-xs font-mono text-slate-700">{course.kelas}</td>
                          <td className="py-3 px-4 text-xs text-slate-700"><span className="font-semibold">{course.hari}</span>, <span className="font-mono tabular-nums">{course.jamMulai}-{course.jamSelesai}</span><span className="block text-slate-500">{course.ruang}</span></td>
                          <td className="py-3 px-4 text-xs text-slate-700">{renderLecturerName(course.dosenId)}</td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums text-xs"><span className={full ? 'text-red-600 font-semibold' : 'text-slate-700'}>{course.terisi}/{course.kuota}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'jadwal' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">Jadwal Kuliah Mahasiswa</h1>
              <p className="mt-1 text-sm text-slate-600">
                Menampilkan jadwal dari mata kuliah yang terdaftar pada KRS semester{' '}
                {student.semesterAktif}.
              </p>
            </div>
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
              <button
                onClick={() => setScheduleView('grid')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  scheduleView === 'grid'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kalender Mingguan
              </button>
              <button
                onClick={() => setScheduleView('table')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  scheduleView === 'table'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tabel Jadwal
              </button>
            </div>
          </div>

          {enrolledCourses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <Calendar className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="mt-3 text-sm font-medium text-slate-700">
                Anda belum mengajukan KRS semester ini.
              </p>
              <button
                onClick={() => onSelectTab('krs')}
                className="mt-4 px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold"
              >
                Isi KRS Sekarang
              </button>
            </div>
          ) : scheduleView === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DAYS_ORDER.map((day) => {
                const dayCourses = enrolledCourses
                  .filter((c) => c.hari === day)
                  .sort((a, b) => a.jamMulai.localeCompare(b.jamMulai));
                return (
                  <div
                    key={day}
                    className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900">{day}</h3>
                      <span className="text-xs text-slate-500 font-mono tabular-nums">
                        {dayCourses.length} MK
                      </span>
                    </div>
                    {dayCourses.length === 0 ? (
                      <p className="py-6 text-xs text-slate-400 text-center">
                        Tidak ada jadwal perkuliahan
                      </p>
                    ) : (
                      <div className="mt-3 space-y-3">
                        {dayCourses.map((c) => (
                          <div
                            key={c.id}
                            className="p-3 rounded-lg border border-emerald-200/70 bg-emerald-50/40"
                          >
                            <div className="flex items-center justify-between text-xs text-emerald-700 font-mono font-semibold">
                              <span>
                                {c.jamMulai} - {c.jamSelesai}
                              </span>
                              <span>{c.kode}</span>
                            </div>
                            <p className="mt-1 text-sm font-semibold text-slate-900">{c.nama}</p>
                            <p className="mt-1 text-xs text-slate-600">
                              {c.ruang} · Kelas {c.kelas} · {c.sks} SKS
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                              {renderLecturerName(c.dosenId)}
                            </p>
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
                      <th className="py-3 px-4">Jam</th>
                      <th className="py-3 px-4">Kode</th>
                      <th className="py-3 px-4">Mata Kuliah</th>
                      <th className="py-3 px-4 text-right">SKS</th>
                      <th className="py-3 px-4">Ruang</th>
                      <th className="py-3 px-4">Dosen Pengampu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enrolledCourses.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-semibold text-slate-900">{c.hari}</td>
                        <td className="py-3 px-4 font-mono tabular-nums text-xs text-slate-700">
                          {c.jamMulai} - {c.jamSelesai}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-700">{c.kode}</td>
                        <td className="py-3 px-4 font-medium text-slate-900">{c.nama}</td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">{c.sks}</td>
                        <td className="py-3 px-4 text-xs text-slate-700">{c.ruang}</td>
                        <td className="py-3 px-4 text-xs text-slate-700">
                          {renderLecturerName(c.dosenId)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'transkrip' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Kartu Hasil Studi (KHS) & Transkrip Nilai
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Rekam nilai akademik per semester dan IPK kumulatif resmi STIT Darul
                Ilmi Tasikmalaya.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={semesterFilter}
                onChange={(e) => setSemesterFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700"
              >
                <option value="semua">Semua Semester (Transkrip)</option>
                {availableSemesters.map((smt) => (
                  <option key={smt} value={String(smt)}>
                    KHS Semester {smt}
                  </option>
                ))}
              </select>
              <button
                onClick={() => void exportTranscriptPdf(student, publishedGrades)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Unduh Transkrip PDF
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">
                {semesterFilter === 'semua' ? 'IPK Kumulatif' : `IPS Semester ${semesterFilter}`}
              </p>
              <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-emerald-700">
                {((Number(ipsOrIpkFiltered ?? 0) || 0).toFixed(2))}
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Total SKS Ditampilkan</p>
              <p className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900">
                {totalSksFiltered} SKS
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Predikat Akademik</p>
              <p className="mt-1 text-lg font-bold text-slate-900">
                <Award className="w-4 h-4 inline mr-1.5 text-emerald-700" />
                {getPredikatIpk(student.ipkKumulatif)}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Smt</th>
                    <th className="py-3 px-4">Kode</th>
                    <th className="py-3 px-4">Mata Kuliah</th>
                    <th className="py-3 px-4 text-right">SKS</th>
                    <th className="py-3 px-4 text-right">Tugas</th>
                    <th className="py-3 px-4 text-right">UTS</th>
                    <th className="py-3 px-4 text-right">UAS</th>
                    <th className="py-3 px-4 text-right">Nilai Akhir</th>
                    <th className="py-3 px-4 text-center">Huruf</th>
                    <th className="py-3 px-4 text-right">Mutu (KxN)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredGrades.map((g) => (
                    <tr key={g.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-mono tabular-nums text-xs">{g.semester}</td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-700">
                        {g.courseCode}
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900">{g.courseName}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">{g.sks}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-600">
                        {g.tugas}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-600">
                        {g.uts}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs text-slate-600">
                        {g.uas}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
                        {((Number(g.nilaiAkhir ?? 0) || 0).toFixed(1))}
                      </td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-emerald-700">
                        {g.nilaiHuruf}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">
                        {((Number(g.bobotMutu ?? 0) * Number(g.sks ?? 0)).toFixed(2))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pembayaran' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h1 className="text-xl font-bold text-slate-900">Pembayaran Kuliah (UKT)</h1>
            <p className="mt-1 text-sm text-slate-600">
              Kelola tagihan Uang Kuliah Tunggal, lakukan pembayaran Virtual Account / QRIS, dan
              unduh kuitansi resmi berkop surat STIT Darul Ilmi.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Tahun / Smt</th>
                    <th className="py-3 px-4">Komponen Tagihan</th>
                    <th className="py-3 px-4">Virtual Account</th>
                    <th className="py-3 px-4">Jatuh Tempo</th>
                    <th className="py-3 px-4 text-right">Nominal</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4 text-xs">
                        <span className="font-semibold text-slate-900">{p.tahunAkademik}</span>
                        <span className="block text-slate-500">Semester {p.semester}</span>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900">
                        {p.komponen}
                        {p.referensiBayar && (
                          <span className="block text-xs font-mono text-slate-500">
                            Ref: {p.referensiBayar}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-xs text-slate-700">
                        {p.virtualAccount}
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-xs text-slate-600">
                        {p.jatuhTempo}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                        {formatRupiah(p.nominal)}
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold">
                        {p.status === 'lunas' ? (
                          <span className="text-emerald-700">Lunas</span>
                        ) : (
                          <span className="text-amber-700">Belum Bayar</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {p.status === 'lunas' ? (
                          <button
                            onClick={() => void exportReceiptPdf(p)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 whitespace-nowrap"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            Kuitansi PDF
                          </button>
                        ) : (
                          <button
                            onClick={() => setPayingInvoice(p)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 whitespace-nowrap"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            Bayar Sekarang
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {payingInvoice && (
            <div
              className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
              role="presentation"
            >
              <form
                onSubmit={handleConfirmPayment}
                onClick={(e) => e.stopPropagation()}
                className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-6 space-y-4"
              >
                <h2 className="text-lg font-bold text-slate-900">Konfirmasi Pembayaran UKT</h2>
                <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs space-y-1">
                  <p className="text-emerald-900">{payingInvoice.komponen}</p>
                  <p className="text-lg font-bold font-mono tabular-nums text-emerald-950">
                    {formatRupiah(payingInvoice.nominal)}
                  </p>
                  <p className="font-mono text-emerald-800">
                    VA: {payingInvoice.virtualAccount}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Pilih Kanal Pembayaran
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="Virtual Account BSI">Virtual Account Bank Syariah Indonesia (BSI)</option>
                    <option value="Virtual Account BJB Syariah">Virtual Account BJB Syariah</option>
                    <option value="Virtual Account Mandiri">Virtual Account Mandiri</option>
                    <option value="Virtual Account BRI">Virtual Account BRI</option>
                    <option value="QRIS Kampus">QRIS Pembayaran Instan</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setPayingInvoice(null)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={payingBusy}
                    className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60"
                  >
                    {payingBusy ? 'Memproses...' : 'Bayar & Verifikasi Lunas'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {activeTab === 'tugas' && (
        <AssignmentPanel
          role="mahasiswa"
          courses={currentKrs?.status === 'disetujui' ? enrolledCourses : []}
          submissions={assignmentSubmissions}
          onRefresh={onRefresh}
        />
      )}

      {activeTab === 'perpustakaan' && (
        <OnlineLibraryPanel
          resources={libraryResources}
          prodiList={prodiList}
          courses={courses}
          canUpload={false}
          isAdmin={false}
          onRefresh={onRefresh}
        />
      )}

      {activeTab === 'profil' && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 max-w-5xl"
        >
          <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
            <MapPin className="w-5 h-5 text-emerald-700" />
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Biodata Lengkap Mahasiswa
              </h1>
              <p className="text-xs text-slate-500">
                Data identitas diri, domisili, identitas
                orang tua, dan asal sekolah SLTA/sederajat.
              </p>
            </div>
          </div>

          {profileMsg && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
              {profileMsg}
            </div>
          )}

          <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
            <div><h2 className="text-sm font-bold text-slate-900">Pengaturan Akun Login</h2><p className="text-xs text-slate-600">Ubah ID Pengguna dan password untuk masuk ke dashboard mahasiswa. Password lama tidak ditampilkan.</p></div>
            {credentialMsg && <p className="rounded-lg border border-emerald-200 bg-white p-2 text-xs text-emerald-800">{credentialMsg}</p>}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="text-xs font-medium text-slate-700">ID Pengguna / Username<input value={credentialUsername} onChange={e=>setCredentialUsername(e.target.value)} autoComplete="username" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" required /></label>
              <label className="text-xs font-medium text-slate-700">Password Saat Ini<input type="password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} autoComplete="current-password" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" required /></label>
              <label className="text-xs font-medium text-slate-700">Password Baru<input type="password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} autoComplete="new-password" minLength={8} placeholder="Minimal 8 karakter" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" required /></label>
              <label className="text-xs font-medium text-slate-700">Konfirmasi Password Baru<input type="password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} autoComplete="new-password" minLength={8} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" required /></label>
            </div>
            <button type="button" disabled={credentialBusy || !credentialUsername.trim() || !currentPassword || !newPassword || !confirmPassword} onClick={handleSaveCredentials} className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-50">{credentialBusy ? 'Menyimpan...' : 'Simpan Perubahan Akun'}</button>
          </section>

          <PhotoUploadField value={photoUrl} onChange={setPhotoUrl} name={student.nama} />

          {/* Bagian 1: Identitas Mahasiswa */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">NIM</label>
              <input
                type="text"
                disabled
                value={student.nim}
                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-mono text-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Nama Lengkap</label>
              <input
                type="text"
                disabled
                value={student.nama}
                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Program Studi</label>
              <input
                type="text"
                disabled
                value={student.prodi}
                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700"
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
                Nomor HP / WhatsApp
              </label>
              <input
                type="text"
                value={profileTelepon}
                onChange={(e) => setProfileTelepon(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Email Kampus</label>
              <input
                type="text"
                disabled
                value={student.email}
                className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700"
              />
            </div>
          </div>

          {/* Bagian 2: Alamat Domisili */}
          <CascadingAddressInput value={profileAlamat} onChange={setProfileAlamat} labelPrefix="Alamat Domisili" />

          {/* Bagian 3: Identitas Orang Tua */}
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <h2 className="text-sm font-bold text-slate-900">Identitas Orang Tua / Wali</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nama Ayah (Identitas Orang Tua)
                </label>
                <input
                  type="text"
                  value={namaAyah}
                  onChange={(e) => setNamaAyah(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Alamat Ayah</label>
                <input
                  type="text"
                  value={alamatAyah}
                  onChange={(e) => setAlamatAyah(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Pekerjaan Orang Tua
                </label>
                <input
                  type="text"
                  value={pekerjaanOrtu}
                  onChange={(e) => setPekerjaanOrtu(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nama Ibu</label>
                <input
                  type="text"
                  value={namaIbu}
                  onChange={(e) => setNamaIbu(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Alamat Ibu (Alamat 2)
                </label>
                <input
                  type="text"
                  value={alamatIbu}
                  onChange={(e) => setAlamatIbu(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>
          </div>

          {/* Bagian 4: Asal Sekolah SLTA */}
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <h2 className="text-sm font-bold text-slate-900">Asal Sekolah SLTA / Sederajat</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Asal Sekolah SLTA/Sederajat
                </label>
                <input
                  type="text"
                  value={asalSekolah}
                  onChange={(e) => setAsalSekolah(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Asal Jurusan
                </label>
                <input
                  type="text"
                  value={asalJurusan}
                  onChange={(e) => setAsalJurusan(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tahun Kelulusan
                </label>
                <input
                  type="text"
                  value={tahunKelulusan}
                  onChange={(e) => setTahunKelulusan(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Alamat Sekolah
                </label>
                <input
                  type="text"
                  value={alamatSekolah}
                  onChange={(e) => setAlamatSekolah(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingProfile}
              className="px-5 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60"
            >
              {savingProfile ? 'Menyimpan...' : 'Simpan Perubahan Biodata'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
