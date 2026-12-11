import logo from "../assets/images/logo.png";
import {
  Bell,
  Globe,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import React, { useState } from 'react';
import type { AuthUser, CampusNotification } from '../types/siakad';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface DashboardShellProps {
  user: AuthUser;
  lecturerGender?: 'Laki-laki' | 'Perempuan';
  lecturerFullName?: string;
  lecturerTitle?: string;
  navItems: NavItem[];
  activeTab: string;
  onSelectTab: (id: string) => void;
  notifications: CampusNotification[];
  onMarkRead: (id: string) => Promise<void>;
  liveToast: CampusNotification | null;
  onDismissToast: () => void;
  onOpenFrontpage: () => void;
  onLogout: () => void;
  children: React.ReactNode;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({
  user,
  lecturerGender,
  lecturerFullName,
  lecturerTitle,
  navItems,
  activeTab,
  onSelectTab,
  notifications,
  onMarkRead,
  liveToast,
  onDismissToast,
  onOpenFrontpage,
  onLogout,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = (Array.isArray(notifications) ? notifications : []).filter((n) => !Array.isArray(n.readBy) || !n.readBy.includes(user.id)).length;
  const activeLabel = navItems.find((n) => n.id === activeTab)?.label || 'Dasbor';
  const lecturerDisplayName = [lecturerFullName || user.name, lecturerTitle]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(', ');

  const roleLabel =
    user.role === 'admin'
      ? 'Administrator Sistem'
      : user.role === 'dosen'
      ? 'Dosen & Pembimbing PA'
      : 'Mahasiswa Aktif';

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-emerald-950 text-emerald-50 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-4 border-b border-emerald-900 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={logo}
              alt="Logo STIT Darul Ilmi"
              className="w-8 h-8 object-contain bg-white rounded-md p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <span className="block font-display font-bold text-sm tracking-tight truncate text-white">
                SIAKAD Darul Ilmi
              </span>
              <span className="block text-[11px] text-emerald-300 truncate">
                STIT Tasikmalaya
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded text-emerald-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-4 border-b border-emerald-900 flex items-center gap-3">
          {user.photoUrl ? (
            <img
              src={user.photoUrl}
              alt={user.name}
              className="w-11 h-11 rounded-xl object-cover border border-emerald-500/40 shrink-0 bg-emerald-900"
            />
          ) : (
            <div className="w-11 h-11 rounded-xl bg-emerald-800 border border-emerald-700 flex items-center justify-center text-sm font-bold text-white shrink-0">
              {user.name
                .split(' ')
                .slice(0, 2)
                .map((w) => w[0])
                .join('')
                .toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-emerald-300 truncate">{roleLabel}</p>
            <p className="mt-0.5 text-sm font-semibold text-white truncate">{user.role === 'dosen' ? lecturerDisplayName : user.name}</p>
            <p className="text-[11px] text-emerald-300/80 truncate font-mono">{user.email}</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = item.id === activeTab;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left ${
                  active
                    ? 'bg-emerald-700 text-white'
                    : 'text-emerald-100/85 hover:bg-emerald-900 hover:text-white'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-emerald-900 space-y-1">
          <button
            type="button"
            onClick={onOpenFrontpage}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-emerald-100 hover:bg-emerald-900 hover:text-white"
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>Lihat Frontpage Kampus</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-red-200 hover:bg-red-950/60 hover:text-red-100"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Keluar Portal</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu"
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-500 min-w-0">
              <span className="hidden sm:inline">STIT Darul Ilmi Tasikmalaya</span>
              <span className="hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-slate-900 truncate">{activeLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2.5 pr-1 sm:pr-2 border-r border-slate-200">
              {user.photoUrl ? (
                <img
                  src={user.photoUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover border border-emerald-300 shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs font-bold text-emerald-800 shrink-0">
                  {user.name
                    .split(' ')
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join('')
                    .toUpperCase()}
                </div>
              )}
              <span className="text-xs sm:text-sm font-semibold text-emerald-900 truncate max-w-[150px] sm:max-w-xs">
                {user.role === 'dosen'
                  ? `Assalamualaikum ${lecturerGender === 'Laki-laki' ? 'Bapak' : lecturerGender === 'Perempuan' ? 'Ibu' : ''} ${lecturerDisplayName}`.replace(/\s+/g, ' ').trim()
                  : `Assalamualaikum ${user.name}`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Bell className="w-4 h-4 text-emerald-700" />
              <span className="hidden sm:inline">Notifikasi</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-md bg-emerald-700 text-white font-mono text-[11px] tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Live WebSocket Toast */}
        {liveToast && (
          <div className="bg-emerald-800 text-white px-4 sm:px-6 py-3 flex items-start justify-between gap-4 border-b border-emerald-900">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-emerald-200">
                Pengumuman Real-Time · {liveToast.pengirim}
              </p>
              <p className="text-sm font-bold">{liveToast.judul}</p>
              <p className="text-xs text-emerald-100">{liveToast.pesan}</p>
            </div>
            <button
              type="button"
              onClick={onDismissToast}
              aria-label="Tutup pemberitahuan"
              className="p-1 rounded hover:bg-emerald-700 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>

      {/* Slide-over Real-Time Notifications Drawer */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/40 flex justify-end"
          onClick={() => setNotifOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white h-full border-l border-slate-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Pusat Notifikasi Kampus
                </h2>
                <p className="text-xs text-slate-500">
                  Pembaruan pengumuman penting secara langsung via WebSocket
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  Belum ada notifikasi.
                </div>
              ) : (
                notifications.map((n) => {
                  const isRead = n.readBy.includes(user.id);
                  return (
                    <div
                      key={n.id}
                      className={`p-4 transition-colors ${
                        isRead ? 'bg-white' : 'bg-emerald-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-semibold capitalize text-emerald-700">
                          {n.prioritas}
                        </span>
                        <span>{new Date(n.createdAt).toLocaleString('id-ID')}</span>
                      </div>
                      <h3 className="mt-1 text-sm font-bold text-slate-900">{n.judul}</h3>
                      <p className="mt-1 text-xs text-slate-600 leading-relaxed">{n.pesan}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">Oleh {n.pengirim}</span>
                        {!isRead && (
                          <button
                            type="button"
                            onClick={() => onMarkRead(n.id)}
                            className="text-xs font-semibold text-emerald-700 hover:underline"
                          >
                            Tandai dibaca
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
