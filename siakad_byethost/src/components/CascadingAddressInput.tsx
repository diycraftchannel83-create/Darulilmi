import React, { useMemo } from 'react';
import { flattenKelurahanOptions, INDONESIA_REGIONS } from '../data/indonesiaRegions';
import type { CascadingAddress } from '../types/siakad';

interface CascadingAddressInputProps {
  value: CascadingAddress;
  onChange: (next: CascadingAddress) => void;
  disabled?: boolean;
  labelPrefix?: string;
}

export const CascadingAddressInput: React.FC<CascadingAddressInputProps> = ({
  value,
  onChange,
  disabled = false,
  labelPrefix = 'Alamat Domisili Berjenjang (Dari Bawah ke Provinsi)',
}) => {
  const allKelurahan = useMemo(() => flattenKelurahanOptions(), []);

  // Build available lists for each level from bottom-up or narrowing when upper levels match
  const kelurahanOptions = useMemo(() => {
    if (value.kecamatan) {
      const exactKec = allKelurahan.filter(
        (item) =>
          item.kecamatan === value.kecamatan &&
          (!value.kabupatenKota || item.kabupatenKota === value.kabupatenKota)
      );
      if (exactKec.length > 0) return exactKec;
    }
    if (value.kabupatenKota) {
      const exactKab = allKelurahan.filter((item) => item.kabupatenKota === value.kabupatenKota);
      if (exactKab.length > 0) return exactKab;
    }
    if (value.provinsi) {
      const exactProv = allKelurahan.filter((item) => item.provinsi === value.provinsi);
      if (exactProv.length > 0) return exactProv;
    }
    return allKelurahan;
  }, [allKelurahan, value.kecamatan, value.kabupatenKota, value.provinsi]);

  const selectedProv = INDONESIA_REGIONS.find((p) => p.nama === value.provinsi);
  const kabupatenList = useMemo(() => {
    if (selectedProv) return selectedProv.kabupaten;
    return INDONESIA_REGIONS.flatMap((p) => p.kabupaten);
  }, [selectedProv]);

  const selectedKab = kabupatenList.find((k) => k.nama === value.kabupatenKota);
  const kecamatanList = useMemo(() => {
    if (selectedKab) return selectedKab.kecamatan;
    return kabupatenList.flatMap((k) => k.kecamatan);
  }, [selectedKab, kabupatenList]);

  // Bottom-up handlers:
  // Selecting Desa/Kelurahan auto-populates Kecamatan, Kabupaten, Provinsi, and Kode Pos
  const handleKelurahanChange = (selectedKey: string) => {
    if (!selectedKey) {
      onChange({ ...value, kelurahanDesa: '' });
      return;
    }
    // key format: "kelurahan|kecamatan|kabupaten|provinsi"
    const [kelName, kecName, kabName, provName] = selectedKey.split('|');
    const matched = allKelurahan.find(
      (o) =>
        o.kelurahanDesa === kelName &&
        o.kecamatan === kecName &&
        o.kabupatenKota === kabName &&
        o.provinsi === provName
    );
    if (matched) {
      onChange({
        ...value,
        kelurahanDesa: matched.kelurahanDesa,
        kecamatan: matched.kecamatan,
        kabupatenKota: matched.kabupatenKota,
        provinsi: matched.provinsi,
        kodePos: matched.kodePos,
      });
    } else {
      onChange({ ...value, kelurahanDesa: selectedKey });
    }
  };

  const handleKecamatanChange = (kecamatan: string) => {
    if (!kecamatan) {
      onChange({ ...value, kecamatan: '', kelurahanDesa: '' });
      return;
    }
    // Find matching parent Kabupaten & Provinsi automatically
    for (const prov of INDONESIA_REGIONS) {
      for (const kab of prov.kabupaten) {
        const kec = kab.kecamatan.find(
          (kc) =>
            kc.nama === kecamatan &&
            (!value.kabupatenKota || kab.nama === value.kabupatenKota || !kecamatanList.some((x) => x.nama === kecamatan))
        );
        if (kec) {
          const firstKel = kec.kelurahan[0];
          const keepCurrentKel = kec.kelurahan.some((kl) => kl.nama === value.kelurahanDesa);
          const matchedKel = keepCurrentKel
            ? kec.kelurahan.find((kl) => kl.nama === value.kelurahanDesa)
            : firstKel;
          onChange({
            ...value,
            kecamatan: kec.nama,
            kabupatenKota: kab.nama,
            provinsi: prov.nama,
            kelurahanDesa: matchedKel?.nama || '',
            kodePos: matchedKel?.kodePos || value.kodePos,
          });
          return;
        }
      }
    }
    onChange({ ...value, kecamatan });
  };

  const handleKabupatenChange = (kabupatenKota: string) => {
    if (!kabupatenKota) {
      onChange({ ...value, kabupatenKota: '', kecamatan: '', kelurahanDesa: '' });
      return;
    }
    for (const prov of INDONESIA_REGIONS) {
      const kab = prov.kabupaten.find((k) => k.nama === kabupatenKota);
      if (kab) {
        const firstKec = kab.kecamatan[0];
        const firstKel = firstKec?.kelurahan[0];
        onChange({
          ...value,
          kabupatenKota: kab.nama,
          provinsi: prov.nama,
          kecamatan: firstKec?.nama || '',
          kelurahanDesa: firstKel?.nama || '',
          kodePos: firstKel?.kodePos || '',
        });
        return;
      }
    }
  };

  const handleProvinsiChange = (provinsi: string) => {
    const prov = INDONESIA_REGIONS.find((p) => p.nama === provinsi);
    const firstKab = prov?.kabupaten[0];
    const firstKec = firstKab?.kecamatan[0];
    const firstKel = firstKec?.kelurahan[0];
    onChange({
      ...value,
      provinsi,
      kabupatenKota: firstKab?.nama || '',
      kecamatan: firstKec?.nama || '',
      kelurahanDesa: firstKel?.nama || '',
      kodePos: firstKel?.kodePos || '',
    });
  };

  const currentKelKey = useMemo(() => {
    const found = kelurahanOptions.find(
      (o) =>
        o.kelurahanDesa === value.kelurahanDesa &&
        (!value.kecamatan || o.kecamatan === value.kecamatan)
    );
    if (!found) return '';
    return `${found.kelurahanDesa}|${found.kecamatan}|${found.kabupatenKota}|${found.provinsi}`;
  }, [kelurahanOptions, value.kelurahanDesa, value.kecamatan]);

  const showAllKelOption = !value.kelurahanDesa || !currentKelKey;

  return (
    <div className="space-y-3 border border-emerald-200/80 rounded-xl p-4 bg-emerald-50/30">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-emerald-900">{labelPrefix}</span>
        <span className="text-xs text-emerald-800/80 font-mono tabular-nums">
          Kode Pos: {value.kodePos || '-'}
        </span>
      </div>

      {/* Tingkat 1 (Paling Bawah): Alamat Rumah & RT/RW */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="sm:col-span-3">
          <label className="block text-xs font-medium text-slate-700 mb-1">
            1. Alamat Rumah (Jalan / Kp. / Nomor Rumah)
          </label>
          <input
            type="text"
            disabled={disabled}
            value={value.alamatJalan}
            onChange={(e) => onChange({ ...value, alamatJalan: e.target.value })}
            placeholder="Contoh: Jl. KH. Tubagus Abdullah No. 28"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 disabled:bg-slate-100"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">RT / RW</label>
          <input
            type="text"
            disabled={disabled}
            value={value.rtRw}
            onChange={(e) => onChange({ ...value, rtRw: e.target.value })}
            placeholder="001/003"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 disabled:bg-slate-100"
          />
        </div>
      </div>

      {/* Tingkat 2 -> 5: Desa/Kelurahan -> Kecamatan -> Kabupaten -> Provinsi -> Kode Pos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            2. Desa / Kelurahan
          </label>
          <select
            disabled={disabled}
            value={currentKelKey}
            onChange={(e) => handleKelurahanChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 disabled:bg-slate-100"
          >
            <option value="">
              {showAllKelOption && value.kelurahanDesa
                ? `${value.kelurahanDesa} (Input Manual)`
                : '-- Pilih Desa / Kelurahan --'}
            </option>
            {kelurahanOptions.map((kl) => {
              const key = `${kl.kelurahanDesa}|${kl.kecamatan}|${kl.kabupatenKota}|${kl.provinsi}`;
              return (
                <option key={key} value={key}>
                  {kl.kelurahanDesa} — Kec. {kl.kecamatan} ({kl.kodePos})
                </option>
              );
            })}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">3. Kecamatan</label>
          <select
            disabled={disabled}
            value={value.kecamatan}
            onChange={(e) => handleKecamatanChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 disabled:bg-slate-100"
          >
            <option value="">-- Pilih Kecamatan --</option>
            {kecamatanList.map((kc) => (
              <option key={kc.nama} value={kc.nama}>
                {kc.nama}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            4. Kabupaten / Kota
          </label>
          <select
            disabled={disabled}
            value={value.kabupatenKota}
            onChange={(e) => handleKabupatenChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 disabled:bg-slate-100"
          >
            <option value="">-- Pilih Kabupaten / Kota --</option>
            {kabupatenList.map((k) => (
              <option key={k.nama} value={k.nama}>
                {k.nama}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1">5. Provinsi</label>
          <select
            disabled={disabled}
            value={value.provinsi}
            onChange={(e) => handleProvinsiChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 disabled:bg-slate-100"
          >
            <option value="">-- Pilih Provinsi --</option>
            {INDONESIA_REGIONS.map((p) => (
              <option key={p.nama} value={p.nama}>
                {p.nama}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">6. Kode Pos</label>
          <input
            type="text"
            disabled={disabled}
            value={value.kodePos}
            onChange={(e) => onChange({ ...value, kodePos: e.target.value })}
            placeholder="46196"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700 disabled:bg-slate-100"
          />
        </div>
      </div>
    </div>
  );
};
