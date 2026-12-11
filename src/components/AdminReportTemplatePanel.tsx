import React, { useEffect, useState } from 'react';
import { FileSpreadsheet, FileText, Upload, RefreshCw, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '../utils/apiClient';
import PizZip from 'pizzip';
import campusLogoUrl from '../assets/images/logo.png';

interface ReportTemplate {
  id: string;
  templateKey: string;
  name: string;
  reportType: string;
  fileName: string;
  fileType: 'DOCX' | 'XLSX';
  fileSize: number;
  version: number;
  active: boolean;
  uploadedAt: string;
  uploadedBy: string;
}

const REPORT_TYPES = [
  { value: 'krs', label: 'Kartu Rencana Studi (KRS)' },
  { value: 'khs', label: 'Kartu Hasil Studi (KHS)' },
  { value: 'transkrip', label: 'Transkrip Nilai' },
  { value: 'mahasiswa', label: 'Data Mahasiswa' },
  { value: 'dosen', label: 'Data Dosen' },
  { value: 'akademik', label: 'Laporan Akademik' },
  { value: 'pembayaran', label: 'Laporan Pembayaran' },
  { value: 'umum', label: 'Laporan Umum' },
];

const readFile = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    const result = String(reader.result || '');
    const encoded = result.split(',')[1];
    if (!encoded) reject(new Error('Berkas tidak dapat dibaca.'));
    else resolve(encoded);
  };
  reader.onerror = () => reject(new Error('Gagal membaca berkas.'));
  reader.readAsDataURL(file);
});

const saveBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url; anchor.download = filename; anchor.click();
  URL.revokeObjectURL(url);
};

const TEMPLATE_COLUMNS: Record<string, {label:string;tag:string}[]> = {
  krs: [{label:'Kode MK',tag:'kode'},{label:'Mata Kuliah',tag:'nama'},{label:'SKS',tag:'sks'},{label:'Dosen Pengampu',tag:'dosen'}],
  khs: [{label:'Kode MK',tag:'kode'},{label:'Mata Kuliah',tag:'nama'},{label:'SKS',tag:'sks'},{label:'Nilai',tag:'nilai'}],
  transkrip: [{label:'Kode MK',tag:'kode'},{label:'Mata Kuliah',tag:'nama'},{label:'SKS',tag:'sks'},{label:'Nilai',tag:'nilai'}],
  mahasiswa: [{label:'NIM',tag:'nim'},{label:'Nama',tag:'nama'},{label:'Program Studi',tag:'prodi'},{label:'Status',tag:'status'}],
  dosen: [{label:'NIDN',tag:'nidn'},{label:'Nama Dosen',tag:'nama'},{label:'Program Studi',tag:'prodi'},{label:'Status',tag:'status'}],
  akademik: [{label:'Komponen',tag:'nama'},{label:'Jumlah',tag:'jumlah'},{label:'Keterangan',tag:'keterangan'}],
  pembayaran: [{label:'NIM',tag:'nim'},{label:'Nama',tag:'nama'},{label:'Tagihan',tag:'tagihan'},{label:'Status',tag:'status'}],
  umum: [{label:'No.',tag:'nomor'},{label:'Uraian',tag:'nama'},{label:'Keterangan',tag:'keterangan'}],
};

const xmlEscape = (value:string) => value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const wordRun = (value:string, bold=false, size=20, color='1F2937') =>
  '<w:r><w:rPr>'+(bold?'<w:b/>':'')+'<w:color w:val="'+color+'"/><w:sz w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+xmlEscape(value)+'</w:t></w:r>';
const wordParagraph = (value:string, align='left', bold=false, size=20, color='1F2937') =>
  '<w:p><w:pPr><w:jc w:val="'+align+'"/><w:spacing w:after="60"/></w:pPr>'+wordRun(value,bold,size,color)+'</w:p>';

async function buildWordTemplate(reportType:string):Promise<Blob>{
  const columns=TEMPLATE_COLUMNS[reportType]||TEMPLATE_COLUMNS.umum;
  const zip=new PizZip();
  let logo='';
  try {
    const response=await fetch(campusLogoUrl);
    if(response.ok){
      const bytes=new Uint8Array(await response.arrayBuffer());
      let binary=''; bytes.forEach(byte=>binary+=String.fromCharCode(byte));
      logo='<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="850000" cy="850000"/><wp:docPr id="1" name="Logo STIT Darul Ilmi"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="0" name="logo.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdLogo"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="850000" cy="850000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
      zip.file('word/media/logo.png',bytes);
    }
  } catch { /* Template tetap dapat dibuat bila logo tidak tersedia. */ }
  const head=columns.map(col=>'<w:tc><w:tcPr><w:shd w:fill="047857"/><w:tcW w:w="2200" w:type="dxa"/></w:tcPr><w:p>'+wordRun(col.label,true,18,'FFFFFF')+'</w:p></w:tc>').join('');
  const cells=columns.map((col,index)=>'<w:tc><w:tcPr><w:tcW w:w="2200" w:type="dxa"/></w:tcPr><w:p>'+wordRun((index===0?'{{#rows}}':'')+'{{'+col.tag+'}}',false,18)+'</w:p></w:tc>').join('');
  const lastClose='<w:tc><w:tcPr><w:tcW w:w="300" w:type="dxa"/></w:tcPr><w:p>'+wordRun('{{/rows}}',false,1,'FFFFFF')+'</w:p></w:tc>';
  const table='<w:tbl><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="6" w:color="047857"/><w:left w:val="single" w:sz="4" w:color="CBD5E1"/><w:bottom w:val="single" w:sz="6" w:color="047857"/><w:right w:val="single" w:sz="4" w:color="CBD5E1"/><w:insideH w:val="single" w:sz="4" w:color="CBD5E1"/><w:insideV w:val="single" w:sz="4" w:color="CBD5E1"/></w:tblBorders></w:tblPr><w:tr>'+head+'</w:tr><w:tr>'+cells+lastClose+'</w:tr></w:tbl>';
  const content=logo+
    wordParagraph('YAYASAN ATTAQWA CIRAHAYU','center',true,20,'064E3B')+
    wordParagraph('SEKOLAH TINGGI ILMU TARBIYAH','center',true,22,'064E3B')+
    wordParagraph('STIT DARUL ILMI TASIKMALAYA','center',true,30,'047857')+
    wordParagraph('SK Menteri Agama Republik Indonesia No. 536 Tahun 2026','center',false,18)+
    wordParagraph('Jl. Cirahayu Sindangraja Jamanis Tasikmalaya Jawa Barat 46175','center',false,16)+
    '<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="18" w:space="1" w:color="047857"/></w:pBdr><w:spacing w:after="100"/></w:pPr></w:p>'+
    wordParagraph('TEMPLATE '+(REPORT_TYPES.find(x=>x.value===reportType)?.label||'LAPORAN').toUpperCase(),'center',true,24,'064E3B')+
    wordParagraph('Judul Laporan: {{judulLaporan}}')+
    wordParagraph('Tahun Akademik: {{tahunAkademik}}    Tanggal Cetak: {{tanggalCetak}}')+
    wordParagraph('Nama: {{namaMahasiswa}}    NIM: {{nim}}    Program Studi: {{prodi}}')+
    wordParagraph('Semester: {{semester}}    Total SKS: {{totalSks}}    Status: {{statusKrs}}')+
    table+
    '<w:p><w:pPr><w:spacing w:before="240"/></w:pPr>'+wordRun('Mengetahui,',false,18)+'</w:p>'+
    '<w:tbl><w:tblPr><w:tblW w:w="9000" w:type="dxa"/></w:tblPr><w:tr><w:tc><w:p>'+wordRun('Dosen Pembimbing Akademik',true,18)+'</w:p><w:p><w:r><w:t> </w:t></w:r></w:p><w:p><w:r><w:t>({{namaDosenPA}})</w:t></w:r></w:p></w:tc><w:tc><w:p>'+wordRun('Ketua Program Studi MPI',true,18)+'</w:p><w:p><w:r><w:t> </w:t></w:r></w:p><w:p><w:r><w:t>(Hj. Dedeh Holipah)</w:t></w:r></w:p></w:tc></w:tr></w:tbl>'+
    wordParagraph('Petunjuk: pertahankan ejaan placeholder {{...}}. Baris data diulang otomatis melalui {{#rows}} dan {{/rows}}.','left',false,16,'64748B');
  zip.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'+(logo?'<Default Extension="png" ContentType="image/png"/>':'')+'<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
  zip.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  zip.file('word/_rels/document.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+(logo?'<Relationship Id="rIdLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/>':'')+'<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
  zip.file('word/styles.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/></w:rPr></w:style></w:styles>');
  zip.file('word/document.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>'+content+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850"/></w:sectPr></w:body></w:document>');
  return zip.generate({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
}

export const AdminReportTemplatePanel: React.FC = () => {
  const [templates, setTemplates] = useState<ReportTemplate[]>([]);
  const [name, setName] = useState('');
  const [reportType, setReportType] = useState('krs');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [generating, setGenerating] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const result = await apiFetch<{ templates: ReportTemplate[] }>('/api/report-templates');
      setTemplates(Array.isArray(result.templates) ? result.templates : []);
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat template.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage('');
    setError('');
    if (!name.trim() || !file) {
      setError('Nama template dan berkas DOCX/XLSX wajib diisi.');
      return;
    }
    const ext = file.name.toLowerCase().split('.').pop();
    if (ext !== 'docx' && ext !== 'xlsx') {
      setError('Format berkas harus .docx atau .xlsx.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran maksimal template adalah 5 MB.');
      return;
    }
    setSaving(true);
    try {
      const fileBase64 = await readFile(file);
      const result = await apiFetch<{ message: string }>('/api/report-templates', {
        method: 'POST',
        body: JSON.stringify({
          name: name.trim(),
          reportType,
          fileName: file.name,
          fileType: ext.toUpperCase(),
          mimeType: file.type,
          fileSize: file.size,
          fileBase64,
        }),
      });
      setMessage(result.message || 'Template berhasil disimpan sebagai versi baru.');
      setName('');
      setFile(null);
      const input = document.getElementById('report-template-file') as HTMLInputElement | null;
      if (input) input.value = '';
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal mengunggah template.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="rounded-xl border border-emerald-200 bg-white p-5 shadow-sm space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-emerald-800"><FileSpreadsheet className="h-5 w-5" /><h2 className="text-lg font-bold">Template Laporan</h2></div>
          <p className="mt-1 text-sm text-slate-600">Unggah format acuan DOCX atau XLSX. Template aktif menjadi acuan laporan berikutnya; versi lama tetap tersimpan.</p>
        </div>
        <div className="flex flex-wrap gap-2"><button type="button" disabled={generating} onClick={async()=>{setError('');setMessage('');setGenerating(true);try{const blob=await buildWordTemplate(reportType);saveBlob(blob,'Template_'+reportType.toUpperCase()+'_STIT_Darul_Ilmi.docx');setMessage('Template Word dengan kop surat resmi berhasil dibuat. Silakan edit di Word lalu unggah pada formulir ini.');}catch(e){setError(e instanceof Error?e.message:'Gagal membuat template Word.');}finally{setGenerating(false);}}} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-3 py-2 text-sm font-semibold text-white disabled:opacity-60"><FileText className="h-4 w-4"/>{generating?'Membuat...':'Generate Template Word'}</button><button type="button" onClick={() => void load()} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-50"><RefreshCw className="h-4 w-4" /> Muat ulang</button></div>
      </div>

      <form onSubmit={submit} className="grid grid-cols-1 gap-4 rounded-lg bg-slate-50 p-4 md:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">Nama template
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Contoh: Template KRS Resmi STIT" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2" maxLength={120} />
        </label>
        <label className="text-sm font-medium text-slate-700">Jenis laporan
          <select value={reportType} onChange={e => setReportType(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
            {REPORT_TYPES.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700 md:col-span-2">Berkas template (.docx / .xlsx)
          <input id="report-template-file" type="file" accept=".docx,.xlsx,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={e => setFile(e.target.files?.[0] || null)} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white p-2 text-sm" />
          <span className="mt-1 block text-xs font-normal text-slate-500">Maksimal 5 MB. Mengunggah ulang jenis laporan yang sama akan membuat versi baru, bukan menimpa arsip lama.</span>
        </label>
        {file && <p className="text-xs text-slate-600 md:col-span-2">Dipilih: {file.name} · {(file.size / 1024).toFixed(1)} KB</p>}
        <div className="md:col-span-2"><button disabled={saving} type="submit" className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"><Upload className="h-4 w-4" />{saving ? 'Mengunggah...' : 'Unggah & Simpan Versi'}</button></div>
      </form>

      {message && <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div>
        <h3 className="mb-3 text-sm font-bold text-slate-800">Daftar template tersimpan</h3>
        {loading ? <p className="text-sm text-slate-500">Memuat template...</p> : templates.length === 0 ? <p className="rounded-lg border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">Belum ada template laporan yang diunggah.</p> : (
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-3">Nama / Jenis</th><th className="p-3">Berkas</th><th className="p-3">Versi</th><th className="p-3">Status</th><th className="p-3">Tanggal unggah</th></tr></thead>
              <tbody className="divide-y divide-slate-100">{templates.map(t => <tr key={t.id}><td className="p-3"><div className="font-semibold text-slate-800">{t.name}</div><div className="text-xs text-slate-500">{REPORT_TYPES.find(x => x.value === t.reportType)?.label || t.reportType}</div></td><td className="p-3"><span className="inline-flex items-center gap-1 text-slate-600">{t.fileType === 'DOCX' ? <FileText className="h-4 w-4" /> : <FileSpreadsheet className="h-4 w-4" />}{t.fileName}</span></td><td className="p-3">v{t.version}</td><td className="p-3">{t.active ? <span className="inline-flex items-center gap-1 font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" />Aktif</span> : <span className="text-slate-500">Arsip</span>}</td><td className="p-3 text-slate-500">{new Date(t.uploadedAt).toLocaleString('id-ID')}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
