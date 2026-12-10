import logo from "../assets/images/logo.png";
import { CheckCircle2, FileDown, GraduationCap, X } from 'lucide-react';
import React, { useState } from 'react';
import type { CascadingAddress, PmbApplication } from '../types/siakad';
import { apiFetch } from '../utils/apiClient';
import { exportPmbApplicantPdf } from '../utils/exportReports';
import { CascadingAddressInput } from './CascadingAddressInput';

interface PmbRegistrationModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitted?: () => void;
}

const PRODI_OPTIONS = [
  'Pendidikan Agama Islam (PAI)',
  'Manajemen Pendidikan Islam (MPI)',
  'Pendidikan Guru Madrasah Ibtidaiyah (PGMI)',
  'Pendidikan Islam Anak Usia Dini (PIAUD)',
];

const INITIAL_ADDRESS: CascadingAddress = {
  alamatJalan: '',
  rtRw: '',
  kelurahanDesa: 'Sukamenak',
  kecamatan: 'Purbaratu',
  kabupatenKota: 'Kota Tasikmalaya',
  provinsi: 'Jawa Barat',
  kodePos: '46196',
};

export const PmbRegistrationModal: React.FC<PmbRegistrationModalProps> = ({
  open,
  onClose,
  onSubmitted,
}) => {
  const [nama, setNama] = useState('');
  const [jenisKelamin, setJenisKelamin] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [tempatLahir, setTempatLahir] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('2007-05-15');
  const [agama, setAgama] = useState('Islam');
  const [telepon, setTelepon] = useState('');
  const [email, setEmail] = useState('');
  const [alamat, setAlamat] = useState<CascadingAddress>(INITIAL_ADDRESS);

  const [namaAyah, setNamaAyah] = useState('');
  const [alamatAyah, setAlamatAyah] = useState('');
  const [pekerjaanOrtu, setPekerjaanOrtu] = useState('');
  const [namaIbu, setNamaIbu] = useState('');
  const [alamatIbu, setAlamatIbu] = useState('');

  const [asalSekolah, setAsalSekolah] = useState('');
  const [alamatSekolah, setAlamatSekolah] = useState('');
  const [asalJurusan, setAsalJurusan] = useState('IPA');
  const [tahunKelulusan, setTahunKelulusan] = useState('2026');
  const [prodi, setProdi] = useState(PRODI_OPTIONS[0]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedApp, setSubmittedApp] = useState<PmbApplication | null>(null);

  if (!open) return null;

  const resetForm = () => {
    setNama('');
    setJenisKelamin('Laki-laki');
    setTempatLahir('');
    setTanggalLahir('2007-05-15');
    setAgama('Islam');
    setTelepon('');
    setEmail('');
    setAlamat(INITIAL_ADDRESS);
    setNamaAyah('');
    setAlamatAyah('');
    setPekerjaanOrtu('');
    setNamaIbu('');
    setAlamatIbu('');
    setAsalSekolah('');
    setAlamatSekolah('');
    setAsalJurusan('IPA');
    setTahunKelulusan('2026');
    setProdi(PRODI_OPTIONS[0]);
    setError('');
    setSubmittedApp(null);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await apiFetch<{ application: PmbApplication }>('/api/public/pmb', {
        method: 'POST',
        body: JSON.stringify({
          nama,
          jenisKelamin,
          tempatLahir,
          tanggalLahir,
          agama,
          telepon,
          email,
          alamat,
          namaAyah,
          alamatAyah: alamatAyah || alamat.alamatJalan,
          pekerjaanOrtu,
          namaIbu,
          alamatIbu: alamatIbu || alamatAyah || alamat.alamatJalan,
          asalSekolah,
          alamatSekolah,
          asalJurusan,
          tahunKelulusan,
          prodi,
        }),
      });
      setSubmittedApp(res.application);
      onSubmitted?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengirim formulir pendaftaran.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl border border-emerald-200 overflow-hidden flex flex-col">
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Logo STIT Darul Ilmi Tasikmalaya"
              className="w-10 h-10 object-contain bg-white rounded-lg p-1"
            />
            <div>
              <h2 className="text-base font-bold">
                Pendaftaran Calon Mahasiswa Baru (PMB 2026/2027)
              </h2>
              <p className="text-xs text-emerald-100">
                STIT Darul Ilmi Tasikmalaya — Formulir Resmi Pendaftaran Online
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-lg text-emerald-100 hover:bg-emerald-800 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {submittedApp ? (
            <div className="py-6 text-center space-y-5 max-w-xl mx-auto">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Pendaftaran PMB Berhasil Dikirim!
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Data pendaftaran Anda telah masuk ke sistem Admin dan Dosen STIT Darul Ilmi
                  Tasikmalaya untuk proses verifikasi seleksi.
                </p>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-left space-y-1.5 text-sm">
                <p>
                  <span className="text-slate-500">Nomor Pendaftaran:</span>{' '}
                  <strong className="font-mono text-emerald-800">
                    {submittedApp.noPendaftaran}
                  </strong>
                </p>
                <p>
                  <span className="text-slate-500">Nama Lengkap:</span>{' '}
                  <strong>{submittedApp.nama}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Program Studi Pilihan:</span>{' '}
                  <strong>{submittedApp.prodi}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Asal Sekolah:</span>{' '}
                  <strong>{submittedApp.asalSekolah}</strong>
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => void exportPmbApplicantPdf(submittedApp)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold"
                >
                  <FileDown className="w-4 h-4" />
                  Cetak Formulir PMB (PDF Kop Surat)
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium"
                >
                  Tutup
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                  {error}
                </div>
              )}

              {/* Bagian 1: Identitas Calon Mahasiswa */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <GraduationCap className="w-4 h-4 text-emerald-700" />
                  <h3 className="text-sm font-bold text-slate-900">
                    A. Identitas Calon Mahasiswa Baru
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Sesuai ijazah / KTP"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Jenis Kelamin *
                    </label>
                    <select
                      value={jenisKelamin}
                      onChange={(e) =>
                        setJenisKelamin(e.target.value as 'Laki-laki' | 'Perempuan')
                      }
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Tempat Lahir *
                    </label>
                    <input
                      type="text"
                      required
                      value={tempatLahir}
                      onChange={(e) => setTempatLahir(e.target.value)}
                      placeholder="Kota/Kabupaten Tasikmalaya"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Tanggal Lahir *
                    </label>
                    <input
                      type="date"
                      required
                      value={tanggalLahir}
                      onChange={(e) => setTanggalLahir(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Agama</label>
                    <select
                      value={agama}
                      onChange={(e) => setAgama(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    >
                      <option value="Islam">Islam</option>
                      <option value="Kristen">Kristen</option>
                      <option value="Katolik">Katolik</option>
                      <option value="Hindu">Hindu</option>
                      <option value="Buddha">Buddha</option>
                      <option value="Konghucu">Konghucu</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Nomor HP / WA *
                    </label>
                    <input
                      type="text"
                      required
                      value={telepon}
                      onChange={(e) => setTelepon(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Email Aktif
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Program Studi Pilihan *
                    </label>
                    <select
                      value={prodi}
                      onChange={(e) => setProdi(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    >
                      {PRODI_OPTIONS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Bagian 2: Alamat Domisili Berjenjang (Bawah ke Provinsi) */}
              <CascadingAddressInput
                value={alamat}
                onChange={setAlamat}
                labelPrefix="B. Alamat Domisili Calon Mahasiswa (Urutan Berjenjang dari Bawah ke Provinsi)"
              />

              {/* Bagian 3: Identitas Orang Tua */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2">
                  C. Identitas Orang Tua / Wali
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Identitas Orang Tua (Nama Ayah) *
                    </label>
                    <input
                      type="text"
                      required
                      value={namaAyah}
                      onChange={(e) => setNamaAyah(e.target.value)}
                      placeholder="Nama lengkap ayah"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Alamat Ayah *
                    </label>
                    <input
                      type="text"
                      required
                      value={alamatAyah}
                      onChange={(e) => setAlamatAyah(e.target.value)}
                      placeholder="Alamat tinggal ayah"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Pekerjaan Orang Tua *
                    </label>
                    <input
                      type="text"
                      required
                      value={pekerjaanOrtu}
                      onChange={(e) => setPekerjaanOrtu(e.target.value)}
                      placeholder="Wiraswasta / Guru / Petani / PNS"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Nama Ibu *
                    </label>
                    <input
                      type="text"
                      required
                      value={namaIbu}
                      onChange={(e) => setNamaIbu(e.target.value)}
                      placeholder="Nama lengkap ibu kandung"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Alamat Ibu (Alamat 2)
                    </label>
                    <input
                      type="text"
                      value={alamatIbu}
                      onChange={(e) => setAlamatIbu(e.target.value)}
                      placeholder="Kosongkan jika sama dengan alamat ayah"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                </div>
              </div>

              {/* Bagian 4: Asal Sekolah SLTA/Sederajat */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2">
                  D. Riwayat Asal Sekolah SLTA / Sederajat
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Asal Sekolah SLTA/Sederajat *
                    </label>
                    <input
                      type="text"
                      required
                      value={asalSekolah}
                      onChange={(e) => setAsalSekolah(e.target.value)}
                      placeholder="Contoh: MAN 1 Tasikmalaya / SMA Negeri 1"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Asal Jurusan
                    </label>
                    <input
                      type="text"
                      value={asalJurusan}
                      onChange={(e) => setAsalJurusan(e.target.value)}
                      placeholder="IPA / IPS / Keagamaan / SMK"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Tahun Kelulusan
                    </label>
                    <input
                      type="text"
                      value={tahunKelulusan}
                      onChange={(e) => setTahunKelulusan(e.target.value)}
                      placeholder="2026"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Alamat Sekolah *
                    </label>
                    <input
                      type="text"
                      required
                      value={alamatSekolah}
                      onChange={(e) => setAlamatSekolah(e.target.value)}
                      placeholder="Jl. Alamat lengkap sekolah asal"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold disabled:opacity-60"
                >
                  {submitting ? 'Mengirim Formulir...' : 'Kirim Pendaftaran PMB'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
