
import logo from "../assets/images/logo.png";

import { KeyRound, ShieldCheck, X } from "lucide-react";

import React, { useEffect, useState } from "react";

import type { AuthUser } from "../types/siakad";

import { apiFetch } from "../utils/apiClient";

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

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  onClose,
  onAuthenticated,
}) => {
  const [status, setStatus] = useState<AuthStatus | null>(null);
  const [mode, setMode] = useState<"login" | "bootstrap" | "recovery">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Login fields
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [recoveryKey, setRecoveryKey] = useState("");

  // Bootstrap administrator fields
  const [adminName, setAdminName] = useState(
    "Administrator STIT Darul Ilmi"
  );
  const [adminEmail, setAdminEmail] = useState(
    "admin@stitdarulilmi.ac.id"
  );
  const [adminPassword, setAdminPassword] = useState("");
  const [applyToSample, setApplyToSample] = useState(false);

  useEffect(() => {
    if (!open) return;

    setError("");

    apiFetch<AuthStatus>("/api/auth/status")
      .then((s) => {
        setStatus(s);

        if (!s.adminClaimed) {
          setMode("bootstrap");
        } else {
          setMode("login");
        }
      })
      .catch(() => {
        setMode("login");
      });
  }, [open]);

  if (!open) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiFetch<{
        token: string;
        user: AuthUser;
      }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          identifier,
          password,
        }),
      });

      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal masuk ke sistem"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBootstrapAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiFetch<{
        token: string;
        user: AuthUser;
      }>("/api/auth/bootstrap-admin", {
        method: "POST",
        body: JSON.stringify({
          name: adminName,
          email: adminEmail,
          password: adminPassword,
          applyToSampleAccounts: applyToSample,
        }),
      });

      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal mengaktifkan akun administrator"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAdminRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await apiFetch<{
        token: string;
        user: AuthUser;
        message: string;
      }>("/api/auth/recover-admin", {
        method: "POST",
        body: JSON.stringify({
          email: recoveryEmail.trim(),
          recoveryKey: recoveryKey.trim(),
        }),
      });

      onAuthenticated(res.token, res.user);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Pemulihan akun administrator gagal"
      );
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
        {/* Header */}
        <div className="px-6 py-4 border-b border-emerald-100 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Logo STIT Darul Ilmi"
              className="w-9 h-9 object-contain bg-white rounded-lg p-1"
            />

            <div>
              <h2 className="text-base font-bold">
                SIAKAD STIT Darul Ilmi
              </h2>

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

        {/* Navigation */}
        <div className="px-6 pt-4">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {status && !status.adminClaimed && (
              <button
                type="button"
                onClick={() => {
                  setMode("bootstrap");
                  setError("");
                }}
                className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === "bootstrap"
                    ? "bg-white text-emerald-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Aktivasi Admin
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setMode("recovery");
                setError("");
              }}
              className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === "recovery"
                  ? "bg-white text-emerald-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Pemulihan Admin
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                mode === "login"
                  ? "bg-white text-emerald-900 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Masuk Akun
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-lg border border-red-200 bg-red-50 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          {/* Bootstrap Administrator */}
          {mode === "bootstrap" && (
            <form
              onSubmit={handleBootstrapAdmin}
              className="space-y-4"
            >
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
                <div className="flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  Pengaturan Awal Portal Kampus
                </div>

                <p className="mt-1 text-emerald-800">
                  Tetapkan kata sandi Administrator pertama untuk
                  mengaktifkan pengelolaan penuh SIAKAD STIT Darul Ilmi
                  Tasikmalaya.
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
                  onChange={(e) =>
                    setApplyToSample(e.target.checked)
                  }
                  className="mt-0.5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-700"
                />

                <span>
                  Terapkan kata sandi ini juga ke akun sampel untuk
                  keperluan uji coba multi-peran.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60"
              >
                {loading
                  ? "Mengaktifkan..."
                  : "Aktifkan & Masuk sebagai Admin"}
              </button>
            </form>
          )}

          {/* One-time administrator recovery */}
          {mode === "recovery" && (
            <form onSubmit={handleAdminRecovery} className="space-y-4">
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950">
                <div className="font-semibold">Pemulihan Darurat Administrator</div>
                <p className="mt-1">
                  Gunakan hanya jika akun admin tidak sengaja dinonaktifkan dan tidak ada admin lain yang dapat masuk.
                  Kode ini hanya dapat digunakan satu kali dan hanya mengaktifkan kembali akun yang sudah ada.
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Email akun Administrator</label>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={recoveryEmail}
                  onChange={(e) => setRecoveryEmail(e.target.value)}
                  placeholder="Email admin yang dinonaktifkan"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Kode Pemulihan Darurat</label>
                <input
                  type="password"
                  required
                  autoComplete="off"
                  value={recoveryKey}
                  onChange={(e) => setRecoveryKey(e.target.value)}
                  placeholder="Masukkan kode pemulihan"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60"
              >
                {loading ? "Memulihkan..." : "Aktifkan Kembali Admin"}
              </button>
              <p className="text-[11px] text-slate-500">
                Setelah berhasil, Anda akan langsung masuk sebagai administrator. Kata sandi lama tetap berlaku.
              </p>
            </form>
          )}

          {/* Normal Login */}
          {mode === "login" && (
            <form
              onSubmit={handleLogin}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Email Kampus / NIM / NIDN
                </label>

                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Masukkan email kampus, NIM, atau NIDN"
                  autoComplete="username"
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
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60"
              >
                <KeyRound className="w-4 h-4" />

                {loading
                  ? "Memverifikasi..."
                  : "Masuk ke Portal SIAKAD"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
