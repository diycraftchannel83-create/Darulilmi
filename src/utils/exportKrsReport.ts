import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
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
  const tableFontSize = 9;
  const cellPadding = 0.8;

  // Judul dibuat sebagai blok tersendiri agar tidak bertabrakan dengan identitas mahasiswa.
  const titleY = startY + 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(6, 78, 59);
  doc.text('KARTU RENCANA STUDI', 105, titleY, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `TAHUN AKADEMIK ${String(f.tahunAkademik || '-')}  |  SEMESTER ${String(f.semester || '-')}`,
    105,
    titleY + 5.2,
    { align: 'center' }
  );

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.25);
  doc.line(34, titleY + 8.2, 176, titleY + 8.2);
  doc.setTextColor(15, 23, 42);

  const left = [
    ['Nama Mahasiswa', String(f.namaMahasiswa || '-')],
    ['NIM', String(f.nim || '-')],
    ['Program Studi', String(f.prodi || 'Manajemen Pendidikan Islam (MPI)')],
    [
      'Tahun Akademik / Semester',
      String(f.tahunAkademik || '-') + ' / ' + String(f.semester || '-'),
    ],
  ];
  autoTable(doc, {
    startY: titleY + 12,
    body: left,
    theme: 'plain',
    styles: {
      fontSize: 9,
      cellPadding: 0.8,
      minCellHeight: 3.2,
    },
    columnStyles: {
      0: { cellWidth: 42, fontStyle: 'bold' },
      1: { cellWidth: 140 },
    },
    margin: { left: 14, right: 14 },
  });

  const infoY =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ??
    startY + 22;

  // Status KRS ditampilkan di bawah identitas semester, rata kanan.
  const rawStatus = String(f.statusKrs || '').trim();
  const normalizedStatus = rawStatus.toLowerCase().replace(/[_-]+/g, ' ');
  const displayStatus = /disetujui|disetuj|approved|accepted/.test(normalizedStatus)
    ? 'Disetujui Dosen PA'
    : /diajukan|diajuk|submitted|pending|menunggu/.test(normalizedStatus)
      ? 'Diajukan'
      : rawStatus || 'Belum Diajukan';
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('Status KRS: ' + displayStatus, 196, infoY + 4, { align: 'right' });
  doc.setFont('helvetica', 'normal');

  autoTable(doc, {
    startY: infoY + 9,
    head: [['No.', 'Kode MK', 'Nama Mata Kuliah', 'Nama Dosen', 'Jadwal Kuliah', 'SKS']],
    body: report.rows.map((row, index) => [
      String(row.nomor ?? index + 1),
      String(row.kode ?? '-'),
      String(row.mataKuliah ?? '-'),
      String(row.dosen ?? 'Belum ditetapkan'),
      String(row.jadwal ?? 'Belum dijadwalkan'),
      String(row.sks ?? 0),
    ]),
    foot: [
      [
        '',
        { content: 'TOTAL SKS DIAMBIL', colSpan: 4, styles: { halign: 'right' } },
        String(f.totalSks ?? 0),
      ],
    ],
    showFoot: 'lastPage',
    theme: 'grid',
    pageBreak: 'avoid',
    rowPageBreak: 'avoid',
    styles: {
      fontSize: tableFontSize,
      cellPadding,
      overflow: 'linebreak',
      valign: 'middle',
      minCellHeight: 3.6,
    },
    headStyles: {
      fillColor: [4, 120, 87],
      textColor: 255,
      fontStyle: 'bold',
      halign: 'center',
      fontSize: tableFontSize,
    },
    footStyles: {
      fillColor: [236, 253, 245],
      textColor: [6, 78, 59],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: tableFontSize,
    },
    columnStyles: {
      0: { cellWidth: 8, halign: 'center' },
      1: { cellWidth: 18 },
      2: { cellWidth: 40 },
      3: { cellWidth: 70, overflow: 'ellipsize' },
      4: { cellWidth: 34 },
      5: { cellWidth: 12, halign: 'center' },
    },
    margin: { left: 14, right: 14, bottom: 64 },
  });

  const finalY =
    (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ??
    infoY + 30;

  // Jaga blok tanda tangan (termasuk baris NIDN di +28 mm) tetap memiliki margin aman dari tepi bawah A4.
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxSignatureTopY = pageHeight - 54; // ~243 mm -> NIDN berakhir di ~271 mm
  // Letakkan blok tanda tangan dekat dengan tabel, dengan jarak konsisten.
  // Batas bawah tetap dijaga agar nama dan NIDN tidak keluar dari halaman.
  const signatureY = Math.min(finalY + 13, maxSignatureTopY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(
    'Tasikmalaya, ' +
      new Date(report.generatedAt || Date.now()).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    158,
    signatureY - 5.5,
    { align: 'center' }
  );
  doc.text('Mengetahui,', 52, signatureY, { align: 'center' });
  doc.text('Dosen Pembimbing Akademik', 52, signatureY + 4.5, { align: 'center' });
  doc.text('Ketua Program Studi MPI', 158, signatureY + 4.5, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.text(String(f.namaDosenPa || '........................'), 52, signatureY + 23, {
    align: 'center',
  });
  doc.text(String(f.namaKetuaProdi || 'Hj. Dedeh Holipah'), 158, signatureY + 23, {
    align: 'center',
  });

  doc.setFont('helvetica', 'normal');
  doc.text(
    f.nidnDosenPa ? 'NIDN. ' + String(f.nidnDosenPa) : 'NIDN. ........................',
    52,
    signatureY + 28,
    { align: 'center' }
  );
  doc.text(
    f.nidnKetuaProdi ? 'NIDN. ' + String(f.nidnKetuaProdi) : 'NIDN. ........................',
    158,
    signatureY + 28,
    { align: 'center' }
  );

  // Pengaman akhir: dokumen master KRS tidak boleh menghasilkan lebih dari satu halaman.
  while (doc.getNumberOfPages() > 1) doc.deletePage(doc.getNumberOfPages());
  doc.save(
    'KRS_' +
      String(f.nim || 'Mahasiswa') +
      '_Semester_' +
      String(f.semester || '') +
      '.pdf'
  );
}
