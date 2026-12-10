import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Download, RefreshCw, Save, Search, ShieldCheck, Table2, Upload } from 'lucide-react';
import { apiFetch } from '../utils/apiClient';

type PayloadMap = Record<string, unknown[]>;

const formatCount = (value: unknown[]) => value.length.toLocaleString('id-ID');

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

  const downloadBackup = () => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), payloads }, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'siakad-payload-backup.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    setError('');
    setFeedback('');
    if (file.size > 20 * 1024 * 1024) {
      setError('Ukuran file cadangan melebihi batas 20 MB.');
      return;
    }
    let backup: { payloads?: PayloadMap };
    try {
      backup = JSON.parse(await file.text()) as { payloads?: PayloadMap };
    } catch {
      setError('File cadangan bukan JSON yang valid atau rusak.');
      return;
    }
    if (!backup.payloads || typeof backup.payloads !== 'object' || Array.isArray(backup.payloads)) {
      setError('Struktur file tidak dikenali. Pilih file backup SIAKAD yang dibuat dari menu ini.');
      return;
    }
    const tableCount = Object.keys(backup.payloads).length;
    if (!window.confirm('IMPORT SELURUH DATABASE?\\n\\n' + tableCount + ' tabel payload akan diganti dengan isi file "' + file.name + '". Data terbaru di website akan tertimpa. Hash kata sandi akun yang sudah ada akan dipertahankan. Pastikan Anda sudah mengunduh backup kondisi saat ini.')) return;
    setImporting(true);
    try {
      const result = await apiFetch<{ message?: string; tables?: number }>('/api/system/payloads/import', {
        method: 'POST',
        body: JSON.stringify({ payloads: backup.payloads }),
      });
      setFeedback(result?.message || 'Pemulihan seluruh payload database berhasil.');
      await loadPayloads(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengimpor cadangan database.');
    } finally {
      setImporting(false);
    }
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
              <button type="button" onClick={downloadBackup} disabled={!Object.keys(payloads).length || loading || importing} className="inline-flex items-center gap-2 rounded-lg border border-emerald-300 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 disabled:opacity-50"><Download className="h-4 w-4" /> Backup Seluruh Database</button>
              <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-amber-300 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-50 ${importing || loading ? 'pointer-events-none opacity-50' : ''}`}>
                <Upload className="h-4 w-4" /> {importing ? 'Mengimpor...' : 'Import Seluruh Database'}
                <input type="file" accept=".json,application/json" className="hidden" disabled={importing || loading} onChange={(event) => void importBackup(event)} />
              </label>
              <button type="button" onClick={() => selectTable(selectedKey)} disabled={!selectedKey} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">Batalkan Edit</button>
              <button type="button" onClick={() => void savePayload()} disabled={!selectedKey || saving || loading} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-50"><Save className="h-4 w-4" />{saving ? 'Menyimpan...' : 'Simpan Tabel'}</button>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <p>Editor lanjutan JSON. Jangan menghapus field <strong>id</strong> atau mengubah relasi seperti <strong>studentId</strong>, <strong>userId</strong>, dan <strong>dosenPaId</strong> tanpa memahami dampaknya. Gunakan Backup Seluruh Database sebelum melakukan import. Import akan mengganti seluruh tabel payload sekaligus.</p>
          </div>

          {feedback && <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">{feedback}</p>}
          {error && <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">{error}</p>}

          <textarea value={jsonText} onChange={(event) => setJsonText(event.target.value)} spellCheck={false} disabled={!selectedKey || loading} aria-label="Editor JSON payload" className="min-h-[520px] w-full resize-y rounded-lg border border-slate-300 bg-slate-950 p-4 font-mono text-xs leading-5 text-emerald-100 outline-none focus:border-emerald-500 disabled:opacity-50" />
          <p className="text-[11px] text-slate-500">Terakhir dimuat: {generatedAt ? new Date(generatedAt).toLocaleString('id-ID') : '—'} · Batas ukuran satu tabel: 5 MB.</p>
        </div>
      </div>
    </section>
  );
};
