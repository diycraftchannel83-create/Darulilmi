import {
  Award,
  BarChart3,
  BellRing,
  BookMarked,
  BookOpen,
  Calendar,
  CheckSquare,
  CreditCard,
  Database,
  FileEdit,
  FileText,
  LayoutDashboard,
  PenLine,
  Shield,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';
import { AdminWorkspace, type AdminTab } from './components/AdminWorkspace';
import { AuthModal } from './components/AuthModal';
import { DashboardShell, type NavItem } from './components/DashboardShell';
import { FrontpagePortal } from './components/FrontpagePortal';
import { LecturerWorkspace, type LecturerTab } from './components/LecturerWorkspace';
import { PmbRegistrationModal } from './components/PmbRegistrationModal';
import { StudentWorkspace, type StudentTab } from './components/StudentWorkspace';
import { AssignmentPanel } from './components/AssignmentPanel';
import { UserProfileModal, type ProfileModalTarget } from './components/UserProfileModal';
import type {
  AcademicClass,
  AcademicSummaryReport,
  AuthUser,
  CampusNotification,
  Course,
  FrontpageArticle,
  GradeRecord,
  KrsRecord,
  Lecturer,
  LibraryResource,
  AssignmentSubmission,
  PmbApplication,
  Student,
  StudyProgram,
  TuitionPayment,
} from './types/siakad';
import { apiFetch, getAuthToken, setAuthToken } from './utils/apiClient';

interface PublicFrontpageData {
  tahunAkademikAktif: string;
  stats: {
    totalMahasiswa: number;
    totalDosen: number;
    totalMataKuliah: number;
    totalProdi: number;
  };
  articles: FrontpageArticle[];
  announcements: CampusNotification[];
}

export default function App() {
  const [viewMode, setViewMode] = useState<'frontpage' | 'dashboard'>('frontpage');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pmbModalOpen, setPmbModalOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  const [frontpageData, setFrontpageData] = useState<PublicFrontpageData>({
    tahunAkademikAktif: '2026/2027 Ganjil',
    stats: { totalMahasiswa: 5, totalDosen: 3, totalMataKuliah: 12, totalProdi: 1 },
    articles: [],
    announcements: [],
  });

  // Dashboard data
  const [students, setStudents] = useState<Student[]>([]);
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);
  const [prodiList, setProdiList] = useState<StudyProgram[]>([]);
  const [classes, setClasses] = useState<AcademicClass[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [krsList, setKrsList] = useState<KrsRecord[]>([]);
  const [grades, setGrades] = useState<GradeRecord[]>([]);
  const [payments, setPayments] = useState<TuitionPayment[]>([]);
  const [articles, setArticles] = useState<FrontpageArticle[]>([]);
  const [notifications, setNotifications] = useState<CampusNotification[]>([]);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [report, setReport] = useState<AcademicSummaryReport | null>(null);
  const [libraryResources, setLibraryResources] = useState<LibraryResource[]>([]);
  const [assignmentSubmissions, setAssignmentSubmissions] = useState<AssignmentSubmission[]>([]);
  const [pmbApplications, setPmbApplications] = useState<PmbApplication[]>([]);
  const [profileTarget, setProfileTarget] = useState<ProfileModalTarget>(null);

  // Active tabs per role
  const [studentTab, setStudentTab] = useState<StudentTab>('ringkasan');
  const [lecturerTab, setLecturerTab] = useState<LecturerTab>('ringkasan');
  const [adminTab, setAdminTab] = useState<AdminTab>('rekapitulasi');

  // Real-time WebSocket live toast
  const [liveToast, setLiveToast] = useState<CampusNotification | null>(null);

  const loadFrontpage = useCallback(async () => {
    try {
      const data = await apiFetch<Partial<PublicFrontpageData> | null>('/api/public/frontpage');

      // Shared-hosting API responses may be incomplete during migration.
      // Normalize every field so the public portal never crashes on missing stats.
      setFrontpageData((previous) => ({
        tahunAkademikAktif:
          typeof data?.tahunAkademikAktif === 'string' && data.tahunAkademikAktif.trim()
            ? data.tahunAkademikAktif
            : previous.tahunAkademikAktif,
        stats: {
          ...previous.stats,
          ...(data?.stats && typeof data.stats === 'object' ? data.stats : {}),
        },
        articles: Array.isArray(data?.articles) ? data.articles : [],
        announcements: Array.isArray(data?.announcements) ? data.announcements : [],
      }));
    } catch {
      // keep fallback state
    }
  }, []);

  const loadDashboardData = useCallback(async (currentUser: AuthUser) => {
    // Setiap endpoint dimuat secara terpisah agar satu API yang gagal (misalnya
    // laporan atau KRS setelah validasi massal) tidak memblokir dashboard admin.
    const [
      stuRes, lecRes, prdRes, clsRes, crsRes,
      krsRes, grdRes, payRes, ntfRes, libRes, assignmentRes,
    ] = await Promise.all([
      apiFetch<{ students: Student[] }>('/api/students').catch(() => null),
      apiFetch<{ lecturers: Lecturer[] }>('/api/lecturers').catch(() => null),
      apiFetch<{ prodiList: StudyProgram[] }>('/api/prodi').catch(() => null),
      apiFetch<{ classes: AcademicClass[] }>('/api/classes').catch(() => null),
      apiFetch<{ courses: Course[] }>('/api/courses').catch(() => null),
      apiFetch<{ krsList: KrsRecord[] }>('/api/krs').catch(() => null),
      apiFetch<{ grades: GradeRecord[] }>('/api/grades').catch(() => null),
      apiFetch<{ payments: TuitionPayment[] }>('/api/payments').catch(() => null),
      apiFetch<{ notifications: CampusNotification[] }>('/api/notifications').catch(() => null),
      apiFetch<{ resources: LibraryResource[] }>('/api/library').catch(() => null),
      apiFetch<{ submissions: AssignmentSubmission[] }>('/api/assignments').catch(() => null),
    ]);

    // Jika suatu endpoint gagal, pertahankan data terakhir yang berhasil dimuat.
    if (stuRes) setStudents(Array.isArray(stuRes.students) ? stuRes.students : []);
    if (lecRes) setLecturers(Array.isArray(lecRes.lecturers) ? lecRes.lecturers : []);
    if (prdRes) setProdiList(Array.isArray(prdRes.prodiList) ? prdRes.prodiList : []);
    if (clsRes) setClasses(Array.isArray(clsRes.classes) ? clsRes.classes : []);
    if (crsRes) setCourses(Array.isArray(crsRes.courses) ? crsRes.courses : []);
    if (krsRes) setKrsList(Array.isArray(krsRes.krsList) ? krsRes.krsList : []);
    if (grdRes) setGrades(Array.isArray(grdRes.grades) ? grdRes.grades : []);
    if (payRes) setPayments(Array.isArray(payRes.payments) ? payRes.payments : []);
    if (ntfRes) setNotifications(Array.isArray(ntfRes.notifications) ? ntfRes.notifications : []);
    if (libRes) setLibraryResources(Array.isArray(libRes.resources) ? libRes.resources : []);
    if (assignmentRes) setAssignmentSubmissions(Array.isArray(assignmentRes.submissions) ? assignmentRes.submissions : []);

    if (currentUser.role === 'admin' || currentUser.role === 'dosen') {
      const pmbRes = await apiFetch<{ applications: PmbApplication[] }>('/api/pmb').catch(() => null);
      if (pmbRes) setPmbApplications(Array.isArray(pmbRes.applications) ? pmbRes.applications : []);
    }

    if (currentUser.role === 'admin') {
      const [artRes, usrRes, repRes] = await Promise.all([
        apiFetch<{ articles: FrontpageArticle[] }>('/api/articles').catch(() => null),
        apiFetch<{ users: AuthUser[] }>('/api/users').catch(() => null),
        apiFetch<AcademicSummaryReport>('/api/reports/academic').catch(() => null),
      ]);
      if (artRes) setArticles(Array.isArray(artRes.articles) ? artRes.articles : []);
      if (usrRes) setUsers(Array.isArray(usrRes.users) ? usrRes.users : []);
      if (repRes && typeof repRes === 'object') setReport(repRes);
    }
  }, []);

  useEffect(() => {
    loadFrontpage();
  }, [loadFrontpage]);

  useEffect(() => {
    let cancelled = false;
    const restoreSession = async () => {
      if (!getAuthToken()) return;
      try {
        const result = await apiFetch<{ user: AuthUser }>('/api/auth/me');
        if (cancelled || !result?.user) return;
        setUser(result.user);
        // Tampilkan dashboard segera setelah sesi terverifikasi. Pemuatan data
        // berjalan setelahnya agar API yang lambat tidak menahan seluruh layar.
        if (!cancelled) setViewMode('dashboard');
        void loadDashboardData(result.user).catch((error) => {
          console.error('Gagal memuat sebagian data dashboard:', error);
        });
      } catch {
        if (!cancelled) setAuthToken(null);
      }
    };
    restoreSession();
    return () => { cancelled = true; };
  }, [loadDashboardData]);

  // Polling fallback for shared hosting without WebSocket support.
  // Notifications are checked periodically; dashboard data refreshes when a new notice arrives.
  useEffect(() => {
    if (!user) return;
    let active = true;
    let previousIds = new Set(notifications.map((item) => item.id));
    let hasBaseline = previousIds.size > 0;

    const poll = async () => {
      try {
        const result = await apiFetch<{ notifications: CampusNotification[] }>('/api/notifications');
        if (!active) return;
        const incoming = result.notifications;
        const newest = hasBaseline ? incoming.find((item) => !previousIds.has(item.id)) : undefined;
        previousIds = new Set(incoming.map((item) => item.id));
        hasBaseline = true;
        setNotifications(incoming);
        if (newest) {
          setLiveToast(newest);
          await loadFrontpage();
          await loadDashboardData(user);
        }
      } catch {
        // Keep the last successful data; the next polling cycle retries automatically.
      }
    };

    const timer = window.setInterval(poll, 10000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [user, loadFrontpage, loadDashboardData]);

  const handleAuthenticated = async (token: string, authedUser: AuthUser) => {
    setAuthToken(token);
    setUser(authedUser);
    setAuthModalOpen(false);
    // Jangan menahan perpindahan layar karena salah satu endpoint data lambat.
    setViewMode('dashboard');
    void loadDashboardData(authedUser).catch((error) => {
      console.error('Gagal memuat sebagian data dashboard:', error);
    });
  };

  const handleLogout = () => {
    setAuthToken(null);
    setUser(null);
    setViewMode('frontpage');
    setLiveToast(null);
  };

  const handleRefreshAll = async () => {
    await loadFrontpage();
    if (user) {
      const [meRes] = await Promise.all([
        apiFetch<{ user: AuthUser }>('/api/auth/me').catch(() => null),
        loadDashboardData(user),
      ]);
      if (meRes?.user) {
        setUser(meRes.user);
      }
    }
  };

  const handleMarkNotificationRead = async (id: string) => {
    await apiFetch(`/api/notifications/${id}/read`, { method: 'PATCH' });
    if (user) {
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === id && !n.readBy.includes(user.id)
            ? { ...n, readBy: [...n.readBy, user.id] }
            : n
        )
      );
    }
  };

  if (viewMode === 'frontpage' || !user) {
    return (
      <>
        <FrontpagePortal
          tahunAkademikAktif={frontpageData.tahunAkademikAktif}
          stats={frontpageData.stats}
          articles={frontpageData.articles}
          announcements={frontpageData.announcements}
          onOpenAuth={() => setAuthModalOpen(true)}
          onOpenPmb={() => setPmbModalOpen(true)}
          isLoggedIn={Boolean(user)}
          onEnterDashboard={() => setViewMode('dashboard')}
        />
        <AuthModal
          open={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onAuthenticated={handleAuthenticated}
        />
        <PmbRegistrationModal
          open={pmbModalOpen}
          onClose={() => setPmbModalOpen(false)}
          onSubmitted={handleRefreshAll}
        />
      </>
    );
  }

  const studentProfile =
    students.find((s) => s.id === user.linkedProfileId || s.userId === user.id) ||
    students[0] ||
    null;
  const lecturerProfile =
    lecturers.find((l) => l.id === user.linkedProfileId || l.userId === user.id) ||
    lecturers[0] ||
    null;

  const effectivePhotoUrl =
    user.role === 'mahasiswa'
      ? studentProfile?.photoUrl || user.photoUrl
      : user.role === 'dosen'
      ? lecturerProfile?.photoUrl || user.photoUrl
      : user.photoUrl;

  const shellUser: AuthUser = { ...user, photoUrl: effectivePhotoUrl };

  const studentNav: NavItem[] = [
    { id: 'ringkasan', label: 'Ringkasan Akademik', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'krs', label: 'KRS Online', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'tugas', label: 'Upload Tugas', icon: <FileText className="w-4 h-4" /> },
    { id: 'jadwal', label: 'Jadwal Kuliah', icon: <Calendar className="w-4 h-4" /> },
    { id: 'transkrip', label: 'KHS & Transkrip Nilai', icon: <Award className="w-4 h-4" /> },
    { id: 'ektm', label: 'e-KTM', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'pembayaran', label: 'Pembayaran UKT', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'perpustakaan', label: 'Perpustakaan Online', icon: <BookMarked className="w-4 h-4" /> },
    { id: 'laporan', label: 'Laporan & Cetak', icon: <FileText className="w-4 h-4" /> },
    { id: 'profil', label: 'Biodata & Alamat', icon: <UserCheck className="w-4 h-4" /> },
  ];

  const lecturerNav: NavItem[] = [
    { id: 'ringkasan', label: 'Beranda Dosen', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'validasi_krs', label: 'Validasi KRS PA', icon: <CheckSquare className="w-4 h-4" /> },
    { id: 'input_nilai', label: 'Input Nilai Online', icon: <PenLine className="w-4 h-4" /> },
    { id: 'tugas', label: 'Tugas Mahasiswa', icon: <FileText className="w-4 h-4" /> },
    { id: 'jadwal', label: 'Jadwal Mengajar', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'perpustakaan', label: 'Perpustakaan Online', icon: <BookMarked className="w-4 h-4" /> },
    { id: 'pmb', label: 'Data Pendaftar PMB', icon: <UserPlus className="w-4 h-4" /> },
    { id: 'laporan', label: 'Laporan & Cetak', icon: <FileText className="w-4 h-4" /> },
    { id: 'profil', label: 'Biodata & Pendidikan', icon: <UserCheck className="w-4 h-4" /> },
  ];

  const adminNav: NavItem[] = [
    {
      id: 'rekapitulasi',
      label: 'Rekapitulasi & Ekspor',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    { id: 'laporan', label: 'Pusat Laporan', icon: <FileText className="w-4 h-4" /> },
    { id: 'pmb', label: 'Pendaftaran PMB', icon: <UserPlus className="w-4 h-4" /> },
    { id: 'perpustakaan', label: 'Perpustakaan Online', icon: <BookMarked className="w-4 h-4" /> },
    { id: 'artikel', label: 'Artikel Frontpage', icon: <FileEdit className="w-4 h-4" /> },
    { id: 'notifikasi', label: 'Pengumuman Real-Time', icon: <BellRing className="w-4 h-4" /> },
    { id: 'pengguna', label: 'Manajemen Pengguna', icon: <Shield className="w-4 h-4" /> },
    { id: 'master_data', label: 'Master Data Kampus', icon: <Database className="w-4 h-4" /> },
    { id: 'sistem', label: 'Sistem & Payload Database', icon: <Database className="w-4 h-4" /> },
  ];

  const activeNavItems =
    user.role === 'admin' ? adminNav : user.role === 'dosen' ? lecturerNav : studentNav;
  const activeTab =
    user.role === 'admin' ? adminTab : user.role === 'dosen' ? lecturerTab : studentTab;

  const handleSelectTab = (tabId: string) => {
    if (user.role === 'admin') setAdminTab(tabId as AdminTab);
    else if (user.role === 'dosen') setLecturerTab(tabId as LecturerTab);
    else setStudentTab(tabId as StudentTab);
  };

  return (
    <>
      <DashboardShell
        user={shellUser}
        lecturerGender={user.role === 'dosen' ? lecturerProfile?.jenisKelamin : undefined}
        lecturerFullName={user.role === 'dosen' ? lecturerProfile?.nama : undefined}
        lecturerTitle={user.role === 'dosen' ? lecturerProfile?.gelar : undefined}
        navItems={activeNavItems}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        notifications={notifications}
        onMarkRead={handleMarkNotificationRead}
        liveToast={liveToast}
        onDismissToast={() => setLiveToast(null)}
        onOpenFrontpage={() => setViewMode('frontpage')}
        onLogout={handleLogout}
      >
        {user.role === 'mahasiswa' && (
          <StudentWorkspace
            activeTab={studentTab}
            onSelectTab={setStudentTab}
            userName={user.name}
            loginUsername={user.username || user.email || ''}
            student={studentProfile}
            lecturers={lecturers}
            courses={courses}
            prodiList={prodiList}
            krsList={krsList}
            grades={grades}
            payments={payments}
            libraryResources={libraryResources}
            assignmentSubmissions={assignmentSubmissions}
            onViewLecturer={(lecturer) => setProfileTarget({ type: 'lecturer', lecturer })}
            onRefresh={handleRefreshAll}
          />
        )}

        {user.role === 'dosen' && (
          <LecturerWorkspace
            activeTab={lecturerTab}
            onSelectTab={setLecturerTab}
            userName={user.name}
            loginUsername={user.username || user.email || ''}
            lecturer={lecturerProfile}
            lecturers={lecturers}
            courses={courses}
            prodiList={prodiList}
            students={students}
            krsList={krsList}
            grades={grades}
            libraryResources={libraryResources}
            assignmentSubmissions={assignmentSubmissions}
            pmbApplications={pmbApplications}
            onViewStudent={(student) => setProfileTarget({ type: 'student', student })}
            onRefresh={handleRefreshAll}
          />
        )}

        {user.role === 'admin' && (
          <AdminWorkspace
            activeTab={adminTab}
            userName={user.name}
            report={report}
            articles={articles}
            notifications={notifications}
            users={users}
            students={students}
            lecturers={lecturers}
            prodiList={prodiList}
            classes={classes}
            courses={courses}
            krsList={krsList}
            grades={grades}
            payments={payments}
            pmbApplications={pmbApplications}
            libraryResources={libraryResources}
            onViewStudent={(student) => setProfileTarget({ type: 'student', student })}
            onViewLecturer={(lecturer) => setProfileTarget({ type: 'lecturer', lecturer })}
            onRefresh={handleRefreshAll}
          />
        )}
      </DashboardShell>

      <UserProfileModal
        target={profileTarget}
        lecturers={lecturers}
        onClose={() => setProfileTarget(null)}
        onSelectLecturer={(lecturer) => setProfileTarget({ type: 'lecturer', lecturer })}
      />
    </>
  );
}
