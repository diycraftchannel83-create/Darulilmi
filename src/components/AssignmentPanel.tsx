import React, { useMemo, useState } from 'react';
import { Download, FileUp, ClipboardList, RefreshCw } from 'lucide-react';
import type { AssignmentSubmission, Course, Student } from '../types/siakad';
import { apiFetch, getAuthToken } from '../utils/apiClient';

interface AssignmentPanelProps {
  role: 'mahasiswa' | 'dosen';
  student?: Student | null;
  courses: Course[];
  submissions: AssignmentSubmission[];
  onRefresh: () => Promise<void>;
}

const formatSize = (bytes: number) => bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB';

export const AssignmentPanel: React.FC<AssignmentPanelProps> = ({ role, student, courses, submissions, onRefresh }) => {
  const [courseId, setCourseId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const courseOptions = useMemo(() => courses.filter((course) => role === 'mahasiswa' || true), [courses, role]);
  const selectedCourse = courseOptions.find((course) => course.id === courseId) || courseOptions[0];

  const upload = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedCourse || !file) { setMessage('Pilih mata kuliah dan berkas tugas terlebih dahulu.'); return; }
    setBusy(true); setMessage('');
    try {
      const form = new FormData();
      form.append('courseId', selectedCourse.id);
      form.append('title', title.trim() || file.name);
      form.append('description', description.trim());
      form.append('file', file);
      await apiFetch('/api/assignments/upload', { method: 'POST', body: form });
      setTitle(''); setDescription(''); setFile(null);
      const input = document.getElementById('assignment-file-input') as HTMLInputElement | null;
      if (input) input.value = '';
      await onRefresh();
      setMessage('Tugas berhasil dikirim kepada dosen pengampu.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Gagal mengunggah tugas.');
    } finally { setBusy(false); }
  };

  const download = async (item: AssignmentSubmission) => {
    try {
      const token = getAuthToken();
      const response = await fetch(`/api/assignments/${encodeURIComponent(item.id)}/download`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (!response.ok) throw new Error('Berkas tugas tidak dapat diunduh.');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url; anchor.download = item.fileName || 'tugas';
      document.body.appendChild(anchor); anchor.click(); anchor.remove();
      URL.revokeObjectURL(url);
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Gagal mengunduh tugas.'); }
  };

  return <section className="space-y-5">
    <div>
      <h1 className="text-xl font-bold text-slate-900">{role === 'mahasiswa' ? 'Upload Tugas Kuliah' : 'Pengumpulan Tugas Mahasiswa'}</h1>
      <p className="mt-1 text-sm text-slate-500">{role === 'mahasiswa' ? 'Kirim tugas berdasarkan mata kuliah yang Anda ambil. Berkas akan masuk ke dashboard dosen pengampu.' : 'Daftar tugas hanya menampilkan pengumpulan pada mata kuliah yang Anda ampu.'}</p>
    </div>
    {role === 'mahasiswa' && <form onSubmit={upload} className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
      <div><label className="mb-1 block text-sm font-semibold text-slate-700">Mata Kuliah</label>
        <select value={selectedCourse?.id || ''} onChange={(event) => setCourseId(event.target.value)} required className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
          {courseOptions.map((course) => <option key={course.id} value={course.id}>{course.kode} — {course.nama}</option>)}
        </select>
        {courseOptions.length === 0 && <p className="mt-1 text-xs text-amber-700">Belum ada mata kuliah pada KRS Anda yang dapat dipilih.</p>}
      </div>
      <div><label className="mb-1 block text-sm font-semibold text-slate-700">Judul Tugas</label><input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Contoh: Makalah Manajemen Pendidikan" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
      <div><label className="mb-1 block text-sm font-semibold text-slate-700">Keterangan (opsional)</label><textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={3} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Catatan untuk dosen pengampu..." /></div>
      <div><label className="mb-1 block text-sm font-semibold text-slate-700">File Tugas (maksimal 25 MB)</label><input id="assignment-file-input" type="file" required onChange={(event) => setFile(event.target.files?.[0] || null)} accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.zip" className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-3 file:py-2 file:font-semibold file:text-emerald-800" />{file && <p className="mt-1 text-xs text-slate-500">{file.name} · {formatSize(file.size)}</p>}</div>
      <button disabled={busy || !selectedCourse || !file} className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"><FileUp className="h-4 w-4" />{busy ? 'Mengunggah...' : 'Kirim Tugas'}</button>
      {message && <p role="status" className="text-sm text-emerald-700">{message}</p>}
    </form>}
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3"><h2 className="font-bold text-slate-900">{role === 'mahasiswa' ? 'Riwayat Tugas yang Dikirim' : 'Tugas Masuk'}</h2><button type="button" onClick={() => void onRefresh()} className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700"><RefreshCw className="h-3.5 w-3.5" /> Segarkan</button></div>
      {submissions.length === 0 ? <div className="p-8 text-center text-sm text-slate-500"><ClipboardList className="mx-auto mb-2 h-8 w-8 text-slate-300" />Belum ada tugas yang dikumpulkan.</div> : <div className="divide-y divide-slate-100">
        {submissions.map((item) => <div key={item.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0"><p className="font-semibold text-slate-900">{item.title || item.fileName}</p><p className="mt-1 text-xs text-slate-600">{item.courseCode} · {item.courseName}</p>{role === 'dosen' && <p className="mt-1 text-xs text-slate-600">{item.studentName} · NIM {item.nim}</p>}<p className="mt-1 text-xs text-slate-500">{item.fileName} · {formatSize(item.fileSize)} · {item.uploadedAt ? new Date(item.uploadedAt).toLocaleString('id-ID') : '-'}</p>{item.description && <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{item.description}</p>}</div>
          <button type="button" onClick={() => void download(item)} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-emerald-200 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-50"><Download className="h-4 w-4" /> Unduh Tugas</button>
        </div>)}
      </div>}
    </div>
  </section>;
};
