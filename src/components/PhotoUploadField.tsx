import { Camera, Trash2, Upload, User } from 'lucide-react';
import React, { useRef, useState } from 'react';

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const MAX_RAW_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Memvalidasi dan mengecilkan foto profil di browser menggunakan Canvas
 * agar ukuran ringan, aman, dan tajam saat ditampilkan di dashboard.
 */

/**
 * Mengolah foto sampul artikel agar tajam namun tetap ringan untuk disimpan
 * bersama data CMS. Ukuran terpanjang dibatasi 1600px.
 */
export async function processArticleCoverFile(file: File): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Format sampul harus JPG, PNG, atau WebP.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Ukuran foto sampul maksimal 5 MB.');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === 'string'
      ? resolve(reader.result)
      : reject(new Error('Gagal membaca foto sampul.'));
    reader.onerror = () => reject(new Error('Gagal membaca foto sampul.'));
    reader.readAsDataURL(file);
  });

  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;
      if (!width || !height) {
        reject(new Error('Dimensi foto sampul tidak valid.'));
        return;
      }
      const maxDimension = 1600;
      const scale = Math.min(1, maxDimension / Math.max(width, height));
      width = Math.max(1, Math.round(width * scale));
      height = Math.max(1, Math.round(height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      if (!context) {
        reject(new Error('Browser tidak dapat memproses foto sampul.'));
        return;
      }
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, width, height);
      context.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.86));
    };
    img.onerror = () => reject(new Error('File bukan gambar yang valid.'));
    img.src = dataUrl;
  });
}

export async function processProfilePhotoFile(file: File): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Format foto harus berupa JPG, PNG, atau WebP.');
  }
  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('Ukuran file foto maksimal 5 MB.');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Gagal membaca file gambar.'));
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });

  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 480;
      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;
      if (width <= 0 || height <= 0) {
        reject(new Error('Dimensi gambar tidak valid.'));
        return;
      }

      if (width > maxDim || height > maxDim) {
        if (width >= height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const output = canvas.toDataURL('image/jpeg', 0.85);
      resolve(output);
    };
    img.onerror = () => reject(new Error('File bukan gambar yang valid.'));
    img.src = dataUrl;
  });
}

interface PhotoUploadFieldProps {
  value?: string;
  onChange: (nextPhotoUrl: string) => void;
  name?: string;
  label?: string;
}

export const PhotoUploadField: React.FC<PhotoUploadFieldProps> = ({
  value,
  onChange,
  name,
  label = 'Foto Profil Resmi (Tampil di Dasbor Setiap Login)',
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setError('');
    setBusy(true);
    try {
      const compressed = await processProfilePhotoFile(file);
      onChange(compressed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memproses foto.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-emerald-600/30 bg-white flex items-center justify-center shrink-0">
          {value ? (
            <img
              src={value}
              alt={name ? `Foto ${name}` : 'Foto Profil'}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-emerald-700/70">
              <User className="w-8 h-8" />
              <span className="text-[10px] font-medium mt-0.5">Belum ada</span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-2">
          <div>
            <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-emerald-700" />
              {label}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Unggah pas foto atau foto resmi (JPG, PNG, WebP · maks. 5 MB). Foto otomatis
              disesuaikan dan ditampilkan di dasbor setiap kali login.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-60"
            >
              <Upload className="w-3.5 h-3.5" />
              {busy ? 'Memproses...' : value ? 'Ganti Foto' : 'Pilih & Unggah Foto'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  onChange('');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 bg-white text-red-700 text-xs font-semibold hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus Foto
              </button>
            )}
          </div>

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
};
