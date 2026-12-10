export interface KelurahanEntry {
  nama: string;
  kodePos: string;
}

export interface KecamatanEntry {
  nama: string;
  kelurahan: KelurahanEntry[];
}

export interface KabupatenEntry {
  nama: string;
  kecamatan: KecamatanEntry[];
}

export interface ProvinsiEntry {
  nama: string;
  kabupaten: KabupatenEntry[];
}

export interface FlatKelurahanOption {
  kelurahanDesa: string;
  kecamatan: string;
  kabupatenKota: string;
  provinsi: string;
  kodePos: string;
}

export const INDONESIA_REGIONS: ProvinsiEntry[] = [
  {
    nama: 'Jawa Barat',
    kabupaten: [
      {
        nama: 'Kota Tasikmalaya',
        kecamatan: [
          {
            nama: 'Purbaratu',
            kelurahan: [
              { nama: 'Sukamenak', kodePos: '46196' },
              { nama: 'Purbaratu', kodePos: '46196' },
              { nama: 'Singkup', kodePos: '46196' },
              { nama: 'Sukaasih', kodePos: '46196' },
            ],
          },
          {
            nama: 'Tawang',
            kelurahan: [
              { nama: 'Empangsari', kodePos: '46113' },
              { nama: 'Kahuripan', kodePos: '46115' },
              { nama: 'Lengkongsari', kodePos: '46111' },
              { nama: 'Tawangsari', kodePos: '46112' },
            ],
          },
          {
            nama: 'Cihideung',
            kelurahan: [
              { nama: 'Argasari', kodePos: '46122' },
              { nama: 'Nagarawangi', kodePos: '46124' },
              { nama: 'Tugujaya', kodePos: '46126' },
              { nama: 'Yudanagara', kodePos: '46121' },
            ],
          },
          {
            nama: 'Cipedes',
            kelurahan: [
              { nama: 'Cipedes', kodePos: '46133' },
              { nama: 'Nagarasari', kodePos: '46132' },
              { nama: 'Panglayungan', kodePos: '46134' },
            ],
          },
          {
            nama: 'Kawalu',
            kelurahan: [
              { nama: 'Cibeuti', kodePos: '46182' },
              { nama: 'Cilamajang', kodePos: '46182' },
              { nama: 'Karsamenak', kodePos: '46182' },
              { nama: 'Talagasari', kodePos: '46182' },
            ],
          },
          {
            nama: 'Indihiang',
            kelurahan: [
              { nama: 'Indihiang', kodePos: '46151' },
              { nama: 'Panyingkiran', kodePos: '46151' },
              { nama: 'Sukamajukaler', kodePos: '46151' },
            ],
          },
        ],
      },
      {
        nama: 'Kabupaten Tasikmalaya',
        kecamatan: [
          {
            nama: 'Singaparna',
            kelurahan: [
              { nama: 'Singaparna', kodePos: '46411' },
              { nama: 'Cipakat', kodePos: '46417' },
              { nama: 'Sukamulya', kodePos: '46416' },
            ],
          },
          {
            nama: 'Manonjaya',
            kelurahan: [
              { nama: 'Manonjaya', kodePos: '46197' },
              { nama: 'Pasirbatang', kodePos: '46197' },
              { nama: 'Kamulyan', kodePos: '46197' },
            ],
          },
          {
            nama: 'Ciawi',
            kelurahan: [
              { nama: 'Ciawi', kodePos: '46156' },
              { nama: 'Pakemitan', kodePos: '46156' },
              { nama: 'Kertamukti', kodePos: '46156' },
            ],
          },
          {
            nama: 'Rajapolah',
            kelurahan: [
              { nama: 'Rajapolah', kodePos: '46155' },
              { nama: 'Manggungjaya', kodePos: '46155' },
            ],
          },
        ],
      },
      {
        nama: 'Kabupaten Ciamis',
        kecamatan: [
          {
            nama: 'Ciamis',
            kelurahan: [
              { nama: 'Ciamis', kodePos: '46211' },
              { nama: 'Kertasari', kodePos: '46213' },
              { nama: 'Maleber', kodePos: '46214' },
            ],
          },
          {
            nama: 'Cikoneng',
            kelurahan: [
              { nama: 'Cikoneng', kodePos: '46261' },
              { nama: 'Sindangsari', kodePos: '46261' },
            ],
          },
        ],
      },
      {
        nama: 'Kota Bandung',
        kecamatan: [
          {
            nama: 'Coblong',
            kelurahan: [
              { nama: 'Dago', kodePos: '40135' },
              { nama: 'Lebak Siliwangi', kodePos: '40132' },
              { nama: 'Sekeloa', kodePos: '40134' },
            ],
          },
          {
            nama: 'Sumur Bandung',
            kelurahan: [
              { nama: 'Braga', kodePos: '40111' },
              { nama: 'Merdeka', kodePos: '40113' },
            ],
          },
        ],
      },
      {
        nama: 'Kabupaten Garut',
        kecamatan: [
          {
            nama: 'Tarogong Kidul',
            kelurahan: [
              { nama: 'Sukagalih', kodePos: '44151' },
              { nama: 'Jayawaras', kodePos: '44151' },
            ],
          },
        ],
      },
    ],
  },
  {
    nama: 'DKI Jakarta',
    kabupaten: [
      {
        nama: 'Kota Jakarta Selatan',
        kecamatan: [
          {
            nama: 'Kebayoran Baru',
            kelurahan: [
              { nama: 'Senayan', kodePos: '12190' },
              { nama: 'Selong', kodePos: '12110' },
              { nama: 'Melawai', kodePos: '12160' },
            ],
          },
          {
            nama: 'Jagakarsa',
            kelurahan: [
              { nama: 'Srengseng Sawah', kodePos: '12640' },
              { nama: 'Lenteng Agung', kodePos: '12610' },
            ],
          },
        ],
      },
      {
        nama: 'Kota Jakarta Pusat',
        kecamatan: [
          {
            nama: 'Menteng',
            kelurahan: [
              { nama: 'Menteng', kodePos: '10310' },
              { nama: 'Cikini', kodePos: '10330' },
            ],
          },
        ],
      },
    ],
  },
  {
    nama: 'Banten',
    kabupaten: [
      {
        nama: 'Kota Tangerang Selatan',
        kecamatan: [
          {
            nama: 'Serpong',
            kelurahan: [
              { nama: 'Rawa Buntu', kodePos: '15318' },
              { nama: 'Cilenggang', kodePos: '15310' },
            ],
          },
        ],
      },
    ],
  },
  {
    nama: 'Jawa Tengah',
    kabupaten: [
      {
        nama: 'Kota Semarang',
        kecamatan: [
          {
            nama: 'Tembalang',
            kelurahan: [
              { nama: 'Tembalang', kodePos: '50275' },
              { nama: 'Bulusan', kodePos: '50277' },
            ],
          },
        ],
      },
    ],
  },
  {
    nama: 'DI Yogyakarta',
    kabupaten: [
      {
        nama: 'Kabupaten Sleman',
        kecamatan: [
          {
            nama: 'Depok',
            kelurahan: [
              { nama: 'Caturtunggal', kodePos: '55281' },
              { nama: 'Condongcatur', kodePos: '55283' },
            ],
          },
        ],
      },
    ],
  },
  {
    nama: 'Jawa Timur',
    kabupaten: [
      {
        nama: 'Kota Surabaya',
        kecamatan: [
          {
            nama: 'Sukolilo',
            kelurahan: [
              { nama: 'Keputih', kodePos: '60111' },
              { nama: 'Gebang Putih', kodePos: '60117' },
            ],
          },
        ],
      },
    ],
  },
];

export function flattenKelurahanOptions(): FlatKelurahanOption[] {
  const result: FlatKelurahanOption[] = [];
  for (const prov of INDONESIA_REGIONS) {
    for (const kab of prov.kabupaten) {
      for (const kec of kab.kecamatan) {
        for (const kel of kec.kelurahan) {
          result.push({
            kelurahanDesa: kel.nama,
            kecamatan: kec.nama,
            kabupatenKota: kab.nama,
            provinsi: prov.nama,
            kodePos: kel.kodePos,
          });
        }
      }
    }
  }
  return result;
}
