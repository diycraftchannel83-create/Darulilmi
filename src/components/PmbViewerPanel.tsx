import { CheckCircle2, Eye, FileDown, Search, UserPlus, X, XCircle } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import type { PmbApplication } from '../types/siakad';
import { apiFetch } from '../utils/apiClient';
import { exportPmbApplicantPdf } from '../utils/exportReports';

interface PmbViewerPanelProps {
  applications: PmbApplication[];
  isAdmin: boolean;
  onRefresh: () => Promise<void>;
}

export const PmbViewerPanel: React.FC<PmbViewerPanelProps> = ({
  applications,
  isAdmin,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'semua' | 'menunggu' | 'diterima' | 'ditolak'>(
    'semua'
  );
  const [selectedApp, setSelectedApp] = useState<PmbApplication | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return applications.filter((a) => {
      if (statusFilter !== 'semua' && a.statusSeleksi !== statusFilter) return false;
      if (!q) return true;
      return (
        a.nama.toLowerCase().includes(q) ||
        a.noPendaftaran.toLowerCase().includes(q) ||
        a.prodi.toLowerCase().includes(q) ||
        a.asalSekolah.toLowerCase().includes(q)
      );
    });
  }, [applications, search, statusFilter]);

  const handleUpdateStatus = async (
    appId: string,
    statusSeleksi: 'diterima' | 'ditolak',
    convertToStudent = false
  ) => {
    setProcessingId(appId);
    setFeedback(null);
    try {
      const res = await apiFetch<{
        application: PmbApplication;
        createdStudent?: { nim: string; nama: string } | null;
      }>(`/api/pmb/${appId}/status`, {
        method: 'POST',
        body: JSON.stringify({ statusSeleksi, convertToStudent }),
      });
      await onRefresh();
      if (selectedApp?.id === appId) {
        setSelectedApp(res.application);
      }
      setFeedback(
        res.createdStudent
          ? `${res.application.nama} diterima dan resmi dibuatkan data mahasiswa dengan NIM ${res.createdStudent.nim}.`
          : `Status seleksi ${res.application.nama} diperbarui menjadi ${statusSeleksi}.`
      );
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Gagal memperbarui status PMB.');
    } finally {
      setProcessingId(null);
    }
  };

  const countMenunggu = applications.filter((a) => a.statusSeleksi === 'menunggu').length;
  const countDiterima = applications.filter((a) => a.statusSeleksi === 'diterima').length;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Data Pendaftaran Calon Mahasiswa Baru (PMB)
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Total {applications.length} pendaftar · {countMenunggu} menunggu seleksi ·{' '}
            {countDiterima} diterima — Formulir isian dapat dilihat oleh Admin dan Dosen.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, no daftar, sekolah..."
              className="pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'semua' | 'menunggu' | 'diterima' | 'ditolak')
            }
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            <option value="semua">Semua Status</option>
            <option value="menunggu">Menunggu Seleksi</option>
            <option value="diterima">Diterima</option>
            <option value="ditolak">Ditolak</option>
          </select>
        </div>
      </div>

      {feedback && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
          {feedback}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-emerald-900 text-white text-xs uppercase tracking-wide">
              <tr>
                <th className="px-4 py-3">No. Daftar</th>
                <th className="px-4 py-3">Nama Calon Mahasiswa</th>
                <th className="px-4 py-3">Asal Sekolah SLTA</th>
                <th className="px-4 py-3">Program Studi Pilihan</th>
                <th className="px-4 py-3">Asal Daerah</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                    Belum ada data pendaftar PMB yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filtered.map((app) => (
                  <tr key={app.id} className="hover:bg-emerald-50/40">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-emerald-800">
                      {app.noPendaftaran}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-900">{app.nama}</div>
                      <div className="text-xs text-slate-500">
                        {app.jenisKelamin} · HP: {app.telepon}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-900">{app.asalSekolah}</div>
                      <div className="text-xs text-slate-500">
                        {app.asalJurusan} ({app.tahunKelulusan})
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-800">{app.prodi}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {app.alamat.kecamatan}, {app.alamat.kabupatenKota}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-semibold uppercase ${
                          app.statusSeleksi === 'diterima'
                            ? 'text-emerald-700'
                            : app.statusSeleksi === 'ditolak'
                            ? 'text-red-600'
                            : 'text-amber-700'
                        }`}
                      >
                        {app.statusSeleksi}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedApp(app)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-emerald-300 text-emerald-800 hover:bg-emerald-50 text-xs font-medium"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Lihat Formulir
                        </button>
                        <button
                          type="button"
                          onClick={() => void exportPmbApplicantPdf(app)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-medium"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                          PDF
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Lengkap Formulir Isian Calon Mahasiswa */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold">
                  Detail Formulir PMB — {selectedApp.noPendaftaran}
                </h3>
                <p className="text-xs text-emerald-100">
                  {selectedApp.nama} · {selectedApp.prodi}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="p-1.5 rounded-lg text-emerald-100 hover:bg-emerald-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div>
                  <span className="text-xs text-slate-500">Nama Lengkap</span>
                  <p className="font-semibold text-slate-900">{selectedApp.nama}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Jenis Kelamin & Agama</span>
                  <p className="font-medium text-slate-900">
                    {selectedApp.jenisKelamin} · {selectedApp.agama}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Tempat, Tanggal Lahir</span>
                  <p className="font-medium text-slate-900">
                    {selectedApp.tempatLahir}, {selectedApp.tanggalLahir}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Nomor HP / WA & Email</span>
                  <p className="font-medium text-slate-900">
                    {selectedApp.telepon} · {selectedApp.email}
                  </p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Program Studi Pilihan</span>
                  <p className="font-semibold text-emerald-800">{selectedApp.prodi}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-500">Status Seleksi</span>
                  <p className="font-semibold uppercase text-slate-900">
                    {selectedApp.statusSeleksi}
                  </p>
                </div>
              </div>

              <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-900">
                  Alamat Domisili Berjenjang (Dari Bawah ke Provinsi)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-slate-500">1. Alamat Rumah:</span>{' '}
                    <span className="font-medium text-slate-900">
                      {selectedApp.alamat.alamatJalan} (RT/RW {selectedApp.alamat.rtRw || '-'})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">2. Desa/Kelurahan:</span>{' '}
                    <span className="font-medium text-slate-900">
                      {selectedApp.alamat.kelurahanDesa}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">3. Kecamatan:</span>{' '}
                    <span className="font-medium text-slate-900">
                      {selectedApp.alamat.kecamatan}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">4. Kabupaten:</span>{' '}
                    <span className="font-medium text-slate-900">
                      {selectedApp.alamat.kabupatenKota}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">5. Provinsi:</span>{' '}
                    <span className="font-medium text-slate-900">
                      {selectedApp.alamat.provinsi}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">6. Kode Pos:</span>{' '}
                    <span className="font-mono font-medium text-slate-900">
                      {selectedApp.alamat.kodePos}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wide mb-2">
                    Identitas Orang Tua
                  </h4>
                  <p>
                    <span className="text-slate-500">Nama Ayah:</span>{' '}
                    <strong>{selectedApp.namaAyah}</strong>
                  </p>
                  <p>
                    <span className="text-slate-500">Alamat Ayah:</span> {selectedApp.alamatAyah}
                  </p>
                  <p>
                    <span className="text-slate-500">Pekerjaan:</span> {selectedApp.pekerjaanOrtu}
                  </p>
                  <p>
                    <span className="text-slate-500">Nama Ibu:</span>{' '}
                    <strong>{selectedApp.namaIbu}</strong>
                  </p>
                  <p>
                    <span className="text-slate-500">Alamat Ibu (Alamat 2):</span>{' '}
                    {selectedApp.alamatIbu}
                  </p>
                </div>

                <div className="border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wide mb-2">
                    Asal Sekolah SLTA / Sederajat
                  </h4>
                  <p>
                    <span className="text-slate-500">Asal Sekolah:</span>{' '}
                    <strong>{selectedApp.asalSekolah}</strong>
                  </p>
                  <p>
                    <span className="text-slate-500">Alamat Sekolah:</span>{' '}
                    {selectedApp.alamatSekolah}
                  </p>
                  <p>
                    <span className="text-slate-500">Asal Jurusan:</span> {selectedApp.asalJurusan}
                  </p>
                  <p>
                    <span className="text-slate-500">Tahun Kelulusan:</span>{' '}
                    {selectedApp.tahunKelulusan}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => void exportPmbApplicantPdf(selectedApp)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-700 text-emerald-800 hover:bg-emerald-50 text-xs font-semibold"
              >
                <FileDown className="w-4 h-4" />
                Cetak Formulir PDF (Kop Surat)
              </button>

              {isAdmin && (
                <div className="flex flex-wrap items-center gap-2">
                  {selectedApp.statusSeleksi !== 'ditolak' && (
                    <button
                      type="button"
                      disabled={processingId === selectedApp.id}
                      onClick={() => void handleUpdateStatus(selectedApp.id, 'ditolak', false)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-300 text-red-700 hover:bg-red-50 text-xs font-semibold"
                    >
                      <XCircle className="w-4 h-4" />
                      Tolak
                    </button>
                  )}
                  {selectedApp.statusSeleksi !== 'diterima' && (
                    <>
                      <button
                        type="button"
                        disabled={processingId === selectedApp.id}
                        onClick={() => void handleUpdateStatus(selectedApp.id, 'diterima', false)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Terima Seleksi
                      </button>
                      <button
                        type="button"
                        disabled={processingId === selectedApp.id}
                        onClick={() => void handleUpdateStatus(selectedApp.id, 'diterima', true)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold"
                      >
                        <UserPlus className="w-4 h-4" />
                        Terima & Jadikan Mahasiswa
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
