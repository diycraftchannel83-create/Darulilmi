import React, { useEffect, useMemo, useState } from 'react';
import { Download, FileSpreadsheet, FileText, History, Loader2, Printer, RefreshCw } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Docxtemplater from 'docxtemplater';
import PizZip from 'pizzip';
import XlsxPopulate from 'xlsx-populate/browser/xlsx-populate';
import { apiFetch } from '../utils/apiClient';
import { exportMasterKrsReportPdf } from '../utils/exportKrsReport';

type Kind = 'krs'|'khs'|'transkrip'|'mahasiswa'|'dosen'|'akademik'|'pembayaran'|'umum';
interface Template { id:string; reportType:Kind; name:string; fileName:string; fileType:'DOCX'|'XLSX'; fileBase64:string; version:number; active:boolean; }
interface Report { type:Kind; title:string; generatedAt:string; fields:Record<string,string|number>; headers:string[]; rows:Record<string,string|number>[]; }
interface HistoryItem { id:string; templateId:string; templateVersion:number; templateName:string; templateFileName:string; reportType:Kind; title:string; generatedAt:string; generatedBy:string; rowCount:number; }
interface Result { report:Report; template:Template; history:HistoryItem; }
const TYPES:{value:Kind;label:string}[]=[
 {value:'krs',label:'Kartu Rencana Studi (KRS)'},{value:'khs',label:'Kartu Hasil Studi (KHS)'},
 {value:'transkrip',label:'Transkrip Nilai'},{value:'mahasiswa',label:'Data Mahasiswa'},
 {value:'dosen',label:'Data Dosen'},{value:'akademik',label:'Laporan Akademik'},
 {value:'pembayaran',label:'Pembayaran UKT'},{value:'umum',label:'Laporan Umum'}
];
const bytes=(v:string)=>{const raw=atob(v);const out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out;};
const save=(blob:Blob,name:string)=>{const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);};
const slug=(v:string)=>v.toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-|-$/g,'');
function describeDocxError(error:unknown):string{
 const err=error as any;
 const nested=Array.isArray(err?.properties?.errors)?err.properties.errors:[];
 if(nested.length){
  return nested.map((item:any,index:number)=>{
   const p=item?.properties??{};
   const reason=String(p.explanation||item?.message||'Struktur placeholder tidak valid');
   const tag=p.xtag?(' Tag: '+String(p.xtag)+'.'):'';
   const id=p.id?(' Kode: '+String(p.id)+'.'):'';
   const context=p.context?(' Konteks: '+String(p.context).slice(0,180)+'.'):'';
   return (index+1)+'. '+reason+tag+id+context;
  }).join(' ');
 }
 return error instanceof Error?error.message:'Kesalahan tidak dikenal saat membaca template Word.';
}
function repairSplitDocxTags(zip:PizZip):void{
 const targets=Object.keys(zip.files).filter(name=>/^word\/(document|header\d*|footer\d*|footnotes|endnotes)\.xml$/.test(name));
 for(const name of targets){
  const file=zip.file(name);if(!file)continue;
  const xml=file.asText();
  if(typeof DOMParser==='undefined'||typeof XMLSerializer==='undefined')continue;
  const parsed=new DOMParser().parseFromString(xml,'application/xml');
  if(parsed.getElementsByTagName('parsererror').length)continue;
  const paragraphs=Array.from(parsed.getElementsByTagNameNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main','p'));
  for(const paragraph of paragraphs){
   const nodes=Array.from(paragraph.getElementsByTagNameNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main','t'));
   let changed=true,passes=0;
   while(changed&&passes++<100){
    changed=false;
    const values=nodes.map(node=>node.textContent||'');
    const combined=values.join('');
    let match:RegExpExecArray|null=null;
    let startIndex=-1,endIndex=-1,startLocal=0,endLocal=0;
    const tagRegex=/\{\{[^{}]+\}\}/g;
    let candidate:RegExpExecArray|null;
    while((candidate=tagRegex.exec(combined))!==null){
     const start=candidate.index,end=start+candidate[0].length;
     let offset=0,si=-1,ei=-1,sl=0,el=0;
     for(let i=0;i<values.length;i++){
      const next=offset+values[i].length;
      if(si<0&&start>=offset&&start<next){si=i;sl=start-offset;}
      if(ei<0&&end>offset&&end<=next){ei=i;el=end-offset;}
      offset=next;
     }
     if(si>=0&&ei>=0&&si!==ei){match=candidate;startIndex=si;endIndex=ei;startLocal=sl;endLocal=el;break;}
    }
    if(!match)break;
    const prefix=values[startIndex].slice(0,startLocal);
    const suffix=values[endIndex].slice(endLocal);
    nodes[startIndex].textContent=prefix+match[0];
    for(let i=startIndex+1;i<endIndex;i++)nodes[i].textContent='';
    nodes[endIndex].textContent=suffix;
    changed=true;
   }
  }
  zip.file(name,new XMLSerializer().serializeToString(parsed));
 }
}
async function renderDocx(r:Report,t:Template){
 try{
  const zip=new PizZip(bytes(t.fileBase64));
  repairSplitDocxTags(zip);
  const doc=new Docxtemplater(zip,{paragraphLoop:true,linebreaks:true,delimiters:{start:'{{',end:'}}'}});
  doc.render({...r.fields,rows:r.rows});
  const blob=doc.getZip().generate({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  save(blob,slug(r.title)+'-v'+t.version+'.docx');
 }catch(error){
  throw new Error('Template Word "'+t.fileName+'" versi '+t.version+' tidak dapat diproses. '+describeDocxError(error)+' Periksa pasangan tag {{#rows}} dan {{/rows}} serta ejaan placeholder di file DOCX.');
 }
}
async function renderXlsx(r:Report,t:Template){
 const book=await XlsxPopulate.fromDataAsync(bytes(t.fileBase64));
 const original=book.sheet(0);const used=original?.usedRange();
 if(used){const values=used.value() as unknown[][];const sr=used.startCell().rowNumber();const sc=used.startCell().columnNumber();
  values.forEach((row,ri)=>row.forEach((value,ci)=>{if(typeof value!=='string')return;let v=value;
   Object.entries(r.fields).forEach(([key,val])=>{v=v.split('{{'+key+'}}').join(String(val??''));});
   if(v!==value)original.cell(sr+ri,sc+ci).value(v);
  }));
 }
 const names=book.sheets().map((s:any)=>s.name());let name='Data Laporan';let n=2;while(names.includes(name)){name='Data Laporan '+n++;}const sheet=book.addSheet(name);
 sheet.cell(1,1).value(r.title);sheet.cell(2,1).value('Tanggal cetak');sheet.cell(2,2).value(r.generatedAt);
 r.headers.forEach((h,i)=>sheet.cell(4,i+1).value(h));
 r.rows.forEach((row,ri)=>Object.values(row).forEach((v,ci)=>sheet.cell(ri+5,ci+1).value(v)));
 const blob=await book.outputAsync({type:'blob'});save(blob,slug(r.title)+'-v'+t.version+'.xlsx');
}
function renderPdf(r:Report,t:Template){
 const doc=new jsPDF({orientation:r.headers.length>5?'landscape':'portrait',unit:'mm',format:'a4'});
 doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text('STIT DARUL ILMI TASIKMALAYA',14,16);
 doc.setFontSize(12);doc.text(r.title,14,25);doc.setFont('helvetica','normal');doc.setFontSize(9);
 doc.text('Tahun Akademik: '+String(r.fields.tahunAkademik||'-'),14,32);doc.text('Dicetak: '+new Date(r.generatedAt).toLocaleString('id-ID'),14,37);
 const fields=Object.entries(r.fields).filter(([k])=>!['namaKampus','tanggalCetak','judulLaporan','jumlahBaris','tahunAkademik'].includes(k));
 if(fields.length)autoTable(doc,{startY:42,theme:'plain',styles:{fontSize:8,cellPadding:1.5},body:fields.map(([k,v])=>[k.replace(/([A-Z])/g,' $1'),String(v)]),columnStyles:{0:{cellWidth:48,fontStyle:'bold'}}});
 const y=((doc as any).lastAutoTable?.finalY||43)+5;
 autoTable(doc,{startY:y,head:[r.headers],body:r.rows.map(row=>Object.values(row).map(v=>String(v??''))),theme:'grid',styles:{fontSize:8,cellPadding:2,overflow:'linebreak'},headStyles:{fillColor:[4,120,87]},margin:{left:14,right:14}});
 doc.setFontSize(7);doc.text('Template: '+t.name+' · versi '+t.version,14,doc.internal.pageSize.getHeight()-7);
 doc.save(slug(r.title)+'-v'+t.version+'.pdf');
}
export async function exportKrsUsingActiveTemplate(krsId:string):Promise<void>{
 const result=await apiFetch<Result>('/api/reports/generate',{method:'POST',body:JSON.stringify({reportType:'krs',krsId})});
 await exportMasterKrsReportPdf(result.report);
}

export const ReportCenterPanel:React.FC<{role:'admin'|'dosen'|'mahasiswa'}>=({role})=>{
 const [templates,setTemplates]=useState<Template[]>([]);const [history,setHistory]=useState<HistoryItem[]>([]);
 const [kind,setKind]=useState<Kind>('krs');const [busy,setBusy]=useState(false);const [historyBusy,setHistoryBusy]=useState('');
 const [message,setMessage]=useState('');const [error,setError]=useState('');
 const allowed=useMemo(()=>TYPES.filter(x=>role==='admin'||(role==='dosen'?x.value!=='pembayaran':['krs','khs','transkrip','mahasiswa','umum'].includes(x.value))),[role]);
 const active=templates.filter(x=>x.active);const selected=active.find(x=>x.reportType===kind);
 const refresh=async()=>{try{const [a,b]=await Promise.all([apiFetch<{templates:Template[]}>('/api/report-templates'),apiFetch<{history:HistoryItem[]}>('/api/reports/history')]);setTemplates(Array.isArray(a.templates)?a.templates:[]);setHistory(Array.isArray(b.history)?b.history:[]);setError('');}catch(e){setError(e instanceof Error?e.message:'Gagal memuat data laporan.');}};
 useEffect(()=>{void refresh();},[]);
 const download=async(result:Result,format:'template'|'pdf')=>{if(result.report.type==='krs'){await exportMasterKrsReportPdf(result.report);return;}if(format==='pdf')renderPdf(result.report,result.template);else if(result.template.fileType==='DOCX')await renderDocx(result.report,result.template);else await renderXlsx(result.report,result.template);};
 const generate=async()=>{setBusy(true);setError('');setMessage('');try{const result=await apiFetch<Result>('/api/reports/generate',{method:'POST',body:JSON.stringify({reportType:kind})});await download(result,'template');setMessage('Laporan dibuat memakai '+result.template.name+' versi '+result.template.version+'.');await refresh();}catch(e){setError(e instanceof Error?e.message:'Gagal membuat laporan. Periksa placeholder pada template.');}finally{setBusy(false);}};
 const downloadHistory=async(item:HistoryItem,format:'template'|'pdf')=>{setHistoryBusy(item.id);setError('');try{const result=await apiFetch<Result>('/api/reports/history/'+encodeURIComponent(item.id));await download(result,format);setMessage('Arsip dibuat ulang dengan template versi '+result.template.version+'.');}catch(e){setError(e instanceof Error?e.message:'Gagal membuka arsip laporan.');}finally{setHistoryBusy('');}};
 return <section className="space-y-5">
  <div className="rounded-xl border border-emerald-200 bg-white p-5 shadow-sm">
   <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="flex items-center gap-2 text-xl font-bold text-slate-900"><FileText className="h-5 w-5 text-emerald-700"/>Pusat Laporan</h1><p className="mt-1 text-sm text-slate-600">Semua peran memakai template aktif dan susunan laporan yang sama. Data otomatis dibatasi menurut hak akses akun.</p></div><button type="button" onClick={()=>void refresh()} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm"><RefreshCw className="h-4 w-4"/>Segarkan</button></div>
   <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end"><label className="text-sm font-medium text-slate-700">Jenis laporan<select value={kind} onChange={e=>setKind(e.target.value as Kind)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5">{allowed.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label><button type="button" disabled={busy||!selected} onClick={()=>void generate()} className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{busy?<Loader2 className="h-4 w-4 animate-spin"/>:<Printer className="h-4 w-4"/>}{busy?'Memproses...':'Buat & Unduh Laporan'}</button></div>
   {selected?<div className="mt-3 flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900"><FileSpreadsheet className="h-4 w-4"/>Template aktif: <strong>{selected.name}</strong> · v{selected.version} · {selected.fileType}</div>:<div className="mt-3 rounded-lg border border-dashed border-amber-300 bg-amber-50 p-3 text-sm text-amber-800">Template aktif belum tersedia. Admin perlu mengunggahnya melalui menu Sistem.</div>}
   <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600"><strong>Panduan Word:</strong> placeholder tunggal gunakan {'{{namaMahasiswa}}'}, {'{{nim}}'}, {'{{judulLaporan}}'}. Tabel berulang gunakan {'{{#rows}}'} ... {'{{nim}}'} / {'{{nama}}'} ... {'{{/rows}}'}. Excel mengisi placeholder tunggal dan menambahkan tabel data pada sheet <strong>Data Laporan</strong>. PDF memakai data dan kolom laporan yang sama.</div>
   {message&&<p className="mt-3 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}{error&&<p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
  </div>
  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="mb-3 flex items-center gap-2 font-bold text-slate-900"><History className="h-5 w-5 text-emerald-700"/>Riwayat Laporan</h2>
   {history.length===0?<p className="rounded-lg border border-dashed border-slate-300 p-5 text-center text-sm text-slate-500">Belum ada laporan dibuat.</p>:<div className="overflow-x-auto"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-3">Laporan</th><th className="p-3">Dibuat oleh</th><th className="p-3">Template</th><th className="p-3">Tanggal</th><th className="p-3">Unduh ulang</th></tr></thead><tbody className="divide-y divide-slate-100">{history.map(item=><tr key={item.id}><td className="p-3"><strong>{item.title}</strong><div className="text-xs text-slate-500">{item.rowCount} baris data</div></td><td className="p-3">{item.generatedBy}</td><td className="p-3">{item.templateName} · v{item.templateVersion}</td><td className="p-3 text-slate-500">{new Date(item.generatedAt).toLocaleString('id-ID')}</td><td className="p-3"><div className="flex gap-2"><button type="button" disabled={!!historyBusy} onClick={()=>void downloadHistory(item,'template')} className="inline-flex items-center gap-1 rounded-md border border-slate-300 px-2 py-1.5 text-xs disabled:opacity-50"><Download className="h-3.5 w-3.5"/>{historyBusy===item.id?'Proses':item.templateFileName.split('.').pop()?.toUpperCase()}</button><button type="button" disabled={!!historyBusy} onClick={()=>void downloadHistory(item,'pdf')} className="rounded-md border border-slate-300 px-2 py-1.5 text-xs disabled:opacity-50">PDF</button></div></td></tr>)}</tbody></table></div>}
  </div>
 </section>;
};
