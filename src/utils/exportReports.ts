import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import writeXlsxFile, { type Row } from 'write-excel-file/browser';
import type {
  AcademicSummaryReport,
  GradeRecord,
  KrsRecord,
  Lecturer,
  StudyProgram,
  Course,
  PmbApplication,
  Student,
  TuitionPayment,
} from '../types/siakad';
import { formatRupiah, getPredikatIpk } from './academicLogic';
import campusLogoUrl from '../assets/images/logo.png';

const CAMPUS_LOGO_URL = campusLogoUrl;
let cachedLogoDataUrl: string | null = null;

async function getCampusLogoDataUrl(): Promise<string | null> {
  if (cachedLogoDataUrl) return cachedLogoDataUrl;
  try {
    const res = await fetch(CAMPUS_LOGO_URL);
    if (!res.ok) return null;
    const blob = await res.blob();
    const dataUrl = await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
    if (dataUrl) cachedLogoDataUrl = dataUrl;
    return dataUrl;
  } catch {
    return null;
  }
}

/**
 * Menggambar Kop Surat Resmi STIT Darul Ilmi Tasikmalaya disertai Logo Kampus
 * Mengembalikan koordinat Y awal konten di bawah garis Kop Surat.
 */
async function drawCampusKopSurat(doc: jsPDF): Promise<number> {
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 14;
  const logoSize = pageWidth > 220 ? 22 : pageWidth < 160 ? 15 : 20;
  const logoX = marginX;
  const logoY = 10;

  const logoDataUrl = await getCampusLogoDataUrl();
  if (logoDataUrl) {
    try {
      doc.addImage(logoDataUrl, 'PNG', logoX, logoY, logoSize, logoSize);
    } catch {
      // Abaikan jika gagal decode image di jsPDF
    }
  }

  const textCenterX = (pageWidth + logoX + logoSize) / 2;
  const isSmallPage = pageWidth < 170;

  doc.setTextColor(6, 78, 59); // #064E3B hijau tua kampus
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(isSmallPage ? 8.5 : 11);
  doc.text('SEKOLAH TINGGI ILMU TARBIYAH', textCenterX, isSmallPage ? 13.5 : 14.5, {
    align: 'center',
  });

  doc.setTextColor(4, 120, 87); // #047857 hijau utama
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(isSmallPage ? 11 : 14.5);
  doc.text('STIT  DARUL ILMI TASIKMALAYA', textCenterX, isSmallPage ? 18.5 : 20.5, {
    align: 'center',
  });

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(isSmallPage ? 7 : 9);
  doc.text(
    'SK Menteri Agama Republik Indonesia No. 536 Tahun 2026',
    textCenterX,
    isSmallPage ? 23 : 25.8,
    { align: 'center' }
  );
  doc.setFontSize(isSmallPage ? 6.5 : 8.5);
  doc.text(
    'Alamat: Jl. Cirahayu Sindangraja Jamanis Tasikmalaya Jawa Barat 46175',
    textCenterX,
    isSmallPage ? 26.8 : 30.2,
    { align: 'center' }
  );

  const lineY = isSmallPage ? 30 : 34;
  // Garis Kop Surat Ganda (Hijau Kampus + Emas Halus)
  doc.setDrawColor(4, 120, 87);
  doc.setLineWidth(0.9);
  doc.line(marginX, lineY, pageWidth - marginX, lineY);

  doc.setDrawColor(234, 179, 8);
  doc.setLineWidth(0.35);
  doc.line(marginX, lineY + 1.2, pageWidth - marginX, lineY + 1.2);

  doc.setTextColor(15, 23, 42);
  return lineY + 7;
}

export async function exportAcademicReportPdf(report: AcademicSummaryReport): Promise<void> {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const startContentY = await drawCampusKopSurat(doc);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text(
    `LAPORAN REKAPITULASI AKADEMIK & KEUANGAN UKT — TAHUN AKADEMIK ${report.tahunAkademikAktif}`,
    14,
    startContentY
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100);
  doc.text(
    `Dicetak pada: ${new Date(report.generatedAt).toLocaleString('id-ID')}`,
    14,
    startContentY + 5
  );
  doc.setTextColor(15, 23, 42);

  autoTable(doc, {
    startY: startContentY + 9,
    head: [
      [
        'Total Mahasiswa',
        'Total Dosen',
        'Mata Kuliah',
        'Rata-rata IPK',
        'KRS Disetujui',
        'KRS Menunggu PA',
        'UKT Terbayar',
      ],
    ],
    body: [
      [
        String(report.overview.totalMahasiswa),
        String(report.overview.totalDosen),
        String(report.overview.totalMataKuliah),
        report.overview.rataRataIpk.toFixed(2),
        String(report.overview.krsDisetujui),
        String(report.overview.krsMenunggu),
        `${formatRupiah(report.overview.uktTerbayarNominal)} / ${formatRupiah(
          report.overview.uktTotalNominal
        )}`,
      ],
    ],
    theme: 'grid',
    headStyles: { fillColor: [4, 120, 87], textColor: 255, fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5 },
  });

  const afterOverviewY =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 70;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Ringkasan Per Program Studi', 14, afterOverviewY + 8);

  autoTable(doc, {
    startY: afterOverviewY + 11,
    head: [['Program Studi', 'Jumlah Mahasiswa', 'Rata-rata IPK', 'Rata-rata SKS', 'Kelunasan UKT']],
    body: report.prodiBreakdown.map((p) => [
      p.prodi,
      String(p.jumlahMahasiswa),
      p.rataIpk.toFixed(2),
      p.rataSks.toFixed(1),
      `${p.persentaseLunasUkt}%`,
    ]),
    theme: 'striped',
    headStyles: { fillColor: [6, 78, 59], textColor: 255, fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5 },
  });

  const afterProdiY =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 110;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Rekapitulasi Akademik Mahasiswa', 14, afterProdiY + 8);

  autoTable(doc, {
    startY: afterProdiY + 11,
    head: [
      [
        'NIM',
        'Nama Mahasiswa',
        'Program Studi',
        'Smt',
        'IPS Lalu',
        'IPK',
        'SKS KRS / Maks',
        'Status KRS',
        'Status UKT',
        'Dosen PA',
      ],
    ],
    body: report.studentDetails.map((s) => [
      s.nim,
      s.nama,
      s.prodi,
      String(s.semesterAktif),
      s.ipsSebelumnya.toFixed(2),
      s.ipkKumulatif.toFixed(2),
      `${s.sksDiambil} / ${s.maxSks}`,
      s.statusKrs,
      s.statusUkt,
      s.dosenPaNama,
    ]),
    theme: 'grid',
    headStyles: { fillColor: [4, 120, 87], textColor: 255, fontSize: 8 },
    bodyStyles: { fontSize: 8 },
  });

  doc.save(
    `Rekapitulasi_Akademik_STIT_Darul_Ilmi_${new Date().toISOString().slice(0, 10)}.pdf`
  );
}

export async function exportAcademicReportExcel(report: AcademicSummaryReport): Promise<void> {
  const kopRow1: Row = [
    {
      value: 'SEKOLAH TINGGI ILMU TARBIYAH - STIT  DARUL ILMI TASIKMALAYA',
      fontWeight: 'bold',
      backgroundColor: '#064E3B',
      textColor: '#FFFFFF',
    },
    { value: '', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: '', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: '', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: '', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
  ];
  const kopRow2: Row = [
    {
      value:
        'SK Menteri Agama Republik Indonesia No. 536 Tahun 2026 | Alamat: Jl. Cirahayu Sindangraja Jamanis Tasikmalaya Jawa Barat 46175',
      fontWeight: 'bold',
      textColor: '#047857',
    },
    { value: '' },
    { value: '' },
    { value: '' },
    { value: '' },
  ];

  const prodiHeaders: Row = [
    { value: 'Program Studi', fontWeight: 'bold', backgroundColor: '#047857', textColor: '#FFFFFF' },
    { value: 'Jumlah Mahasiswa', fontWeight: 'bold', backgroundColor: '#047857', textColor: '#FFFFFF' },
    { value: 'Rata-rata IPK', fontWeight: 'bold', backgroundColor: '#047857', textColor: '#FFFFFF' },
    { value: 'Rata-rata SKS', fontWeight: 'bold', backgroundColor: '#047857', textColor: '#FFFFFF' },
    { value: 'Kelunasan UKT (%)', fontWeight: 'bold', backgroundColor: '#047857', textColor: '#FFFFFF' },
  ];

  const prodiRows: Row[] = report.prodiBreakdown.map((p) => [
    { type: String, value: p.prodi },
    { type: Number, value: p.jumlahMahasiswa },
    { type: Number, value: p.rataIpk },
    { type: Number, value: p.rataSks },
    { type: Number, value: p.persentaseLunasUkt },
  ]);

  const studentHeaders: Row = [
    { value: 'NIM', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'Nama Mahasiswa', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'Program Studi', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'Semester', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'IPS Lalu', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'IPK Kumulatif', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'SKS Lulus', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'SKS Diambil', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'Maks SKS', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'Status KRS', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'Status UKT', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'Dosen PA', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
    { value: 'Kota/Kabupaten Asal', fontWeight: 'bold', backgroundColor: '#064E3B', textColor: '#FFFFFF' },
  ];

  const studentRows: Row[] = report.studentDetails.map((s) => [
    { type: String, value: s.nim },
    { type: String, value: s.nama },
    { type: String, value: s.prodi },
    { type: Number, value: s.semesterAktif },
    { type: Number, value: s.ipsSebelumnya },
    { type: Number, value: s.ipkKumulatif },
    { type: Number, value: s.totalSksLulus },
    { type: Number, value: s.sksDiambil },
    { type: Number, value: s.maxSks },
    { type: String, value: s.statusKrs },
    { type: String, value: s.statusUkt },
    { type: String, value: s.dosenPaNama },
    { type: String, value: s.kotaAsal },
  ]);

  await writeXlsxFile([
    {
      sheet: 'Ringkasan Prodi',
      data: [kopRow1, kopRow2, prodiHeaders, ...prodiRows],
      columns: [
        { width: 38 },
        { width: 18 },
        { width: 16 },
        { width: 16 },
        { width: 18 },
      ],
    },
    {
      sheet: 'Rekapitulasi Mahasiswa',
      data: [studentHeaders, ...studentRows],
      columns: [
        { width: 16 },
        { width: 24 },
        { width: 34 },
        { width: 10 },
        { width: 12 },
        { width: 14 },
        { width: 12 },
        { width: 12 },
        { width: 12 },
        { width: 16 },
        { width: 16 },
        { width: 28 },
        { width: 26 },
      ],
    },
  ]).toFile(
    `Rekapitulasi_Akademik_STIT_Darul_Ilmi_${new Date().toISOString().slice(0, 10)}.xlsx`
  );
}

export async function exportTranscriptPdf(
  student: Student,
  grades: GradeRecord[]
): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const startY = await drawCampusKopSurat(doc);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('TRANSKRIP NILAI AKADEMIK SEMENTARA', 105, startY, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Nama Mahasiswa : ${student.nama}`, 14, startY + 9);
  doc.text(`NIM            : ${student.nim}`, 14, startY + 14);
  doc.text(`Program Studi  : ${student.prodi}`, 14, startY + 19);
  doc.text(`Semester Aktif : ${student.semesterAktif}`, 122, startY + 9);
  doc.text(`IPK Kumulatif  : ${student.ipkKumulatif.toFixed(2)}`, 122, startY + 14);
  doc.text(`Predikat       : ${getPredikatIpk(student.ipkKumulatif)}`, 122, startY + 19);

  const publishedGrades = grades
    .filter((g) => g.published)
    .sort((a, b) => a.semester - b.semester);

  autoTable(doc, {
    startY: startY + 25,
    head: [['Smt', 'Kode MK', 'Mata Kuliah', 'SKS', 'Nilai Akhir', 'Huruf', 'Mutu (KxN)']],
    body: publishedGrades.length ? publishedGrades.map((g) => [
      String(g.semester),
      g.courseCode,
      g.courseName,
      String(g.sks),
      g.nilaiAkhir.toFixed(1),
      g.nilaiHuruf,
      (g.bobotMutu * g.sks).toFixed(2),
    ]) : [['-', '-', 'Belum ada nilai yang dipublikasikan.', '-', '-', '-', '-']],
    theme: 'grid',
    headStyles: { fillColor: [4, 120, 87], textColor: 255, fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5 },
  });

  const finalY =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 180;
  doc.setFontSize(8.5);
  doc.text(
    `Tasikmalaya, ${new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}`,
    135,
    finalY + 14
  );
  doc.setFont('helvetica', 'bold');
  doc.text('Bagian Akademik STIT Darul Ilmi Tasikmalaya', 135, finalY + 19);

  doc.save(`Transkrip_${student.nim}_${student.nama.replace(/\s+/g, '_')}.pdf`);
}

export async function exportKrsPdf(
  krs: KrsRecord,
  student: Student | undefined,
  courses: Course[],
  lecturers: Lecturer[],
  prodiList: StudyProgram[]
): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const startY = await drawCampusKopSurat(doc);
  const safeStudent = student;
  // Data KRS lama dapat tersimpan sebagai array, JSON string, kode MK, atau object referensi.
  let courseRefs: unknown[] = [];
  if (Array.isArray(krs.courseIds)) {
    courseRefs = krs.courseIds;
  } else if (typeof (krs as unknown as { courseIds?: unknown }).courseIds === 'string') {
    const raw = String((krs as unknown as { courseIds: string }).courseIds).trim();
    try {
      const parsed: unknown = JSON.parse(raw);
      courseRefs = Array.isArray(parsed) ? parsed : raw.split(/[;,|]/).map((value) => value.trim()).filter(Boolean);
    } catch {
      courseRefs = raw.split(/[;,|]/).map((value) => value.trim()).filter(Boolean);
    }
  }
  const normalizeRef = (value: unknown) => String(value ?? '').trim().toLowerCase();
  const selectedCourses = courseRefs
    .map((ref) => {
      let keys: string[] = [];
      if (typeof ref === 'string' || typeof ref === 'number') keys = [String(ref)];
      else if (ref && typeof ref === 'object') {
        const item = ref as Record<string, unknown>;
        keys = [item.id, item.courseId, item.course_id, item.kode, item.code, item.courseCode, item.nama, item.name]
          .filter((value) => value !== undefined && value !== null && String(value).trim() !== '')
          .map(String);
      }
      return courses.find((course) =>
        keys.some((key) => normalizeRef(course.id) === normalizeRef(key) ||
          normalizeRef(course.kode) === normalizeRef(key) ||
          normalizeRef(course.nama) === normalizeRef(key))
      );
    })
    .filter((course, index, all): course is Course =>
      Boolean(course) && all.findIndex((item) => item?.id === course?.id) === index
    );
  const calculatedSks = selectedCourses.reduce((sum, course) => sum + (Number(course.sks) || 0), 0);
  const totalSks = calculatedSks || Number(krs.totalSks) || 0;
  const dosenPa = lecturers.find((lecturer) => lecturer.id === (safeStudent?.dosenPaId || krs.dosenPaId));
  const normalizeProdiName = (value: string) => value.trim().toLowerCase().replace(/\s*\(mpi\)\s*$/i, '').replace(/\s+/g, ' ');
  const targetProdi = krs.prodi || safeStudent?.prodi || '';
  const prodi = prodiList.find((item) => normalizeProdiName(item.nama) === normalizeProdiName(targetProdi))
    || (prodiList.length === 1 ? prodiList[0] : undefined);
  const ketuaById = prodi?.ketuaProdiId
    ? lecturers.find((lecturer) => lecturer.id === prodi.ketuaProdiId)
    : undefined;
  const ketuaCandidates = lecturers.filter((lecturer) =>
    /ketua\s*prodi/i.test(lecturer.jabatanFungsional || '') &&
    normalizeProdiName(lecturer.prodi || '') === normalizeProdiName(prodi?.nama || targetProdi)
  );
  const namedKetua = lecturers.find((lecturer) => normalizeProdiName(lecturer.nama).replace(/^hj\.?\s*/i, '') === 'dedeh holipah');
  const ketuaProdi = ketuaById || (ketuaCandidates.length === 1 ? ketuaCandidates[0] : undefined) || namedKetua;
  const lecturerName = (lecturer?: Lecturer) =>
    lecturer ? [lecturer.nama, lecturer.gelar].filter(Boolean).join(', ') : 'Belum ditetapkan';

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('KARTU RENCANA STUDI (KRS)', 105, startY, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Tahun Akademik: ${krs.tahunAkademik || '-'}  |  Semester: ${krs.semester ?? '-'}`, 14, startY + 8);
  doc.text(`Nama Mahasiswa: ${safeStudent?.nama || krs.studentName || '-'}`, 14, startY + 14);
  doc.text(`NIM: ${safeStudent?.nim || krs.nim || '-'}`, 14, startY + 19);
  doc.text(`Program Studi: ${krs.prodi || safeStudent?.prodi || '-'}`, 14, startY + 24);
  doc.text(`Jumlah Mata Kuliah: ${selectedCourses.length}`, 14, startY + 31);
  doc.text(`Total SKS Diambil: ${totalSks} SKS`, 105, startY + 31);
  const statusLabel = krs.status === 'disetujui'
    ? 'DISETUJUI'
    : krs.status === 'menunggu_pa'
      ? 'MENUNGGU VALIDASI PA'
      : krs.status === 'ditolak'
        ? 'DITOLAK'
        : 'DRAFT';
  doc.setFont('helvetica', 'bold');
  doc.text(`STATUS PENGAJUAN KRS: ${statusLabel}`, 14, startY + 38);
  doc.setFont('helvetica', 'normal');

  autoTable(doc, {
    startY: startY + 43,
    head: [['No.', 'Kode MK', 'Mata Kuliah', 'SKS', 'Semester', 'Hari / Waktu']],
    body: selectedCourses.length ? selectedCourses.map((course, index) => [
      String(index + 1),
      course.kode || '-',
      course.nama || '-',
      String(Number(course.sks) || 0),
      String(course.semester ?? krs.semester ?? '-'),
      [course.hari, course.jamMulai && course.jamSelesai ? `${course.jamMulai}-${course.jamSelesai}` : ''].filter(Boolean).join(' / ') || '-',
    ]) : [['-', '-', 'Data mata kuliah tidak ditemukan pada master data. Periksa kembali pilihan KRS.', '-', '-', '-']],
    theme: 'grid',
    headStyles: { fillColor: [4, 120, 87], textColor: 255, fontSize: 8.5 },
    bodyStyles: { fontSize: 8.5 },
    foot: [['', '', 'TOTAL SKS', String(totalSks), '', '']],
    footStyles: { fontStyle: 'bold', fillColor: [236, 253, 245], textColor: [6, 78, 59] },
    didParseCell: (data) => {
      if (data.section === 'body' && data.row.index === -1) data.cell.styles.fontStyle = 'bold';
    },
  });

  const finalY = (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? startY + 95;
  const signatureY = Math.min(finalY + 22, 245);
  doc.setFontSize(8.5);
  doc.text(`Tasikmalaya, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`, 105, finalY + 12, { align: 'center' });
  doc.text('Mengetahui,', 14, signatureY);
  doc.text('Dosen Pembimbing Akademik / Dosen Wali', 14, signatureY + 5);
  doc.text('Ketua Program Studi', 125, signatureY + 5);
  doc.setFont('helvetica', 'bold');
  doc.text(lecturerName(dosenPa), 14, signatureY + 27);
  doc.text(lecturerName(ketuaProdi), 125, signatureY + 27);
  doc.setFont('helvetica', 'normal');
  doc.text(dosenPa?.nidn ? `NIDN. ${dosenPa.nidn}` : 'NIDN. -', 14, signatureY + 32);
  doc.text(ketuaProdi?.nidn ? `NIDN. ${ketuaProdi.nidn}` : 'NIDN. -', 125, signatureY + 32);

  doc.save(`KRS_${safeStudent?.nim || krs.nim || 'Mahasiswa'}_Smt${krs.semester || ''}.pdf`);
}

export async function exportMasterKrsReportPdf(report: {
  title: string;
  generatedAt: string;
  fields: Record<string, string | number>;
  headers: string[];
  rows: Record<string, string | number>[];
}): Promise<void> {
  // Layout KRS dikunci pada satu halaman A4 portrait.
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const startY = await drawCampusKopSurat(doc);
  const f = report.fields;
  const rowCount = report.rows.length;
  const compact = rowCount > 10;
  const tableFontSize = rowCount > 18 ? 5.8 : rowCount > 14 ? 6.2 : compact ? 6.8 : 7.5;
  const cellPadding = rowCount > 18 ? 0.65 : rowCount > 14 ? 0.8 : 1.05;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(6, 78, 59);
  doc.text('KARTU RENCANA STUDI (KRS)', 105, startY, { align: 'center' });
  doc.setTextColor(15, 23, 42);

  const left = [
    ['Nama Mahasiswa', String(f.namaMahasiswa || '-')],
    ['NIM', String(f.nim || '-')],
    ['Program Studi', String(f.prodi || 'Manajemen Pendidikan Islam (MPI)')],
    ['Tahun Akademik / Semester', String(f.tahunAkademik || '-') + ' / ' + String(f.semester || '-')],
  ];
  autoTable(doc, {
    startY: startY + 4,
    body: left,
    theme: 'plain',
    styles: { fontSize: compact ? 7.2 : 8, cellPadding: compact ? 0.65 : 0.9, minCellHeight: 3.5 },
    columnStyles: { 0: { cellWidth: 39, fontStyle: 'bold' }, 1: { cellWidth: 115 } },
    margin: { left: 14, right: 14 },
  });
  const infoY = (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? startY + 24;
  autoTable(doc, {
    startY: infoY + 2,
    head: [['No.', 'Kode MK', 'Nama Mata Kuliah', 'Nama Dosen', 'Jadwal Kuliah', 'SKS']],
    body: report.rows.map((row, index) => [
      String(row.nomor ?? index + 1),
      String(row.kode ?? '-'),
      String(row.mataKuliah ?? '-'),
      String(row.dosen ?? 'Belum ditetapkan'),
      String(row.jadwal ?? 'Belum dijadwalkan'),
      String(row.sks ?? 0),
    ]),
    foot: [['', '', '', '', 'TOTAL SKS DIAMBIL', String(f.totalSks ?? 0)]],
    showFoot: 'lastPage',
    theme: 'grid',
    pageBreak: 'avoid',
    rowPageBreak: 'avoid',
    styles: { fontSize: tableFontSize, cellPadding, overflow: 'linebreak', valign: 'middle', minCellHeight: 4 },
    headStyles: { fillColor: [4, 120, 87], textColor: 255, fontStyle: 'bold', halign: 'center', fontSize: tableFontSize },
    footStyles: { fillColor: [236, 253, 245], textColor: [6, 78, 59], fontStyle: 'bold', fontSize: tableFontSize },
    columnStyles: {
      0: { cellWidth: 8, halign: 'center' },
      1: { cellWidth: 16 },
      2: { cellWidth: 42 },
      3: { cellWidth: 34 },
      4: { cellWidth: 62 },
      5: { cellWidth: 12, halign: 'center' },
    },
    margin: { left: 14, right: 14, bottom: 53 },
  });

  const finalY = (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? infoY + 30;
  // Jangan membuat halaman tanda tangan baru; seluruh blok tanda tangan berada di halaman yang sama.
  const pageHeight = doc.internal.pageSize.getHeight();
  const signatureY = Math.min(Math.max(finalY + 8, pageHeight - 47), pageHeight - 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('Tasikmalaya, ' + new Date(report.generatedAt || Date.now()).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), 105, signatureY - 6, { align: 'center' });
  doc.text('Mengetahui,', 52, signatureY, { align: 'center' });
  doc.text('Dosen Pembimbing Akademik', 52, signatureY + 5, { align: 'center' });
  doc.text('Ketua Program Studi MPI', 158, signatureY + 5, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.text(String(f.namaDosenPa || '........................'), 52, signatureY + 25, { align: 'center' });
  doc.text(String(f.namaKetuaProdi || 'Hj. Dedeh Holipah'), 158, signatureY + 25, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text(f.nidnDosenPa ? 'NIDN. ' + String(f.nidnDosenPa) : 'NIDN. ........................', 52, signatureY + 30, { align: 'center' });
  doc.text('NIDN. ........................', 158, signatureY + 30, { align: 'center' });

  // Pengaman akhir: dokumen master KRS tidak boleh menghasilkan lebih dari satu halaman.
  while (doc.getNumberOfPages() > 1) doc.deletePage(doc.getNumberOfPages());
  doc.save('KRS_' + String(f.nim || 'Mahasiswa') + '_Semester_' + String(f.semester || '') + '.pdf');
}
export async function exportReceiptPdf(payment: TuitionPayment): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a5' });
  const startY = await drawCampusKopSurat(doc);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('KUITANSI PEMBAYARAN UKT RESMI', 74, startY, { align: 'center' });

  autoTable(doc, {
    startY: startY + 6,
    body: [
      ['No. Referensi', payment.referensiBayar || payment.id],
      ['NIM', payment.nim],
      ['Nama Mahasiswa', payment.studentName],
      ['Program Studi', payment.prodi],
      ['Tahun Akademik', `${payment.tahunAkademik} (Semester ${payment.semester})`],
      ['Komponen Tagihan', payment.komponen],
      ['Nominal Dibayar', formatRupiah(payment.nominal)],
      ['Metode Pembayaran', payment.metode || '-'],
      ['Virtual Account', payment.virtualAccount],
      ['Status', payment.status === 'lunas' ? 'LUNAS TERVERIFIKASI' : 'BELUM LUNAS'],
      [
        'Waktu Pembayaran',
        payment.paidAt ? new Date(payment.paidAt).toLocaleString('id-ID') : '-',
      ],
    ],
    theme: 'grid',
    styles: { fontSize: 8.5 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 42, fillColor: [236, 253, 245] } },
  });

  doc.save(`Kuitansi_UKT_${payment.nim}_Smt${payment.semester}.pdf`);
}

export async function exportPmbApplicantPdf(app: PmbApplication): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const startY = await drawCampusKopSurat(doc);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text('FORMULIR PENDAFTARAN CALON MAHASISWA BARU (PMB)', 105, startY, {
    align: 'center',
  });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(
    `No. Pendaftaran: ${app.noPendaftaran}  |  Status Seleksi: ${app.statusSeleksi.toUpperCase()}`,
    105,
    startY + 5.5,
    { align: 'center' }
  );

  const alamatLengkap = `${app.alamat.alamatJalan}${app.alamat.rtRw ? ` RT/RW ${app.alamat.rtRw}` : ''}, Desa/Kel. ${app.alamat.kelurahanDesa}, Kec. ${app.alamat.kecamatan}, ${app.alamat.kabupatenKota}, Prov. ${app.alamat.provinsi} ${app.alamat.kodePos}`;

  autoTable(doc, {
    startY: startY + 10,
    head: [['Bagian / Field Isian', 'Keterangan Data Calon Mahasiswa']],
    body: [
      ['Nama Lengkap', app.nama],
      ['Jenis Kelamin', app.jenisKelamin],
      ['Tempat, Tanggal Lahir', `${app.tempatLahir}, ${app.tanggalLahir}`],
      ['Agama', app.agama],
      ['Nomor HP / WA', app.telepon],
      ['Email', app.email],
      ['Alamat Rumah', `${app.alamat.alamatJalan} ${app.alamat.rtRw ? `RT/RW ${app.alamat.rtRw}` : ''}`],
      ['Desa / Kelurahan', app.alamat.kelurahanDesa],
      ['Kecamatan', app.alamat.kecamatan],
      ['Kabupaten / Kota', app.alamat.kabupatenKota],
      ['Provinsi', app.alamat.provinsi],
      ['Kode Pos', app.alamat.kodePos],
      ['Alamat Lengkap', alamatLengkap],
      ['Identitas Orang Tua (Nama Ayah)', app.namaAyah],
      ['Alamat Ayah', app.alamatAyah],
      ['Pekerjaan Orang Tua', app.pekerjaanOrtu],
      ['Nama Ibu', app.namaIbu],
      ['Alamat Ibu (Alamat 2)', app.alamatIbu],
      ['Asal Sekolah SLTA/Sederajat', app.asalSekolah],
      ['Alamat Sekolah', app.alamatSekolah],
      ['Asal Jurusan', app.asalJurusan],
      ['Tahun Kelulusan', app.tahunKelulusan],
      ['Pilihan Program Studi', app.prodi],
    ],
    theme: 'grid',
    headStyles: { fillColor: [4, 120, 87], textColor: 255, fontSize: 9 },
    bodyStyles: { fontSize: 8.5 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 60 } },
  });

  doc.save(`Formulir_PMB_${app.noPendaftaran}_${app.nama.replace(/\s+/g, '_')}.pdf`);
}
