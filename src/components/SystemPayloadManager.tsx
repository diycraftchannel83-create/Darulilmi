import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Download, RefreshCw, Save, Search, ShieldCheck, Table2, Upload } from 'lucide-react';
import { apiFetch } from '../utils/apiClient';

type PayloadMap = Record<string, unknown[]>;

const formatCount = (value: unknown[]) => value.length.toLocaleString('id-ID');

const crc32 = (bytes: Uint8Array) => {
  let crc = 0xffffffff;
  for (const byte of bytes) { crc ^= byte; for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0); }
  return (crc ^ 0xffffffff) >>> 0;
};
const makeZip = (files: Record<string, string>) => {
  const encoder = new TextEncoder(); const local: Uint8Array[] = []; const central: Uint8Array[] = []; let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const n = encoder.encode(name); const data = encoder.encode(content); const crc = crc32(data);
    const h = new Uint8Array(30+n.length); const v = new DataView(h.buffer);
    v.setUint32(0,0x04034b50,true); v.setUint16(4,20,true); v.setUint16(6,0x0800,true); v.setUint16(8,0,true);
    v.setUint32(14,crc,true); v.setUint32(18,data.length,true); v.setUint32(22,data.length,true); v.setUint16(26,n.length,true); h.set(n,30);
    local.push(h,data);
    const c = new Uint8Array(46+n.length); const cv = new DataView(c.buffer);
    cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true); cv.setUint16(8,0x0800,true); cv.setUint16(10,0,true);
    cv.setUint32(16,crc,true); cv.setUint32(20,data.length,true); cv.setUint32(24,data.length,true); cv.setUint16(28,n.length,true); cv.setUint32(42,offset,true); c.set(n,46);
    central.push(c); offset += h.length+data.length;
  }
  const centralSize = central.reduce((sum,x)=>sum+x.length,0); const end = new Uint8Array(22); const ev = new DataView(end.buffer);
  ev.setUint32(0,0x06054b50,true); ev.setUint16(8,central.length,true); ev.setUint16(10,central.length,true); ev.setUint32(12,centralSize,true); ev.setUint32(16,offset,true);
  const all = new Uint8Array(offset+centralSize+22); let pos=0;
  for (const part of [...local,...central,end]) { all.set(part,pos); pos+=part.length; }
  return all;
};
const readZip = async (file: File): Promise<Record<string,string>> => {
  const bytes = new Uint8Array(await file.arrayBuffer()); const view = new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  let end=-1; for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--) if(view.getUint32(i,true)===0x06054b50){end=i;break;}
  if(end<0) throw new Error('Struktur ZIP tidak valid.');
  const count=view.getUint16(end+10,true); let pos=view.getUint32(end+16,true); const decoder=new TextDecoder(); const files:Record<string,string>={};
  for(let i=0;i<count;i++){
    if(view.getUint32(pos,true)!==0x02014b50) throw new Error('Daftar file ZIP rusak.');
    const method=view.getUint16(pos+10,true); const size=view.getUint32(pos+20,true); const nl=view.getUint16(pos+28,true); const el=view.getUint16(pos+30,true); const cl=view.getUint16(pos+32,true); const localOffset=view.getUint32(pos+42,true);
    const name=decoder.decode(bytes.subarray(pos+46,pos+46+nl)); if(method!==0) throw new Error('ZIP harus menggunakan format backup SIAKAD tanpa kompresi.');
    const lnl=view.getUint16(localOffset+26,true); const lel=view.getUint16(localOffset+28,true); const start=localOffset+30+lnl+lel;
    files[name]=decoder.decode(bytes.subarray(start,start+size)); pos+=46+nl+el+cl;
  }
  return files;
};
const downloadText = (name: string, content: string, type='application/json;charset=utf-8') => {
  const url=URL.createObjectURL(new Blob([content],{type})); const a=document.createElement('a'); a.href=url; a.download=name; a.click(); URL.revokeObjectURL(url);
};

export const SystemPayloadManager: React.FC = () => {
  const [payloads, setPayloads] = useState<PayloadMap>({});
  const [selectedKey, setSelectedKey] = useState('');
  const [jsonText, setJsonText] = useState('[]');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');
  const [generatedAt, setGeneratedAt] = useState('');

  const loadPayloads = useCallback(async (keepSelection = true) => {
    setLoading(true);
    setError('');
    try {
      const response = await apiFetch<{ payloads: PayloadMap; generatedAt?: string }>('/api/system/payloads');
      const next = response?.payloads && typeof response.payloads === 'object' ? response.payloads : {};
      setPayloads(next);
      setGeneratedAt(response.generatedAt || '');
      const keys = Object.keys(next).sort();
      const key = keepSelection && selectedKey && keys.includes(selectedKey) ? selectedKey : (keys[0] || '');
      setSelectedKey(key);
      setJsonText(JSON.stringify(next[key] ?? [], null, 2));
      setFeedback('Payload terbaru berhasil dimuat.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat payload database.');
    } finally {
      setLoading(false);
    }
  }, [selectedKey]);

  useEffect(() => {
    void loadPayloads(false);
  }, []);

  const keys = useMemo(
    () => Object.keys(payloads).sort().filter((key) => key.toLocaleLowerCase('id-ID').includes(search.toLocaleLowerCase('id-ID'))),
    [payloads, search],
  );

  const selectTable = (key: string) => {
    setSelectedKey(key);
    setJsonText(JSON.stringify(payloads[key] ?? [], null, 2));
    setFeedback('');
    setError('');
  };

  const downloadSelectedBackup = () => {
    if (!selectedKey) return;
    downloadText('siakad-' + selectedKey + '.json', JSON.stringify({ format:'siakad-payload-field', field:selectedKey, exportedAt:new Date().toISOString(), data:payloads[selectedKey] }, null, 2));
  };

  const downloadBackup = () => {
    const files:Record<string,string> = { 'manifest.json':JSON.stringify({format:'siakad-payload-archive',version:1,exportedAt:new Date().toISOString(),fields:Object.keys(payloads).sort()},null,2) };
    for(const [key,value] of Object.entries(payloads)) files[key+'.json']=JSON.stringify(value,null,2);
    const zip=makeZip(files); const url=URL.createObjectURL(new Blob([zip],{type:'application/zip'}));
    const anchor=document.createElement('a'); anchor.href=url; anchor.download='siakad-backup-seluruh-database.zip'; anchor.click(); URL.revokeObjectURL(url);
  };

  const importSelectedBackup = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file=event.target.files?.[0]; event.target.value=''; if(!file||!selectedKey)return;
    setError(''); setFeedback('');
    if(file.size>100*1024*1024){setError('Ukuran file backup melebihi batas 100 MB.');return;}
    try {
      let raw: unknown;
      if(file.name.toLowerCase().endsWith('.zip')){
        const entries=await readZip(file);
        const entry=entries[selectedKey+'.json'];
        if(typeof entry!=='string') throw new Error('File '+selectedKey+'.json tidak ditemukan dalam arsip ZIP.');
        raw=JSON.parse(entry);
      } else {
        const parsed=JSON.parse(await file.text()) as unknown;
        if(Array.isArray(parsed)) {
          raw=parsed;
        } else if(parsed && typeof parsed==='object' && !Array.isArray(parsed)) {
          const wrapped=parsed as {field?:string;data?:unknown[]};
          if(wrapped.field!==selectedKey || !Array.isArray(wrapped.data)) throw new Error('File JSON tidak sesuai dengan tabel yang dipilih ('+selectedKey+'). Pilih file '+selectedKey+'.json dari hasil ekstraksi ZIP, atau gunakan Import Seluruh Database untuk memulihkan ZIP.');
          raw=wrapped.data;
        } else {
          throw new Error('Format file backup tidak valid. Isi file harus berupa JSON array.');
        }
      }
      if(!Array.isArray(raw)) throw new Error('Isi file '+selectedKey+'.json harus berupa JSON array.');
      if(!window.confirm('Ganti seluruh isi tabel "'+selectedKey+'" dengan data dari file backup ini?'))return;
      setSaving(true); await apiFetch('/api/system/payloads',{method:'PUT',body:JSON.stringify({key:selectedKey,value:raw})});
      setFeedback('Payload '+selectedKey+' berhasil dipulihkan dari backup JSON/ZIP.'); await loadPayloads(true);
    } catch(err){setError(err instanceof Error?err.message:'Gagal mengimpor payload.');} finally{setSaving(false);}
  };

  const importBackup = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file=event.target.files?.[0]; event.target.value=''; if(!file)return;
    setError(''); setFeedback('');
    if(file.size>100*1024*1024){setError('Ukuran arsip ZIP melebihi batas 100 MB.');return;}
    let backupPayloads:PayloadMap;
    try {
      if(file.name.toLowerCase().endsWith('.zip')){
        const entries=await readZip(file); const manifest=JSON.parse(entries['manifest.json']||'{}') as {format?:string;fields?:string[]};
        if(manifest.format!=='siakad-payload-archive'||!Array.isArray(manifest.fields))throw new Error('Manifest ZIP bukan arsip backup SIAKAD yang valid.');
        backupPayloads={};
        for(const key of manifest.fields){const content=entries[key+'.json'];if(typeof content!=='string')throw new Error('File payload '+key+'.json tidak ditemukan dalam ZIP.');const value=JSON.parse(content);if(!Array.isArray(value))throw new Error('Isi '+key+'.json harus berupa array.');backupPayloads[key]=value;}
      } else {
        const legacy=JSON.parse(await file.text()) as {payloads?:PayloadMap};
        if(!legacy.payloads||typeof legacy.payloads!=='object'||Array.isArray(legacy.payloads))throw new Error('Pilih arsip ZIP SIAKAD atau backup JSON lama yang valid.');
        backupPayloads=legacy.payloads;
      }
    } catch(err){setError(err instanceof Error?err.message:'Arsip backup rusak atau tidak valid.');return;}
    const tableCount=Object.keys(backupPayloads).length;
    if(!window.confirm('IMPORT SELURUH DATABASE?\\n\\n'+tableCount+' file payload JSON terpisah akan dipulihkan dari "'+file.name+'". Data terbaru pada tabel tersebut akan tertimpa. Hash kata sandi akun yang sudah ada tetap dipertahankan.'))return;
    setImporting(true);
    try{
      const result=await apiFetch<{message?:string;tables?:number}>('/api/system/payloads/import',{method:'POST',body:JSON.stringify({payloads:backupPayloads})});
      setFeedback(result?.message||'Seluruh payload berhasil dipulihkan dari arsip ZIP.'); await loadPayloads(false);
    }catch(err){setError(err instanceof Error?err.message:'Gagal mengimpor arsip backup.');}finally{setImporting(false);}
  };

  const savePayload = async () => {
    if (!selectedKey) return;
    setError('');
    setFeedback('');
    let parsed: unknown;
    try {
      parsed = JSON.parse(jsonText);
    } catch (err) {
      setError(err instanceof Error ? 'Format JSON tidak valid. Periksa tanda kurung, koma, dan tanda kutip.' : 'Format JSON tidak valid.');
      return;
    }
    if (!Array.isArray(parsed)) {
      setError('Isi payload tabel harus berupa JSON array (diawali [ dan diakhiri ]).');
      return;
    }
    if (!window.confirm('Simpan perubahan pada tabel "' + selectedKey + '"? Data pada tabel ini akan diganti sesuai JSON editor. Unduh cadangan terlebih dahulu jika diperlukan.')) return;
    setSaving(true);
    try {
      await apiFetch('/api/system/payloads', {
        method: 'PUT',
        body: JSON.stringify({ key: selectedKey, value: parsed }),
      });
      setFeedback('Tabel ' + selectedKey + ' berhasil disimpan.');
      await loadPayloads(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menyimpan payload.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
          <div>
            <h1 className="text-xl font-bold text-emerald-950">Pengelola Payload Database</h1>
            <p className="mt-1 text-sm text-emerald-900">Lihat dan koreksi isi tabel yang tersimpan pada payload SIAKAD. Akses dibatasi untuk administrator.</p>
            <p className="mt-2 text-xs text-emerald-800">Setiap penyimpanan mengganti satu tabel saja. Hash kata sandi pengguna tidak ditampilkan dan dipertahankan oleh server.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-200 p-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-800">Tabel Payload ({Object.keys(payloads).length})</h2>
              <button type="button" onClick={() => void loadPayloads(true)} disabled={loading} title="Muat ulang" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"><RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /></button>
            </div>
            <div className="relative mt-3">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari nama tabel..." className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-emerald-500" />
            </div>
          </div>
          <div className="max-h-[560px] overflow-y-auto p-2">
            {keys.map((key) => (
              <button key={key} type="button" onClick={() => selectTable(key)} className={`mb-1 flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm ${selectedKey === key ? 'bg-emerald-100 font-semibold text-emerald-950' : 'text-slate-700 hover:bg-slate-50'}`}>
                <span className="flex min-w-0 items-center gap-2"><Table2 className="h-4 w-4 shrink-0" /><span className="truncate">{key}</span></span>
                <span className="rounded-md bg-white/80 px-2 py-0.5 text-xs tabular-nums text-slate-500">{formatCount(payloads[key] || [])}</span>
              </button>
            ))}
            {!keys.length && <p className="p-4 text-center text-xs text-slate-500">Tabel tidak ditemukan.</p>}
          </div>
        </aside>

        <div className="min-w-0 space-y-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-slate-900">{selectedKey || 'Pilih tabel'}</h2>
              <p className="text-xs text-slate-500">{selectedKey ? formatCount(payloads[selectedKey] || []) + ' baris data' : 'Pilih tabel di sebelah kiri.'}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={downloadSelectedBackup} disabled={!selectedKey || loading || importing} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"><Download className="h-4 w-4" /> Backup Field JSON</button>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"><Upload className="h-4 w-4" /> Import Field JSON<input type="file" accept=".json,.zip,application/json,application/zip" className="hidden" disabled={!selectedKey || saving || loading} onChange={(event) => void importSelectedBackup(event)} /></label>
              <button type="button" onClick={downloadBackup} disabled={!Object.keys(payloads).length || loading || importing} className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 disabled:opacity-50"><Download className="h-4 w-4" /> Backup Seluruh Database (ZIP)</button>
              <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-300 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-50 ${importing || loading ? 'pointer-events-none opacity-50' : ''}`}>
                <Upload className="h-4 w-4" /> {importing ? 'Mengimpor...' : 'Import Seluruh Database'}
                <input type="file" accept=".zip,.json,application/zip,application/json" className="hidden" disabled={importing || loading} onChange={(event) => void importBackup(event)} />
              </label>
              <button type="button" onClick={() => selectTable(selectedKey)} disabled={!selectedKey} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">Batalkan Edit</button>
              <button type="button" onClick={() => void savePayload()} disabled={!selectedKey || saving || loading} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-50"><Save className="h-4 w-4" />{saving ? 'Menyimpan...' : 'Simpan Tabel'}</button>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>Editor lanjutan JSON. Jangan menghapus field <strong>id</strong> atau mengubah relasi seperti <strong>studentId</strong>, <strong>userId</strong>, dan <strong>dosenPaId</strong> tanpa memahami dampaknya. Setiap field dapat dicadangkan atau dipulihkan sebagai JSON terpisah. Backup seluruh database menggabungkan semua file JSON field ke dalam satu arsip ZIP; import ZIP memulihkan semuanya sekaligus.</p>
          </div>

          {feedback && <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">{feedback}</p>}
          {error && <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">{error}</p>}

          <textarea value={jsonText} onChange={(event) => setJsonText(event.target.value)} spellCheck={false} disabled={!selectedKey || loading} aria-label="Editor JSON payload" className="min-h-[520px] w-full resize-y rounded-lg border border-slate-300 bg-slate-950 p-4 font-mono text-xs leading-5 text-emerald-100 outline-none focus:border-emerald-500 disabled:opacity-50" />
          <p className="text-[11px] text-slate-500">Terakhir dimuat: {generatedAt ? new Date(generatedAt).toLocaleString('id-ID') : '—'} · Setiap field disimpan sebagai file JSON tersendiri di dalam arsip ZIP. Batas ukuran payload per field: 5 MB.</p>
        </div>
      </div>
    </section>
  );
};
