export type UserRole = 'admin' | 'dosen' | 'mahasiswa';

export interface CascadingAddress {
  alamatJalan: string;
  rtRw: string;
  kelurahanDesa: string;
  kecamatan: string;
  kabupatenKota: string;
  provinsi: string;
  kodePos: string;
}

export interface AuthUser {
  id: string;
  username?: string;
  email: string;
  name: string;
  role: UserRole;
  active: boolean;
  linkedProfileId?: string;
  photoUrl?: string;
  createdAt: string;
}

export interface LecturerEducation {
  sma: { namaSekolah: string; jurusan: string; tahunLulus: string };
  s1: { perguruanTinggi: string; programStudi: string; tahunLulus: string };
  s2: { perguruanTinggi: string; programStudi: string; tahunLulus: string };
  s3: { perguruanTinggi: string; programStudi: string; tahunLulus: string };
}

export interface Lecturer {
  id: string;
  userId?: string;
  nidn: string;
  noKK?: string;
  nik?: string;
  nama: string;
  gelar: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
  email: string;
  telepon: string;
  prodi: string;
  jabatanFungsional: string;
  isDosenPA: boolean;
  photoUrl?: string;
  alamat: CascadingAddress;
  riwayatPendidikan: LecturerEducation;
}

export interface Student {
  id: string;
  userId?: string;
  nim: string;
  noKK?: string;
  nik?: string;
  tahunMasuk?: number;
  nama: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
  email: string;
  telepon: string;
  prodi: string;
  angkatan: number;
  semesterAktif: number;
  ipsSebelumnya: number;
  ipkKumulatif: number;
  totalSksLulus: number;
  statusAkademik: 'Aktif' | 'Cuti' | 'Lulus';
  dosenPaId: string;
  photoUrl?: string;
  alamat: CascadingAddress;
  namaAyah: string;
  alamatAyah: string;
  pekerjaanOrtu: string;
  namaIbu: string;
  alamatIbu: string;
  asalSekolah: string;
  alamatSekolah: string;
  asalJurusan: string;
  tahunKelulusan: string;
}

export interface PmbApplication {
  id: string;
  noPendaftaran: string;
  nama: string;
  jenisKelamin: 'Laki-laki' | 'Perempuan';
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
  email: string;
  telepon: string;
  alamat: CascadingAddress;
  namaAyah: string;
  alamatAyah: string;
  pekerjaanOrtu: string;
  namaIbu: string;
  alamatIbu: string;
  asalSekolah: string;
  alamatSekolah: string;
  asalJurusan: string;
  tahunKelulusan: string;
  prodi: string;
  statusSeleksi: 'menunggu' | 'diterima' | 'ditolak';
  createdAt: string;
}

export interface AssignmentSubmission {
  id: string;
  studentId: string;
  studentName: string;
  nim: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  lecturerId: string;
  title: string;
  description: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  mimeType: string;
  filePath: string;
  uploadedAt: string;
}

export interface LibraryResource {
  id: string;
  judul: string;
  penulis: string;
  kategori: 'Buku Ajar' | 'Jurnal Ilmiah' | 'Modul Kuliah' | 'Skripsi & Karya Ilmiah' | 'Panduan Akademik';
  prodi: string;
  mataKuliahTerkait?: string[];
  tahunTerbit: number;
  deskripsi: string;
  fileName: string;
  fileType: 'PDF' | 'TXT' | 'DOCX' | 'LAINNYA';
  fileSizeLabel: string;
  contentBody: string;
  fileBase64?: string;
  mimeType?: string;
  uploadedBy: string;
  uploadedAt: string;
  downloadCount: number;
}

export interface StudyProgram {
  id: string;
  kode: string;
  nama: string;
  jenjang: 'D3' | 'S1' | 'S2';
  akreditasi: string;
  ketuaProdiId: string;
  gelarLulusan: string;
  kuotaMahasiswa: number;
  status: 'Aktif' | 'Nonaktif';
}

export interface AcademicYear {
  id: string;
  tahunAkademik: string;
  semesters: number[];
  isActive: boolean;
}

export interface AcademicClass {
  id: string;
  kode: string;
  nama: string;
  prodi: string;
  semester: number;
  tahunAkademik: string;
  waliDosenId: string;
  ruangDefault: string;
  kapasitas: number;
  status: 'Aktif' | 'Nonaktif';
}

export interface Course {
  id: string;
  kode: string;
  nama: string;
  sks: number;
  semester: number;
  prodi: string;
  kelas: string;
  hari: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';
  jamMulai: string;
  jamSelesai: string;
  ruang: string;
  dosenId: string;
  kuota: number;
  terisi: number;
}

export interface KrsValidationCheck {
  code: string;
  label: string;
  passed: boolean;
  detail: string;
}

export type KrsStatus = 'draft' | 'menunggu_pa' | 'disetujui' | 'ditolak';

export interface KrsRecord {
  id: string;
  studentId: string;
  nim: string;
  studentName: string;
  prodi: string;
  dosenPaId: string;
  semester: number;
  tahunAkademik: string;
  ipsSebelumnya: number;
  maxSksAllowed: number;
  totalSks: number;
  courseIds: string[];
  status: KrsStatus;
  autoValidationPassed: boolean;
  autoValidationMode: string;
  validationChecks: KrsValidationCheck[];
  catatanPA: string;
  submittedAt: string;
  validatedAt?: string;
  validatedBy?: string;
}

export type GradeLetter = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'D' | 'E';

export interface GradeRecord {
  id: string;
  studentId: string;
  courseId: string;
  courseCode: string;
  courseName: string;
  sks: number;
  semester: number;
  tahunAkademik: string;
  tugas: number;
  uts: number;
  uas: number;
  nilaiAkhir: number;
  nilaiHuruf: GradeLetter;
  bobotMutu: number;
  published: boolean;
  updatedAt: string;
  updatedBy: string;
}

export type PaymentStatus = 'belum_bayar' | 'menunggu_verifikasi' | 'lunas';

export interface TuitionPayment {
  id: string;
  studentId: string;
  nim: string;
  studentName: string;
  prodi: string;
  semester: number;
  tahunAkademik: string;
  komponen: string;
  nominal: number;
  jatuhTempo: string;
  status: PaymentStatus;
  metode?: string;
  virtualAccount: string;
  referensiBayar?: string;
  paidAt?: string;
  verifiedAt?: string;
}

export type ArticleStatus = 'draft' | 'published';

export interface FrontpageArticle {
  id: string;
  slug: string;
  judul: string;
  ringkasan: string;
  kontenHtml: string;
  kategori: 'Akademik' | 'Kemahasiswaan' | 'Riset & Inovasi' | 'Pengumuman' | 'Beasiswa';
  coverImage: string;
  penulis: string;
  status: ArticleStatus;
  featured: boolean;
  publishedAt: string;
  updatedAt: string;
}

export type NotificationPriority = 'penting' | 'akademik' | 'keuangan';

export interface CampusNotification {
  id: string;
  judul: string;
  pesan: string;
  prioritas: NotificationPriority;
  targetRole: 'semua' | UserRole;
  targetUserId?: string;
  pengirim: string;
  createdAt: string;
  readBy: string[];
}

export interface AcademicSummaryReport {
  generatedAt: string;
  tahunAkademikAktif: string;
  overview: {
    totalMahasiswa: number;
    totalDosen: number;
    totalMataKuliah: number;
    rataRataIpk: number;
    krsDiajukan: number;
    krsDisetujui: number;
    krsMenunggu: number;
    krsDitolak: number;
    uktLunasCount: number;
    uktTotalNominal: number;
    uktTerbayarNominal: number;
  };
  prodiBreakdown: {
    prodi: string;
    jumlahMahasiswa: number;
    rataIpk: number;
    rataSks: number;
    persentaseLunasUkt: number;
  }[];
  studentDetails: {
    nim: string;
    nama: string;
    prodi: string;
    semesterAktif: number;
    ipsSebelumnya: number;
    ipkKumulatif: number;
    totalSksLulus: number;
    sksDiambil: number;
    maxSks: number;
    statusKrs: string;
    statusUkt: string;
    dosenPaNama: string;
    kotaAsal: string;
  }[];
}
