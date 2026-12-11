import {
  BarChart3,
  BellRing,
  CheckCircle2,
  Edit3,
  FileSpreadsheet,
  FileText,
  Plus,
  Search,
  Send,
  Shield,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import type {
  AcademicClass,
  AcademicSummaryReport,
  AuthUser,
  CampusNotification,
  CascadingAddress,
  Course,
  FrontpageArticle,
  GradeRecord,
  KrsRecord,
  Lecturer,
  LecturerEducation,
  LibraryResource,
  NotificationPriority,
  PmbApplication,
  Student,
  StudyProgram,
  TuitionPayment,
  UserRole,
} from '../types/siakad';
import { formatRupiah } from '../utils/academicLogic';
import { apiFetch } from '../utils/apiClient';
import { exportAcademicReportExcel, exportAcademicReportPdf } from '../utils/exportReports';
import {
  MasterAcademicYearsPanel,
  MasterClassesPanel,
  MasterCoursesPanel,
  MasterKhsPanel,
  MasterKrsPanel,
  MasterProdiPanel,
  MasterSchedulesPanel,
} from './AdminAcademicMasterPanels';
import { CascadingAddressInput } from './CascadingAddressInput';
import { OnlineLibraryPanel } from './OnlineLibraryPanel';
import { PhotoUploadField, processArticleCoverFile } from './PhotoUploadField';
import { PmbViewerPanel } from './PmbViewerPanel';
import { RichTextEditor } from './RichTextEditor';
import { SystemPayloadManager } from './SystemPayloadManager';
import { AdminReportTemplatePanel } from './AdminReportTemplatePanel';
import { ReportCenterPanel } from './ReportCenterPanel';

export type AdminTab =
  | 'rekapitulasi'
  | 'laporan'
  | 'pmb'
  | 'perpustakaan'
  | 'artikel'
  | 'notifikasi'
  | 'pengguna'
  | 'master_data'
  | 'sistem';

interface AdminWorkspaceProps {
  activeTab: AdminTab;
  userName: string;
  report: AcademicSummaryReport | null;
  articles: FrontpageArticle[];
  notifications: CampusNotification[];
  users: AuthUser[];
  students: Student[];
  lecturers: Lecturer[];
  prodiList: StudyProgram[];
  classes: AcademicClass[];
  courses: Course[];
  krsList: KrsRecord[];
  grades: GradeRecord[];
  payments: TuitionPayment[];
  pmbApplications: PmbApplication[];
  libraryResources: LibraryResource[];
  onViewStudent: (student: Student) => void;
  onViewLecturer: (lecturer: Lecturer) => void;
  onRefresh: () => Promise<void>;
}

const COVER_PRESETS = [
  {
    label: 'Gedung Utama Kampus',
    url: '/src/assets/images/campus_hero_architecture_1796863476594.jpg',
  },
  {
    label: 'Laboratorium Riset & Pembelajaran',
    url: '/src/assets/images/article_research_lab_1796863477552.jpg',
  },
  {
    label: 'Perpustakaan Pusat Digital',
    url: '/src/assets/images/article_digital_library_1796863477284.jpg',
  },
  {
    label: 'Simposium & Wisuda Kampus',
    url: '/src/assets/images/article_graduation_ceremony_1796863477662.jpg',
  },
];

const PRODI_OPTIONS = ['Manajemen Pendidikan Islam (MPI)'];

const DEFAULT_ADDRESS: CascadingAddress = {
  alamatJalan: '',
  rtRw: '001/001',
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

export const AdminWorkspace: React.FC<AdminWorkspaceProps> = ({
  activeTab,
  userName,
  report,
  articles,
  notifications,
  users,
  students,
  lecturers,
  prodiList,
  classes,
  courses,
  krsList,
  grades,
  payments,
  pmbApplications,
  libraryResources,
  onViewStudent,
  onViewLecturer,
  onRefresh,
}) => {
  // API data may come from an older/partially migrated database. Keep the admin
  // dashboard render-safe when the academic report has no overview object.
  const safeOverview = report?.overview ?? {
    totalMahasiswa: 0,
    totalDosen: 0,
    totalMataKuliah: 0,
    rataRataIpk: 0,
    krsDiajukan: 0,
    krsDisetujui: 0,
    krsMenunggu: 0,
    krsDitolak: 0,
    uktTerbayarNominal: 0,
    uktTotalNominal: 0,
  };

  const safeProdiBreakdown = Array.isArray(report?.prodiBreakdown) ? report.prodiBreakdown : [];

  const prodiOptions = useMemo(
    () => PRODI_OPTIONS,
    [prodiList]
  );
  const [reportSearch, setReportSearch] = useState('');
  const [prodiFilter, setProdiFilter] = useState('Semua');
  const [exportingExcel, setExportingExcel] = useState(false);
  const [prodiAudit, setProdiAudit] = useState<{
    programAktif: string;
    totalMahasiswa: number;
    mahasiswaMPI: number;
    mahasiswaProdiLain: number;
    ringkasan: { prodi: string; jumlah: number }[];
    mahasiswaPerluPerbaikan: { id: string; nim: string; nama: string; prodi: string }[];
    daftarProdi: { id: string; nama: string; jumlahMahasiswa: number; aktif: boolean }[];
  } | null>(null);
  const [loadingProdiAudit, setLoadingProdiAudit] = useState(false);
  const [prodiAuditError, setProdiAuditError] = useState('');
  const [prodiAuditLoadedAt, setProdiAuditLoadedAt] = useState('');

  // Article CMS state
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [articleFormOpen, setArticleFormOpen] = useState(false);
  const [artJudul, setArtJudul] = useState('');
  const [artKategori, setArtKategori] =
    useState<FrontpageArticle['kategori']>('Akademik');
  const [artRingkasan, setArtRingkasan] = useState('');
  const [artCover, setArtCover] = useState(COVER_PRESETS[0].url);
  const [artCoverError, setArtCoverError] = useState('');
  const [artCoverProcessing, setArtCoverProcessing] = useState(false);
  const [artStatus, setArtStatus] = useState<FrontpageArticle['status']>('published');
  const [artFeatured, setArtFeatured] = useState(false);
  const [artHtml, setArtHtml] = useState('<p>Tulis isi berita kampus di sini...</p>');
  const [savingArticle, setSavingArticle] = useState(false);
  const [cmsFeedback, setCmsFeedback] = useState('');

  // Real-time Notification Broadcast state
  const [notifJudul, setNotifJudul] = useState('');
  const [notifPesan, setNotifPesan] = useState('');
  const [notifPrioritas, setNotifPrioritas] = useState<NotificationPriority>('penting');
  const [notifTarget, setNotifTarget] = useState<'semua' | UserRole>('semua');
  const [sendingNotif, setSendingNotif] = useState(false);
  const [notifMsg, setNotifMsg] = useState('');

  // RBAC User Management state
  const [userFormOpen, setUserFormOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [usrName, setUsrName] = useState('');
  const [usrEmail, setUsrEmail] = useState('');
  const [usrRole, setUsrRole] = useState<UserRole>('mahasiswa');
  const [usrPassword, setUsrPassword] = useState('');
  const [usrActive, setUsrActive] = useState(true);
  const [usrLinkedId, setUsrLinkedId] = useState('');
  const [usrFeedback, setUsrFeedback] = useState('');
  const adminAccountCount = users.filter((account) => account.role === 'admin').length;

  // Master Data sub-tab
  const [masterSubTab, setMasterSubTab] = useState<
    | 'mahasiswa'
    | 'dosen'
    | 'tahunakademik'
    | 'prodi'
    | 'kelas'
    | 'matakuliah'
    | 'jadwal'
    | 'krs'
    | 'khs'
    | 'pembayaran'
  >('mahasiswa');

  // Student form modal (all 21 fields)
  const [stuModalOpen, setStuModalOpen] = useState(false);
  const [editingStuId, setEditingStuId] = useState<string | null>(null);
  const [stuNim, setStuNim] = useState('');
  const [stuUsername, setStuUsername] = useState('');
  const [stuPassword, setStuPassword] = useState('');
  const [stuHasAccount, setStuHasAccount] = useState(false);
  const [stuNoKK, setStuNoKK] = useState('');
  const [stuNIK, setStuNIK] = useState('');
  const [stuTahunMasuk, setStuTahunMasuk] = useState('2026');
  const [stuNama, setStuNama] = useState('');
  const [stuJenisKelamin, setStuJenisKelamin] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [stuTempatLahir, setStuTempatLahir] = useState('Tasikmalaya');
  const [stuTanggalLahir, setStuTanggalLahir] = useState('2005-01-01');
  const [stuAgama, setStuAgama] = useState('Islam');
  const [stuEmail, setStuEmail] = useState('');
  const [stuTelepon, setStuTelepon] = useState('');
  const [stuProdi, setStuProdi] = useState(PRODI_OPTIONS[0]);
  const [stuSemester, setStuSemester] = useState(1);
  const [stuStatusAkademik, setStuStatusAkademik] = useState<Student['statusAkademik']>('Aktif');
  const [stuIps, setStuIps] = useState(3.25);
  const [stuDosenPaId, setStuDosenPaId] = useState(lecturers[0]?.id || 'lec-1');
  const [stuAlamat, setStuAlamat] = useState<CascadingAddress>(DEFAULT_ADDRESS);
  const [stuNamaAyah, setStuNamaAyah] = useState('');
  const [stuAlamatAyah, setStuAlamatAyah] = useState('');
  const [stuPekerjaanOrtu, setStuPekerjaanOrtu] = useState('');
  const [stuNamaIbu, setStuNamaIbu] = useState('');
  const [stuAlamatIbu, setStuAlamatIbu] = useState('');
  const [stuAsalSekolah, setStuAsalSekolah] = useState('');
  const [stuAlamatSekolah, setStuAlamatSekolah] = useState('');
  const [stuAsalJurusan, setStuAsalJurusan] = useState('Keagamaan');
  const [stuTahunKelulusan, setStuTahunKelulusan] = useState('2025');
  const [stuPhotoUrl, setStuPhotoUrl] = useState('');

  // Lecturer form modal (personal + bottom-up address + SMA-S3 education)
  const [lecModalOpen, setLecModalOpen] = useState(false);
  const [editingLecId, setEditingLecId] = useState<string | null>(null);
  const [lecNidn, setLecNidn] = useState('');
  const [lecUsername, setLecUsername] = useState('');
  const [lecPassword, setLecPassword] = useState('');
  const [lecHasAccount, setLecHasAccount] = useState(false);
  const [lecNoKK, setLecNoKK] = useState('');
  const [lecNIK, setLecNIK] = useState('');
  const [lecNama, setLecNama] = useState('');
  const [lecGelar, setLecGelar] = useState('M.Ag.');
  const [lecJenisKelamin, setLecJenisKelamin] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [lecTempatLahir, setLecTempatLahir] = useState('Tasikmalaya');
  const [lecTanggalLahir, setLecTanggalLahir] = useState('1985-01-01');
  const [lecAgama, setLecAgama] = useState('Islam');
  const [lecEmail, setLecEmail] = useState('');
  const [lecTelepon, setLecTelepon] = useState('');
  const [lecProdi, setLecProdi] = useState(PRODI_OPTIONS[0]);
  const [lecJabatan, setLecJabatan] = useState('Dosen Tetap');
  const [lecIsDosenPA, setLecIsDosenPA] = useState(false);
  const [lecAlamat, setLecAlamat] = useState<CascadingAddress>(DEFAULT_ADDRESS);
  const [lecPendidikan, setLecPendidikan] = useState<LecturerEducation>(EMPTY_EDUCATION);
  const [lecPhotoUrl, setLecPhotoUrl] = useState('');

  // New Invoice form
  const [invStuId, setInvStuId] = useState(students[0]?.id || '');
  const [invKomponen, setInvKomponen] = useState('UKT Semester Genap 2026/2027');
  const [invNominal, setInvNominal] = useState(2950000);
  const [masterFeedback, setMasterFeedback] = useState('');

  const filteredReportDetails = useMemo(() => {
    // API reports may be partially populated on a fresh installation.
    // Keep the admin workspace renderable even when studentDetails is absent.
    const details = Array.isArray(report?.studentDetails) ? report.studentDetails : [];
    const q = String(reportSearch ?? '').trim().toLowerCase();

    return details.filter((student) => {
      if (!student || typeof student !== 'object') return false;
      const nim = String(student.nim ?? '').toLowerCase();
      const nama = String(student.nama ?? '').toLowerCase();
      const prodi = String(student.prodi ?? '');
      // Nama resmi di master prodi dan data mahasiswa dapat berbeda hanya karena akronim "(MPI)".
      const normalizeProdiName = (value: string) =>
        value.replace(/\\s*\\(MPI\\)\\s*$/i, '').replace(/\\s+/g, ' ').trim().toLocaleLowerCase('id-ID');
      const pOk = prodiFilter === 'Semua' || normalizeProdiName(prodi) === normalizeProdiName(prodiFilter);
      const qOk = !q || nim.includes(q) || nama.toLowerCase().includes(q) || prodi.toLowerCase().includes(q);
      return pOk && qOk;
    });
  }, [report, reportSearch, prodiFilter]);

  const handleLoadProdiAudit = async () => {
    setLoadingProdiAudit(true);
    setProdiAuditError('');
    try {
      const result = await apiFetch<{
        programAktif: string;
        totalMahasiswa: number;
        mahasiswaMPI: number;
        mahasiswaProdiLain: number;
        ringkasan: { prodi: string; jumlah: number }[];
        mahasiswaPerluPerbaikan: { id: string; nim: string; nama: string; prodi: string }[];
        daftarProdi: { id: string; nama: string; jumlahMahasiswa: number; aktif: boolean }[];
      }>('/api/reports/prodi-audit');
      setProdiAudit({
        ...result,
        ringkasan: Array.isArray(result.ringkasan) ? result.ringkasan : [],
        mahasiswaPerluPerbaikan: Array.isArray(result.mahasiswaPerluPerbaikan) ? result.mahasiswaPerluPerbaikan : [],
        daftarProdi: Array.isArray(result.daftarProdi) ? result.daftarProdi : [],
      });
      setProdiAuditLoadedAt(new Date().toLocaleString('id-ID'));
    } catch (err) {
      setProdiAuditError(err instanceof Error ? err.message : 'Gagal mengambil data audit program studi.');
    } finally {
      setLoadingProdiAudit(false);
    }
  };

  const handleAuditStudentAction = async (student: { id: string; nim: string; nama: string }, action: 'normalize' | 'delete') => {
    const prompt = action === 'delete'
      ? `Hapus mahasiswa ${student.nama} (NIM ${student.nim})? Akun login terkait juga dihapus. Riwayat KRS, nilai, dan pembayaran tetap disimpan.`
      : `Ubah program studi ${student.nama} (NIM ${student.nim}) menjadi Manajemen Pendidikan Islam (MPI)?`;
    if (!window.confirm(prompt)) return;
    setProdiAuditError('');
    try {
      await apiFetch('/api/reports/prodi-audit/action', { method: 'POST', body: JSON.stringify({ action: action === 'normalize' ? 'normalize_student' : 'delete_student', studentId: student.id }) });
      await handleLoadProdiAudit();
      await onRefresh();
    } catch (err) { setProdiAuditError(err instanceof Error ? err.message : 'Tindakan audit mahasiswa gagal.'); }
  };

  const handleDeleteAuditProdi = async (prodi: { id: string; nama: string; jumlahMahasiswa: number; aktif: boolean }) => {
    if (prodi.aktif) { setProdiAuditError('Program studi aktif MPI tidak dapat dihapus.'); return; }
    if (!window.confirm(`Hapus data program studi "${prodi.nama}" dari tabel master? Data mahasiswa dan riwayat akademik tidak ikut dihapus.`)) return;
    setProdiAuditError('');
    try {
      await apiFetch('/api/reports/prodi-audit/action', { method: 'POST', body: JSON.stringify({ action: 'delete_prodi', prodiId: prodi.id }) });
      await handleLoadProdiAudit();
      await onRefresh();
    } catch (err) { setProdiAuditError(err instanceof Error ? err.message : 'Gagal menghapus data program studi.'); }
  };

  const handleExportExcel = async () => {
    if (!report) return;
    setExportingExcel(true);
    try {
      await exportAcademicReportExcel(report);
    } finally {
      setExportingExcel(false);
    }
  };

  const openNewArticle = () => {
    setEditingArticleId(null);
    setArtJudul('');
    setArtKategori('Akademik');
    setArtRingkasan('');
    setArtCover(COVER_PRESETS[0].url);
    setArtCoverError('');
    setArtStatus('published');
    setArtFeatured(false);
    setArtHtml('<p>Tulis artikel berita atau pengumuman kampus dengan format kaya di sini...</p>');
    setArticleFormOpen(true);
    setCmsFeedback('');
  };

  const openEditArticle = (a: FrontpageArticle) => {
    setEditingArticleId(a.id);
    setArtJudul(a.judul);
    setArtKategori(a.kategori);
    setArtRingkasan(a.ringkasan);
    setArtCover(a.coverImage);
    setArtCoverError('');
    setArtStatus(a.status);
    setArtFeatured(a.featured);
    setArtHtml(a.kontenHtml);
    setArticleFormOpen(true);
    setCmsFeedback('');
  };

  const handleArticleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setArtCoverError('');
    setArtCoverProcessing(true);
    try {
      const optimizedCover = await processArticleCoverFile(file);
      setArtCover(optimizedCover);
    } catch (err) {
      setArtCoverError(err instanceof Error ? err.message : 'Gagal memproses foto sampul.');
    } finally {
      setArtCoverProcessing(false);
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingArticle(true);
    setCmsFeedback('');
    try {
      const payload = {
        judul: artJudul,
        kategori: artKategori,
        ringkasan: artRingkasan,
        coverImage: artCover,
        status: artStatus,
        featured: artFeatured,
        kontenHtml: artHtml,
      };
      if (editingArticleId) {
        await apiFetch(`/api/articles/${editingArticleId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        setCmsFeedback('Artikel frontpage berhasil diperbarui dan disinkronkan.');
      } else {
        await apiFetch('/api/articles', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        setCmsFeedback('Artikel frontpage baru berhasil diterbitkan.');
      }
      setArticleFormOpen(false);
      await onRefresh();
    } catch (err) {
      setCmsFeedback(err instanceof Error ? err.message : 'Gagal menyimpan artikel.');
    } finally {
      setSavingArticle(false);
    }
  };

  const handleDeleteArticle = async (id: string) => {
    await apiFetch(`/api/articles/${id}`, { method: 'DELETE' });
    await onRefresh();
  };

  const handleSendNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingNotif(true);
    setNotifMsg('');
    try {
      await apiFetch('/api/notifications', {
        method: 'POST',
        body: JSON.stringify({
          judul: notifJudul,
          pesan: notifPesan,
          prioritas: notifPrioritas,
          targetRole: notifTarget,
        }),
      });
      setNotifJudul('');
      setNotifPesan('');
      await onRefresh();
      setNotifMsg(
        'Pengumuman penting berhasil disiarkan secara real-time ke seluruh pengguna terhubung.'
      );
    } catch (err) {
      setNotifMsg(err instanceof Error ? err.message : 'Gagal mengirim pengumuman.');
    } finally {
      setSendingNotif(false);
    }
  };

  const openNewUser = () => {
    setEditingUserId(null);
    setUsrName('');
    setUsrEmail('');
    setUsrRole('mahasiswa');
    setUsrPassword('');
    setUsrActive(true);
    setUsrLinkedId('');
    setUserFormOpen(true);
    setUsrFeedback('');
  };

  const openEditUser = (u: AuthUser) => {
    if (!window.confirm(`Edit akun ${u.name} (${u.email})? Form perubahan akun akan dibuka.`)) return;
    setEditingUserId(u.id);
    setUsrName(u.name);
    setUsrEmail(u.email);
    setUsrRole(u.role);
    setUsrPassword('');
    setUsrActive(u.active);
    setUsrLinkedId(u.linkedProfileId || '');
    setUserFormOpen(true);
    setUsrFeedback('');
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setUsrFeedback('');
    try {
      if (editingUserId) {
        const selectedUser = users.find((account) => account.id === editingUserId);
        if (selectedUser && selectedUser.role !== 'admin' && selectedUser.active !== usrActive) {
          const action = usrActive ? 'mengaktifkan' : 'menonaktifkan';
          if (!window.confirm(`Konfirmasi: ${action} akun ${selectedUser.name}?`)) return;
        }
        await apiFetch(`/api/users/${editingUserId}`, {
          method: 'PUT',
          body: JSON.stringify({
            name: usrName,
            role: usrRole,
            linkedProfileId: usrLinkedId || '',
            ...(selectedUser?.role !== 'admin' ? { active: usrActive } : {}),
            ...(selectedUser?.role === 'admin' && usrPassword.trim() ? { password: usrPassword } : {}),
          }),
        });
        setUsrPassword('');
        setUsrFeedback(selectedUser?.role === 'admin' && usrPassword.trim() ? 'Data akun Admin dan kata sandi berhasil diperbarui.' : 'Data dan hak akses pengguna berhasil diperbarui.');
      } else {
        await apiFetch('/api/users', {
          method: 'POST',
          body: JSON.stringify({
            name: usrName,
            email: usrEmail,
            role: usrRole,
            password: usrPassword,
            linkedProfileId: usrLinkedId || undefined,
          }),
        });
        setUsrFeedback('Akun pengguna baru berhasil dibuat.');
      }
      setUserFormOpen(false);
      await onRefresh();
    } catch (err) {
      setUsrFeedback(err instanceof Error ? err.message : 'Gagal menyimpan pengguna.');
    }
  };


  const handleDeleteUser = async (id: string) => {
    const target = users.find((account) => account.id === id);
    if (!target) return;
    if (target.role === 'admin' && adminAccountCount <= 1) {
      setUsrFeedback('Akun Admin terakhir tidak dapat dihapus. Buat akun Admin lain terlebih dahulu.');
      return;
    }
    if (!window.confirm(`HAPUS akun ${target.name} (${target.email}) secara permanen? Tindakan ini tidak dapat dibatalkan.`)) return;
    setUsrFeedback('');
    try {
      await apiFetch(`/api/users/${id}`, { method: 'DELETE' });
      await onRefresh();
    } catch (err) {
      setUsrFeedback(err instanceof Error ? err.message : 'Gagal menghapus pengguna.');
    }
  };

  const openStudentModal = (st?: Student) => {
    if (st) {
      setEditingStuId(st.id);
      setStuNim(st.nim);
      const linkedStudentUser = users.find((account) => account.id === st.userId || account.linkedProfileId === st.id);
      setStuHasAccount(Boolean(linkedStudentUser));
      setStuUsername(linkedStudentUser?.username || st.nim);
      setStuPassword('');
      setStuNoKK(st.noKK || '');
      setStuNIK(st.nik || '');
      setStuTahunMasuk(String(st.tahunMasuk ?? st.angkatan ?? '2026'));
      setStuNama(st.nama);
      setStuJenisKelamin(st.jenisKelamin || 'Laki-laki');
      setStuTempatLahir(st.tempatLahir || 'Tasikmalaya');
      setStuTanggalLahir(st.tanggalLahir || '2005-01-01');
      setStuAgama(st.agama || 'Islam');
      setStuEmail(st.email);
      setStuTelepon(st.telepon);
      setStuProdi('Manajemen Pendidikan Islam (MPI)');
      setStuSemester(st.semesterAktif);
      setStuStatusAkademik(st.statusAkademik || 'Aktif');
      setStuIps(st.ipsSebelumnya);
      setStuDosenPaId(st.dosenPaId);
      setStuAlamat(st.alamat);
      setStuNamaAyah(st.namaAyah || '');
      setStuAlamatAyah(st.alamatAyah || '');
      setStuPekerjaanOrtu(st.pekerjaanOrtu || '');
      setStuNamaIbu(st.namaIbu || '');
      setStuAlamatIbu(st.alamatIbu || '');
      setStuAsalSekolah(st.asalSekolah || '');
      setStuAlamatSekolah(st.alamatSekolah || '');
      setStuAsalJurusan(st.asalJurusan || '');
      setStuTahunKelulusan(st.tahunKelulusan || '');
      setStuPhotoUrl(st.photoUrl || '');
    } else {
      setEditingStuId(null);
      setStuNim('');
      setStuUsername('');
      setStuPassword('');
      setStuHasAccount(false);
      setStuNoKK('');
      setStuNIK('');
      setStuTahunMasuk('2026');
      setStuNama('');
      setStuJenisKelamin('Laki-laki');
      setStuTempatLahir('Tasikmalaya');
      setStuTanggalLahir('2006-01-01');
      setStuAgama('Islam');
      setStuEmail('');
      setStuTelepon('');
      setStuProdi(PRODI_OPTIONS[0]);
      setStuSemester(1);
      setStuStatusAkademik('Aktif');
      setStuIps(0);
      setStuDosenPaId(lecturers[0]?.id || 'lec-1');
      setStuAlamat(DEFAULT_ADDRESS);
      setStuNamaAyah('');
      setStuAlamatAyah('');
      setStuPekerjaanOrtu('');
      setStuNamaIbu('');
      setStuAlamatIbu('');
      setStuAsalSekolah('');
      setStuAlamatSekolah('');
      setStuAsalJurusan('Keagamaan');
      setStuTahunKelulusan('2026');
      setStuPhotoUrl('');
    }
    setStuModalOpen(true);
  };

  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setMasterFeedback('');
    const payload = {
      nim: stuNim,
      username: stuUsername.trim(),
      password: stuPassword || undefined,
      noKK: stuNoKK,
      nik: stuNIK,
      tahunMasuk: Number(stuTahunMasuk),
      angkatan: Number(stuTahunMasuk),
      nama: stuNama,
      jenisKelamin: stuJenisKelamin,
      tempatLahir: stuTempatLahir,
      tanggalLahir: stuTanggalLahir,
      agama: stuAgama,
      email: stuEmail,
      telepon: stuTelepon,
      prodi: stuProdi,
      semesterAktif: Number(stuSemester),
      statusAkademik: stuStatusAkademik,
      ipsSebelumnya: Number(stuIps),
      dosenPaId: stuDosenPaId,
      photoUrl: stuPhotoUrl,
      alamat: stuAlamat,
      namaAyah: stuNamaAyah,
      alamatAyah: stuAlamatAyah,
      pekerjaanOrtu: stuPekerjaanOrtu,
      namaIbu: stuNamaIbu,
      alamatIbu: stuAlamatIbu,
      asalSekolah: stuAsalSekolah,
      alamatSekolah: stuAlamatSekolah,
      asalJurusan: stuAsalJurusan,
      tahunKelulusan: stuTahunKelulusan,
    };
    if (editingStuId) {
      await apiFetch(`/api/students/${editingStuId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      setMasterFeedback('Biodata mahasiswa dan akun login berhasil diperbarui.');
    } else {
      await apiFetch('/api/students', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setMasterFeedback('Mahasiswa baru beserta akun login berhasil ditambahkan.');
    }
    setStuModalOpen(false);
    await onRefresh();
  };

  const openLecturerModal = (l?: Lecturer) => {
    if (l) {
      setEditingLecId(l.id);
      setLecNidn(l.nidn);
      const linkedLecturerUser = users.find((account) => account.id === l.userId || account.linkedProfileId === l.id);
      setLecHasAccount(Boolean(linkedLecturerUser));
      setLecUsername(linkedLecturerUser?.username || l.nidn);
      setLecPassword('');
      setLecNoKK(l.noKK || '');
      setLecNIK(l.nik || '');
      setLecNama(l.nama);
      setLecGelar(l.gelar);
      setLecJenisKelamin(l.jenisKelamin || 'Laki-laki');
      setLecTempatLahir(l.tempatLahir || 'Tasikmalaya');
      setLecTanggalLahir(l.tanggalLahir || '1985-01-01');
      setLecAgama(l.agama || 'Islam');
      setLecEmail(l.email);
      setLecTelepon(l.telepon);
      setLecProdi('Manajemen Pendidikan Islam (MPI)');
      setLecJabatan(l.jabatanFungsional);
      setLecIsDosenPA(l.isDosenPA === true);
      setLecAlamat(l.alamat);
      setLecPendidikan(l.riwayatPendidikan || EMPTY_EDUCATION);
      setLecPhotoUrl(l.photoUrl || '');
    } else {
      setEditingLecId(null);
      setLecNidn('');
      setLecUsername('');
      setLecPassword('');
      setLecHasAccount(false);
      setLecNoKK('');
      setLecNIK('');
      setLecNama('');
      setLecGelar('M.Ag.');
      setLecJenisKelamin('Laki-laki');
      setLecTempatLahir('Tasikmalaya');
      setLecTanggalLahir('1985-01-01');
      setLecAgama('Islam');
      setLecEmail('');
      setLecTelepon('');
      setLecProdi(PRODI_OPTIONS[0]);
      setLecJabatan('Dosen Tetap');
      setLecIsDosenPA(false);
      setLecAlamat(DEFAULT_ADDRESS);
      setLecPendidikan(EMPTY_EDUCATION);
      setLecPhotoUrl('');
    }
    setLecModalOpen(true);
  };

  const handleSaveLecturer = async (e: React.FormEvent) => {
    e.preventDefault();
    setMasterFeedback('');
    const payload = {
      nidn: lecNidn,
      username: lecUsername.trim(),
      password: lecPassword || undefined,
      noKK: lecNoKK,
      nik: lecNIK,
      nama: lecNama,
      gelar: lecGelar,
      jenisKelamin: lecJenisKelamin,
      tempatLahir: lecTempatLahir,
      tanggalLahir: lecTanggalLahir,
      agama: lecAgama,
      email: lecEmail,
      telepon: lecTelepon,
      prodi: lecProdi,
      jabatanFungsional: lecJabatan,
      isDosenPA: lecIsDosenPA,
      photoUrl: lecPhotoUrl,
      alamat: lecAlamat,
      riwayatPendidikan: lecPendidikan,
    };
    if (editingLecId) {
      await apiFetch(`/api/lecturers/${editingLecId}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      setMasterFeedback('Data dosen dan akun login, alamat berjenjang, serta riwayat pendidikan SMA–S3 berhasil diperbarui.');
    } else {
      await apiFetch('/api/lecturers', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      setMasterFeedback('Dosen baru beserta akun login dan riwayat pendidikan SMA–S3 berhasil ditambahkan.');
    }
    setLecModalOpen(false);
    await onRefresh();
  };

  const handleGenerateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiFetch('/api/payments/generate', {
      method: 'POST',
      body: JSON.stringify({
        studentId: invStuId,
        komponen: invKomponen,
        nominal: invNominal,
      }),
    });
    setMasterFeedback('Tagihan UKT baru diterbitkan dan notifikasi dikirim ke mahasiswa.');
    await onRefresh();
  };

  const handleVerifyPayment = async (id: string) => {
    await apiFetch(`/api/payments/${id}/verify`, { method: 'POST' });
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      {activeTab === 'laporan' && <ReportCenterPanel role="admin" />}

      {activeTab === 'rekapitulasi' && !report && (
        <section className="rounded-xl border border-amber-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-700">
            <BarChart3 className="h-6 w-6" />
          </div>
          <h1 className="mt-3 text-lg font-bold text-slate-900">Rekapitulasi belum dapat dimuat</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
            Dashboard utama tetap dapat digunakan. Data KRS dan data akademik yang tersimpan tidak dihapus.
            Muat ulang rekapitulasi untuk mencoba mengambil ringkasan laporan kembali.
          </p>
          <button
            type="button"
            onClick={() => void onRefresh()}
            className="mt-5 inline-flex items-center rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Muat Ulang Data
          </button>
        </section>
      )}

      {activeTab === 'rekapitulasi' && report && (
        <>
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-emerald-700">
                Assalamualaikum {userName} · Tahun Akademik {report.tahunAkademikAktif}
              </p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">
                Laporan Rekapitulasi Akademik Kampus
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Ringkasan capaian IPK, status KRS, kelunasan UKT, dan ekspor PDF (dengan Kop Surat
                resmi berlogo kampus) serta Excel (.xlsx).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void exportAcademicReportPdf(report)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-900 text-white text-sm font-semibold hover:bg-emerald-950 transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                Ekspor PDF (Kop Surat)
              </button>
              <button
                type="button"
                disabled={exportingExcel}
                onClick={handleExportExcel}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60 whitespace-nowrap"
              >
                <FileSpreadsheet className="w-4 h-4" />
                {exportingExcel ? 'Menyiapkan...' : 'Ekspor Excel (.xlsx)'}
              </button>
            </div>
          </div>

          <section className="bg-white border border-emerald-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-700" />
                  <h2 className="text-base font-bold text-slate-900">Audit Program Studi</h2>
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  Periksa kesesuaian program studi mahasiswa dengan program aktif kampus. Data dibaca langsung dari database menggunakan sesi administrator.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleLoadProdiAudit()}
                disabled={loadingProdiAudit}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                {loadingProdiAudit ? 'Memeriksa...' : prodiAudit ? 'Periksa Ulang' : 'Jalankan Audit'}
              </button>
            </div>
            {prodiAuditError && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {prodiAuditError}
                {prodiAuditError.toLowerCase().includes('sesi') && ' Silakan keluar lalu masuk kembali sebagai administrator, kemudian jalankan audit lagi.'}
              </div>
            )}
            {prodiAudit && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                    <p className="text-xs text-slate-500">Total Mahasiswa</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">{prodiAudit.totalMahasiswa}</p>
                  </div>
                  <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
                    <p className="text-xs text-emerald-700">Mahasiswa MPI</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-emerald-800">{prodiAudit.mahasiswaMPI}</p>
                  </div>
                  <div className="rounded-lg bg-amber-50 border border-amber-200 p-4">
                    <p className="text-xs text-amber-700">Perlu Pemeriksaan</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-amber-800">{prodiAudit.mahasiswaProdiLain}</p>
                  </div>
                </div>
                <div className="text-sm text-slate-600">
                  Program aktif: <strong className="text-slate-900">{prodiAudit.programAktif}</strong>
                  <span className="mx-2">·</span>
                  Diperiksa: {prodiAuditLoadedAt}
                </div>
                {prodiAudit.ringkasan.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 text-xs text-slate-600">
                        <tr><th className="px-3 py-2">Nama Prodi Tersimpan</th><th className="px-3 py-2 text-right">Jumlah</th></tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {prodiAudit.ringkasan.map((item, index) => (
                          <tr key={`${item.prodi}-${index}`}>
                            <td className="px-3 py-2 text-slate-800">{item.prodi}</td>
                            <td className="px-3 py-2 text-right font-mono tabular-nums">{item.jumlah}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">Data Prodi pada Tabel Master</h3>
                  {prodiAudit.daftarProdi.length ? (
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-xs text-slate-600"><tr><th className="px-3 py-2">Nama Prodi</th><th className="px-3 py-2 text-right">Mahasiswa</th><th className="px-3 py-2 text-right">Tindakan</th></tr></thead>
                        <tbody className="divide-y divide-slate-100">
                          {prodiAudit.daftarProdi.map((item) => (
                            <tr key={item.id}>
                              <td className="px-3 py-2 font-medium text-slate-800">{item.nama}{item.aktif && <span className="ml-2 text-xs text-emerald-700">(Aktif)</span>}</td>
                              <td className="px-3 py-2 text-right tabular-nums">{item.jumlahMahasiswa}</td>
                              <td className="px-3 py-2 text-right"><button type="button" onClick={() => void handleDeleteAuditProdi(item)} disabled={item.aktif} title={item.aktif ? 'Prodi aktif tidak dapat dihapus' : 'Hapus data prodi'} className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"><Trash2 className="h-3.5 w-3.5" /> Hapus</button></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : <p className="text-sm text-slate-500">Tidak ada data prodi pada tabel master.</p>}
                </div>
                {prodiAudit.mahasiswaPerluPerbaikan.length > 0 ? (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">Daftar Mahasiswa dengan Prodi Tidak Sesuai</h3>
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-xs text-slate-600">
                          <tr><th className="px-3 py-2">NIM</th><th className="px-3 py-2">Nama</th><th className="px-3 py-2">Prodi Tersimpan</th><th className="px-3 py-2 text-right">Tindakan</th></tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {prodiAudit.mahasiswaPerluPerbaikan.map((item, index) => (
                            <tr key={item.id || `${item.nim}-${index}`}>
                              <td className="px-3 py-2 font-mono text-xs">{item.nim || '-'}</td>
                              <td className="px-3 py-2 font-medium text-slate-800">{item.nama || '-'}</td>
                              <td className="px-3 py-2 text-amber-700">{item.prodi || '(Kosong)'}</td>
                              <td className="px-3 py-2 text-right whitespace-nowrap">
                                <button type="button" onClick={() => void handleAuditStudentAction(item, 'normalize')} className="mr-2 inline-flex items-center gap-1 rounded-md border border-emerald-200 px-2 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-50"><Edit3 className="h-3.5 w-3.5" /> Ubah ke MPI</button>
                                <button type="button" onClick={() => void handleAuditStudentAction(item, 'delete')} className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" /> Hapus</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-xs text-slate-500">Ubah ke MPI untuk memperbaiki prodi mahasiswa, atau Hapus untuk menghapus data mahasiswa dan akun login terkait. Riwayat akademik tetap dipertahankan.</p>
                  </div>
                ) : (
                  <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Semua data mahasiswa sudah sesuai dengan program studi MPI.</p>
                )}
              </>
            )}
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Total Mahasiswa / Dosen</p>
              <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
                {safeOverview.totalMahasiswa} / {safeOverview.totalDosen}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {safeOverview.totalMataKuliah} Mata Kuliah Aktif
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Rata-rata IPK Kampus</p>
              <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-emerald-700">
                {((Number(safeOverview.rataRataIpk ?? 0) || 0).toFixed(2))}
              </p>
              <p className="mt-1 text-xs text-slate-500">Skala 4.00 Kumulatif</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Status KRS Semester Aktif</p>
              <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
                {Number(safeOverview.krsDiajukan ?? 0)} Diajukan
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {safeOverview.krsDisetujui} Disetujui · {safeOverview.krsMenunggu} Menunggu PA · {safeOverview.krsDitolak} Ditolak
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs text-slate-500">Realisasi Pembayaran UKT</p>
              <p className="mt-1.5 text-xl font-bold font-mono tabular-nums text-emerald-700">
                {formatRupiah(safeOverview.uktTerbayarNominal)}
              </p>
              <p className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
                Dari total {formatRupiah(safeOverview.uktTotalNominal)}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-900">
                Ringkasan Per Program Studi
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Program Studi</th>
                    <th className="py-3 px-4 text-right">Jumlah Mahasiswa</th>
                    <th className="py-3 px-4 text-right">Rata-rata IPK</th>
                    <th className="py-3 px-4 text-right">Rata-rata SKS KRS</th>
                    <th className="py-3 px-4 text-right">Kelunasan UKT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {safeProdiBreakdown.map((p) => (
                    <tr key={p.prodi} className="hover:bg-slate-50">
                      <td className="py-3 px-4 font-semibold text-slate-900">{p.prodi}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">
                        {p.jumlahMahasiswa}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-emerald-700">
                        {((Number(p.rataIpk ?? 0) || 0).toFixed(2))}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">
                        {((Number(p.rataSks ?? 0) || 0).toFixed(1))} SKS
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-emerald-700">
                        {p.persentaseLunasUkt}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-base font-bold text-slate-900">
                Detail Rekapitulasi Mahasiswa
              </h2>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={prodiFilter}
                  onChange={(e) => setProdiFilter(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  <option value="Semua">Semua Prodi</option>
                  {safeProdiBreakdown.map((p) => (
                    <option key={p.prodi} value={p.prodi}>
                      {p.prodi}
                    </option>
                  ))}
                </select>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={reportSearch}
                    onChange={(e) => setReportSearch(e.target.value)}
                    placeholder="Cari NIM / nama..."
                    className="pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">NIM</th>
                    <th className="py-3 px-4">Nama Mahasiswa</th>
                    <th className="py-3 px-4">Prodi</th>
                    <th className="py-3 px-4 text-right">IPS Lalu</th>
                    <th className="py-3 px-4 text-right">IPK</th>
                    <th className="py-3 px-4 text-right">KRS / Maks</th>
                    <th className="py-3 px-4">Status KRS</th>
                    <th className="py-3 px-4">Status UKT</th>
                    <th className="py-3 px-4">Asal Wilayah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredReportDetails.map((s) => {
                    const stuObj = students.find((st) => st.nim === s.nim);
                    return (
                      <tr key={s.nim} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono text-xs">{s.nim}</td>
                        <td className="py-3 px-4 font-medium text-slate-900">
                          {stuObj ? (
                            <button
                              type="button"
                              onClick={() => onViewStudent(stuObj)}
                              className="font-semibold text-emerald-700 hover:underline text-left"
                            >
                              {s.nama}
                            </button>
                          ) : (
                            s.nama
                          )}
                        </td>
                      <td className="py-3 px-4 text-xs text-slate-700">{s.prodi}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                        {((Number(s.ipsSebelumnya ?? 0) || 0).toFixed(2))}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-emerald-700">
                        {((Number(s.ipkKumulatif ?? 0) || 0).toFixed(2))}
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                        {s.sksDiambil} / {s.maxSks} SKS
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold">{s.statusKrs}</td>
                      <td className="py-3 px-4 text-xs font-semibold">{s.statusUkt}</td>
                      <td className="py-3 px-4 text-xs text-slate-600">{s.kotaAsal}</td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {activeTab === 'pmb' && (
        <PmbViewerPanel
          applications={pmbApplications}
          isAdmin={true}
          onRefresh={onRefresh}
        />
      )}

      {activeTab === 'perpustakaan' && (
        <OnlineLibraryPanel
          resources={libraryResources}
          prodiList={prodiList}
          courses={courses}
          canUpload={true}
          isAdmin={true}
          onRefresh={onRefresh}
        />
      )}

      {activeTab === 'artikel' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Kelola Artikel Frontpage Kampus
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Terbitkan berita dan artikel akademik langsung ke halaman depan portal menggunakan
                editor teks kaya.
              </p>
            </div>
            <button
              type="button"
              onClick={openNewArticle}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 whitespace-nowrap self-start"
            >
              <Plus className="w-4 h-4" />
              Tulis Artikel Baru
            </button>
          </div>

          {cmsFeedback && (
            <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800">
              {cmsFeedback}
            </div>
          )}

          {articleFormOpen && (
            <form
              onSubmit={handleSaveArticle}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="text-base font-bold text-slate-900">
                  {editingArticleId ? 'Sunting Artikel Frontpage' : 'Artikel Frontpage Baru'}
                </h2>
                <button
                  type="button"
                  onClick={() => setArticleFormOpen(false)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  Tutup Editor
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Judul Artikel
                  </label>
                  <input
                    type="text"
                    required
                    value={artJudul}
                    onChange={(e) => setArtJudul(e.target.value)}
                    placeholder="Masukkan judul berita kampus..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Kategori</label>
                  <select
                    value={artKategori}
                    onChange={(e) =>
                      setArtKategori(e.target.value as FrontpageArticle['kategori'])
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="Akademik">Akademik</option>
                    <option value="Riset & Inovasi">Riset & Inovasi</option>
                    <option value="Kemahasiswaan">Kemahasiswaan</option>
                    <option value="Beasiswa">Beasiswa</option>
                    <option value="Pengumuman">Pengumuman</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Ringkasan Singkat
                </label>
                <input
                  type="text"
                  value={artRingkasan}
                  onChange={(e) => setArtRingkasan(e.target.value)}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu frontpage..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Foto Sampul Artikel
                  </label>
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 aspect-video flex items-center justify-center">
                    {artCover ? (
                      <img src={artCover} alt="Pratinjau foto sampul artikel" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs text-slate-500">Belum ada foto sampul</span>
                    )}
                  </div>
                  <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 cursor-pointer">
                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleArticleCoverUpload} disabled={artCoverProcessing} className="sr-only" />
                    {artCoverProcessing ? 'Memproses foto...' : 'Upload Foto Sampul'}
                  </label>
                  <p className="text-[11px] text-slate-500">Pilih JPG, PNG, atau WebP maksimal 5 MB. Foto dioptimalkan otomatis agar lebih ringan.</p>
                  {artCoverError && <p className="text-xs text-red-600">{artCoverError}</p>}
                  <details className="text-xs">
                    <summary className="cursor-pointer font-medium text-emerald-800">Atau pilih gambar bawaan</summary>
                    <select value={COVER_PRESETS.some((preset) => preset.url === artCover) ? artCover : ''} onChange={(e) => setArtCover(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2">
                      <option value="">Gunakan foto yang diunggah</option>
                      {COVER_PRESETS.map((preset) => <option key={preset.url} value={preset.url}>{preset.label}</option>)}
                    </select>
                  </details>
                </div>
                <div className="flex items-end gap-6 pb-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Status Publikasi
                    </label>
                    <select
                      value={artStatus}
                      onChange={(e) =>
                        setArtStatus(e.target.value as FrontpageArticle['status'])
                      }
                      className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      <option value="published">Terbit (Published)</option>
                      <option value="draft">Draf (Draft)</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer pb-2">
                    <input
                      type="checkbox"
                      checked={artFeatured}
                      onChange={(e) => setArtFeatured(e.target.checked)}
                      className="rounded border-slate-300 text-emerald-700"
                    />
                    Jadikan Sorotan Utama
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Konten Artikel (Editor Teks Kaya)
                </label>
                <RichTextEditor value={artHtml} onChange={setArtHtml} />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setArticleFormOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={savingArticle || artCoverProcessing}
                  className="px-5 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 disabled:opacity-60"
                >
                  {savingArticle ? 'Menyimpan...' : 'Simpan & Publikasikan'}
                </button>
              </div>
            </form>
          )}

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {articles.map((a) => (
              <div
                key={a.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <img
                    src={a.coverImage}
                    alt={a.judul}
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 rounded-lg object-cover border border-slate-200 shrink-0 hidden sm:block"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-emerald-700">{a.kategori}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          a.status === 'published'
                            ? 'text-emerald-700 font-semibold'
                            : 'text-amber-700 font-semibold'
                        }
                      >
                        {a.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                      {a.featured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-900 font-semibold">Sorotan Utama</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900 truncate">
                      {a.judul}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600 line-clamp-1">{a.ringkasan}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditArticle(a)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteArticle(a.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'notifikasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSendNotification}
            className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4 h-fit"
          >
            <div className="flex items-center gap-2">
              <BellRing className="w-5 h-5 text-emerald-700" />
              <h1 className="text-lg font-bold text-slate-900">
                Siarkan Pengumuman Real-Time
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              Pesan dikirim langsung melalui koneksi WebSocket ke seluruh sivitas akademika STIT
              Darul Ilmi yang sedang aktif.
            </p>

            {notifMsg && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
                {notifMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Judul Pengumuman
              </label>
              <input
                type="text"
                required
                value={notifJudul}
                onChange={(e) => setNotifJudul(e.target.value)}
                placeholder="Contoh: Jadwal Ujian Munaqasyah Skripsi"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Prioritas</label>
                <select
                  value={notifPrioritas}
                  onChange={(e) => setNotifPrioritas(e.target.value as NotificationPriority)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  <option value="penting">Penting (Darurat)</option>
                  <option value="akademik">Akademik</option>
                  <option value="keuangan">Keuangan UKT</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Target Penerima
                </label>
                <select
                  value={notifTarget}
                  onChange={(e) => setNotifTarget(e.target.value as 'semua' | UserRole)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  <option value="semua">Semua Pengguna</option>
                  <option value="mahasiswa">Mahasiswa Saja</option>
                  <option value="dosen">Dosen Saja</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Isi Pengumuman
              </label>
              <textarea
                required
                rows={4}
                value={notifPesan}
                onChange={(e) => setNotifPesan(e.target.value)}
                placeholder="Tulis informasi resmi pengumuman kampus..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <button
              type="submit"
              disabled={sendingNotif}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {sendingNotif ? 'Mengirim...' : 'Siarkan Notifikasi Sekarang'}
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-900">
                Riwayat Siaran Pengumuman ({notifications.length})
              </h2>
            </div>
            <div className="divide-y divide-slate-100 max-h-[560px] overflow-y-auto">
              {notifications.map((n) => (
                <div key={n.id} className="p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      <strong className="text-slate-800 capitalize">{n.prioritas}</strong> · Target:{' '}
                      <span className="capitalize">{n.targetRole}</span>
                    </span>
                    <span>{new Date(n.createdAt).toLocaleString('id-ID')}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900">{n.judul}</p>
                  <p className="mt-1 text-xs text-slate-600">{n.pesan}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pengguna' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Manajemen Pengguna & Hak Akses (RBAC)
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Kelola akun Administrator, Dosen PA, dan Mahasiswa beserta pemetaan peran aksesnya.
              </p>
            </div>
            <button
              type="button"
              onClick={openNewUser}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 whitespace-nowrap self-start"
            >
              <UserPlus className="w-4 h-4" />
              Tambah Pengguna
            </button>
          </div>

          {usrFeedback && (
            <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-900">
              {usrFeedback}
            </div>
          )}

          {userFormOpen && (
            <form
              onSubmit={handleSaveUser}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <h2 className="text-base font-bold text-slate-900">
                {editingUserId ? 'Sunting Akun & Hak Akses' : 'Buat Akun Pengguna Baru'}
              </h2>
              {editingUserId && usrRole === 'admin' && (
                <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <label className="block text-xs font-semibold text-amber-950 mb-1">Ganti Kata Sandi Administrator</label>
                  <input type="password" minLength={6} autoComplete="new-password" value={usrPassword} onChange={(e) => setUsrPassword(e.target.value)} placeholder="Kosongkan jika tidak ingin mengubah kata sandi" className="w-full max-w-md rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm" />
                  <p className="mt-1 text-xs text-amber-800">Isi minimal 6 karakter untuk mengganti kata sandi Admin.</p>
                </div>
              )}
              {editingUserId && users.some((account) => account.id === editingUserId && account.role !== 'admin') && (
                <div className="rounded-lg border border-slate-200 p-4">
                  <label className="block text-xs font-semibold text-slate-700 mb-2">Status Akun Pengguna</label>
                  <select value={usrActive ? 'active' : 'inactive'} onChange={(e) => setUsrActive(e.target.value === 'active')} className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm">
                    <option value="active">Aktif — pengguna dapat login</option>
                    <option value="inactive">Nonaktif — pengguna tidak dapat login</option>
                  </select>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={usrName}
                    onChange={(e) => setUsrName(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    disabled={Boolean(editingUserId)}
                    value={usrEmail}
                    onChange={(e) => setUsrEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Peran Hak Akses
                  </label>
                  <select
                    value={usrRole}
                    disabled={Boolean(editingUserId && adminAccountCount <= 1 && users.some((account) => account.id === editingUserId && account.role === 'admin'))}
                    onChange={(e) => setUsrRole(e.target.value as UserRole)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="mahasiswa">Mahasiswa (KRS, Jadwal, UKT, Pustaka)</option>
                    <option value="dosen">Dosen / PA (Validasi, Nilai, PMB, Pustaka)</option>
                    <option value="admin">Admin (Kontrol Penuh & Ekspor)</option>
                  </select>
                </div>
                {!editingUserId && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Kata Sandi (Min. 6)
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={usrPassword}
                      onChange={(e) => setUsrPassword(e.target.value)}
                      placeholder="Min. 6 karakter"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                )}
              </div>

              {usrRole !== 'admin' && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Hubungkan ke Profil Akademik ({usrRole === 'dosen' ? 'Dosen' : 'Mahasiswa'})
                  </label>
                  <select
                    value={usrLinkedId}
                    onChange={(e) => setUsrLinkedId(e.target.value)}
                    className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="">-- Tidak terhubung --</option>
                    {usrRole === 'dosen'
                      ? lecturers.map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.nidn} — {l.nama}, {l.gelar}
                          </option>
                        ))
                      : students.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.nim} — {s.nama} ({s.prodi})
                          </option>
                        ))}
                  </select>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setUserFormOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          )}

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Nama Pengguna</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Hak Akses (Role)</th>
                    <th className="py-3 px-4">Status Akun</th>
                    <th className="py-3 px-4 text-right">Kelola</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((u) => {
                    const linkedStu =
                      u.role === 'mahasiswa'
                        ? students.find(
                            (s) => s.id === u.linkedProfileId || s.userId === u.id || s.email === u.email
                          )
                        : undefined;
                    const linkedLec =
                      u.role === 'dosen'
                        ? lecturers.find(
                            (l) => l.id === u.linkedProfileId || l.userId === u.id || l.email === u.email
                          )
                        : undefined;
                    return (
                      <tr key={u.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-medium text-slate-900">
                          {linkedStu ? (
                            <button
                              type="button"
                              onClick={() => onViewStudent(linkedStu)}
                              className="font-semibold text-emerald-700 hover:underline text-left"
                            >
                              {u.name}
                            </button>
                          ) : linkedLec ? (
                            <button
                              type="button"
                              onClick={() => onViewLecturer(linkedLec)}
                              className="font-semibold text-emerald-700 hover:underline text-left"
                            >
                              {u.name}
                            </button>
                          ) : (
                            u.name
                          )}
                        </td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-600">{u.email}</td>
                      <td className="py-3 px-4 text-xs font-semibold capitalize text-emerald-700">
                        <Shield className="w-3.5 h-3.5 inline mr-1" />
                        {u.role}
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold">
                        <span className={u.active ? 'text-emerald-700' : 'text-red-600'}>
                          {u.active ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditUser(u)}
                          className="text-xs font-semibold text-slate-700 hover:text-emerald-700"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={u.role === 'admin' && adminAccountCount <= 1}
                          title={u.role === 'admin' && adminAccountCount <= 1 ? 'Admin terakhir tidak dapat dihapus' : undefined}
                          onClick={() => handleDeleteUser(u.id)}
                          className="text-xs font-semibold text-red-600 hover:text-red-800 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sistem' && (
        <div className="space-y-6">
          <AdminReportTemplatePanel />
          <SystemPayloadManager />
        </div>
      )}

      {activeTab === 'master_data' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Master Data Akademik & Alamat Berjenjang
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Kelola biodata mahasiswa, dosen (riwayat SMA–S3 & alamat berjenjang), prodi, kelas,
                mata kuliah, jadwal kuliah, KRS, KHS nilai, dan tagihan UKT.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  ['mahasiswa', 'Mahasiswa'],
                  ['dosen', 'Dosen & PA'],
                  ['tahunakademik', 'Tahun Akademik'],
                  ['prodi', 'Prodi'],
                  ['kelas', 'Kelas'],
                  ['matakuliah', 'Mata Kuliah'],
                  ['jadwal', 'Jadwal Kuliah'],
                  ['krs', 'KRS'],
                  ['khs', 'KHS'],
                  ['pembayaran', 'Tagihan UKT'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setMasterSubTab(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    masterSubTab === key
                      ? 'bg-white text-emerald-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {masterFeedback && (
            <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-medium text-emerald-800">
              {masterFeedback}
            </div>
          )}

          {masterSubTab === 'mahasiswa' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  <Users className="w-4 h-4 inline mr-1.5 text-emerald-700" />
                  Data Mahasiswa ({students.length})
                </h2>
                <button
                  onClick={() => openStudentModal()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Mahasiswa
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">NIM</th>
                      <th className="py-3 px-4">Nama & Asal SLTA</th>
                      <th className="py-3 px-4">Prodi / Smt</th>
                      <th className="py-3 px-4 text-right">IPS / IPK</th>
                      <th className="py-3 px-4">Alamat (Dari Bawah ke Provinsi)</th>
                      <th className="py-3 px-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {students.map((st) => (
                      <tr key={st.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono text-xs">{st.nim}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5">
                            {st.photoUrl ? (
                              <img
                                src={st.photoUrl}
                                alt={st.nama}
                                className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-[11px] font-bold shrink-0">
                                {String(st.nama ?? 'M').trim().slice(0, 2).toUpperCase() || 'M'}
                              </div>
                            )}
                            <div>
                              <button
                                type="button"
                                onClick={() => onViewStudent(st)}
                                className="font-semibold text-emerald-700 hover:underline block text-left"
                              >
                                {st.nama}
                              </button>
                              <span className="text-xs text-slate-500">
                                {st.asalSekolah || '-'} · HP: {st.telepon}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700">
                          {st.prodi} · Smt {st.semesterAktif}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums text-xs">
                          {((Number(st.ipsSebelumnya ?? 0) || 0).toFixed(2))} / {((Number(st.ipkKumulatif ?? 0) || 0).toFixed(2))}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {st.alamat.alamatJalan}, {st.alamat.kelurahanDesa},{' '}
                          {st.alamat.kecamatan}, {st.alamat.kabupatenKota}, {st.alamat.provinsi} (
                          {st.alamat.kodePos})
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => openStudentModal(st)}
                            className="text-xs font-semibold text-emerald-700 hover:underline"
                          >
                            Edit Biodata
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {masterSubTab === 'dosen' && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900">
                  Data Dosen & Pembimbing Akademik ({lecturers.length})
                </h2>
                <button
                  onClick={() => openLecturerModal()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Dosen
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">NIDN</th>
                      <th className="py-3 px-4">Nama & Pendidikan Terakhir</th>
                      <th className="py-3 px-4">Prodi & Jabatan</th>
                      <th className="py-3 px-4">Alamat (Dari Bawah ke Provinsi)</th>
                      <th className="py-3 px-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {lecturers.map((l) => (
                      <tr key={l.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-mono text-xs">{l.nidn}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5">
                            {l.photoUrl ? (
                              <img
                                src={l.photoUrl}
                                alt={l.nama}
                                className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0"
                              />
                            ) : (
                              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-[11px] font-bold shrink-0">
                                {l.nama.slice(0, 2).toUpperCase()}
                              </div>
                            )}
                            <div>
                              <button
                                type="button"
                                onClick={() => onViewLecturer(l)}
                                className="font-semibold text-emerald-700 hover:underline block text-left"
                              >
                                {l.nama}, {l.gelar}
                              </button>
                              <span className="text-xs text-slate-500">
                                S3: {l.riwayatPendidikan?.s3?.perguruanTinggi || '-'}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-700">
                          <div className="font-medium">{l.prodi}</div>
                          <div className="mt-1 text-slate-600">{l.jabatanFungsional || 'Belum diatur'}</div>
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {l.alamat.alamatJalan}, {l.alamat.kelurahanDesa}, {l.alamat.kecamatan},{' '}
                          {l.alamat.kabupatenKota}, {l.alamat.provinsi} ({l.alamat.kodePos})
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => openLecturerModal(l)}
                            className="text-xs font-semibold text-emerald-700 hover:underline"
                          >
                            Edit & Riwayat SMA–S3
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {masterSubTab === 'tahunakademik' && (
            <MasterAcademicYearsPanel onFeedback={setMasterFeedback} />
          )}

          {masterSubTab === 'prodi' && (
            <MasterProdiPanel
              prodiList={prodiList}
              lecturers={lecturers}
              students={students}
              onViewLecturer={onViewLecturer}
              onFeedback={setMasterFeedback}
              onRefresh={onRefresh}
            />
          )}

          {masterSubTab === 'kelas' && (
            <MasterClassesPanel
              classes={classes}
              lecturers={lecturers}
              prodiList={prodiList}
              onViewLecturer={onViewLecturer}
              onFeedback={setMasterFeedback}
              onRefresh={onRefresh}
            />
          )}

          {masterSubTab === 'matakuliah' && (
            <MasterCoursesPanel
              courses={courses}
              classes={classes}
              lecturers={lecturers}
              prodiList={prodiList}
              onViewLecturer={onViewLecturer}
              onFeedback={setMasterFeedback}
              onRefresh={onRefresh}
            />
          )}

          {masterSubTab === 'jadwal' && (
            <MasterSchedulesPanel
              courses={courses}
              classes={classes}
              lecturers={lecturers}
              prodiList={prodiList}
              onViewLecturer={onViewLecturer}
              onFeedback={setMasterFeedback}
              onRefresh={onRefresh}
            />
          )}

          {masterSubTab === 'krs' && (
            <MasterKrsPanel
              krsList={krsList}
              students={students}
              courses={courses}
              lecturers={lecturers}
              prodiList={prodiList}
              onViewStudent={onViewStudent}
              onFeedback={setMasterFeedback}
              onRefresh={onRefresh}
            />
          )}

          {masterSubTab === 'khs' && (
            <MasterKhsPanel
              grades={grades}
              students={students}
              courses={courses}
              onViewStudent={onViewStudent}
              onFeedback={setMasterFeedback}
              onRefresh={onRefresh}
            />
          )}

          {masterSubTab === 'pembayaran' && (
            <div className="space-y-4">
              <form
                onSubmit={handleGenerateInvoice}
                className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Mahasiswa
                  </label>
                  <select
                    value={invStuId}
                    onChange={(e) => setInvStuId(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  >
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.nim} — {s.nama}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Komponen Tagihan
                  </label>
                  <input
                    type="text"
                    required
                    value={invKomponen}
                    onChange={(e) => setInvKomponen(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Nominal (IDR)
                  </label>
                  <input
                    type="number"
                    required
                    value={invNominal}
                    onChange={(e) => setInvNominal(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                >
                  Terbitkan Tagihan
                </button>
              </form>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                        <th className="py-3 px-4">NIM</th>
                        <th className="py-3 px-4">Mahasiswa</th>
                        <th className="py-3 px-4">Komponen</th>
                        <th className="py-3 px-4 text-right">Nominal</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Verifikasi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {payments.map((p) => {
                        const stuObj = students.find((s) => s.id === p.studentId);
                        return (
                          <tr key={p.id} className="hover:bg-slate-50">
                            <td className="py-3 px-4 font-mono text-xs">{p.nim}</td>
                            <td className="py-3 px-4 font-medium">
                              {stuObj ? (
                                <button
                                  type="button"
                                  onClick={() => onViewStudent(stuObj)}
                                  className="font-semibold text-emerald-700 hover:underline text-left"
                                >
                                  {p.studentName}
                                </button>
                              ) : (
                                p.studentName
                              )}
                            </td>
                          <td className="py-3 px-4 text-xs">{p.komponen}</td>
                          <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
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
                            {p.status !== 'lunas' && (
                              <button
                                onClick={() => handleVerifyPayment(p.id)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-700 text-white text-xs font-semibold"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Verifikasi Lunas
                              </button>
                            )}
                          </td>
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Student Modal (Complete 21-field Biodata) */}
          {stuModalOpen && (
            <div
              className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
              role="presentation"
            >
              <form
                onSubmit={handleSaveStudent}
                onClick={(e) => e.stopPropagation()}
                className="bg-white border border-slate-200 rounded-xl max-w-4xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-5"
              >
                <h2 className="text-lg font-bold text-slate-900">
                  {editingStuId ? 'Sunting Biodata Mahasiswa' : 'Tambah Mahasiswa Baru'}
                </h2>
                <PhotoUploadField
                  value={stuPhotoUrl}
                  onChange={setStuPhotoUrl}
                  name={stuNama || 'Mahasiswa'}
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">NIM *</label>
                    <input
                      type="text"
                      required
                      value={stuNim}
                      onChange={(e) => setStuNim(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Username Login *</label>
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={stuUsername}
                      onChange={(e) => setStuUsername(e.target.value.toLowerCase().replace(/\\s/g, ''))}
                      placeholder="Contoh: 20260001"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Password Login {stuHasAccount ? '(kosongkan jika tidak diubah)' : '*'}</label>
                    <input
                      type="password"
                      autoComplete="new-password"
                      required={!stuHasAccount}
                      minLength={6}
                      value={stuPassword}
                      onChange={(e) => setStuPassword(e.target.value)}
                      placeholder={stuHasAccount ? 'Isi hanya jika ingin mengganti password' : 'Minimal 6 karakter'}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <p className="mt-1 text-[11px] text-slate-500">Username digunakan saat login. Password disimpan dalam bentuk hash dan tidak dapat dilihat kembali.</p>
                  </div>
                  <div className="sm:col-span-3 rounded-lg bg-emerald-50 border border-emerald-100 p-3 text-xs text-emerald-800">
                    {stuHasAccount ? 'Akun mahasiswa sudah terhubung. Ubah username atau isi password baru bila ingin mengganti kredensial.' : 'Akun dashboard mahasiswa akan dibuat saat data disimpan.'}
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Nama Lengkap *</label>
                    <input
                      type="text"
                      required
                      value={stuNama}
                      onChange={(e) => setStuNama(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Jenis Kelamin</label>
                    <select
                      value={stuJenisKelamin}
                      onChange={(e) =>
                        setStuJenisKelamin(e.target.value as 'Laki-laki' | 'Perempuan')
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Tempat Lahir</label>
                    <input
                      type="text"
                      value={stuTempatLahir}
                      onChange={(e) => setStuTempatLahir(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Tanggal Lahir</label>
                    <input
                      type="date"
                      value={stuTanggalLahir}
                      onChange={(e) => setStuTanggalLahir(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Agama</label>
                    <select
                      value={stuAgama}
                      onChange={(e) => setStuAgama(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      <option value="Islam">Islam</option>
                      <option value="Kristen">Kristen</option>
                      <option value="Katolik">Katolik</option>
                      <option value="Hindu">Hindu</option>
                      <option value="Buddha">Buddha</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={stuEmail}
                      onChange={(e) => setStuEmail(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Nomor HP / WA</label>
                    <input
                      type="text"
                      value={stuTelepon}
                      onChange={(e) => setStuTelepon(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">No. KK</label>
                    <input type="text" inputMode="numeric" maxLength={16} value={stuNoKK} onChange={(e) => setStuNoKK(e.target.value.replace(/\D/g, ''))} placeholder="16 digit No. KK" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">NIK</label>
                    <input type="text" inputMode="numeric" maxLength={16} value={stuNIK} onChange={(e) => setStuNIK(e.target.value.replace(/\D/g, ''))} placeholder="16 digit NIK" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Tahun Masuk</label>
                    <input type="number" min={1990} max={2100} value={stuTahunMasuk} onChange={(e) => setStuTahunMasuk(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Program Studi</label>
                    <select
                      value={stuProdi}
                      onChange={(e) => setStuProdi(e.target.value)}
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
                    <label className="block text-xs font-medium mb-1">Semester Aktif</label>
                    <input
                      type="number"
                      min={1}
                      max={14}
                      value={stuSemester}
                      onChange={(e) => setStuSemester(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Status Akademik *</label>
                    <select
                      required
                      value={stuStatusAkademik}
                      onChange={(e) => setStuStatusAkademik(e.target.value as Student['statusAkademik'])}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      <option value="Aktif">Aktif</option>
                      <option value="Cuti">Cuti</option>
                      <option value="Lulus">Lulus</option>
                    </select>
                    <p className="mt-1 text-[11px] text-slate-500">Status ini disimpan pada data akademik mahasiswa, terpisah dari status akun login.</p>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">IPS Sebelumnya</label>
                    <input
                      type="number"
                      step="0.01"
                      min={0}
                      max={4}
                      value={stuIps}
                      onChange={(e) => setStuIps(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Dosen PA</label>
                    <select
                      value={stuDosenPaId}
                      onChange={(e) => setStuDosenPaId(e.target.value)}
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

                <CascadingAddressInput value={stuAlamat} onChange={setStuAlamat} />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-200 pt-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">Nama Ayah</label>
                    <input
                      type="text"
                      value={stuNamaAyah}
                      onChange={(e) => setStuNamaAyah(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Alamat Ayah</label>
                    <input
                      type="text"
                      value={stuAlamatAyah}
                      onChange={(e) => setStuAlamatAyah(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Pekerjaan Ortu</label>
                    <input
                      type="text"
                      value={stuPekerjaanOrtu}
                      onChange={(e) => setStuPekerjaanOrtu(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Nama Ibu</label>
                    <input
                      type="text"
                      value={stuNamaIbu}
                      onChange={(e) => setStuNamaIbu(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium mb-1">Alamat Ibu (Alamat 2)</label>
                    <input
                      type="text"
                      value={stuAlamatIbu}
                      onChange={(e) => setStuAlamatIbu(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 border-t border-slate-200 pt-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium mb-1">
                      Asal Sekolah SLTA/Sederajat
                    </label>
                    <input
                      type="text"
                      value={stuAsalSekolah}
                      onChange={(e) => setStuAsalSekolah(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Asal Jurusan</label>
                    <input
                      type="text"
                      value={stuAsalJurusan}
                      onChange={(e) => setStuAsalJurusan(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Tahun Kelulusan</label>
                    <input
                      type="text"
                      value={stuTahunKelulusan}
                      onChange={(e) => setStuTahunKelulusan(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-medium mb-1">Alamat Sekolah</label>
                    <input
                      type="text"
                      value={stuAlamatSekolah}
                      onChange={(e) => setStuAlamatSekolah(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setStuModalOpen(false)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                  >
                    Simpan Mahasiswa
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Lecturer Modal (with SMA–S3 Education History) */}
          {lecModalOpen && (
            <div
              className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
              role="presentation"
            >
              <form
                onSubmit={handleSaveLecturer}
                onClick={(e) => e.stopPropagation()}
                className="bg-white border border-slate-200 rounded-xl max-w-4xl w-full max-h-[92vh] overflow-y-auto p-6 space-y-5"
              >
                <h2 className="text-lg font-bold text-slate-900">
                  {editingLecId ? 'Sunting Data Dosen & Riwayat SMA–S3' : 'Tambah Dosen Baru'}
                </h2>
                <PhotoUploadField
                  value={lecPhotoUrl}
                  onChange={setLecPhotoUrl}
                  name={lecNama || 'Dosen'}
                />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">NIDN *</label>
                    <input
                      type="text"
                      required
                      value={lecNidn}
                      onChange={(e) => setLecNidn(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">No. KK</label>
                    <input type="text" inputMode="numeric" maxLength={16} value={lecNoKK} onChange={(e) => setLecNoKK(e.target.value.replace(/\D/g, ''))} placeholder="16 digit No. KK" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">NIK</label>
                    <input type="text" inputMode="numeric" maxLength={16} value={lecNIK} onChange={(e) => setLecNIK(e.target.value.replace(/\D/g, ''))} placeholder="16 digit NIK" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Username Login *</label>
                    <input type="text" required autoComplete="username" value={lecUsername} onChange={(e) => setLecUsername(e.target.value.toLowerCase().replace(/\\s/g, ''))} placeholder="Contoh: NIDN atau username dosen" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Password Login {lecHasAccount ? '(kosongkan jika tidak diubah)' : '*'}</label>
                    <input type="password" autoComplete="new-password" required={!lecHasAccount} minLength={6} value={lecPassword} onChange={(e) => setLecPassword(e.target.value)} placeholder={lecHasAccount ? 'Isi jika ingin mengganti password' : 'Minimal 6 karakter'} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
                    <p className="mt-1 text-[11px] text-slate-500">Password disimpan dalam bentuk hash dan tidak dapat dilihat kembali.</p>
                  </div>
                  <div className="sm:col-span-3 rounded-lg bg-emerald-50 border border-emerald-100 p-3 text-xs text-emerald-800">
                    {lecHasAccount ? 'Akun dosen sudah terhubung. Ubah username atau isi password baru untuk mengganti kredensial.' : 'Akun dashboard dosen akan dibuat saat data disimpan.'}
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Nama Dosen *</label>
                    <input
                      type="text"
                      required
                      value={lecNama}
                      onChange={(e) => setLecNama(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Gelar Akademik</label>
                    <input
                      type="text"
                      value={lecGelar}
                      onChange={(e) => setLecGelar(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Jenis Kelamin</label>
                    <select
                      value={lecJenisKelamin}
                      onChange={(e) =>
                        setLecJenisKelamin(e.target.value as 'Laki-laki' | 'Perempuan')
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Tempat Lahir</label>
                    <input
                      type="text"
                      value={lecTempatLahir}
                      onChange={(e) => setLecTempatLahir(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Tanggal Lahir</label>
                    <input
                      type="date"
                      value={lecTanggalLahir}
                      onChange={(e) => setLecTanggalLahir(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={lecEmail}
                      onChange={(e) => setLecEmail(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Program Studi</label>
                    <select
                      value={lecProdi}
                      onChange={(e) => setLecProdi(e.target.value)}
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
                    <label className="block text-xs font-medium mb-1">Jabatan / Tugas</label>
                    <select
                      value={lecJabatan}
                      onChange={(e) => setLecJabatan(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    >
                      {!['Ketua', 'Wakil Ketua I', 'Wakil Ketua II', 'Wakil Ketua III', 'Ketua Prodi', 'Dosen Tetap', 'Dosen Tidak Tetap'].includes(lecJabatan) && lecJabatan && (
                        <option value={lecJabatan}>{lecJabatan} (data lama)</option>
                      )}
                      {['Ketua', 'Wakil Ketua I', 'Wakil Ketua II', 'Wakil Ketua III', 'Ketua Prodi', 'Dosen Tetap', 'Dosen Tidak Tetap'].map((jabatan) => (
                        <option key={jabatan} value={jabatan}>{jabatan}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-emerald-50/60 px-3 py-3">
                    <input
                      id="lecturer-is-dosen-pa"
                      type="checkbox"
                      checked={lecIsDosenPA}
                      onChange={(e) => setLecIsDosenPA(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                    />
                    <label htmlFor="lecturer-is-dosen-pa" className="cursor-pointer text-sm font-semibold text-slate-800">
                      Dosen Pembimbing Akademik (Dosen PA)
                      <span className="mt-0.5 block text-xs font-normal text-slate-600">Aktifkan jika dosen ini ditugaskan sebagai Dosen PA mahasiswa.</span>
                    </label>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Telepon / WA</label>
                    <input
                      type="text"
                      value={lecTelepon}
                      onChange={(e) => setLecTelepon(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                    />
                  </div>
                </div>

                <CascadingAddressInput
                  value={lecAlamat}
                  onChange={setLecAlamat}
                  labelPrefix="Alamat Domisili"
                />

                <div className="space-y-3 border-t border-slate-200 pt-3">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-emerald-900">
                    Riwayat Pendidikan Dosen (SMA hingga S3)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2">
                      <p className="font-bold text-emerald-800">SMA / MA / Sederajat</p>
                      <input
                        type="text"
                        placeholder="Nama Sekolah"
                        value={lecPendidikan.sma.namaSekolah}
                        onChange={(e) =>
                          setLecPendidikan((prev) => ({
                            ...prev,
                            sma: { ...prev.sma, namaSekolah: e.target.value },
                          }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Jurusan"
                          value={lecPendidikan.sma.jurusan}
                          onChange={(e) =>
                            setLecPendidikan((prev) => ({
                              ...prev,
                              sma: { ...prev.sma, jurusan: e.target.value },
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                        />
                        <input
                          type="text"
                          placeholder="Tahun Lulus"
                          value={lecPendidikan.sma.tahunLulus}
                          onChange={(e) =>
                            setLecPendidikan((prev) => ({
                              ...prev,
                              sma: { ...prev.sma, tahunLulus: e.target.value },
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
                        />
                      </div>
                    </div>

                    <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2">
                      <p className="font-bold text-emerald-800">Sarjana (S1)</p>
                      <input
                        type="text"
                        placeholder="Perguruan Tinggi S1"
                        value={lecPendidikan.s1.perguruanTinggi}
                        onChange={(e) =>
                          setLecPendidikan((prev) => ({
                            ...prev,
                            s1: { ...prev.s1, perguruanTinggi: e.target.value },
                          }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Program Studi"
                          value={lecPendidikan.s1.programStudi}
                          onChange={(e) =>
                            setLecPendidikan((prev) => ({
                              ...prev,
                              s1: { ...prev.s1, programStudi: e.target.value },
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                        />
                        <input
                          type="text"
                          placeholder="Tahun Lulus"
                          value={lecPendidikan.s1.tahunLulus}
                          onChange={(e) =>
                            setLecPendidikan((prev) => ({
                              ...prev,
                              s1: { ...prev.s1, tahunLulus: e.target.value },
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
                        />
                      </div>
                    </div>

                    <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2">
                      <p className="font-bold text-emerald-800">Magister (S2)</p>
                      <input
                        type="text"
                        placeholder="Perguruan Tinggi S2"
                        value={lecPendidikan.s2.perguruanTinggi}
                        onChange={(e) =>
                          setLecPendidikan((prev) => ({
                            ...prev,
                            s2: { ...prev.s2, perguruanTinggi: e.target.value },
                          }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Program Studi"
                          value={lecPendidikan.s2.programStudi}
                          onChange={(e) =>
                            setLecPendidikan((prev) => ({
                              ...prev,
                              s2: { ...prev.s2, programStudi: e.target.value },
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                        />
                        <input
                          type="text"
                          placeholder="Tahun Lulus"
                          value={lecPendidikan.s2.tahunLulus}
                          onChange={(e) =>
                            setLecPendidikan((prev) => ({
                              ...prev,
                              s2: { ...prev.s2, tahunLulus: e.target.value },
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
                        />
                      </div>
                    </div>

                    <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2">
                      <p className="font-bold text-emerald-800">Doktoral (S3)</p>
                      <input
                        type="text"
                        placeholder="Perguruan Tinggi S3"
                        value={lecPendidikan.s3.perguruanTinggi}
                        onChange={(e) =>
                          setLecPendidikan((prev) => ({
                            ...prev,
                            s3: { ...prev.s3, perguruanTinggi: e.target.value },
                          }))
                        }
                        className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Program Studi"
                          value={lecPendidikan.s3.programStudi}
                          onChange={(e) =>
                            setLecPendidikan((prev) => ({
                              ...prev,
                              s3: { ...prev.s3, programStudi: e.target.value },
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5"
                        />
                        <input
                          type="text"
                          placeholder="Tahun Lulus"
                          value={lecPendidikan.s3.tahunLulus}
                          onChange={(e) =>
                            setLecPendidikan((prev) => ({
                              ...prev,
                              s3: { ...prev.s3, tahunLulus: e.target.value },
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2.5 py-1.5 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setLecModalOpen(false)}
                    className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
                  >
                    Simpan Dosen
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
