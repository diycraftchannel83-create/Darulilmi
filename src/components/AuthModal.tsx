import logo from "../assets/images/logo.png";
import { KeyRound, ShieldCheck, UserPlus, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import type { AuthUser } from '../types/siakad';
import { apiFetch } from '../utils/apiClient';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: (token: string, user: AuthUser) => void;
}

interface AuthStatus {
  adminClaimed: boolean;
  envPasscodeConfigured: boolean;
  sampleAccountsReady: boolean;
}

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose, onAuthenticated }) => {
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [mode, setMode] = useState<'login' | 'bootstrap' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Login fields
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  // Bootstrap admin fields
  const [adminName, setAdminName] = useState('Administrator STIT Darul Ilmi');
  const [adminEmail, setAdminEmail] = useState('admin@stitdarulilmi.ac.id');
  const [adminPassword, setAdminPassword] = useState('');
  const [applyToSample, setApplyToSample] = useState(true);

  // Student self-registration fields
  const [regName, setRegName] = useState('');
  const [regNim, setRegNim] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regProdi, setRegProdi] = useState('Pendidikan Agama Islam (PAI)');
  const [regPassword, setRegPassword] = useState('');

  useEffect(() => {
    if (!open) return;
    setError('');
    apiFetch<AuthStatus>('/api/auth/status')
      .then((s) => {
        setStatus(s);
        if (!s.adminClaimed) {
          setMode('bootstrap');
        } else {
          setMode('login');
        }
      })
      .catch(() => {});
  }, [open]);

  if (!open) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch<{ token: string; user: AuthUser }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ identifier, password }),
      });
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal masuk ke sistem');
    } finally {
      setLoading(false);
    }
  };

  const handleBootstrapAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch<{ token: string; user: AuthUser }>(
        '/api/auth/bootstrap-admin',
        {
          method: 'POST',
          body: JSON.stringify({
            name: adminName,
            email: adminEmail,
            password: adminPassword,
            applyToSampleAccounts: applyToSample,
          }),
        }
      );
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengaktifkan akun administrator');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch<{ token: string; user: AuthUser }>(
        '/api/auth/register-student',
        {
          method: 'POST',
          body: JSON.stringify({
            name: regName,
            nim: regNim,
            email: regEmail,
            prodi: regProdi,
            password: regPassword,
          }),
        }
      );
      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registrasi mahasiswa gagal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="presentation"
    >
      <div
        className="bg-white rounded-xl border border-emerald-200 max-w-md w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-emerald-100 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Logo STIT Darul Ilmi"
              className="w-9 h-9 object-contain bg-white rounded-lg p-1"
            />
            <div>
              <h2 className="text-base font-bold">SIAKAD STIT Darul Ilmi</h2>
              <p className="text-xs text-emerald-100">
                Portal Admin, Dosen PA, Mahasiswa & Perpustakaan
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup dialog"
            className="p-1.5 rounded-lg text-emerald-100 hover:bg-emerald-800 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pt-4">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {status && !status.adminClaimed && (
              <button
                type="button"
                onClick={() => {
                  setMode('bootstrap');
                  setError('');
                }}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'bootstrap'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Aktivasi Admin
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'login'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Masuk Akun
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === 'register'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Aktivasi Akun Mhs
            </button>
          </div>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {mode === 'bootstrap' && (
            <form onSubmit={handleBootstrapAdmin} className="space-y-4">
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                <div className="flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  Pengaturan Awal Portal Kampus
                </div>
                <p className="mt-1 text-emerald-800">
                  Tetapkan kata sandi Administrator pertama untuk mengaktifkan pengelolaan penuh
                  SIAKAD STIT Darul Ilmi Tasikmalaya.
                </p>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nama Lengkap Admin
                </label>
                <input
                  type="text"
                  required
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Email Administrator
                </label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Buat Kata Sandi (Min. 6 Karakter)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Masukkan kata sandi baru"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={applyToSample}
                  onChange={(e) => setApplyToSample(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700"
                />
                <span>
                  Terapkan kata sandi ini juga ke akun sampel Dosen PA (
                  <code className="font-mono text-slate-900">
                    ahmad.fauzan@stitdarulilmi.ac.id
                  </code>
                  ) & Mahasiswa (
                  <code className="font-mono text-slate-900">
                    rizky.pratama@stitdarulilmi.ac.id
                  </code>
                  ) untuk uji coba multi-peran.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60"
              >
                {loading ? 'Mengaktifkan...' : 'Aktifkan & Masuk sebagai Admin'}
              </button>
            </form>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Email Kampus / NIM / NIDN
                </label>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Contoh: rizky.pratama@stitdarulilmi.ac.id atau 2023101001"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60"
              >
                <KeyRound className="w-4 h-4" />
                {loading ? 'Memverifikasi...' : 'Masuk ke Portal SIAKAD'}
              </button>

              {status?.sampleAccountsReady && (
                <div className="pt-3 border-t border-slate-200">
                  <p className="text-xs font-medium text-slate-500 mb-2">
                    Isi cepat ID akun sampel:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIdentifier('admin@stitdarulilmi.ac.id')}
                      className="px-2.5 py-1 text-xs rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-medium"
                    >
                      Admin
                    </button>
                    <button
                      type="button"
                      onClick={() => setIdentifier('ahmad.fauzan@stitdarulilmi.ac.id')}
                      className="px-2.5 py-1 text-xs rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-medium"
                    >
                      Dosen PA (Dr. Ahmad Fauzan)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIdentifier('2023101001')}
                      className="px-2.5 py-1 text-xs rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-medium"
                    >
                      Mahasiswa (Rizky)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIdentifier('2023101002')}
                      className="px-2.5 py-1 text-xs rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-medium"
                    >
                      Mahasiswa (Siti)
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegisterStudent} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Nama lengkap sesuai ijazah"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">NIM</label>
                  <input
                    type="text"
                    required
                    value={regNim}
                    onChange={(e) => setRegNim(e.target.value)}
                    placeholder="2026101099"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Program Studi
                  </label>
                  <select
                    value={regProdi}
                    onChange={(e) => setRegProdi(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="Pendidikan Agama Islam (PAI)">
                      Pendidikan Agama Islam (PAI)
                    </option>
                    <option value="Manajemen Pendidikan Islam (MPI)">
                      Manajemen Pendidikan Islam (MPI)
                    </option>
                    <option value="Pendidikan Guru Madrasah Ibtidaiyah (PGMI)">
                      Pendidikan Guru Madrasah Ibtidaiyah (PGMI)
                    </option>
                    <option value="Pendidikan Islam Anak Usia Dini (PIAUD)">
                      Pendidikan Islam Anak Usia Dini (PIAUD)
                    </option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Email Mahasiswa
                </label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="nama@stitdarulilmi.ac.id"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Kata Sandi (Min. 6 Karakter)
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60"
              >
                <UserPlus className="w-4 h-4" />
                {loading ? 'Mendaftarkan...' : 'Daftar & Masuk sebagai Mahasiswa'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
