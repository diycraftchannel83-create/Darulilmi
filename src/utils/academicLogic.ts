import type { Course, GradeLetter } from '../types/siakad';

export function getMaxSksByIps(ips: number, semester: number): { maxSks: number; ruleLabel: string } {
  if (semester <= 1) {
    return { maxSks: 20, ruleLabel: 'Mahasiswa Semester 1 (Paket Maks. 20 SKS)' };
  }
  if (ips >= 3.0) {
    return { maxSks: 24, ruleLabel: 'IPS >= 3.00 (Maks. 24 SKS)' };
  }
  if (ips >= 2.5) {
    return { maxSks: 21, ruleLabel: 'IPS 2.50 - 2.99 (Maks. 21 SKS)' };
  }
  if (ips >= 2.0) {
    return { maxSks: 18, ruleLabel: 'IPS 2.00 - 2.49 (Maks. 18 SKS)' };
  }
  if (ips >= 1.5) {
    return { maxSks: 15, ruleLabel: 'IPS 1.50 - 1.99 (Maks. 15 SKS)' };
  }
  return { maxSks: 12, ruleLabel: 'IPS < 1.50 (Maks. 12 SKS)' };
}

export function calculateGradeMetrics(
  tugas: number,
  uts: number,
  uas: number
): { nilaiAkhir: number; nilaiHuruf: GradeLetter; bobotMutu: number; lulus: boolean } {
  const clamp = (val: number) => Math.max(0, Math.min(100, Number.isFinite(val) ? val : 0));
  const t = clamp(tugas);
  const m = clamp(uts);
  const f = clamp(uas);
  const nilaiAkhir = Math.round((t * 0.2 + m * 0.35 + f * 0.45) * 100) / 100;

  let nilaiHuruf: GradeLetter = 'E';
  let bobotMutu = 0;

  if (nilaiAkhir >= 85) {
    nilaiHuruf = 'A';
    bobotMutu = 4.0;
  } else if (nilaiAkhir >= 80) {
    nilaiHuruf = 'A-';
    bobotMutu = 3.7;
  } else if (nilaiAkhir >= 75) {
    nilaiHuruf = 'B+';
    bobotMutu = 3.3;
  } else if (nilaiAkhir >= 70) {
    nilaiHuruf = 'B';
    bobotMutu = 3.0;
  } else if (nilaiAkhir >= 65) {
    nilaiHuruf = 'B-';
    bobotMutu = 2.7;
  } else if (nilaiAkhir >= 60) {
    nilaiHuruf = 'C+';
    bobotMutu = 2.3;
  } else if (nilaiAkhir >= 55) {
    nilaiHuruf = 'C';
    bobotMutu = 2.0;
  } else if (nilaiAkhir >= 40) {
    nilaiHuruf = 'D';
    bobotMutu = 1.0;
  } else {
    nilaiHuruf = 'E';
    bobotMutu = 0.0;
  }

  return {
    nilaiAkhir,
    nilaiHuruf,
    bobotMutu,
    lulus: bobotMutu >= 2.0,
  };
}

function toMinutes(time: string): number {
  const [h, m] = time.split(':').map((n) => parseInt(n, 10));
  return (h || 0) * 60 + (m || 0);
}

export function findScheduleConflicts(courses: Course[]): string[] {
  const conflicts: string[] = [];
  for (let i = 0; i < courses.length; i++) {
    for (let j = i + 1; j < courses.length; j++) {
      const a = courses[i];
      const b = courses[j];
      if (a.hari === b.hari) {
        const aStart = toMinutes(a.jamMulai);
        const aEnd = toMinutes(a.jamSelesai);
        const bStart = toMinutes(b.jamMulai);
        const bEnd = toMinutes(b.jamSelesai);
        if (aStart < bEnd && bStart < aEnd) {
          conflicts.push(
            `${a.kode} (${a.hari} ${a.jamMulai}-${a.jamSelesai}) bentrok dengan ${b.kode} (${b.hari} ${b.jamMulai}-${b.jamSelesai})`
          );
        }
      }
    }
  }
  return conflicts;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getPredikatIpk(ipk: number): string {
  if (ipk >= 3.51) return 'Dengan Pujian (Cum Laude)';
  if (ipk >= 3.01) return 'Sangat Memuaskan';
  if (ipk >= 2.76) return 'Memuaskan';
  return 'Cukup';
}
