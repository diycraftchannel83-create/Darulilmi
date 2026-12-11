import {
  Award,
  BookOpen,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  User,
  Users,
  X,
} from 'lucide-react';
import React from 'react';
import type { CascadingAddress, Lecturer, Student } from '../types/siakad';
import { getPredikatIpk } from '../utils/academicLogic';

export type ProfileModalTarget =
  | { type: 'student'; student: Student }
  | { type: 'lecturer'; lecturer: Lecturer }
  | null;

interface UserProfileModalProps {
  target: ProfileModalTarget;
  lecturers: Lecturer[];
  onClose: () => void;
  onSelectLecturer?: (lecturer: Lecturer) => void;
}

function formatFullAddress(addr?: CascadingAddress): string {
  if (!addr) return '-';
  const parts = [
    addr.alamatJalan,
    addr.rtRw ? `RT/RW ${addr.rtRw}` : '',
    addr.kelurahanDesa ? `Desa/Kel. ${addr.kelurahanDesa}` : '',
    addr.kecamatan ? `Kec. ${addr.kecamatan}` : '',
    addr.kabupatenKota,
    addr.provinsi,
    addr.kodePos ? `Kode Pos ${addr.kodePos}` : '',
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(', ') : '-';
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  target,
  lecturers,
  onClose,
  onSelectLecturer,
}) => {
  if (!target) return null;

  if (target.type === 'student') {
    const s = target.student;
    // Nilai dosenPaId pada data mahasiswa dapat berupa ID profil dosen,
    // ID akun pengguna, atau NIDN (tergantung versi data saat penugasan dibuat).
    // Cocokkan ketiganya agar informasi PA tetap tampil untuk semua dosen yang
    // membuka profil mahasiswa, bukan hanya untuk akun dosen PA terkait.
    const assignedDosenPaId = String(s.dosenPaId ?? '').trim().toLowerCase();
    const dosenPa =
      lecturers.find((l) =>
        [l.id, l.userId, l.nidn]
          .some((value) => String(value ?? '').trim().toLowerCase() === assignedDosenPaId)
      ) ||
      (() => {
        // Data lama mungkin belum menyimpan dosenPaId. Gunakan fallback hanya jika
        // tepat satu dosen aktif ditandai sebagai Dosen PA agar tidak salah menunjuk.
        const eligible = lecturers.filter((lecturer) => lecturer.isDosenPA);
        return eligible.length === 1 ? eligible[0] : null;
      })();

    return (
      <div
        className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
        role="presentation"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 px-6 py-5 text-white flex items-start justify-between gap-4 rounded-t-2xl">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-white/15 border-2 border-white/40 flex items-center justify-center shrink-0">
                {s.photoUrl ? (
                  <img src={s.photoUrl} alt={s.nama} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-8 h-8 text-white/80" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
                  Profil Mahasiswa · NIM <span className="font-mono">{s.nim}</span>
                </p>
                <h2 className="text-xl font-bold truncate">{s.nama}</h2>
                <p className="text-xs text-emerald-100 mt-0.5">
                  {s.prodi} · Angkatan {s.angkatan} · Semester {s.semesterAktif}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0"
              aria-label="Tutup profil"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Academic KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Status Akademik</p>
                <p className="mt-0.5 text-sm font-bold text-emerald-700">{s.statusAkademik}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">IPK Kumulatif</p>
                <p className="mt-0.5 text-sm font-bold font-mono text-slate-900">
                  {((Number(s.ipkKumulatif ?? 0) || 0).toFixed(2))}
                </p>
                <p className="text-[10px] text-slate-500">{getPredikatIpk(s.ipkKumulatif)}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">IPS Semester Lalu</p>
                <p className="mt-0.5 text-sm font-bold font-mono text-slate-900">
                  {((Number(s.ipsSebelumnya ?? 0) || 0).toFixed(2))}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Total SKS Lulus</p>
                <p className="mt-0.5 text-sm font-bold font-mono text-slate-900">
                  {s.totalSksLulus} SKS
                </p>
              </div>
            </div>

            {/* Biodata Pribadi & PA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <User className="w-3.5 h-3.5 text-emerald-700" />
                  Biodata Pribadi
                </h3>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Jenis Kelamin</span>
                  <span className="font-medium text-slate-900">{s.jenisKelamin}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Tempat, Tgl Lahir</span>
                  <span className="font-medium text-slate-900 text-right">
                    {s.tempatLahir}, {s.tanggalLahir}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Agama</span>
                  <span className="font-medium text-slate-900">{s.agama}</span>
                </div>
                <div className="flex justify-between gap-2 items-center">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Mail className="w-3 h-3" /> Email
                  </span>
                  <span className="font-mono text-slate-900 truncate">{s.email}</span>
                </div>
                <div className="flex justify-between gap-2 items-center">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Phone className="w-3 h-3" /> HP / WA
                  </span>
                  <span className="font-mono text-slate-900">{s.telepon}</span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Award className="w-3.5 h-3.5 text-emerald-700" />
                  Pendidikan Asal & Dosen PA
                </h3>
                <div className="flex justify-between gap-2 items-center">
                  <span className="text-slate-500">Dosen PA</span>
                  {dosenPa && onSelectLecturer ? (
                    <button
                      type="button"
                      onClick={() => onSelectLecturer(dosenPa)}
                      className="font-semibold text-emerald-700 hover:underline text-right"
                    >
                      {dosenPa.nama}, {dosenPa.gelar}
                    </button>
                  ) : (
                    <span className="font-medium text-slate-900 text-right">
                      {dosenPa ? `${dosenPa.nama}, ${dosenPa.gelar}` : '-'}
                    </span>
                  )}
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Asal Sekolah (SLTA)</span>
                  <span className="font-medium text-slate-900 text-right">
                    {s.asalSekolah || '-'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Jurusan / Thn Lulus</span>
                  <span className="font-medium text-slate-900 text-right">
                    {s.asalJurusan || '-'} ({s.tahunKelulusan || '-'})
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-500">Alamat Sekolah</span>
                  <span className="font-medium text-slate-900 text-right">
                    {s.alamatSekolah || '-'}
                  </span>
                </div>
              </div>
            </div>

            {/* Alamat & Orang Tua */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl border border-slate-200 p-4 space-y-1.5">
                <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                  Alamat Domisili (Berjenjang)
                </h3>
                <p className="text-slate-700 leading-relaxed pt-1">{formatFullAddress(s.alamat)}</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-4 space-y-1.5">
                <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Users className="w-3.5 h-3.5 text-emerald-700" />
                  Identitas Orang Tua / Wali
                </h3>
                <p className="text-slate-700">
                  <span className="text-slate-500">Ayah:</span>{' '}
                  <span className="font-medium text-slate-900">{s.namaAyah || '-'}</span> (
                  {s.alamatAyah || '-'})
                </p>
                <p className="text-slate-700">
                  <span className="text-slate-500">Ibu:</span>{' '}
                  <span className="font-medium text-slate-900">{s.namaIbu || '-'}</span> (
                  {s.alamatIbu || '-'})
                </p>
                <p className="text-slate-700">
                  <span className="text-slate-500">Pekerjaan Ortu:</span>{' '}
                  <span className="font-medium text-slate-900">{s.pekerjaanOrtu || '-'}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-2xl flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
            >
              Tutup Profil
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Lecturer Profile Modal
  const l = target.lecturer;
  const edu = l.riwayatPendidikan;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
      >
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-700 px-6 py-5 text-white flex items-start justify-between gap-4 rounded-t-2xl">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-white/15 border-2 border-white/40 flex items-center justify-center shrink-0">
              {l.photoUrl ? (
                <img src={l.photoUrl} alt={l.nama} className="w-full h-full object-cover" />
              ) : (
                <GraduationCap className="w-8 h-8 text-white/80" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
                Profil Dosen · NIDN <span className="font-mono">{l.nidn}</span>
              </p>
              <h2 className="text-xl font-bold truncate">
                {l.nama}, {l.gelar}
              </h2>
              <p className="text-xs text-emerald-100 mt-0.5">
                {l.jabatanFungsional} · {l.prodi} {l.isDosenPA ? '· Dosen PA' : ''}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0"
            aria-label="Tutup profil"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 p-4 space-y-2">
              <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <User className="w-3.5 h-3.5 text-emerald-700" />
                Biodata & Kontak Dosen
              </h3>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Jenis Kelamin</span>
                <span className="font-medium text-slate-900">{l.jenisKelamin}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Tempat, Tgl Lahir</span>
                <span className="font-medium text-slate-900 text-right">
                  {l.tempatLahir}, {l.tanggalLahir}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Agama</span>
                <span className="font-medium text-slate-900">{l.agama}</span>
              </div>
              <div className="flex justify-between gap-2 items-center">
                <span className="text-slate-500 flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Email
                </span>
                <span className="font-mono text-slate-900 truncate">{l.email}</span>
              </div>
              <div className="flex justify-between gap-2 items-center">
                <span className="text-slate-500 flex items-center gap-1">
                  <Phone className="w-3 h-3" /> HP / WA
                </span>
                <span className="font-mono text-slate-900">{l.telepon}</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-4 space-y-2">
              <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                Alamat Domisili (Berjenjang)
              </h3>
              <p className="text-slate-700 leading-relaxed pt-1">{formatFullAddress(l.alamat)}</p>
            </div>
          </div>

          {/* Riwayat Pendidikan SMA - S3 */}
          <div className="rounded-xl border border-slate-200 p-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
              Riwayat Pendidikan (SMA/MA hingga S3)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <p className="text-[11px] font-bold text-emerald-800">SMA / MA / Sederajat</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  {edu?.sma?.namaSekolah || '-'}
                </p>
                <p className="text-slate-600">
                  Jurusan: {edu?.sma?.jurusan || '-'} · Lulus {edu?.sma?.tahunLulus || '-'}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <p className="text-[11px] font-bold text-emerald-800">Sarjana (S1)</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  {edu?.s1?.perguruanTinggi || '-'}
                </p>
                <p className="text-slate-600">
                  Prodi: {edu?.s1?.programStudi || '-'} · Lulus {edu?.s1?.tahunLulus || '-'}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <p className="text-[11px] font-bold text-emerald-800">Magister (S2)</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  {edu?.s2?.perguruanTinggi || '-'}
                </p>
                <p className="text-slate-600">
                  Prodi: {edu?.s2?.programStudi || '-'} · Lulus {edu?.s2?.tahunLulus || '-'}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                <p className="text-[11px] font-bold text-emerald-800">Doktor (S3)</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  {edu?.s3?.perguruanTinggi || '-'}
                </p>
                <p className="text-slate-600">
                  Prodi: {edu?.s3?.programStudi || '-'} · Lulus {edu?.s3?.tahunLulus || '-'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 rounded-b-2xl flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800"
          >
            Tutup Profil
          </button>
        </div>
      </div>
    </div>
  );
};
