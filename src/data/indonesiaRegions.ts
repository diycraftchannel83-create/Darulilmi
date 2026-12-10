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
        "nama": "Kabupaten Bogor",
        "kecamatan": [
          {
            "nama": "Cibinong",
            "kelurahan": [
              {
                "nama": "Pondok Rajeg",
                "kodePos": ""
              },
              {
                "nama": "Karadenan",
                "kodePos": ""
              },
              {
                "nama": "Harapanjaya",
                "kodePos": ""
              },
              {
                "nama": "Nanggewer",
                "kodePos": ""
              },
              {
                "nama": "Nanggewer Mekar",
                "kodePos": ""
              },
              {
                "nama": "Cibinong",
                "kodePos": ""
              },
              {
                "nama": "Pakansari",
                "kodePos": ""
              },
              {
                "nama": "Tengah",
                "kodePos": ""
              },
              {
                "nama": "Sukahati",
                "kodePos": ""
              },
              {
                "nama": "Ciriung",
                "kodePos": ""
              },
              {
                "nama": "Cirimekar",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran Mekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gunungputri",
            "kelurahan": [
              {
                "nama": "Wanaherang",
                "kodePos": ""
              },
              {
                "nama": "Bojongkulur",
                "kodePos": ""
              },
              {
                "nama": "Ciangsana",
                "kodePos": ""
              },
              {
                "nama": "Gunungputri",
                "kodePos": ""
              },
              {
                "nama": "Bojongnangka",
                "kodePos": ""
              },
              {
                "nama": "Tlajung Udik",
                "kodePos": ""
              },
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Cikeas Udik",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              },
              {
                "nama": "Karanggan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Citeureup",
            "kelurahan": [
              {
                "nama": "Puspanegara",
                "kodePos": ""
              },
              {
                "nama": "Karang Asem Barat",
                "kodePos": ""
              },
              {
                "nama": "Puspasari",
                "kodePos": ""
              },
              {
                "nama": "Citeureup",
                "kodePos": ""
              },
              {
                "nama": "Leuwinutug",
                "kodePos": ""
              },
              {
                "nama": "Tajur",
                "kodePos": ""
              },
              {
                "nama": "Sanja",
                "kodePos": ""
              },
              {
                "nama": "Karang Asem Timur",
                "kodePos": ""
              },
              {
                "nama": "Tarikolot",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Tangkil",
                "kodePos": ""
              },
              {
                "nama": "Sukahati",
                "kodePos": ""
              },
              {
                "nama": "Hambalang",
                "kodePos": ""
              },
              {
                "nama": "Pasir Mukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukaraja",
            "kelurahan": [
              {
                "nama": "Gunung Geulis",
                "kodePos": ""
              },
              {
                "nama": "Cilebut Timur",
                "kodePos": ""
              },
              {
                "nama": "Cilebut Barat",
                "kodePos": ""
              },
              {
                "nama": "Cibanon",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Cikeas",
                "kodePos": ""
              },
              {
                "nama": "Pasirjambu",
                "kodePos": ""
              },
              {
                "nama": "Cimandala",
                "kodePos": ""
              },
              {
                "nama": "Cijujung",
                "kodePos": ""
              },
              {
                "nama": "Cadasngampar",
                "kodePos": ""
              },
              {
                "nama": "Pasirlaja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Babakan Madang",
            "kelurahan": [
              {
                "nama": "Cijayanti",
                "kodePos": ""
              },
              {
                "nama": "Sumur Batu",
                "kodePos": ""
              },
              {
                "nama": "Sentul",
                "kodePos": ""
              },
              {
                "nama": "Karang Tengah",
                "kodePos": ""
              },
              {
                "nama": "Cipambuan",
                "kodePos": ""
              },
              {
                "nama": "Kadumanggu",
                "kodePos": ""
              },
              {
                "nama": "Citaringgul",
                "kodePos": ""
              },
              {
                "nama": "Babakan Madang",
                "kodePos": ""
              },
              {
                "nama": "Bojong Koneng",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jonggol",
            "kelurahan": [
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Singajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukasirna",
                "kodePos": ""
              },
              {
                "nama": "Sukanegara",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Weninggalih",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Jonggol",
                "kodePos": ""
              },
              {
                "nama": "Bendungan",
                "kodePos": ""
              },
              {
                "nama": "Singasari",
                "kodePos": ""
              },
              {
                "nama": "Balekambang",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukagalih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cileungsi",
            "kelurahan": [
              {
                "nama": "Pasirangin",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Mampir",
                "kodePos": ""
              },
              {
                "nama": "Dayeuh",
                "kodePos": ""
              },
              {
                "nama": "Gandoang",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              },
              {
                "nama": "Cileungsi Kidul",
                "kodePos": ""
              },
              {
                "nama": "Cipeucang",
                "kodePos": ""
              },
              {
                "nama": "Situsari",
                "kodePos": ""
              },
              {
                "nama": "Cipenjo",
                "kodePos": ""
              },
              {
                "nama": "Limusnunggal",
                "kodePos": ""
              },
              {
                "nama": "Cileungsi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cariu",
            "kelurahan": [
              {
                "nama": "Karyamekar",
                "kodePos": ""
              },
              {
                "nama": "Babakanraden",
                "kodePos": ""
              },
              {
                "nama": "Cikutamahi",
                "kodePos": ""
              },
              {
                "nama": "Kutamekar",
                "kodePos": ""
              },
              {
                "nama": "Cariu",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Bantarkuning",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Tegalpanjang",
                "kodePos": ""
              },
              {
                "nama": "Cibatutiga",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukamakmur",
            "kelurahan": [
              {
                "nama": "Wargajaya",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran",
                "kodePos": ""
              },
              {
                "nama": "Sukadamai",
                "kodePos": ""
              },
              {
                "nama": "Sukawangi",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukaharja",
                "kodePos": ""
              },
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamakmur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Parung",
            "kelurahan": [
              {
                "nama": "Parung",
                "kodePos": ""
              },
              {
                "nama": "Iwul",
                "kodePos": ""
              },
              {
                "nama": "Bojong Sempu",
                "kodePos": ""
              },
              {
                "nama": "Waru",
                "kodePos": ""
              },
              {
                "nama": "Cogreg",
                "kodePos": ""
              },
              {
                "nama": "Pamegarsari",
                "kodePos": ""
              },
              {
                "nama": "Waru Jaya",
                "kodePos": ""
              },
              {
                "nama": "Bojong Indah",
                "kodePos": ""
              },
              {
                "nama": "Jabon Mekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gunungsindur",
            "kelurahan": [
              {
                "nama": "Cidokom",
                "kodePos": ""
              },
              {
                "nama": "Padurenan",
                "kodePos": ""
              },
              {
                "nama": "Pengasinan",
                "kodePos": ""
              },
              {
                "nama": "Curug",
                "kodePos": ""
              },
              {
                "nama": "Gunungsindur",
                "kodePos": ""
              },
              {
                "nama": "Jampang",
                "kodePos": ""
              },
              {
                "nama": "Cibadung",
                "kodePos": ""
              },
              {
                "nama": "Cibinong",
                "kodePos": ""
              },
              {
                "nama": "Rawakalong",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kemang",
            "kelurahan": [
              {
                "nama": "Atang Senjaya",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Parakanjaya",
                "kodePos": ""
              },
              {
                "nama": "Kemang",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran",
                "kodePos": ""
              },
              {
                "nama": "Semplak Barat",
                "kodePos": ""
              },
              {
                "nama": "Jampang",
                "kodePos": ""
              },
              {
                "nama": "Pondok Udik",
                "kodePos": ""
              },
              {
                "nama": "Tegal",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojonggede",
            "kelurahan": [
              {
                "nama": "Pabuaran",
                "kodePos": ""
              },
              {
                "nama": "Bojongbaru",
                "kodePos": ""
              },
              {
                "nama": "Cimanggis",
                "kodePos": ""
              },
              {
                "nama": "Susukan",
                "kodePos": ""
              },
              {
                "nama": "Ragajaya",
                "kodePos": ""
              },
              {
                "nama": "Kedung Waringin",
                "kodePos": ""
              },
              {
                "nama": "Waringin Jaya",
                "kodePos": ""
              },
              {
                "nama": "Rawapanjang",
                "kodePos": ""
              },
              {
                "nama": "Bojonggede",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Leuwiliang",
            "kelurahan": [
              {
                "nama": "Leuwiliang",
                "kodePos": ""
              },
              {
                "nama": "Purasari",
                "kodePos": ""
              },
              {
                "nama": "Karyasari",
                "kodePos": ""
              },
              {
                "nama": "Pabangbon",
                "kodePos": ""
              },
              {
                "nama": "Karacak",
                "kodePos": ""
              },
              {
                "nama": "Barengkok",
                "kodePos": ""
              },
              {
                "nama": "Leuwimekar",
                "kodePos": ""
              },
              {
                "nama": "Puraseda",
                "kodePos": ""
              },
              {
                "nama": "Cibeber I",
                "kodePos": ""
              },
              {
                "nama": "Cibeber II",
                "kodePos": ""
              },
              {
                "nama": "Karehkel",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciampea",
            "kelurahan": [
              {
                "nama": "Ciampea",
                "kodePos": ""
              },
              {
                "nama": "Cinangka",
                "kodePos": ""
              },
              {
                "nama": "Cihideung Udik",
                "kodePos": ""
              },
              {
                "nama": "Bojongjengkol",
                "kodePos": ""
              },
              {
                "nama": "Tegalwaru",
                "kodePos": ""
              },
              {
                "nama": "Cibuntu",
                "kodePos": ""
              },
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Bojongrangkas",
                "kodePos": ""
              },
              {
                "nama": "Cihideung Ilir",
                "kodePos": ""
              },
              {
                "nama": "Cibanteng",
                "kodePos": ""
              },
              {
                "nama": "Benteng",
                "kodePos": ""
              },
              {
                "nama": "Ciampea Udik",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibungbulang",
            "kelurahan": [
              {
                "nama": "Situ Udik",
                "kodePos": ""
              },
              {
                "nama": "Situ Ilir",
                "kodePos": ""
              },
              {
                "nama": "Cemplang",
                "kodePos": ""
              },
              {
                "nama": "Cibatok I",
                "kodePos": ""
              },
              {
                "nama": "Ciaruteun Udik",
                "kodePos": ""
              },
              {
                "nama": "Leuweungkolot",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu I",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu II",
                "kodePos": ""
              },
              {
                "nama": "Dukuh",
                "kodePos": ""
              },
              {
                "nama": "Cijujung",
                "kodePos": ""
              },
              {
                "nama": "Ciaruteun Ilir",
                "kodePos": ""
              },
              {
                "nama": "Cibatok II",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Galuga",
                "kodePos": ""
              },
              {
                "nama": "Girimulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pamijahan",
            "kelurahan": [
              {
                "nama": "Purwabakti",
                "kodePos": ""
              },
              {
                "nama": "Cibunian",
                "kodePos": ""
              },
              {
                "nama": "Cibitung Wetan",
                "kodePos": ""
              },
              {
                "nama": "Gunung Menyan",
                "kodePos": ""
              },
              {
                "nama": "Gunung Bunder II",
                "kodePos": ""
              },
              {
                "nama": "Pasarean",
                "kodePos": ""
              },
              {
                "nama": "Cimayang",
                "kodePos": ""
              },
              {
                "nama": "Pamijahan",
                "kodePos": ""
              },
              {
                "nama": "Cibening",
                "kodePos": ""
              },
              {
                "nama": "Gunung Bunder I",
                "kodePos": ""
              },
              {
                "nama": "Cibitung Kulon",
                "kodePos": ""
              },
              {
                "nama": "Gunung Picung",
                "kodePos": ""
              },
              {
                "nama": "Ciasihan",
                "kodePos": ""
              },
              {
                "nama": "Gunung Sari",
                "kodePos": ""
              },
              {
                "nama": "Ciasmara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rumpin",
            "kelurahan": [
              {
                "nama": "Rumpin",
                "kodePos": ""
              },
              {
                "nama": "Leuwibatu",
                "kodePos": ""
              },
              {
                "nama": "Cidokom",
                "kodePos": ""
              },
              {
                "nama": "Gobang",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Rabak",
                "kodePos": ""
              },
              {
                "nama": "Kampung Sawah",
                "kodePos": ""
              },
              {
                "nama": "Cipinang",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Tamansari",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jasinga",
            "kelurahan": [
              {
                "nama": "Curug",
                "kodePos": ""
              },
              {
                "nama": "Pangradin",
                "kodePos": ""
              },
              {
                "nama": "Kalongsawah",
                "kodePos": ""
              },
              {
                "nama": "Sipak",
                "kodePos": ""
              },
              {
                "nama": "Jasinga",
                "kodePos": ""
              },
              {
                "nama": "Koleang",
                "kodePos": ""
              },
              {
                "nama": "Cikopomayak",
                "kodePos": ""
              },
              {
                "nama": "Setu",
                "kodePos": ""
              },
              {
                "nama": "Barengkok",
                "kodePos": ""
              },
              {
                "nama": "Bagoang",
                "kodePos": ""
              },
              {
                "nama": "Pangaur",
                "kodePos": ""
              },
              {
                "nama": "Pamagersari",
                "kodePos": ""
              },
              {
                "nama": "Jugalajaya",
                "kodePos": ""
              },
              {
                "nama": "Tegalwangi",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Wirajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Parungpanjang",
            "kelurahan": [
              {
                "nama": "Jagabaya",
                "kodePos": ""
              },
              {
                "nama": "Gorowong",
                "kodePos": ""
              },
              {
                "nama": "Dago",
                "kodePos": ""
              },
              {
                "nama": "Pingku",
                "kodePos": ""
              },
              {
                "nama": "Cikuda",
                "kodePos": ""
              },
              {
                "nama": "Parungpanjang",
                "kodePos": ""
              },
              {
                "nama": "Lumpang",
                "kodePos": ""
              },
              {
                "nama": "Cibunar",
                "kodePos": ""
              },
              {
                "nama": "Jagabita",
                "kodePos": ""
              },
              {
                "nama": "Gintungcilejet",
                "kodePos": ""
              },
              {
                "nama": "Kabasiran",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Nanggung",
            "kelurahan": [
              {
                "nama": "Malasari",
                "kodePos": ""
              },
              {
                "nama": "Curugbitung",
                "kodePos": ""
              },
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Bantarkaret",
                "kodePos": ""
              },
              {
                "nama": "Hambaro",
                "kodePos": ""
              },
              {
                "nama": "Kalongliud",
                "kodePos": ""
              },
              {
                "nama": "Nanggung",
                "kodePos": ""
              },
              {
                "nama": "Parakanmuncang",
                "kodePos": ""
              },
              {
                "nama": "Pangkaljaya",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Batu Tulis",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cigudeg",
            "kelurahan": [
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cigudeg",
                "kodePos": ""
              },
              {
                "nama": "Bunar",
                "kodePos": ""
              },
              {
                "nama": "Banyuresmi",
                "kodePos": ""
              },
              {
                "nama": "Cintamanik",
                "kodePos": ""
              },
              {
                "nama": "Argapura",
                "kodePos": ""
              },
              {
                "nama": "Bangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Rengasjajar",
                "kodePos": ""
              },
              {
                "nama": "Batujajar",
                "kodePos": ""
              },
              {
                "nama": "Wargajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukaraksa",
                "kodePos": ""
              },
              {
                "nama": "Banyuwangi",
                "kodePos": ""
              },
              {
                "nama": "Banyuasih",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Tegallega",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tenjo",
            "kelurahan": [
              {
                "nama": "Tapos",
                "kodePos": ""
              },
              {
                "nama": "Ciomas",
                "kodePos": ""
              },
              {
                "nama": "Batok",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Tenjo",
                "kodePos": ""
              },
              {
                "nama": "Cilaku",
                "kodePos": ""
              },
              {
                "nama": "Singabraja",
                "kodePos": ""
              },
              {
                "nama": "Singabangsa",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciawi",
            "kelurahan": [
              {
                "nama": "Cileungsi",
                "kodePos": ""
              },
              {
                "nama": "Citapen",
                "kodePos": ""
              },
              {
                "nama": "Cibedug",
                "kodePos": ""
              },
              {
                "nama": "Jambuluwuk",
                "kodePos": ""
              },
              {
                "nama": "Banjarsari",
                "kodePos": ""
              },
              {
                "nama": "Telukpinang",
                "kodePos": ""
              },
              {
                "nama": "Banjarwaru",
                "kodePos": ""
              },
              {
                "nama": "Bendungan",
                "kodePos": ""
              },
              {
                "nama": "Pandansari",
                "kodePos": ""
              },
              {
                "nama": "Bojongmurni",
                "kodePos": ""
              },
              {
                "nama": "Banjarwangi",
                "kodePos": ""
              },
              {
                "nama": "Ciawi",
                "kodePos": ""
              },
              {
                "nama": "Bitungsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisarua",
            "kelurahan": [
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Batulayang",
                "kodePos": ""
              },
              {
                "nama": "Jogjogan",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Cilember",
                "kodePos": ""
              },
              {
                "nama": "Citeko",
                "kodePos": ""
              },
              {
                "nama": "Tugu Selatan",
                "kodePos": ""
              },
              {
                "nama": "Leuwimalang",
                "kodePos": ""
              },
              {
                "nama": "Kopo",
                "kodePos": ""
              },
              {
                "nama": "Tugu Utara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Megamendung",
            "kelurahan": [
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Kuta",
                "kodePos": ""
              },
              {
                "nama": "Gadog",
                "kodePos": ""
              },
              {
                "nama": "Sukakarya",
                "kodePos": ""
              },
              {
                "nama": "Megamendung",
                "kodePos": ""
              },
              {
                "nama": "Cipayung",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Sukagalih",
                "kodePos": ""
              },
              {
                "nama": "Cipayung Girang",
                "kodePos": ""
              },
              {
                "nama": "Sukamahi",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Pasir Angin",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Caringin",
            "kelurahan": [
              {
                "nama": "Pasirmuncang",
                "kodePos": ""
              },
              {
                "nama": "Cimande Hilir",
                "kodePos": ""
              },
              {
                "nama": "Ciderum",
                "kodePos": ""
              },
              {
                "nama": "Caringin",
                "kodePos": ""
              },
              {
                "nama": "Ciherang Pondok",
                "kodePos": ""
              },
              {
                "nama": "Cinagara",
                "kodePos": ""
              },
              {
                "nama": "Cimande",
                "kodePos": ""
              },
              {
                "nama": "Pancawati",
                "kodePos": ""
              },
              {
                "nama": "Muarajaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirbuncir",
                "kodePos": ""
              },
              {
                "nama": "Lemah Duhur",
                "kodePos": ""
              },
              {
                "nama": "Tangkil",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cijeruk",
            "kelurahan": [
              {
                "nama": "Cijeruk",
                "kodePos": ""
              },
              {
                "nama": "Cipelang",
                "kodePos": ""
              },
              {
                "nama": "Warungmenteng",
                "kodePos": ""
              },
              {
                "nama": "Tajurhalang",
                "kodePos": ""
              },
              {
                "nama": "Cipicung",
                "kodePos": ""
              },
              {
                "nama": "Cibalung",
                "kodePos": ""
              },
              {
                "nama": "Sukaharja",
                "kodePos": ""
              },
              {
                "nama": "Palasari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciomas",
            "kelurahan": [
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukaharja",
                "kodePos": ""
              },
              {
                "nama": "Parakan",
                "kodePos": ""
              },
              {
                "nama": "Ciomas",
                "kodePos": ""
              },
              {
                "nama": "Pagelaran",
                "kodePos": ""
              },
              {
                "nama": "Sukamakmur",
                "kodePos": ""
              },
              {
                "nama": "Ciapus",
                "kodePos": ""
              },
              {
                "nama": "Kotabatu",
                "kodePos": ""
              },
              {
                "nama": "Laladon",
                "kodePos": ""
              },
              {
                "nama": "Ciomas Rahayu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Dramaga",
            "kelurahan": [
              {
                "nama": "Sukadamai",
                "kodePos": ""
              },
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Sinarsari",
                "kodePos": ""
              },
              {
                "nama": "Sukawening",
                "kodePos": ""
              },
              {
                "nama": "Petir",
                "kodePos": ""
              },
              {
                "nama": "Purwasari",
                "kodePos": ""
              },
              {
                "nama": "Cikarawang",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Dramaga",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tamansari",
            "kelurahan": [
              {
                "nama": "Sukamantri",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Pasir Eurih",
                "kodePos": ""
              },
              {
                "nama": "Tamansari",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Klapanunggal",
            "kelurahan": [
              {
                "nama": "Klapanunggal",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Nambo",
                "kodePos": ""
              },
              {
                "nama": "Lulut",
                "kodePos": ""
              },
              {
                "nama": "Cikahuripan",
                "kodePos": ""
              },
              {
                "nama": "Kembangkuning",
                "kodePos": ""
              },
              {
                "nama": "Bantarjati",
                "kodePos": ""
              },
              {
                "nama": "Leuwikaret",
                "kodePos": ""
              },
              {
                "nama": "Ligarmukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciseeng",
            "kelurahan": [
              {
                "nama": "Putat Nutug",
                "kodePos": ""
              },
              {
                "nama": "Ciseeng",
                "kodePos": ""
              },
              {
                "nama": "Parigi Mekar",
                "kodePos": ""
              },
              {
                "nama": "Cibentang",
                "kodePos": ""
              },
              {
                "nama": "Cibeuteung Udik",
                "kodePos": ""
              },
              {
                "nama": "Karihkil",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Cihowe",
                "kodePos": ""
              },
              {
                "nama": "Cibeuteung Muara",
                "kodePos": ""
              },
              {
                "nama": "Kuripan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rancabungur",
            "kelurahan": [
              {
                "nama": "Bantarjaya",
                "kodePos": ""
              },
              {
                "nama": "Bantarsari",
                "kodePos": ""
              },
              {
                "nama": "Pasirgaok",
                "kodePos": ""
              },
              {
                "nama": "Rancabungur",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Candali",
                "kodePos": ""
              },
              {
                "nama": "Cimulang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukajaya",
            "kelurahan": [
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Kiarasari",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Sipayung",
                "kodePos": ""
              },
              {
                "nama": "Cileuksa",
                "kodePos": ""
              },
              {
                "nama": "Kiarapandak",
                "kodePos": ""
              },
              {
                "nama": "Harkatjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamulih",
                "kodePos": ""
              },
              {
                "nama": "Pasir Madang",
                "kodePos": ""
              },
              {
                "nama": "Urug",
                "kodePos": ""
              },
              {
                "nama": "Jayaraharja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tanjungsari",
            "kelurahan": [
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Selawangi",
                "kodePos": ""
              },
              {
                "nama": "Tanjungrasa",
                "kodePos": ""
              },
              {
                "nama": "Antajaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirtanjung",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Sukarasa",
                "kodePos": ""
              },
              {
                "nama": "Sirnasari",
                "kodePos": ""
              },
              {
                "nama": "Buanajaya",
                "kodePos": ""
              },
              {
                "nama": "Sirnarasa",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tajurhalang",
            "kelurahan": [
              {
                "nama": "Tajurhalang",
                "kodePos": ""
              },
              {
                "nama": "Citayam",
                "kodePos": ""
              },
              {
                "nama": "Sasak Panjang",
                "kodePos": ""
              },
              {
                "nama": "Nanggerang",
                "kodePos": ""
              },
              {
                "nama": "Sukmajaya",
                "kodePos": ""
              },
              {
                "nama": "Tonjong",
                "kodePos": ""
              },
              {
                "nama": "Kalisuren",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cigombong",
            "kelurahan": [
              {
                "nama": "Cigombong",
                "kodePos": ""
              },
              {
                "nama": "Wates Jaya",
                "kodePos": ""
              },
              {
                "nama": "Ciburuy",
                "kodePos": ""
              },
              {
                "nama": "Srogol",
                "kodePos": ""
              },
              {
                "nama": "Cisalada",
                "kodePos": ""
              },
              {
                "nama": "Tugujaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirjaya",
                "kodePos": ""
              },
              {
                "nama": "Ciburayut",
                "kodePos": ""
              },
              {
                "nama": "Ciadeg",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Leuwisadeng",
            "kelurahan": [
              {
                "nama": "Leuwisadeng",
                "kodePos": ""
              },
              {
                "nama": "Babakan Sadeng",
                "kodePos": ""
              },
              {
                "nama": "Sadengkolot",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Kalong I",
                "kodePos": ""
              },
              {
                "nama": "Kalong II",
                "kodePos": ""
              },
              {
                "nama": "Sadeng",
                "kodePos": ""
              },
              {
                "nama": "Sibanteng",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tenjolaya",
            "kelurahan": [
              {
                "nama": "Tapos I",
                "kodePos": ""
              },
              {
                "nama": "Tapos II",
                "kodePos": ""
              },
              {
                "nama": "Cibitung Tengah",
                "kodePos": ""
              },
              {
                "nama": "Situdaun",
                "kodePos": ""
              },
              {
                "nama": "Cinangneng",
                "kodePos": ""
              },
              {
                "nama": "Gunung Malang",
                "kodePos": ""
              },
              {
                "nama": "Gunung Mulya",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Sukabumi",
        "kecamatan": [
          {
            "nama": "Palabuhanratu",
            "kelurahan": [
              {
                "nama": "Palabuhanratu",
                "kodePos": ""
              },
              {
                "nama": "Tonjong",
                "kodePos": ""
              },
              {
                "nama": "Citepus",
                "kodePos": ""
              },
              {
                "nama": "Buniwangi",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Pasirsuren",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Citarik",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu",
                "kodePos": ""
              },
              {
                "nama": "Jayanti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Simpenan",
            "kelurahan": [
              {
                "nama": "Cidadap",
                "kodePos": ""
              },
              {
                "nama": "Loji",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Cihaur",
                "kodePos": ""
              },
              {
                "nama": "Cibuntu",
                "kodePos": ""
              },
              {
                "nama": "Mekarasih",
                "kodePos": ""
              },
              {
                "nama": "Sangrawayang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikakak",
            "kelurahan": [
              {
                "nama": "Cikakak",
                "kodePos": ""
              },
              {
                "nama": "Cimaja",
                "kodePos": ""
              },
              {
                "nama": "Ridogalih",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cileungsing",
                "kodePos": ""
              },
              {
                "nama": "Margalaksana",
                "kodePos": ""
              },
              {
                "nama": "Sirnarasa",
                "kodePos": ""
              },
              {
                "nama": "Gandasoli",
                "kodePos": ""
              },
              {
                "nama": "Cirendang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bantargadung",
            "kelurahan": [
              {
                "nama": "Bantargadung",
                "kodePos": ""
              },
              {
                "nama": "Mangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Bojonggaling",
                "kodePos": ""
              },
              {
                "nama": "Limusnunggal",
                "kodePos": ""
              },
              {
                "nama": "Bantargebang",
                "kodePos": ""
              },
              {
                "nama": "Buanajaya",
                "kodePos": ""
              },
              {
                "nama": "Boyongsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisolok",
            "kelurahan": [
              {
                "nama": "Cisolok",
                "kodePos": ""
              },
              {
                "nama": "Pasirbaru",
                "kodePos": ""
              },
              {
                "nama": "Cikahuripan",
                "kodePos": ""
              },
              {
                "nama": "Cikelat",
                "kodePos": ""
              },
              {
                "nama": "Caringin",
                "kodePos": ""
              },
              {
                "nama": "Gunungkaramat",
                "kodePos": ""
              },
              {
                "nama": "Gunungtanjung",
                "kodePos": ""
              },
              {
                "nama": "Karangpapak",
                "kodePos": ""
              },
              {
                "nama": "Sirnaresmi",
                "kodePos": ""
              },
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Wanajaya",
                "kodePos": ""
              },
              {
                "nama": "Wangunsari",
                "kodePos": ""
              },
              {
                "nama": "Sukarame",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikidang",
            "kelurahan": [
              {
                "nama": "Cikidang",
                "kodePos": ""
              },
              {
                "nama": "Cikiray",
                "kodePos": ""
              },
              {
                "nama": "Gunungmalang",
                "kodePos": ""
              },
              {
                "nama": "Pangkalan",
                "kodePos": ""
              },
              {
                "nama": "Cicareuh",
                "kodePos": ""
              },
              {
                "nama": "Tamansari",
                "kodePos": ""
              },
              {
                "nama": "Bumisari",
                "kodePos": ""
              },
              {
                "nama": "Sampora",
                "kodePos": ""
              },
              {
                "nama": "Nangkakoneng",
                "kodePos": ""
              },
              {
                "nama": "Mekarnangka",
                "kodePos": ""
              },
              {
                "nama": "Cijambe",
                "kodePos": ""
              },
              {
                "nama": "Cikarae Thoyyibah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lengkong",
            "kelurahan": [
              {
                "nama": "Lengkong",
                "kodePos": ""
              },
              {
                "nama": "Cilangkap",
                "kodePos": ""
              },
              {
                "nama": "Tegallega",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Langkapjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jampangtengah",
            "kelurahan": [
              {
                "nama": "Jampangtengah",
                "kodePos": ""
              },
              {
                "nama": "Padabeunghar",
                "kodePos": ""
              },
              {
                "nama": "Bantarpanjang",
                "kodePos": ""
              },
              {
                "nama": "Bojongjengkol",
                "kodePos": ""
              },
              {
                "nama": "Nangerang",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangresmi",
                "kodePos": ""
              },
              {
                "nama": "Panumbangan",
                "kodePos": ""
              },
              {
                "nama": "Cijulang",
                "kodePos": ""
              },
              {
                "nama": "Bantaragung",
                "kodePos": ""
              },
              {
                "nama": "Bojongtipar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Warungkiara",
            "kelurahan": [
              {
                "nama": "Warungkiara",
                "kodePos": ""
              },
              {
                "nama": "Bojongkerta",
                "kodePos": ""
              },
              {
                "nama": "Girijaya",
                "kodePos": ""
              },
              {
                "nama": "Bantarkalong",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Ubrug",
                "kodePos": ""
              },
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukaharja",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Damarraja",
                "kodePos": ""
              },
              {
                "nama": "Tarisi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikembar",
            "kelurahan": [
              {
                "nama": "Cikembar",
                "kodePos": ""
              },
              {
                "nama": "Parakanlima",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu",
                "kodePos": ""
              },
              {
                "nama": "Bojongkembar",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cibatu",
                "kodePos": ""
              },
              {
                "nama": "Kertaraharja",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Bojongraharja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibadak",
            "kelurahan": [
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Sekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Pamuruyan",
                "kodePos": ""
              },
              {
                "nama": "Karangtengah",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Warnajati",
                "kodePos": ""
              },
              {
                "nama": "Tenjojaya",
                "kodePos": ""
              },
              {
                "nama": "Ciheulang Tonggoh",
                "kodePos": ""
              },
              {
                "nama": "Sukasirna",
                "kodePos": ""
              },
              {
                "nama": "Batununggal",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Nagrak",
            "kelurahan": [
              {
                "nama": "Kalaparea",
                "kodePos": ""
              },
              {
                "nama": "Pawenang",
                "kodePos": ""
              },
              {
                "nama": "Nagrak Utara",
                "kodePos": ""
              },
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Balekambang",
                "kodePos": ""
              },
              {
                "nama": "Babakan Panjang",
                "kodePos": ""
              },
              {
                "nama": "Darmareja",
                "kodePos": ""
              },
              {
                "nama": "Cihanyawar",
                "kodePos": ""
              },
              {
                "nama": "Nagrak Selatan",
                "kodePos": ""
              },
              {
                "nama": "Girijaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Parungkuda",
            "kelurahan": [
              {
                "nama": "Parungkuda",
                "kodePos": ""
              },
              {
                "nama": "Palasari Hilir",
                "kodePos": ""
              },
              {
                "nama": "Kompa",
                "kodePos": ""
              },
              {
                "nama": "Pondokkaso Landeuh",
                "kodePos": ""
              },
              {
                "nama": "Sundawenang",
                "kodePos": ""
              },
              {
                "nama": "Bojongkokosan",
                "kodePos": ""
              },
              {
                "nama": "Langesari",
                "kodePos": ""
              },
              {
                "nama": "Babakanjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojonggenteng",
            "kelurahan": [
              {
                "nama": "Bojonggenteng",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Berekah",
                "kodePos": ""
              },
              {
                "nama": "Cipanengah",
                "kodePos": ""
              },
              {
                "nama": "Bojonggaling",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Parakansalak",
            "kelurahan": [
              {
                "nama": "Parakansalak",
                "kodePos": ""
              },
              {
                "nama": "Bojonglongok",
                "kodePos": ""
              },
              {
                "nama": "Sukakersa",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Bojongasih",
                "kodePos": ""
              },
              {
                "nama": "Lebaksari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cicurug",
            "kelurahan": [
              {
                "nama": "Cicurug",
                "kodePos": ""
              },
              {
                "nama": "Nyangkowek",
                "kodePos": ""
              },
              {
                "nama": "Tenjolaya",
                "kodePos": ""
              },
              {
                "nama": "Benda",
                "kodePos": ""
              },
              {
                "nama": "Pasawahan",
                "kodePos": ""
              },
              {
                "nama": "Cisaat",
                "kodePos": ""
              },
              {
                "nama": "Purwasari",
                "kodePos": ""
              },
              {
                "nama": "Caringin",
                "kodePos": ""
              },
              {
                "nama": "Tenjoayu",
                "kodePos": ""
              },
              {
                "nama": "Kutajaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Bangbayang",
                "kodePos": ""
              },
              {
                "nama": "Nanggerang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cidahu",
            "kelurahan": [
              {
                "nama": "Pondokkaso Tonggoh",
                "kodePos": ""
              },
              {
                "nama": "Babakanpari",
                "kodePos": ""
              },
              {
                "nama": "Pondokkaso Tengah",
                "kodePos": ""
              },
              {
                "nama": "Cidahu",
                "kodePos": ""
              },
              {
                "nama": "Tangkil",
                "kodePos": ""
              },
              {
                "nama": "Jayabakti",
                "kodePos": ""
              },
              {
                "nama": "Girijaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirdoton",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kalapanunggal",
            "kelurahan": [
              {
                "nama": "Kalapanunggal",
                "kodePos": ""
              },
              {
                "nama": "Palasari Girang",
                "kodePos": ""
              },
              {
                "nama": "Pulosari",
                "kodePos": ""
              },
              {
                "nama": "Makasari",
                "kodePos": ""
              },
              {
                "nama": "Kadununggal",
                "kodePos": ""
              },
              {
                "nama": "Walangsari",
                "kodePos": ""
              },
              {
                "nama": "Gunungendut",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kabandungan",
            "kelurahan": [
              {
                "nama": "Kabandungan",
                "kodePos": ""
              },
              {
                "nama": "Cipeuteuy",
                "kodePos": ""
              },
              {
                "nama": "Cihamerang",
                "kodePos": ""
              },
              {
                "nama": "Tugubandung",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Cianaga",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Waluran",
            "kelurahan": [
              {
                "nama": "Waluran",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Caringinnunggal",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Mangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Waluran Mandiri",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jampangkulon",
            "kelurahan": [
              {
                "nama": "Jampangkulon",
                "kodePos": ""
              },
              {
                "nama": "Bojonggenteng",
                "kodePos": ""
              },
              {
                "nama": "Cikarang",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Nagraksari",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjung",
                "kodePos": ""
              },
              {
                "nama": "Ciparay",
                "kodePos": ""
              },
              {
                "nama": "Padajaya",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Cikaranggeusan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciemas",
            "kelurahan": [
              {
                "nama": "Ciemas",
                "kodePos": ""
              },
              {
                "nama": "Cibenda",
                "kodePos": ""
              },
              {
                "nama": "Ciwaru",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Tamanjaya",
                "kodePos": ""
              },
              {
                "nama": "Mandrajaya",
                "kodePos": ""
              },
              {
                "nama": "Sidamulya",
                "kodePos": ""
              },
              {
                "nama": "Mekarsakti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kalibunder",
            "kelurahan": [
              {
                "nama": "Kalibunder",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Cimahpar",
                "kodePos": ""
              },
              {
                "nama": "Sekarsari",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Balekambang",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Surade",
            "kelurahan": [
              {
                "nama": "Surade",
                "kodePos": ""
              },
              {
                "nama": "Jagamukti",
                "kodePos": ""
              },
              {
                "nama": "Citanglar",
                "kodePos": ""
              },
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Sirnasari",
                "kodePos": ""
              },
              {
                "nama": "Kadaleman",
                "kodePos": ""
              },
              {
                "nama": "Gunungsungging",
                "kodePos": ""
              },
              {
                "nama": "Cipeundeuy",
                "kodePos": ""
              },
              {
                "nama": "Pasiripis",
                "kodePos": ""
              },
              {
                "nama": "Buniwangi",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Kademangan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibitung",
            "kelurahan": [
              {
                "nama": "Talagamurni",
                "kodePos": ""
              },
              {
                "nama": "Banyumurni",
                "kodePos": ""
              },
              {
                "nama": "Cibitung",
                "kodePos": ""
              },
              {
                "nama": "Cidahu",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Banyuwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciracap",
            "kelurahan": [
              {
                "nama": "Ciracap",
                "kodePos": ""
              },
              {
                "nama": "Cikangkung",
                "kodePos": ""
              },
              {
                "nama": "Gunungbatu",
                "kodePos": ""
              },
              {
                "nama": "Purwasedar",
                "kodePos": ""
              },
              {
                "nama": "Pasirpanjang",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Ujunggenteng",
                "kodePos": ""
              },
              {
                "nama": "Pangumbahan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gunungguruh",
            "kelurahan": [
              {
                "nama": "Cikujang",
                "kodePos": ""
              },
              {
                "nama": "Gunungguruh",
                "kodePos": ""
              },
              {
                "nama": "Cibentang",
                "kodePos": ""
              },
              {
                "nama": "Sirnaresmi",
                "kodePos": ""
              },
              {
                "nama": "Kebonmanggu",
                "kodePos": ""
              },
              {
                "nama": "Cibolang",
                "kodePos": ""
              },
              {
                "nama": "Mangkalaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cicantayan",
            "kelurahan": [
              {
                "nama": "Cicantayan",
                "kodePos": ""
              },
              {
                "nama": "Lembursawah",
                "kodePos": ""
              },
              {
                "nama": "Cijalingan",
                "kodePos": ""
              },
              {
                "nama": "Cisande",
                "kodePos": ""
              },
              {
                "nama": "Cimahi",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Sukadamai",
                "kodePos": ""
              },
              {
                "nama": "Cimanggis",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisaat",
            "kelurahan": [
              {
                "nama": "Gunungjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Cisaat",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Sukamantri",
                "kodePos": ""
              },
              {
                "nama": "Cibatu",
                "kodePos": ""
              },
              {
                "nama": "Selajambe",
                "kodePos": ""
              },
              {
                "nama": "Padaasih",
                "kodePos": ""
              },
              {
                "nama": "Cibolang Kaler",
                "kodePos": ""
              },
              {
                "nama": "Kutasirna",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kadudampit",
            "kelurahan": [
              {
                "nama": "Kadudampit",
                "kodePos": ""
              },
              {
                "nama": "Citamiang",
                "kodePos": ""
              },
              {
                "nama": "Muaradua",
                "kodePos": ""
              },
              {
                "nama": "Gedepangrango",
                "kodePos": ""
              },
              {
                "nama": "Sukamanis",
                "kodePos": ""
              },
              {
                "nama": "Undrusbinangun",
                "kodePos": ""
              },
              {
                "nama": "Cipetir",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cikahuripan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Caringin",
            "kelurahan": [
              {
                "nama": "Caringin Wetan",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Caringin Kulon",
                "kodePos": ""
              },
              {
                "nama": "Seuseupan",
                "kodePos": ""
              },
              {
                "nama": "Cijengkol",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Talaga",
                "kodePos": ""
              },
              {
                "nama": "Cikembang",
                "kodePos": ""
              },
              {
                "nama": "Pasir Datar Indah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukabumi",
            "kelurahan": [
              {
                "nama": "Parungseah",
                "kodePos": ""
              },
              {
                "nama": "Sudajayagirang",
                "kodePos": ""
              },
              {
                "nama": "Karawang",
                "kodePos": ""
              },
              {
                "nama": "Warnasari",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Perbawati",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukaraja",
            "kelurahan": [
              {
                "nama": "Pasirhalang",
                "kodePos": ""
              },
              {
                "nama": "Selaawi",
                "kodePos": ""
              },
              {
                "nama": "Langensari",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Limbangan",
                "kodePos": ""
              },
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Sukamekar",
                "kodePos": ""
              },
              {
                "nama": "Selawangi",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kebonpedes",
            "kelurahan": [
              {
                "nama": "Kebonpedes",
                "kodePos": ""
              },
              {
                "nama": "Cikaret",
                "kodePos": ""
              },
              {
                "nama": "Bojongsawah",
                "kodePos": ""
              },
              {
                "nama": "Sasagaran",
                "kodePos": ""
              },
              {
                "nama": "Jambenenggang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cireunghas",
            "kelurahan": [
              {
                "nama": "Cireunghas",
                "kodePos": ""
              },
              {
                "nama": "Cipurut",
                "kodePos": ""
              },
              {
                "nama": "Bencoy",
                "kodePos": ""
              },
              {
                "nama": "Cikurutug",
                "kodePos": ""
              },
              {
                "nama": "Tegalpanjang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukalarang",
            "kelurahan": [
              {
                "nama": "Sukalarang",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cimangkok",
                "kodePos": ""
              },
              {
                "nama": "Titisan",
                "kodePos": ""
              },
              {
                "nama": "Semplak",
                "kodePos": ""
              },
              {
                "nama": "Prianganjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pabuaran",
            "kelurahan": [
              {
                "nama": "Pabuaran",
                "kodePos": ""
              },
              {
                "nama": "Ciwalat",
                "kodePos": ""
              },
              {
                "nama": "Sirnasari",
                "kodePos": ""
              },
              {
                "nama": "Bantarsari",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Lembur Sawah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Purabaya",
            "kelurahan": [
              {
                "nama": "Purabaya",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Pagelaran",
                "kodePos": ""
              },
              {
                "nama": "Cimerang",
                "kodePos": ""
              },
              {
                "nama": "Citamiang",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Cicukang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Nyalindung",
            "kelurahan": [
              {
                "nama": "Nyalindung",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Bojongkalong",
                "kodePos": ""
              },
              {
                "nama": "Cijangkar",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Wangunreja",
                "kodePos": ""
              },
              {
                "nama": "Cisitu",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Kertaangsana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gegerbitung",
            "kelurahan": [
              {
                "nama": "Gegerbitung",
                "kodePos": ""
              },
              {
                "nama": "Cijurey",
                "kodePos": ""
              },
              {
                "nama": "Ciengang",
                "kodePos": ""
              },
              {
                "nama": "Karangjaya",
                "kodePos": ""
              },
              {
                "nama": "Caringin",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Buniwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sagaranten",
            "kelurahan": [
              {
                "nama": "Sagaranten",
                "kodePos": ""
              },
              {
                "nama": "Curugluhur",
                "kodePos": ""
              },
              {
                "nama": "Cibaregbeg",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              },
              {
                "nama": "Datarnangka",
                "kodePos": ""
              },
              {
                "nama": "Puncakmanggis",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Gunungbentang",
                "kodePos": ""
              },
              {
                "nama": "Sinarbentang",
                "kodePos": ""
              },
              {
                "nama": "Cibitung",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Curugkembar",
            "kelurahan": [
              {
                "nama": "Curugkembar",
                "kodePos": ""
              },
              {
                "nama": "Cimenteng",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangraja",
                "kodePos": ""
              },
              {
                "nama": "Mekartanjung",
                "kodePos": ""
              },
              {
                "nama": "Nagrakjaya",
                "kodePos": ""
              },
              {
                "nama": "Bojongtugu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cidolog",
            "kelurahan": [
              {
                "nama": "Cidolog",
                "kodePos": ""
              },
              {
                "nama": "Cipamingkis",
                "kodePos": ""
              },
              {
                "nama": "Cikarang",
                "kodePos": ""
              },
              {
                "nama": "Tegallega",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cidadap",
            "kelurahan": [
              {
                "nama": "Padasenang",
                "kodePos": ""
              },
              {
                "nama": "Cidadap",
                "kodePos": ""
              },
              {
                "nama": "Banjarsari",
                "kodePos": ""
              },
              {
                "nama": "Hegarmulya",
                "kodePos": ""
              },
              {
                "nama": "Tenjolaut",
                "kodePos": ""
              },
              {
                "nama": "Mekartani",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tegalbuleud",
            "kelurahan": [
              {
                "nama": "Tegalbuleud",
                "kodePos": ""
              },
              {
                "nama": "Bangbayang",
                "kodePos": ""
              },
              {
                "nama": "Sumberjaya",
                "kodePos": ""
              },
              {
                "nama": "Calingcing",
                "kodePos": ""
              },
              {
                "nama": "Nangela",
                "kodePos": ""
              },
              {
                "nama": "Rambay",
                "kodePos": ""
              },
              {
                "nama": "Buniasih",
                "kodePos": ""
              },
              {
                "nama": "Sirnamekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimanggu",
            "kelurahan": [
              {
                "nama": "Cimanggu",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Karangmekar",
                "kodePos": ""
              },
              {
                "nama": "Boregahindah",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciambar",
            "kelurahan": [
              {
                "nama": "Ciambar",
                "kodePos": ""
              },
              {
                "nama": "Ginanjar",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Munjul",
                "kodePos": ""
              },
              {
                "nama": "Ambarjaya",
                "kodePos": ""
              },
              {
                "nama": "Cibunarjaya",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Cianjur",
        "kecamatan": [
          {
            "nama": "Cianjur",
            "kelurahan": [
              {
                "nama": "Pamoyanan",
                "kodePos": ""
              },
              {
                "nama": "Sawahgede",
                "kodePos": ""
              },
              {
                "nama": "Bojongherang",
                "kodePos": ""
              },
              {
                "nama": "Sayang",
                "kodePos": ""
              },
              {
                "nama": "Solokpandan",
                "kodePos": ""
              },
              {
                "nama": "Muka",
                "kodePos": ""
              },
              {
                "nama": "Babakankaret",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Limbangansari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Warungkondang",
            "kelurahan": [
              {
                "nama": "Jambudipa",
                "kodePos": ""
              },
              {
                "nama": "Cisarandi",
                "kodePos": ""
              },
              {
                "nama": "Cikaroya",
                "kodePos": ""
              },
              {
                "nama": "Bunikasih",
                "kodePos": ""
              },
              {
                "nama": "Ciwalen",
                "kodePos": ""
              },
              {
                "nama": "Tegallega",
                "kodePos": ""
              },
              {
                "nama": "Sukawangi",
                "kodePos": ""
              },
              {
                "nama": "Bunisari",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Cieundeur",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibeber",
            "kelurahan": [
              {
                "nama": "Cipetir",
                "kodePos": ""
              },
              {
                "nama": "Cihaur",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu",
                "kodePos": ""
              },
              {
                "nama": "Cibaregbeg",
                "kodePos": ""
              },
              {
                "nama": "Sukaraharja",
                "kodePos": ""
              },
              {
                "nama": "Peuteuycondong",
                "kodePos": ""
              },
              {
                "nama": "Mayak",
                "kodePos": ""
              },
              {
                "nama": "Cikondang",
                "kodePos": ""
              },
              {
                "nama": "Cibokor",
                "kodePos": ""
              },
              {
                "nama": "Selagedang",
                "kodePos": ""
              },
              {
                "nama": "Karangnunggal",
                "kodePos": ""
              },
              {
                "nama": "Kanoman",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Girimulya",
                "kodePos": ""
              },
              {
                "nama": "Cisalak",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Salamnunggal",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilaku",
            "kelurahan": [
              {
                "nama": "Rancagoong",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Sukakerta",
                "kodePos": ""
              },
              {
                "nama": "Cibinonghilir",
                "kodePos": ""
              },
              {
                "nama": "Rahong",
                "kodePos": ""
              },
              {
                "nama": "Munjul",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Ciharashas",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciranjang",
            "kelurahan": [
              {
                "nama": "Ciranjang",
                "kodePos": ""
              },
              {
                "nama": "Sindangjaya",
                "kodePos": ""
              },
              {
                "nama": "Cibiuk",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Karangwangi",
                "kodePos": ""
              },
              {
                "nama": "Nanggalamekar",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Mekargalih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bonjogpicung",
            "kelurahan": [
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Bojongpicung",
                "kodePos": ""
              },
              {
                "nama": "Cibarengkok",
                "kodePos": ""
              },
              {
                "nama": "Kemang",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Jati",
                "kodePos": ""
              },
              {
                "nama": "Cikondang",
                "kodePos": ""
              },
              {
                "nama": "Sukarama",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karangtengah",
            "kelurahan": [
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Sindanglaka",
                "kodePos": ""
              },
              {
                "nama": "Maleber",
                "kodePos": ""
              },
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Sukamantri",
                "kodePos": ""
              },
              {
                "nama": "Sukasarana",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Babakancaringin",
                "kodePos": ""
              },
              {
                "nama": "Sabandar",
                "kodePos": ""
              },
              {
                "nama": "Sindangasih",
                "kodePos": ""
              },
              {
                "nama": "Sukataris",
                "kodePos": ""
              },
              {
                "nama": "Langensari",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mande",
            "kelurahan": [
              {
                "nama": "Kademangan",
                "kodePos": ""
              },
              {
                "nama": "Bobojong",
                "kodePos": ""
              },
              {
                "nama": "Jamali",
                "kodePos": ""
              },
              {
                "nama": "Cikidangbayabang",
                "kodePos": ""
              },
              {
                "nama": "Mande",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Ciandam",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Leuwikoja",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Kutawaringin",
                "kodePos": ""
              },
              {
                "nama": "Murnisari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukaluyu",
            "kelurahan": [
              {
                "nama": "Selajambe",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Panyusuhan",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangraja",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukasirna",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Babakansari",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pacet",
            "kelurahan": [
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Sukanagalih",
                "kodePos": ""
              },
              {
                "nama": "Cipendawa",
                "kodePos": ""
              },
              {
                "nama": "Ciputri",
                "kodePos": ""
              },
              {
                "nama": "Gadog",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cugenang",
            "kelurahan": [
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Gasol",
                "kodePos": ""
              },
              {
                "nama": "Cijedil",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Nyalindung",
                "kodePos": ""
              },
              {
                "nama": "Mangunkerta",
                "kodePos": ""
              },
              {
                "nama": "Sarampad",
                "kodePos": ""
              },
              {
                "nama": "Talaga",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Cibulakan",
                "kodePos": ""
              },
              {
                "nama": "Benjot",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Cirumput",
                "kodePos": ""
              },
              {
                "nama": "Padaluyu",
                "kodePos": ""
              },
              {
                "nama": "Galudra",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikalongkulon",
            "kelurahan": [
              {
                "nama": "Sukagalih",
                "kodePos": ""
              },
              {
                "nama": "Gudang",
                "kodePos": ""
              },
              {
                "nama": "Cinangsi",
                "kodePos": ""
              },
              {
                "nama": "Cijagang",
                "kodePos": ""
              },
              {
                "nama": "Majalaya",
                "kodePos": ""
              },
              {
                "nama": "Kamurang",
                "kodePos": ""
              },
              {
                "nama": "Warudoyong",
                "kodePos": ""
              },
              {
                "nama": "Ciramagirang",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Padajaya",
                "kodePos": ""
              },
              {
                "nama": "Cigunungherang",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Mekargalih",
                "kodePos": ""
              },
              {
                "nama": "Lembahsari",
                "kodePos": ""
              },
              {
                "nama": "Mentengsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukaresmi",
            "kelurahan": [
              {
                "nama": "Cikanyere",
                "kodePos": ""
              },
              {
                "nama": "Cikancana",
                "kodePos": ""
              },
              {
                "nama": "Ciwalen",
                "kodePos": ""
              },
              {
                "nama": "Kawungluwuk",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Sukamahi",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Cibanteng",
                "kodePos": ""
              },
              {
                "nama": "Kubang",
                "kodePos": ""
              },
              {
                "nama": "Pakuon",
                "kodePos": ""
              },
              {
                "nama": "Rawabelut",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukanagara",
            "kelurahan": [
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Sukajembar",
                "kodePos": ""
              },
              {
                "nama": "Sukakarya",
                "kodePos": ""
              },
              {
                "nama": "Ciguha",
                "kodePos": ""
              },
              {
                "nama": "Sukamekar",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Sukalaksana",
                "kodePos": ""
              },
              {
                "nama": "Sukarame",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Jayagiri",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Campaka",
            "kelurahan": [
              {
                "nama": "Cidadap",
                "kodePos": ""
              },
              {
                "nama": "Cimenteng",
                "kodePos": ""
              },
              {
                "nama": "Susukan",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Campaka",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Takokak",
            "kelurahan": [
              {
                "nama": "Pasawahan",
                "kodePos": ""
              },
              {
                "nama": "Sindangresmi",
                "kodePos": ""
              },
              {
                "nama": "Sindanghayu",
                "kodePos": ""
              },
              {
                "nama": "Simpang",
                "kodePos": ""
              },
              {
                "nama": "Sukagalih",
                "kodePos": ""
              },
              {
                "nama": "Bungbangsari",
                "kodePos": ""
              },
              {
                "nama": "Cisujen",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Waringinsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kadupandak",
            "kelurahan": [
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Pasirdalem",
                "kodePos": ""
              },
              {
                "nama": "Talagasari",
                "kodePos": ""
              },
              {
                "nama": "Bojongkasih",
                "kodePos": ""
              },
              {
                "nama": "Wargaasih",
                "kodePos": ""
              },
              {
                "nama": "Sukaraharja",
                "kodePos": ""
              },
              {
                "nama": "Sukakerta",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Wargasari",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Kadupandak",
                "kodePos": ""
              },
              {
                "nama": "Gandasari",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pagelarang",
            "kelurahan": [
              {
                "nama": "Pagelaran",
                "kodePos": ""
              },
              {
                "nama": "Pangadegan",
                "kodePos": ""
              },
              {
                "nama": "Gelaranyar",
                "kodePos": ""
              },
              {
                "nama": "Buniwangi",
                "kodePos": ""
              },
              {
                "nama": "Sindangkerta",
                "kodePos": ""
              },
              {
                "nama": "Pasirbaru",
                "kodePos": ""
              },
              {
                "nama": "Bunijaya",
                "kodePos": ""
              },
              {
                "nama": "Situhiang",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Kertaraharja",
                "kodePos": ""
              },
              {
                "nama": "Selagedang",
                "kodePos": ""
              },
              {
                "nama": "Padamaju",
                "kodePos": ""
              },
              {
                "nama": "Karangharja",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tanggeung",
            "kelurahan": [
              {
                "nama": "Tanggeung",
                "kodePos": ""
              },
              {
                "nama": "Rawagede",
                "kodePos": ""
              },
              {
                "nama": "Cilongsong",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Karangtengah",
                "kodePos": ""
              },
              {
                "nama": "Pagermaneuh",
                "kodePos": ""
              },
              {
                "nama": "Bojongpetir",
                "kodePos": ""
              },
              {
                "nama": "Pasirjambu",
                "kodePos": ""
              },
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Padaluyu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cubinong",
            "kelurahan": [
              {
                "nama": "Pananggapan",
                "kodePos": ""
              },
              {
                "nama": "Cikangkareng",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Panyindangan",
                "kodePos": ""
              },
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Cimaskara",
                "kodePos": ""
              },
              {
                "nama": "Pamoyanan",
                "kodePos": ""
              },
              {
                "nama": "Batulawang",
                "kodePos": ""
              },
              {
                "nama": "Sukamekar",
                "kodePos": ""
              },
              {
                "nama": "Hamerang",
                "kodePos": ""
              },
              {
                "nama": "Girijaya",
                "kodePos": ""
              },
              {
                "nama": "Wargaluyu",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Ciburial",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sindangbarang",
            "kelurahan": [
              {
                "nama": "Saganten",
                "kodePos": ""
              },
              {
                "nama": "Muaracikadu",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Jayagiri",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Talagasari",
                "kodePos": ""
              },
              {
                "nama": "Hegarsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarlaksana",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Agrabinta",
            "kelurahan": [
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Bojongkaso",
                "kodePos": ""
              },
              {
                "nama": "Bunisari",
                "kodePos": ""
              },
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Sinarlaut",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Tanjung Sari",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cidaun",
            "kelurahan": [
              {
                "nama": "Cidamar",
                "kodePos": ""
              },
              {
                "nama": "Cibuluh",
                "kodePos": ""
              },
              {
                "nama": "Cisalak",
                "kodePos": ""
              },
              {
                "nama": "Cimaragang",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Kertajadi",
                "kodePos": ""
              },
              {
                "nama": "Sukapura",
                "kodePos": ""
              },
              {
                "nama": "Gelarpawitan",
                "kodePos": ""
              },
              {
                "nama": "Karangwangi",
                "kodePos": ""
              },
              {
                "nama": "Karyabakti",
                "kodePos": ""
              },
              {
                "nama": "Jayapura",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Puncakbaru",
                "kodePos": ""
              },
              {
                "nama": "Gelarwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Naringgul",
            "kelurahan": [
              {
                "nama": "Naringgul",
                "kodePos": ""
              },
              {
                "nama": "Balegede",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Cinerang",
                "kodePos": ""
              },
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Sukabakti",
                "kodePos": ""
              },
              {
                "nama": "Malati",
                "kodePos": ""
              },
              {
                "nama": "Wangunsari",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Margasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Campakamulya",
            "kelurahan": [
              {
                "nama": "Cibanggala",
                "kodePos": ""
              },
              {
                "nama": "Campakawarna",
                "kodePos": ""
              },
              {
                "nama": "Sukasirna",
                "kodePos": ""
              },
              {
                "nama": "Campakamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukabungah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikadu",
            "kelurahan": [
              {
                "nama": "Kalapanunggal",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Padaluyu",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Cisaranten",
                "kodePos": ""
              },
              {
                "nama": "Mekarlaksana",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gekbrong",
            "kelurahan": [
              {
                "nama": "Bangbayang",
                "kodePos": ""
              },
              {
                "nama": "Songgom",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Cikancana",
                "kodePos": ""
              },
              {
                "nama": "Kebonpeuteuy",
                "kodePos": ""
              },
              {
                "nama": "Gekbrong",
                "kodePos": ""
              },
              {
                "nama": "Cikahuripan",
                "kodePos": ""
              },
              {
                "nama": "Cintaasih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipanas",
            "kelurahan": [
              {
                "nama": "Cipanas",
                "kodePos": ""
              },
              {
                "nama": "Cimacan",
                "kodePos": ""
              },
              {
                "nama": "Ciloto",
                "kodePos": ""
              },
              {
                "nama": "Sindanglaya",
                "kodePos": ""
              },
              {
                "nama": "Batulawang",
                "kodePos": ""
              },
              {
                "nama": "Palasari",
                "kodePos": ""
              },
              {
                "nama": "Sindangjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cijati",
            "kelurahan": [
              {
                "nama": "Parakantugu",
                "kodePos": ""
              },
              {
                "nama": "Cijati",
                "kodePos": ""
              },
              {
                "nama": "Bojonglarang",
                "kodePos": ""
              },
              {
                "nama": "Padaasih",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Sukamahi",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Caringin",
                "kodePos": ""
              },
              {
                "nama": "Sinarbakti",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Leles",
            "kelurahan": [
              {
                "nama": "Pusakasari",
                "kodePos": ""
              },
              {
                "nama": "Walahir",
                "kodePos": ""
              },
              {
                "nama": "Purabaya",
                "kodePos": ""
              },
              {
                "nama": "Puncakwangi",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Nagasari",
                "kodePos": ""
              },
              {
                "nama": "Sukasirna",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Sirnasari",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Mandalawangi",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Haurwangi",
            "kelurahan": [
              {
                "nama": "Haurwangi",
                "kodePos": ""
              },
              {
                "nama": "Cihea",
                "kodePos": ""
              },
              {
                "nama": "Ramasari",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi/Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Cipeuyeum",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pasirkuda",
            "kelurahan": [
              {
                "nama": "Simpang",
                "kodePos": ""
              },
              {
                "nama": "Kalibaru",
                "kodePos": ""
              },
              {
                "nama": "Pusakajaya",
                "kodePos": ""
              },
              {
                "nama": "Kubang",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Karangjaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Girijaya",
                "kodePos": ""
              },
              {
                "nama": "Padamulya",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Bandung",
        "kecamatan": [
          {
            "nama": "Cileunyi",
            "kelurahan": [
              {
                "nama": "Cileunyi Kulon",
                "kodePos": ""
              },
              {
                "nama": "Cileunyi Wetan",
                "kodePos": ""
              },
              {
                "nama": "Cimekar",
                "kodePos": ""
              },
              {
                "nama": "Cinunuk",
                "kodePos": ""
              },
              {
                "nama": "Cibiru Hilir",
                "kodePos": ""
              },
              {
                "nama": "Cibiru Wetan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimenyan",
            "kelurahan": [
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Cibeunying",
                "kodePos": ""
              },
              {
                "nama": "Cimenyan",
                "kodePos": ""
              },
              {
                "nama": "Mandalamekar",
                "kodePos": ""
              },
              {
                "nama": "Cikadut",
                "kodePos": ""
              },
              {
                "nama": "Ciburial",
                "kodePos": ""
              },
              {
                "nama": "Sindanglaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarsaluyu",
                "kodePos": ""
              },
              {
                "nama": "Mekarmanik",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilengkrang",
            "kelurahan": [
              {
                "nama": "Jatiendah",
                "kodePos": ""
              },
              {
                "nama": "Cilengkrang",
                "kodePos": ""
              },
              {
                "nama": "Cipanjalu",
                "kodePos": ""
              },
              {
                "nama": "Melatiwangi",
                "kodePos": ""
              },
              {
                "nama": "Ciporeat",
                "kodePos": ""
              },
              {
                "nama": "Girimekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojongsoang",
            "kelurahan": [
              {
                "nama": "Lengkong",
                "kodePos": ""
              },
              {
                "nama": "Bojongsoang",
                "kodePos": ""
              },
              {
                "nama": "Buahbatu",
                "kodePos": ""
              },
              {
                "nama": "Cipagalo",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Tegalluar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Margahayu",
            "kelurahan": [
              {
                "nama": "Sulaiman",
                "kodePos": ""
              },
              {
                "nama": "Margahayu Tengah",
                "kodePos": ""
              },
              {
                "nama": "Margahayu Selatan",
                "kodePos": ""
              },
              {
                "nama": "Sukamenak",
                "kodePos": ""
              },
              {
                "nama": "Sayati",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Margaasih",
            "kelurahan": [
              {
                "nama": "Margaasih",
                "kodePos": ""
              },
              {
                "nama": "Lagadar",
                "kodePos": ""
              },
              {
                "nama": "Nanjung",
                "kodePos": ""
              },
              {
                "nama": "Mekarrahayu",
                "kodePos": ""
              },
              {
                "nama": "Rahayu",
                "kodePos": ""
              },
              {
                "nama": "Cigondewah Hilir",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Katapang",
            "kelurahan": [
              {
                "nama": "Sangkanhurip",
                "kodePos": ""
              },
              {
                "nama": "Katapang",
                "kodePos": ""
              },
              {
                "nama": "Gandasari",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Cilampeni",
                "kodePos": ""
              },
              {
                "nama": "Pangauban",
                "kodePos": ""
              },
              {
                "nama": "Banyusari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Dayeuhkolot",
            "kelurahan": [
              {
                "nama": "Pasawahan",
                "kodePos": ""
              },
              {
                "nama": "Dayeuhkolot",
                "kodePos": ""
              },
              {
                "nama": "Cangkuang Wetan",
                "kodePos": ""
              },
              {
                "nama": "Cangkuang Kulon",
                "kodePos": ""
              },
              {
                "nama": "Sukapura",
                "kodePos": ""
              },
              {
                "nama": "Citeureup",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Banjaran",
            "kelurahan": [
              {
                "nama": "Kamasan",
                "kodePos": ""
              },
              {
                "nama": "Banjaran Wetan",
                "kodePos": ""
              },
              {
                "nama": "Banjaran",
                "kodePos": ""
              },
              {
                "nama": "Ciapus",
                "kodePos": ""
              },
              {
                "nama": "Sindangpanon",
                "kodePos": ""
              },
              {
                "nama": "Kiangroke",
                "kodePos": ""
              },
              {
                "nama": "Tarajusari",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Margahurip",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Pasirmulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pameungpeuk",
            "kelurahan": [
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Bojongmanggu",
                "kodePos": ""
              },
              {
                "nama": "Rancatungku",
                "kodePos": ""
              },
              {
                "nama": "Bojongkunci",
                "kodePos": ""
              },
              {
                "nama": "Rancamulya",
                "kodePos": ""
              },
              {
                "nama": "Langonsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pangalengan",
            "kelurahan": [
              {
                "nama": "Pangalengan",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Warnasari",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Lamajang",
                "kodePos": ""
              },
              {
                "nama": "Margamukti",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              },
              {
                "nama": "Banjarsari",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Tribaktimulya",
                "kodePos": ""
              },
              {
                "nama": "Pulosari",
                "kodePos": ""
              },
              {
                "nama": "Wanasuka",
                "kodePos": ""
              },
              {
                "nama": "Margamekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Arjasari",
            "kelurahan": [
              {
                "nama": "Arjasari",
                "kodePos": ""
              },
              {
                "nama": "Lebakwangi",
                "kodePos": ""
              },
              {
                "nama": "Batukarut",
                "kodePos": ""
              },
              {
                "nama": "Ancolmekar",
                "kodePos": ""
              },
              {
                "nama": "Baros",
                "kodePos": ""
              },
              {
                "nama": "Mangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Pinggirsari",
                "kodePos": ""
              },
              {
                "nama": "Patrolsari",
                "kodePos": ""
              },
              {
                "nama": "Rancakole",
                "kodePos": ""
              },
              {
                "nama": "Wargaluyu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimaung",
            "kelurahan": [
              {
                "nama": "Cimaung",
                "kodePos": ""
              },
              {
                "nama": "Jagabaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirhuni",
                "kodePos": ""
              },
              {
                "nama": "Campakamulya",
                "kodePos": ""
              },
              {
                "nama": "Cipinang",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cikalong",
                "kodePos": ""
              },
              {
                "nama": "Malasari",
                "kodePos": ""
              },
              {
                "nama": "Warjabakti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cicalengka",
            "kelurahan": [
              {
                "nama": "Cicalengka Kulon",
                "kodePos": ""
              },
              {
                "nama": "Cicalengka Wetan",
                "kodePos": ""
              },
              {
                "nama": "Babakan Peuteuy",
                "kodePos": ""
              },
              {
                "nama": "Cikuya",
                "kodePos": ""
              },
              {
                "nama": "Dampit",
                "kodePos": ""
              },
              {
                "nama": "Margaasih",
                "kodePos": ""
              },
              {
                "nama": "Narawita",
                "kodePos": ""
              },
              {
                "nama": "Panenjoan",
                "kodePos": ""
              },
              {
                "nama": "Tanjungwangi",
                "kodePos": ""
              },
              {
                "nama": "Tenjolaya",
                "kodePos": ""
              },
              {
                "nama": "Waluya",
                "kodePos": ""
              },
              {
                "nama": "Nagrog",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Nagreg",
            "kelurahan": [
              {
                "nama": "Nagreg",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Ciaro",
                "kodePos": ""
              },
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Citaman",
                "kodePos": ""
              },
              {
                "nama": "Mandalawangi",
                "kodePos": ""
              },
              {
                "nama": "Nagreg Kendan",
                "kodePos": ""
              },
              {
                "nama": "Ganjar Sabar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikancung",
            "kelurahan": [
              {
                "nama": "Mandalasari",
                "kodePos": ""
              },
              {
                "nama": "Cikancung",
                "kodePos": ""
              },
              {
                "nama": "Cikasungka",
                "kodePos": ""
              },
              {
                "nama": "Cihanyir",
                "kodePos": ""
              },
              {
                "nama": "Ciluluk",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Mekarlaksana",
                "kodePos": ""
              },
              {
                "nama": "Tanjunglaya",
                "kodePos": ""
              },
              {
                "nama": "Srirahayu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rancaekek",
            "kelurahan": [
              {
                "nama": "Rancaekek Kencana",
                "kodePos": ""
              },
              {
                "nama": "Rancaekek Wetan",
                "kodePos": ""
              },
              {
                "nama": "Rancaekek Kulon",
                "kodePos": ""
              },
              {
                "nama": "Bojongsalam",
                "kodePos": ""
              },
              {
                "nama": "Bojongloa",
                "kodePos": ""
              },
              {
                "nama": "Jelegong",
                "kodePos": ""
              },
              {
                "nama": "Linggar",
                "kodePos": ""
              },
              {
                "nama": "Cangkuang",
                "kodePos": ""
              },
              {
                "nama": "Haurpugur",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Tegal Sumedang",
                "kodePos": ""
              },
              {
                "nama": "Sangiang",
                "kodePos": ""
              },
              {
                "nama": "Nanjung Mekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciparay",
            "kelurahan": [
              {
                "nama": "Ciparay",
                "kodePos": ""
              },
              {
                "nama": "Gunungleutik",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Cikoneng",
                "kodePos": ""
              },
              {
                "nama": "Ciheulang",
                "kodePos": ""
              },
              {
                "nama": "Pakutandang",
                "kodePos": ""
              },
              {
                "nama": "Sumbersari",
                "kodePos": ""
              },
              {
                "nama": "Manggungharja",
                "kodePos": ""
              },
              {
                "nama": "Sagaracipta",
                "kodePos": ""
              },
              {
                "nama": "Sarimahi",
                "kodePos": ""
              },
              {
                "nama": "Serangmekar",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Bumiwangi",
                "kodePos": ""
              },
              {
                "nama": "Mekarlaksana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pacet",
            "kelurahan": [
              {
                "nama": "Cipeujeuh",
                "kodePos": ""
              },
              {
                "nama": "Cikitu",
                "kodePos": ""
              },
              {
                "nama": "Cinanggela",
                "kodePos": ""
              },
              {
                "nama": "Maruyung",
                "kodePos": ""
              },
              {
                "nama": "Sukarame",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              },
              {
                "nama": "Cikawao",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Pangauban",
                "kodePos": ""
              },
              {
                "nama": "Mandalahaji",
                "kodePos": ""
              },
              {
                "nama": "Girimulya",
                "kodePos": ""
              },
              {
                "nama": "Tanjungwangi",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kertasari",
            "kelurahan": [
              {
                "nama": "Sukapura",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Santosa",
                "kodePos": ""
              },
              {
                "nama": "Tarumajaya",
                "kodePos": ""
              },
              {
                "nama": "Neglawangi",
                "kodePos": ""
              },
              {
                "nama": "Cihawuk",
                "kodePos": ""
              },
              {
                "nama": "Cikembang",
                "kodePos": ""
              },
              {
                "nama": "Resmi Tingal",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Baleendah",
            "kelurahan": [
              {
                "nama": "Baleendah",
                "kodePos": ""
              },
              {
                "nama": "Andir",
                "kodePos": ""
              },
              {
                "nama": "Manggahang",
                "kodePos": ""
              },
              {
                "nama": "Jelekong",
                "kodePos": ""
              },
              {
                "nama": "Wargamekar",
                "kodePos": ""
              },
              {
                "nama": "Bojongmalaka",
                "kodePos": ""
              },
              {
                "nama": "Rancamanyar",
                "kodePos": ""
              },
              {
                "nama": "Malakasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Majalaya",
            "kelurahan": [
              {
                "nama": "Majalaya",
                "kodePos": ""
              },
              {
                "nama": "Wangisagara",
                "kodePos": ""
              },
              {
                "nama": "Biru",
                "kodePos": ""
              },
              {
                "nama": "Padamulya",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Majasetra",
                "kodePos": ""
              },
              {
                "nama": "Majakerta",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Padaulun",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Solokanjeruk",
            "kelurahan": [
              {
                "nama": "Rancakasumba",
                "kodePos": ""
              },
              {
                "nama": "Solokanjeruk",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Panyadap",
                "kodePos": ""
              },
              {
                "nama": "Bojongemas",
                "kodePos": ""
              },
              {
                "nama": "Padamukti",
                "kodePos": ""
              },
              {
                "nama": "Langensari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Paseh",
            "kelurahan": [
              {
                "nama": "Cigentur",
                "kodePos": ""
              },
              {
                "nama": "Cipedes",
                "kodePos": ""
              },
              {
                "nama": "Loa",
                "kodePos": ""
              },
              {
                "nama": "Cijagra",
                "kodePos": ""
              },
              {
                "nama": "Cipaku",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Drawati",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Sukamantri",
                "kodePos": ""
              },
              {
                "nama": "Karangtunggal",
                "kodePos": ""
              },
              {
                "nama": "Mekarpawitan",
                "kodePos": ""
              },
              {
                "nama": "Tangsimekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ibun",
            "kelurahan": [
              {
                "nama": "Ibun",
                "kodePos": ""
              },
              {
                "nama": "Laksana",
                "kodePos": ""
              },
              {
                "nama": "Dukuh",
                "kodePos": ""
              },
              {
                "nama": "Talun",
                "kodePos": ""
              },
              {
                "nama": "Pangguh",
                "kodePos": ""
              },
              {
                "nama": "Lampegan",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Sudi",
                "kodePos": ""
              },
              {
                "nama": "Tanggulun",
                "kodePos": ""
              },
              {
                "nama": "Cibeet",
                "kodePos": ""
              },
              {
                "nama": "Karyalaksana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Soreang",
            "kelurahan": [
              {
                "nama": "Soreang",
                "kodePos": ""
              },
              {
                "nama": "Sadu",
                "kodePos": ""
              },
              {
                "nama": "Panyirapan",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Pamekaran",
                "kodePos": ""
              },
              {
                "nama": "Karamatmulya",
                "kodePos": ""
              },
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Cingcin",
                "kodePos": ""
              },
              {
                "nama": "Parungserab",
                "kodePos": ""
              },
              {
                "nama": "Sekarwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pasirjambu",
            "kelurahan": [
              {
                "nama": "Pasirjambu",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Cikoneng",
                "kodePos": ""
              },
              {
                "nama": "Cukanggenteng",
                "kodePos": ""
              },
              {
                "nama": "Cisondari",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarmaju",
                "kodePos": ""
              },
              {
                "nama": "Sugihmukti",
                "kodePos": ""
              },
              {
                "nama": "Tenjolaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciwidey",
            "kelurahan": [
              {
                "nama": "Lebakmuncang",
                "kodePos": ""
              },
              {
                "nama": "Ciwidey",
                "kodePos": ""
              },
              {
                "nama": "Nengkelan",
                "kodePos": ""
              },
              {
                "nama": "Panundaan",
                "kodePos": ""
              },
              {
                "nama": "Panyocokan",
                "kodePos": ""
              },
              {
                "nama": "Rawabogo",
                "kodePos": ""
              },
              {
                "nama": "Sukawening",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rancabali",
            "kelurahan": [
              {
                "nama": "Patengan",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Indragiri",
                "kodePos": ""
              },
              {
                "nama": "Cipelah",
                "kodePos": ""
              },
              {
                "nama": "Alamendah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cangkuang",
            "kelurahan": [
              {
                "nama": "Cangkuang",
                "kodePos": ""
              },
              {
                "nama": "Ciluncat",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              },
              {
                "nama": "Bandasari",
                "kodePos": ""
              },
              {
                "nama": "Pananjung",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kutawaringin",
            "kelurahan": [
              {
                "nama": "Jelegong",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              },
              {
                "nama": "Pameuntasan",
                "kodePos": ""
              },
              {
                "nama": "Kopo",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Kutawaringin",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Buninagara",
                "kodePos": ""
              },
              {
                "nama": "Gajah Mekar",
                "kodePos": ""
              },
              {
                "nama": "Cilame",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Garut",
        "kecamatan": [
          {
            "nama": "Garut Kota",
            "kelurahan": [
              {
                "nama": "Kota Kulon",
                "kodePos": ""
              },
              {
                "nama": "Kota Wetan",
                "kodePos": ""
              },
              {
                "nama": "Margawati",
                "kodePos": ""
              },
              {
                "nama": "Pakuwon",
                "kodePos": ""
              },
              {
                "nama": "Muara Sanding",
                "kodePos": ""
              },
              {
                "nama": "Sukamentri",
                "kodePos": ""
              },
              {
                "nama": "Ciwalen",
                "kodePos": ""
              },
              {
                "nama": "Paminggir",
                "kodePos": ""
              },
              {
                "nama": "Regol",
                "kodePos": ""
              },
              {
                "nama": "Sukanegla",
                "kodePos": ""
              },
              {
                "nama": "Cimuncang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karangpawitan",
            "kelurahan": [
              {
                "nama": "Suci Kaler",
                "kodePos": ""
              },
              {
                "nama": "Lebakjaya",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              },
              {
                "nama": "Lengkongjaya",
                "kodePos": ""
              },
              {
                "nama": "Karangpawitan",
                "kodePos": ""
              },
              {
                "nama": "Situgede",
                "kodePos": ""
              },
              {
                "nama": "Cimurah",
                "kodePos": ""
              },
              {
                "nama": "Suci",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              },
              {
                "nama": "Godog",
                "kodePos": ""
              },
              {
                "nama": "Situsari",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangpalay",
                "kodePos": ""
              },
              {
                "nama": "Lebakagung",
                "kodePos": ""
              },
              {
                "nama": "Sindanggalih",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Sindanglaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Situsaeur",
                "kodePos": ""
              },
              {
                "nama": "Situjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Wanaraja",
            "kelurahan": [
              {
                "nama": "Wanaraja",
                "kodePos": ""
              },
              {
                "nama": "Wanamekar",
                "kodePos": ""
              },
              {
                "nama": "Cinunuk",
                "kodePos": ""
              },
              {
                "nama": "Sukamenak",
                "kodePos": ""
              },
              {
                "nama": "Sindangratu",
                "kodePos": ""
              },
              {
                "nama": "Wanajaya",
                "kodePos": ""
              },
              {
                "nama": "Sindangmekar",
                "kodePos": ""
              },
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Sindangprabu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tarogong Kaler",
            "kelurahan": [
              {
                "nama": "Pananjung",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Cimanganten",
                "kodePos": ""
              },
              {
                "nama": "Jati",
                "kodePos": ""
              },
              {
                "nama": "Rancabango",
                "kodePos": ""
              },
              {
                "nama": "Sukawangi",
                "kodePos": ""
              },
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjung Kamuning",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Langensari",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Pasawahan",
                "kodePos": ""
              },
              {
                "nama": "Panjiwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tarogong Kidul",
            "kelurahan": [
              {
                "nama": "Pataruman",
                "kodePos": ""
              },
              {
                "nama": "Sukagalih",
                "kodePos": ""
              },
              {
                "nama": "Jayawaras",
                "kodePos": ""
              },
              {
                "nama": "Sukakarya",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Jayaraga",
                "kodePos": ""
              },
              {
                "nama": "Haurpanggung",
                "kodePos": ""
              },
              {
                "nama": "Cibunar",
                "kodePos": ""
              },
              {
                "nama": "Sukabakti",
                "kodePos": ""
              },
              {
                "nama": "Tarogong",
                "kodePos": ""
              },
              {
                "nama": "Mekargalih",
                "kodePos": ""
              },
              {
                "nama": "Kersamenak",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Banyuresmi",
            "kelurahan": [
              {
                "nama": "Banyuresmi",
                "kodePos": ""
              },
              {
                "nama": "Cimareme",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Sukasenang",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Cipicung",
                "kodePos": ""
              },
              {
                "nama": "Dangdeur",
                "kodePos": ""
              },
              {
                "nama": "Sukakarya",
                "kodePos": ""
              },
              {
                "nama": "Pamekarsari",
                "kodePos": ""
              },
              {
                "nama": "Binakarya",
                "kodePos": ""
              },
              {
                "nama": "Bagendit",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Karyasari",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Sukalaksana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Samarang",
            "kelurahan": [
              {
                "nama": "Samarang",
                "kodePos": ""
              },
              {
                "nama": "Cintarakyat",
                "kodePos": ""
              },
              {
                "nama": "Sukarasa",
                "kodePos": ""
              },
              {
                "nama": "Parakan",
                "kodePos": ""
              },
              {
                "nama": "Sukakarya",
                "kodePos": ""
              },
              {
                "nama": "Cintakarya",
                "kodePos": ""
              },
              {
                "nama": "Tanjung Karya",
                "kodePos": ""
              },
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Cintarasa",
                "kodePos": ""
              },
              {
                "nama": "Cintaasih",
                "kodePos": ""
              },
              {
                "nama": "Sirnasari",
                "kodePos": ""
              },
              {
                "nama": "Sukalaksana",
                "kodePos": ""
              },
              {
                "nama": "Tanjunganom",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pasirwangi",
            "kelurahan": [
              {
                "nama": "Pasirwangi",
                "kodePos": ""
              },
              {
                "nama": "Pasirkiamis",
                "kodePos": ""
              },
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Karyamekar",
                "kodePos": ""
              },
              {
                "nama": "Padawaas",
                "kodePos": ""
              },
              {
                "nama": "Padaasih",
                "kodePos": ""
              },
              {
                "nama": "Barusari",
                "kodePos": ""
              },
              {
                "nama": "Talaga",
                "kodePos": ""
              },
              {
                "nama": "Padamukti",
                "kodePos": ""
              },
              {
                "nama": "Sinarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sarimukti",
                "kodePos": ""
              },
              {
                "nama": "Padamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Leles",
            "kelurahan": [
              {
                "nama": "Leles",
                "kodePos": ""
              },
              {
                "nama": "Ciburial",
                "kodePos": ""
              },
              {
                "nama": "Jangkurang",
                "kodePos": ""
              },
              {
                "nama": "Sukarame",
                "kodePos": ""
              },
              {
                "nama": "Lembang",
                "kodePos": ""
              },
              {
                "nama": "Cangkuang",
                "kodePos": ""
              },
              {
                "nama": "Salamnunggal",
                "kodePos": ""
              },
              {
                "nama": "Kandangmukti",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Cipancar",
                "kodePos": ""
              },
              {
                "nama": "Haruman",
                "kodePos": ""
              },
              {
                "nama": "Dano",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kadungora",
            "kelurahan": [
              {
                "nama": "Kadungora",
                "kodePos": ""
              },
              {
                "nama": "Gandamekar",
                "kodePos": ""
              },
              {
                "nama": "Cikembulan",
                "kodePos": ""
              },
              {
                "nama": "Cisaat",
                "kodePos": ""
              },
              {
                "nama": "Mandalasari",
                "kodePos": ""
              },
              {
                "nama": "Tanggulun",
                "kodePos": ""
              },
              {
                "nama": "Mekarbakti",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              },
              {
                "nama": "Harumansari",
                "kodePos": ""
              },
              {
                "nama": "Talagasari",
                "kodePos": ""
              },
              {
                "nama": "Hegarsari",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Karangtengah",
                "kodePos": ""
              },
              {
                "nama": "Rancasalak",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Leuwigoong",
            "kelurahan": [
              {
                "nama": "Leuwigoong",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Margacinta",
                "kodePos": ""
              },
              {
                "nama": "Margahayu",
                "kodePos": ""
              },
              {
                "nama": "Dungusiku",
                "kodePos": ""
              },
              {
                "nama": "Tambak Sari",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibatu",
            "kelurahan": [
              {
                "nama": "Cibatu",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Cibunar",
                "kodePos": ""
              },
              {
                "nama": "Sindangsuka",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukalilah",
                "kodePos": ""
              },
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Keresek",
                "kodePos": ""
              },
              {
                "nama": "Wanakerta",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kersamanah",
            "kelurahan": [
              {
                "nama": "Kersamanah",
                "kodePos": ""
              },
              {
                "nama": "Nanjungjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamerang",
                "kodePos": ""
              },
              {
                "nama": "Girijaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Mekarraya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Malangbong",
            "kelurahan": [
              {
                "nama": "Malangbong",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              },
              {
                "nama": "Cibunar",
                "kodePos": ""
              },
              {
                "nama": "Cikarag",
                "kodePos": ""
              },
              {
                "nama": "Sakawayana",
                "kodePos": ""
              },
              {
                "nama": "Mekarasih",
                "kodePos": ""
              },
              {
                "nama": "Cisitu",
                "kodePos": ""
              },
              {
                "nama": "Campaka",
                "kodePos": ""
              },
              {
                "nama": "Lewobaru",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Cilampuyang",
                "kodePos": ""
              },
              {
                "nama": "Cinagara",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Citeras",
                "kodePos": ""
              },
              {
                "nama": "Sukarasa",
                "kodePos": ""
              },
              {
                "nama": "Sekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Kutanagara",
                "kodePos": ""
              },
              {
                "nama": "Sanding",
                "kodePos": ""
              },
              {
                "nama": "Cihaurkuning",
                "kodePos": ""
              },
              {
                "nama": "Baru Dua",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Bunisari",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Girimakmur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukawening",
            "kelurahan": [
              {
                "nama": "Sukawening",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarluyu",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Sudalarang",
                "kodePos": ""
              },
              {
                "nama": "Sukasono",
                "kodePos": ""
              },
              {
                "nama": "Sukahaji",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              },
              {
                "nama": "Maripari",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Mekar Hurip",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karangtengah",
            "kelurahan": [
              {
                "nama": "Caringin",
                "kodePos": ""
              },
              {
                "nama": "Cintamanik",
                "kodePos": ""
              },
              {
                "nama": "Cinta",
                "kodePos": ""
              },
              {
                "nama": "Sindanggalih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bayongbong",
            "kelurahan": [
              {
                "nama": "Bayongbong",
                "kodePos": ""
              },
              {
                "nama": "Panembong",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Salakuray",
                "kodePos": ""
              },
              {
                "nama": "Karyajaya",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Pamalayan",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Ciburuy",
                "kodePos": ""
              },
              {
                "nama": "Ciela",
                "kodePos": ""
              },
              {
                "nama": "Cikedokan",
                "kodePos": ""
              },
              {
                "nama": "Banjarsari",
                "kodePos": ""
              },
              {
                "nama": "Sukasenang",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Sukarame",
                "kodePos": ""
              },
              {
                "nama": "Cinisti",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cigedug",
            "kelurahan": [
              {
                "nama": "Cigedug",
                "kodePos": ""
              },
              {
                "nama": "Barusuda",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Cintanagara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilawu",
            "kelurahan": [
              {
                "nama": "Cilawu",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Karyamekar",
                "kodePos": ""
              },
              {
                "nama": "Dawungsari",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              },
              {
                "nama": "Sukahati",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Desakolot",
                "kodePos": ""
              },
              {
                "nama": "Ngamplangsari",
                "kodePos": ""
              },
              {
                "nama": "Margalaksana",
                "kodePos": ""
              },
              {
                "nama": "Dangiang",
                "kodePos": ""
              },
              {
                "nama": "Dayeuhmanggung",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Mangkurakyat",
                "kodePos": ""
              },
              {
                "nama": "Ngamplang",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Sukamurni",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisurupan",
            "kelurahan": [
              {
                "nama": "Cisurupan",
                "kodePos": ""
              },
              {
                "nama": "Cidatar",
                "kodePos": ""
              },
              {
                "nama": "Sukawangi",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Situsari",
                "kodePos": ""
              },
              {
                "nama": "Pakuwon",
                "kodePos": ""
              },
              {
                "nama": "Balewangi",
                "kodePos": ""
              },
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Cisero",
                "kodePos": ""
              },
              {
                "nama": "Karamatwangi",
                "kodePos": ""
              },
              {
                "nama": "Cipaganti",
                "kodePos": ""
              },
              {
                "nama": "Pamulihan",
                "kodePos": ""
              },
              {
                "nama": "Tambakbaya",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Pangauban",
                "kodePos": ""
              },
              {
                "nama": "Simpangsari",
                "kodePos": ""
              },
              {
                "nama": "Cintaasih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukaresmi",
            "kelurahan": [
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Cintadamai",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Padamukti",
                "kodePos": ""
              },
              {
                "nama": "Sukalilah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikajang",
            "kelurahan": [
              {
                "nama": "Cikajang",
                "kodePos": ""
              },
              {
                "nama": "Simpang",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Girijaya",
                "kodePos": ""
              },
              {
                "nama": "Giriawas",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Cikandang",
                "kodePos": ""
              },
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              },
              {
                "nama": "Cipangramatan",
                "kodePos": ""
              },
              {
                "nama": "Karamatwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Banjarwangi",
            "kelurahan": [
              {
                "nama": "Banjarwangi",
                "kodePos": ""
              },
              {
                "nama": "Talagajaya",
                "kodePos": ""
              },
              {
                "nama": "Padahurip",
                "kodePos": ""
              },
              {
                "nama": "Kadongdong",
                "kodePos": ""
              },
              {
                "nama": "Talagasari",
                "kodePos": ""
              },
              {
                "nama": "Jayabakti",
                "kodePos": ""
              },
              {
                "nama": "Mulyajaya",
                "kodePos": ""
              },
              {
                "nama": "Dangiang",
                "kodePos": ""
              },
              {
                "nama": "Tanjungjaya",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Singajaya",
            "kelurahan": [
              {
                "nama": "Singajaya",
                "kodePos": ""
              },
              {
                "nama": "Ciudian",
                "kodePos": ""
              },
              {
                "nama": "Mekartani",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukawangi",
                "kodePos": ""
              },
              {
                "nama": "Pancasura",
                "kodePos": ""
              },
              {
                "nama": "Karangagung",
                "kodePos": ""
              },
              {
                "nama": "Cigintung",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cihurip",
            "kelurahan": [
              {
                "nama": "Cihurip",
                "kodePos": ""
              },
              {
                "nama": "Cisangkal",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Jayamukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Peundeuy",
            "kelurahan": [
              {
                "nama": "Peundeuy",
                "kodePos": ""
              },
              {
                "nama": "Toblong",
                "kodePos": ""
              },
              {
                "nama": "Saribakti",
                "kodePos": ""
              },
              {
                "nama": "Pangrumasan",
                "kodePos": ""
              },
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Purwajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pameungpeuk",
            "kelurahan": [
              {
                "nama": "Pameungpeuk",
                "kodePos": ""
              },
              {
                "nama": "Mancagahar",
                "kodePos": ""
              },
              {
                "nama": "Paas",
                "kodePos": ""
              },
              {
                "nama": "Mandalakasih",
                "kodePos": ""
              },
              {
                "nama": "Jatimulya",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Sirnabakti",
                "kodePos": ""
              },
              {
                "nama": "Bojong Kidul",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisompet",
            "kelurahan": [
              {
                "nama": "Cisompet",
                "kodePos": ""
              },
              {
                "nama": "Cihaurkuning",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Cikondang",
                "kodePos": ""
              },
              {
                "nama": "Depok",
                "kodePos": ""
              },
              {
                "nama": "Panyindangan",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibalong",
            "kelurahan": [
              {
                "nama": "Karyasari",
                "kodePos": ""
              },
              {
                "nama": "Maroko",
                "kodePos": ""
              },
              {
                "nama": "Sancang",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Sagara",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Simpang",
                "kodePos": ""
              },
              {
                "nama": "Mekar Mukti",
                "kodePos": ""
              },
              {
                "nama": "Cigaronggong",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Najaten",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikelet",
            "kelurahan": [
              {
                "nama": "Cikelet",
                "kodePos": ""
              },
              {
                "nama": "Linggamanik",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Cigadog",
                "kodePos": ""
              },
              {
                "nama": "Pamalayan",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Cijambe",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Ciroyom",
                "kodePos": ""
              },
              {
                "nama": "Awassagara",
                "kodePos": ""
              },
              {
                "nama": "Tipar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bungbulang",
            "kelurahan": [
              {
                "nama": "Bungbulang",
                "kodePos": ""
              },
              {
                "nama": "Hanjuang",
                "kodePos": ""
              },
              {
                "nama": "Gunamekar",
                "kodePos": ""
              },
              {
                "nama": "Tegallega",
                "kodePos": ""
              },
              {
                "nama": "Mekarbakti",
                "kodePos": ""
              },
              {
                "nama": "Margalaksana",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Sinarjaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Cihikeu",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Gunung Jampang",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mekarmukti",
            "kelurahan": [
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Karangwangi",
                "kodePos": ""
              },
              {
                "nama": "Jagabaya",
                "kodePos": ""
              },
              {
                "nama": "Cijayana",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pakenjeng",
            "kelurahan": [
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungjaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjungmulya",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Pasirlangu",
                "kodePos": ""
              },
              {
                "nama": "Talagawangi",
                "kodePos": ""
              },
              {
                "nama": "Jatiwangi",
                "kodePos": ""
              },
              {
                "nama": "Panyindangan",
                "kodePos": ""
              },
              {
                "nama": "Tegalgede",
                "kodePos": ""
              },
              {
                "nama": "Depok",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Jayamekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pamulihan",
            "kelurahan": [
              {
                "nama": "Pakenjeng",
                "kodePos": ""
              },
              {
                "nama": "Garumukti",
                "kodePos": ""
              },
              {
                "nama": "Panawa",
                "kodePos": ""
              },
              {
                "nama": "Pananjung",
                "kodePos": ""
              },
              {
                "nama": "Linggarjati",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisewu",
            "kelurahan": [
              {
                "nama": "Cisewu",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Pamalayan",
                "kodePos": ""
              },
              {
                "nama": "Cikarang",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Nyalindung",
                "kodePos": ""
              },
              {
                "nama": "Karangsewu",
                "kodePos": ""
              },
              {
                "nama": "Mekarsewu",
                "kodePos": ""
              },
              {
                "nama": "Panggalih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Caringin",
            "kelurahan": [
              {
                "nama": "Caringin",
                "kodePos": ""
              },
              {
                "nama": "Indralayang",
                "kodePos": ""
              },
              {
                "nama": "Cimahi",
                "kodePos": ""
              },
              {
                "nama": "Sukarame",
                "kodePos": ""
              },
              {
                "nama": "Purbayani",
                "kodePos": ""
              },
              {
                "nama": "Samuderajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Talegong",
            "kelurahan": [
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Sukalaksana",
                "kodePos": ""
              },
              {
                "nama": "Selaawi",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Limbangan",
            "kelurahan": [
              {
                "nama": "Limbangan Tengah",
                "kodePos": ""
              },
              {
                "nama": "Limbangan Barat",
                "kodePos": ""
              },
              {
                "nama": "Galihpakuwon",
                "kodePos": ""
              },
              {
                "nama": "Surabaya",
                "kodePos": ""
              },
              {
                "nama": "Cijolang",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Simpen Kaler",
                "kodePos": ""
              },
              {
                "nama": "Pasirwaru",
                "kodePos": ""
              },
              {
                "nama": "Simpen Kidul",
                "kodePos": ""
              },
              {
                "nama": "Ciwangi",
                "kodePos": ""
              },
              {
                "nama": "Cigagade",
                "kodePos": ""
              },
              {
                "nama": "Limbangan Timur",
                "kodePos": ""
              },
              {
                "nama": "Dunguswiru",
                "kodePos": ""
              },
              {
                "nama": "Pangeureunan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Selaawi",
            "kelurahan": [
              {
                "nama": "Selaawi",
                "kodePos": ""
              },
              {
                "nama": "Putrajawa",
                "kodePos": ""
              },
              {
                "nama": "Cigawir",
                "kodePos": ""
              },
              {
                "nama": "Pelitaasih",
                "kodePos": ""
              },
              {
                "nama": "Cirapuhan",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Samida",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibiuk",
            "kelurahan": [
              {
                "nama": "Cipareuan",
                "kodePos": ""
              },
              {
                "nama": "Cibiuk Kaler",
                "kodePos": ""
              },
              {
                "nama": "Cibiuk Kidul",
                "kodePos": ""
              },
              {
                "nama": "Majasari",
                "kodePos": ""
              },
              {
                "nama": "Lingkungpasir",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pangatikan",
            "kelurahan": [
              {
                "nama": "Citangtu",
                "kodePos": ""
              },
              {
                "nama": "Cimaragas",
                "kodePos": ""
              },
              {
                "nama": "Babakan Loa",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Cihuni",
                "kodePos": ""
              },
              {
                "nama": "Sukarasa",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sucinaraja",
            "kelurahan": [
              {
                "nama": "Sadang",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Tenjonagara",
                "kodePos": ""
              },
              {
                "nama": "Tegalpanjang",
                "kodePos": ""
              },
              {
                "nama": "Cigadog",
                "kodePos": ""
              },
              {
                "nama": "Linggamukti",
                "kodePos": ""
              },
              {
                "nama": "Sukalaksana",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Tasikmalaya",
        "kecamatan": [
          {
            "nama": "Cipatujah",
            "kelurahan": [
              {
                "nama": "Ciheras",
                "kodePos": ""
              },
              {
                "nama": "Cipatujah",
                "kodePos": ""
              },
              {
                "nama": "Sindangkerta",
                "kodePos": ""
              },
              {
                "nama": "Cikawungading",
                "kodePos": ""
              },
              {
                "nama": "Bantarkalong",
                "kodePos": ""
              },
              {
                "nama": "Darawati",
                "kodePos": ""
              },
              {
                "nama": "Nagrog",
                "kodePos": ""
              },
              {
                "nama": "Pameutingan",
                "kodePos": ""
              },
              {
                "nama": "Tobongjaya",
                "kodePos": ""
              },
              {
                "nama": "Cipanas",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Ciandum",
                "kodePos": ""
              },
              {
                "nama": "Nangelasari",
                "kodePos": ""
              },
              {
                "nama": "Padawaras",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karangnunggal",
            "kelurahan": [
              {
                "nama": "Cidadap",
                "kodePos": ""
              },
              {
                "nama": "Ciawi",
                "kodePos": ""
              },
              {
                "nama": "Cikupa",
                "kodePos": ""
              },
              {
                "nama": "Karangnunggal",
                "kodePos": ""
              },
              {
                "nama": "Karangmekar",
                "kodePos": ""
              },
              {
                "nama": "Cikukulu",
                "kodePos": ""
              },
              {
                "nama": "Cibatuireng",
                "kodePos": ""
              },
              {
                "nama": "Cibatu",
                "kodePos": ""
              },
              {
                "nama": "Sarimanggu",
                "kodePos": ""
              },
              {
                "nama": "Sukawangun",
                "kodePos": ""
              },
              {
                "nama": "Cintawangi",
                "kodePos": ""
              },
              {
                "nama": "Cikapinis",
                "kodePos": ""
              },
              {
                "nama": "Sarimukti",
                "kodePos": ""
              },
              {
                "nama": "Kujang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikalong",
            "kelurahan": [
              {
                "nama": "Cikalong",
                "kodePos": ""
              },
              {
                "nama": "Kalapagenep",
                "kodePos": ""
              },
              {
                "nama": "Cikancra",
                "kodePos": ""
              },
              {
                "nama": "Singkir",
                "kodePos": ""
              },
              {
                "nama": "Panyiaran",
                "kodePos": ""
              },
              {
                "nama": "Cibeber",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Mandalajaya",
                "kodePos": ""
              },
              {
                "nama": "Cidadali",
                "kodePos": ""
              },
              {
                "nama": "Cimanuk",
                "kodePos": ""
              },
              {
                "nama": "Sindangjaya",
                "kodePos": ""
              },
              {
                "nama": "Kubangsari",
                "kodePos": ""
              },
              {
                "nama": "Tonjongsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pancatengah",
            "kelurahan": [
              {
                "nama": "Cibuniasih",
                "kodePos": ""
              },
              {
                "nama": "Pangliaran",
                "kodePos": ""
              },
              {
                "nama": "Tonjong",
                "kodePos": ""
              },
              {
                "nama": "Cibongas",
                "kodePos": ""
              },
              {
                "nama": "Tawang",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Cikawung",
                "kodePos": ""
              },
              {
                "nama": "Jayamukti",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Pancawangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikatomas",
            "kelurahan": [
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Cilumba",
                "kodePos": ""
              },
              {
                "nama": "Pakemitan",
                "kodePos": ""
              },
              {
                "nama": "Cogreg",
                "kodePos": ""
              },
              {
                "nama": "Cayur",
                "kodePos": ""
              },
              {
                "nama": "Lengkongbarang",
                "kodePos": ""
              },
              {
                "nama": "Sindangasih",
                "kodePos": ""
              },
              {
                "nama": "Tanjungbarang",
                "kodePos": ""
              },
              {
                "nama": "Linggalaksana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibalong",
            "kelurahan": [
              {
                "nama": "Cisempur",
                "kodePos": ""
              },
              {
                "nama": "Setiawaras",
                "kodePos": ""
              },
              {
                "nama": "Eureunpalay",
                "kodePos": ""
              },
              {
                "nama": "Cibalong",
                "kodePos": ""
              },
              {
                "nama": "Singajaya",
                "kodePos": ""
              },
              {
                "nama": "Parung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Parungponteng",
            "kelurahan": [
              {
                "nama": "Parungponteng",
                "kodePos": ""
              },
              {
                "nama": "Cigunung",
                "kodePos": ""
              },
              {
                "nama": "Cibanteng",
                "kodePos": ""
              },
              {
                "nama": "Barumekar",
                "kodePos": ""
              },
              {
                "nama": "Cibungur",
                "kodePos": ""
              },
              {
                "nama": "Burujuljaya",
                "kodePos": ""
              },
              {
                "nama": "Girikencana",
                "kodePos": ""
              },
              {
                "nama": "Karyabakti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bantarkalong",
            "kelurahan": [
              {
                "nama": "Simpang",
                "kodePos": ""
              },
              {
                "nama": "Parakanhonje",
                "kodePos": ""
              },
              {
                "nama": "Pamijahan",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Wangunsari",
                "kodePos": ""
              },
              {
                "nama": "Hegarwangi",
                "kodePos": ""
              },
              {
                "nama": "Wakap",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojongasih",
            "kelurahan": [
              {
                "nama": "Mertajaya",
                "kodePos": ""
              },
              {
                "nama": "Cikadongdong",
                "kodePos": ""
              },
              {
                "nama": "Bojongasih",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Girijaya",
                "kodePos": ""
              },
              {
                "nama": "Toblongan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Culamega",
            "kelurahan": [
              {
                "nama": "Cikuya",
                "kodePos": ""
              },
              {
                "nama": "Cintabodas",
                "kodePos": ""
              },
              {
                "nama": "Cipicung",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarlaksana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojonggambir",
            "kelurahan": [
              {
                "nama": "Bojongkapol",
                "kodePos": ""
              },
              {
                "nama": "Pedangkamulyan",
                "kodePos": ""
              },
              {
                "nama": "Bojonggambir",
                "kodePos": ""
              },
              {
                "nama": "Ciroyom",
                "kodePos": ""
              },
              {
                "nama": "Wandasari",
                "kodePos": ""
              },
              {
                "nama": "Campakasari",
                "kodePos": ""
              },
              {
                "nama": "Mangkonjaya",
                "kodePos": ""
              },
              {
                "nama": "Kertanegla",
                "kodePos": ""
              },
              {
                "nama": "Purwaraharja",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sodonghilir",
            "kelurahan": [
              {
                "nama": "Parumasan",
                "kodePos": ""
              },
              {
                "nama": "Cukangkawung",
                "kodePos": ""
              },
              {
                "nama": "Sodonghilir",
                "kodePos": ""
              },
              {
                "nama": "Cikalong",
                "kodePos": ""
              },
              {
                "nama": "Cipaingeun",
                "kodePos": ""
              },
              {
                "nama": "Leuwidulang",
                "kodePos": ""
              },
              {
                "nama": "Muncang",
                "kodePos": ""
              },
              {
                "nama": "Sepatnunggal",
                "kodePos": ""
              },
              {
                "nama": "Cukangjayaguna",
                "kodePos": ""
              },
              {
                "nama": "Raksajaya",
                "kodePos": ""
              },
              {
                "nama": "Pakalongan",
                "kodePos": ""
              },
              {
                "nama": "Sukabakti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Taraju",
            "kelurahan": [
              {
                "nama": "Taraju",
                "kodePos": ""
              },
              {
                "nama": "Cikubang",
                "kodePos": ""
              },
              {
                "nama": "Deudeul",
                "kodePos": ""
              },
              {
                "nama": "Purwarahayu",
                "kodePos": ""
              },
              {
                "nama": "Singasari",
                "kodePos": ""
              },
              {
                "nama": "Banyuasih",
                "kodePos": ""
              },
              {
                "nama": "Raksasari",
                "kodePos": ""
              },
              {
                "nama": "Kertaraharja",
                "kodePos": ""
              },
              {
                "nama": "Pageralam",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Salawu",
            "kelurahan": [
              {
                "nama": "Jahiang",
                "kodePos": ""
              },
              {
                "nama": "Serang",
                "kodePos": ""
              },
              {
                "nama": "Salawu",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Tenjowaringin",
                "kodePos": ""
              },
              {
                "nama": "Sundawenang",
                "kodePos": ""
              },
              {
                "nama": "Kawungsari",
                "kodePos": ""
              },
              {
                "nama": "Sukarasa",
                "kodePos": ""
              },
              {
                "nama": "Kutawaringin",
                "kodePos": ""
              },
              {
                "nama": "Karangmukti",
                "kodePos": ""
              },
              {
                "nama": "Margalaksana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Puspahiang",
            "kelurahan": [
              {
                "nama": "Mandalasari",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Puspasari",
                "kodePos": ""
              },
              {
                "nama": "Puspahiang",
                "kodePos": ""
              },
              {
                "nama": "Luyubakti",
                "kodePos": ""
              },
              {
                "nama": "Pusparahayu",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu",
                "kodePos": ""
              },
              {
                "nama": "Puspajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tanjungjaya",
            "kelurahan": [
              {
                "nama": "Cikeusal",
                "kodePos": ""
              },
              {
                "nama": "Cibalanarik",
                "kodePos": ""
              },
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Tanjungjaya",
                "kodePos": ""
              },
              {
                "nama": "Cilolohan",
                "kodePos": ""
              },
              {
                "nama": "Cintajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukasenang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukaraja",
            "kelurahan": [
              {
                "nama": "Sukapura",
                "kodePos": ""
              },
              {
                "nama": "Leuwibudah",
                "kodePos": ""
              },
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Linggaraja",
                "kodePos": ""
              },
              {
                "nama": "Janggala",
                "kodePos": ""
              },
              {
                "nama": "Margalaksana",
                "kodePos": ""
              },
              {
                "nama": "Tarunajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Salopa",
            "kelurahan": [
              {
                "nama": "Mandalahayu",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Kawitan",
                "kodePos": ""
              },
              {
                "nama": "Mandalawangi",
                "kodePos": ""
              },
              {
                "nama": "Karyawangi",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Mandalaguna",
                "kodePos": ""
              },
              {
                "nama": "Karyamandala",
                "kodePos": ""
              },
              {
                "nama": "Banjarwaringin",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatiwaras",
            "kelurahan": [
              {
                "nama": "Kaputihan",
                "kodePos": ""
              },
              {
                "nama": "Setiawangi",
                "kodePos": ""
              },
              {
                "nama": "Sukakerta",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Jatiwaras",
                "kodePos": ""
              },
              {
                "nama": "Papayan",
                "kodePos": ""
              },
              {
                "nama": "Ciwarak",
                "kodePos": ""
              },
              {
                "nama": "Kersagalih",
                "kodePos": ""
              },
              {
                "nama": "Mandalamekar",
                "kodePos": ""
              },
              {
                "nama": "Kertarahayu",
                "kodePos": ""
              },
              {
                "nama": "Mandalahurip",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cineam",
            "kelurahan": [
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Cikondang",
                "kodePos": ""
              },
              {
                "nama": "Cijulang",
                "kodePos": ""
              },
              {
                "nama": "Ciampanan",
                "kodePos": ""
              },
              {
                "nama": "Cineam",
                "kodePos": ""
              },
              {
                "nama": "Rajadatu",
                "kodePos": ""
              },
              {
                "nama": "Ancol",
                "kodePos": ""
              },
              {
                "nama": "Nagaratengah",
                "kodePos": ""
              },
              {
                "nama": "Pasirmukti",
                "kodePos": ""
              },
              {
                "nama": "Madiasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karang Jaya",
            "kelurahan": [
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Karangjaya",
                "kodePos": ""
              },
              {
                "nama": "Karang Layung",
                "kodePos": ""
              },
              {
                "nama": "Citalahab",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Manonjaya",
            "kelurahan": [
              {
                "nama": "Cihaur",
                "kodePos": ""
              },
              {
                "nama": "Cilangkap",
                "kodePos": ""
              },
              {
                "nama": "Pasirpanjang",
                "kodePos": ""
              },
              {
                "nama": "Cibeber",
                "kodePos": ""
              },
              {
                "nama": "Kamulyan",
                "kodePos": ""
              },
              {
                "nama": "Manonjaya",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Pasirbatang",
                "kodePos": ""
              },
              {
                "nama": "Kalimanggis",
                "kodePos": ""
              },
              {
                "nama": "Margahayu",
                "kodePos": ""
              },
              {
                "nama": "Batusumur",
                "kodePos": ""
              },
              {
                "nama": "Gunajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gunung Tanjung",
            "kelurahan": [
              {
                "nama": "Cinunjang",
                "kodePos": ""
              },
              {
                "nama": "Gunungtanjung",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Jatijaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Giriwangi",
                "kodePos": ""
              },
              {
                "nama": "Malatisuka",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Singaparna",
            "kelurahan": [
              {
                "nama": "Cikunten",
                "kodePos": ""
              },
              {
                "nama": "Singaparna",
                "kodePos": ""
              },
              {
                "nama": "Cipakat",
                "kodePos": ""
              },
              {
                "nama": "Cintaraja",
                "kodePos": ""
              },
              {
                "nama": "Cikunir",
                "kodePos": ""
              },
              {
                "nama": "Cikadongdong",
                "kodePos": ""
              },
              {
                "nama": "Sukaasih",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Singasari",
                "kodePos": ""
              },
              {
                "nama": "Sukaherang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mangunreja",
            "kelurahan": [
              {
                "nama": "Sukasukur",
                "kodePos": ""
              },
              {
                "nama": "Salebu",
                "kodePos": ""
              },
              {
                "nama": "Mangunreja",
                "kodePos": ""
              },
              {
                "nama": "Margajaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirsalam",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukarame",
            "kelurahan": [
              {
                "nama": "Sukarame",
                "kodePos": ""
              },
              {
                "nama": "Sukamenak",
                "kodePos": ""
              },
              {
                "nama": "Sukakarsa",
                "kodePos": ""
              },
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Sukarapih",
                "kodePos": ""
              },
              {
                "nama": "Wargakerta",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cigalontang",
            "kelurahan": [
              {
                "nama": "Kersamaju",
                "kodePos": ""
              },
              {
                "nama": "Nangtang",
                "kodePos": ""
              },
              {
                "nama": "Pusparaja",
                "kodePos": ""
              },
              {
                "nama": "Jayapura",
                "kodePos": ""
              },
              {
                "nama": "Lengkongjaya",
                "kodePos": ""
              },
              {
                "nama": "Nanggerang",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Sirnaraja",
                "kodePos": ""
              },
              {
                "nama": "Cidugaleun",
                "kodePos": ""
              },
              {
                "nama": "Parentas",
                "kodePos": ""
              },
              {
                "nama": "Puspamukti",
                "kodePos": ""
              },
              {
                "nama": "Tenjonagara",
                "kodePos": ""
              },
              {
                "nama": "Cigalontang",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Tanjungkarang",
                "kodePos": ""
              },
              {
                "nama": "Sirnaputra",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Leuwisari",
            "kelurahan": [
              {
                "nama": "Arjasari",
                "kodePos": ""
              },
              {
                "nama": "Ciawang",
                "kodePos": ""
              },
              {
                "nama": "Cigadog",
                "kodePos": ""
              },
              {
                "nama": "Linggawangi",
                "kodePos": ""
              },
              {
                "nama": "Jayamukti",
                "kodePos": ""
              },
              {
                "nama": "Mandalagiri",
                "kodePos": ""
              },
              {
                "nama": "Linggamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Padakembang",
            "kelurahan": [
              {
                "nama": "Cilampunghilir",
                "kodePos": ""
              },
              {
                "nama": "Rancapaku",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Cisaruni",
                "kodePos": ""
              },
              {
                "nama": "Padakembang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sariwangi",
            "kelurahan": [
              {
                "nama": "Sariwangi",
                "kodePos": ""
              },
              {
                "nama": "Sukaharja",
                "kodePos": ""
              },
              {
                "nama": "Jayaratu",
                "kodePos": ""
              },
              {
                "nama": "Linggasirna",
                "kodePos": ""
              },
              {
                "nama": "Sirnasari",
                "kodePos": ""
              },
              {
                "nama": "Sukamulih",
                "kodePos": ""
              },
              {
                "nama": "Selawangi",
                "kodePos": ""
              },
              {
                "nama": "Jayaputra",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukaratu",
            "kelurahan": [
              {
                "nama": "Linggajati",
                "kodePos": ""
              },
              {
                "nama": "Tawangbanteng",
                "kodePos": ""
              },
              {
                "nama": "Sinagar",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Sukamahi",
                "kodePos": ""
              },
              {
                "nama": "Sukagalih",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Indrajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisayong",
            "kelurahan": [
              {
                "nama": "Cisayong",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Sukasukur",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Nusawangi",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Cileuleus",
                "kodePos": ""
              },
              {
                "nama": "Jatihurip",
                "kodePos": ""
              },
              {
                "nama": "Sukasetia",
                "kodePos": ""
              },
              {
                "nama": "Purwasari",
                "kodePos": ""
              },
              {
                "nama": "Sukaraharja",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Santanamekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukahening",
            "kelurahan": [
              {
                "nama": "Banyurasa",
                "kodePos": ""
              },
              {
                "nama": "Calingcing",
                "kodePos": ""
              },
              {
                "nama": "Sukahening",
                "kodePos": ""
              },
              {
                "nama": "Kiarajangkung",
                "kodePos": ""
              },
              {
                "nama": "Kudadepa",
                "kodePos": ""
              },
              {
                "nama": "Banyuresmi",
                "kodePos": ""
              },
              {
                "nama": "Sundakerta",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rajapolah",
            "kelurahan": [
              {
                "nama": "Dawagung",
                "kodePos": ""
              },
              {
                "nama": "Rajapolah",
                "kodePos": ""
              },
              {
                "nama": "Manggungjaya",
                "kodePos": ""
              },
              {
                "nama": "Manggungsari",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Rajamandala",
                "kodePos": ""
              },
              {
                "nama": "Sukanagalih",
                "kodePos": ""
              },
              {
                "nama": "Tanjungpura",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jamanis",
            "kelurahan": [
              {
                "nama": "Condong",
                "kodePos": ""
              },
              {
                "nama": "Bojonggaok",
                "kodePos": ""
              },
              {
                "nama": "Sindangraja",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              },
              {
                "nama": "Geresik",
                "kodePos": ""
              },
              {
                "nama": "Karangsembung",
                "kodePos": ""
              },
              {
                "nama": "Tanjungmekar",
                "kodePos": ""
              },
              {
                "nama": "Karangresik",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciawi",
            "kelurahan": [
              {
                "nama": "Gombong",
                "kodePos": ""
              },
              {
                "nama": "Bugel",
                "kodePos": ""
              },
              {
                "nama": "Margasari",
                "kodePos": ""
              },
              {
                "nama": "Pakemitan",
                "kodePos": ""
              },
              {
                "nama": "Ciawi",
                "kodePos": ""
              },
              {
                "nama": "Sukamantri",
                "kodePos": ""
              },
              {
                "nama": "Pasirhuni",
                "kodePos": ""
              },
              {
                "nama": "Citamba",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Kurniabakti",
                "kodePos": ""
              },
              {
                "nama": "Pakemitankidul",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kadipaten",
            "kelurahan": [
              {
                "nama": "Kadipaten",
                "kodePos": ""
              },
              {
                "nama": "Dirgahayu",
                "kodePos": ""
              },
              {
                "nama": "Cibahayu",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Buniasih",
                "kodePos": ""
              },
              {
                "nama": "Pamoyanan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pagerageung",
            "kelurahan": [
              {
                "nama": "Cipacing",
                "kodePos": ""
              },
              {
                "nama": "Pagerageung",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Tanjungkerta",
                "kodePos": ""
              },
              {
                "nama": "Puteran",
                "kodePos": ""
              },
              {
                "nama": "Guranteng",
                "kodePos": ""
              },
              {
                "nama": "Nanggewer",
                "kodePos": ""
              },
              {
                "nama": "Sukapada",
                "kodePos": ""
              },
              {
                "nama": "Pagersari",
                "kodePos": ""
              },
              {
                "nama": "Sukadana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukaresik",
            "kelurahan": [
              {
                "nama": "Cipondok",
                "kodePos": ""
              },
              {
                "nama": "Sukamenak",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Banjarsari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Sukapancar",
                "kodePos": ""
              },
              {
                "nama": "Sukaresik",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Ciamis",
        "kecamatan": [
          {
            "nama": "Ciamis",
            "kelurahan": [
              {
                "nama": "Ciamis",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Maleber",
                "kodePos": ""
              },
              {
                "nama": "Cigembor",
                "kodePos": ""
              },
              {
                "nama": "Benteng",
                "kodePos": ""
              },
              {
                "nama": "Linggasari",
                "kodePos": ""
              },
              {
                "nama": "Sindangrasa",
                "kodePos": ""
              },
              {
                "nama": "Pawindan",
                "kodePos": ""
              },
              {
                "nama": "Cisadap",
                "kodePos": ""
              },
              {
                "nama": "Imbanagara",
                "kodePos": ""
              },
              {
                "nama": "Imbanagara Raya",
                "kodePos": ""
              },
              {
                "nama": "Panyingkiran",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikoneng",
            "kelurahan": [
              {
                "nama": "Cikoneng",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Panaragan",
                "kodePos": ""
              },
              {
                "nama": "Darmacaang",
                "kodePos": ""
              },
              {
                "nama": "Kujang",
                "kodePos": ""
              },
              {
                "nama": "Nasol",
                "kodePos": ""
              },
              {
                "nama": "Cimari",
                "kodePos": ""
              },
              {
                "nama": "Gegempalan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cijeungjing",
            "kelurahan": [
              {
                "nama": "Handapherang",
                "kodePos": ""
              },
              {
                "nama": "Ciharalang",
                "kodePos": ""
              },
              {
                "nama": "Bojongmengger",
                "kodePos": ""
              },
              {
                "nama": "Karangkamulyan",
                "kodePos": ""
              },
              {
                "nama": "Kertabumi",
                "kodePos": ""
              },
              {
                "nama": "Cijeungjing",
                "kodePos": ""
              },
              {
                "nama": "Pamalayan",
                "kodePos": ""
              },
              {
                "nama": "Dewasari",
                "kodePos": ""
              },
              {
                "nama": "Utama",
                "kodePos": ""
              },
              {
                "nama": "Kertaharja",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sadananya",
            "kelurahan": [
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Sadananya",
                "kodePos": ""
              },
              {
                "nama": "Werasari",
                "kodePos": ""
              },
              {
                "nama": "Mangkubumi",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Bendasari",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Mekarjadi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cidolog",
            "kelurahan": [
              {
                "nama": "Cidolog",
                "kodePos": ""
              },
              {
                "nama": "Janggala",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Jelegong",
                "kodePos": ""
              },
              {
                "nama": "Ciparay",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cihaurbeuti",
            "kelurahan": [
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              },
              {
                "nama": "Cijulang",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Sukasetia",
                "kodePos": ""
              },
              {
                "nama": "Sumberjaya",
                "kodePos": ""
              },
              {
                "nama": "Cihaurbeuti",
                "kodePos": ""
              },
              {
                "nama": "Pasirtamiang",
                "kodePos": ""
              },
              {
                "nama": "Padamulya",
                "kodePos": ""
              },
              {
                "nama": "Pamokolan",
                "kodePos": ""
              },
              {
                "nama": "Sukahaji",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Panumbangan",
            "kelurahan": [
              {
                "nama": "Medanglayang",
                "kodePos": ""
              },
              {
                "nama": "Panumbangan",
                "kodePos": ""
              },
              {
                "nama": "Sukakerta",
                "kodePos": ""
              },
              {
                "nama": "Golat",
                "kodePos": ""
              },
              {
                "nama": "Sindangherang",
                "kodePos": ""
              },
              {
                "nama": "Banjarangsana",
                "kodePos": ""
              },
              {
                "nama": "Payungagung",
                "kodePos": ""
              },
              {
                "nama": "Tanjungmulya",
                "kodePos": ""
              },
              {
                "nama": "Payungsari",
                "kodePos": ""
              },
              {
                "nama": "Jayagiri",
                "kodePos": ""
              },
              {
                "nama": "Kertaraharja",
                "kodePos": ""
              },
              {
                "nama": "Sindangmukti",
                "kodePos": ""
              },
              {
                "nama": "Sindangbarang",
                "kodePos": ""
              },
              {
                "nama": "Buanamekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Panjalu",
            "kelurahan": [
              {
                "nama": "Panjalu",
                "kodePos": ""
              },
              {
                "nama": "Kertamandala",
                "kodePos": ""
              },
              {
                "nama": "Ciomas",
                "kodePos": ""
              },
              {
                "nama": "Sandingtaman",
                "kodePos": ""
              },
              {
                "nama": "Maparah",
                "kodePos": ""
              },
              {
                "nama": "Bahara",
                "kodePos": ""
              },
              {
                "nama": "Hujungtiwu",
                "kodePos": ""
              },
              {
                "nama": "Mandalare",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kawali",
            "kelurahan": [
              {
                "nama": "Kawali",
                "kodePos": ""
              },
              {
                "nama": "Talagasari",
                "kodePos": ""
              },
              {
                "nama": "Karangpawitan",
                "kodePos": ""
              },
              {
                "nama": "Winduraja",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              },
              {
                "nama": "Citeureup",
                "kodePos": ""
              },
              {
                "nama": "Purwasari",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Kawalimukti",
                "kodePos": ""
              },
              {
                "nama": "Selasari",
                "kodePos": ""
              },
              {
                "nama": "Linggapura",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Panawangan",
            "kelurahan": [
              {
                "nama": "Panawangan",
                "kodePos": ""
              },
              {
                "nama": "Sagalaherang",
                "kodePos": ""
              },
              {
                "nama": "Nagarapageuh",
                "kodePos": ""
              },
              {
                "nama": "Nagarajati",
                "kodePos": ""
              },
              {
                "nama": "Nagarajaya",
                "kodePos": ""
              },
              {
                "nama": "Kertayasa",
                "kodePos": ""
              },
              {
                "nama": "Indragiri",
                "kodePos": ""
              },
              {
                "nama": "Cinyasag",
                "kodePos": ""
              },
              {
                "nama": "Sadapaingan",
                "kodePos": ""
              },
              {
                "nama": "Jagabaya",
                "kodePos": ""
              },
              {
                "nama": "Gardujaya",
                "kodePos": ""
              },
              {
                "nama": "Karangpaningal",
                "kodePos": ""
              },
              {
                "nama": "Bangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Girilaya",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Nagarawangi",
                "kodePos": ""
              },
              {
                "nama": "Mekarbuana",
                "kodePos": ""
              },
              {
                "nama": "Natanegara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipaku",
            "kelurahan": [
              {
                "nama": "Buniseuri",
                "kodePos": ""
              },
              {
                "nama": "Selacai",
                "kodePos": ""
              },
              {
                "nama": "Jalatrang",
                "kodePos": ""
              },
              {
                "nama": "Cipaku",
                "kodePos": ""
              },
              {
                "nama": "Cieurih",
                "kodePos": ""
              },
              {
                "nama": "Gereba",
                "kodePos": ""
              },
              {
                "nama": "Muktisari",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Pusakasari",
                "kodePos": ""
              },
              {
                "nama": "Bangbayang",
                "kodePos": ""
              },
              {
                "nama": "Selamanik",
                "kodePos": ""
              },
              {
                "nama": "Ciakar",
                "kodePos": ""
              },
              {
                "nama": "Sukawening",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatinagara",
            "kelurahan": [
              {
                "nama": "Jatinagara",
                "kodePos": ""
              },
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Cintanagara",
                "kodePos": ""
              },
              {
                "nama": "Dayeuhluhur",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Bayasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rajadesa",
            "kelurahan": [
              {
                "nama": "Rajadesa",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsukur",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungjaya",
                "kodePos": ""
              },
              {
                "nama": "Andapraja",
                "kodePos": ""
              },
              {
                "nama": "Sukaharja",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Tigaherang",
                "kodePos": ""
              },
              {
                "nama": "Sirnabaya",
                "kodePos": ""
              },
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Purwaraja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukadana",
            "kelurahan": [
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Salakaria",
                "kodePos": ""
              },
              {
                "nama": "Margaharja",
                "kodePos": ""
              },
              {
                "nama": "Margajaya",
                "kodePos": ""
              },
              {
                "nama": "Bunter",
                "kodePos": ""
              },
              {
                "nama": "Ciparigi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rancah",
            "kelurahan": [
              {
                "nama": "Rancah",
                "kodePos": ""
              },
              {
                "nama": "Kiarapayung",
                "kodePos": ""
              },
              {
                "nama": "Cileungsir",
                "kodePos": ""
              },
              {
                "nama": "Cisontrol",
                "kodePos": ""
              },
              {
                "nama": "Situmandala",
                "kodePos": ""
              },
              {
                "nama": "Kawunglarang",
                "kodePos": ""
              },
              {
                "nama": "Patakaharja",
                "kodePos": ""
              },
              {
                "nama": "Bojonggedang",
                "kodePos": ""
              },
              {
                "nama": "Karangpari",
                "kodePos": ""
              },
              {
                "nama": "Dadiharja",
                "kodePos": ""
              },
              {
                "nama": "Jangalaharja",
                "kodePos": ""
              },
              {
                "nama": "Giriharja",
                "kodePos": ""
              },
              {
                "nama": "Wangunsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tambaksari",
            "kelurahan": [
              {
                "nama": "Tambaksari",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Kaso",
                "kodePos": ""
              },
              {
                "nama": "Kadupandak",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Karangpaningal",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lakbok",
            "kelurahan": [
              {
                "nama": "Sidaharja",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Cintajaya",
                "kodePos": ""
              },
              {
                "nama": "Cintaratu",
                "kodePos": ""
              },
              {
                "nama": "Sindangangin",
                "kodePos": ""
              },
              {
                "nama": "Tambakreja",
                "kodePos": ""
              },
              {
                "nama": "Baregbeg",
                "kodePos": ""
              },
              {
                "nama": "Kalapasawit",
                "kodePos": ""
              },
              {
                "nama": "Puloerang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Banjarsari",
            "kelurahan": [
              {
                "nama": "Kawasen",
                "kodePos": ""
              },
              {
                "nama": "Cicapar",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Banjarsari",
                "kodePos": ""
              },
              {
                "nama": "Sindanghayu",
                "kodePos": ""
              },
              {
                "nama": "Sindangasih",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Purwasari",
                "kodePos": ""
              },
              {
                "nama": "Ratawangi",
                "kodePos": ""
              },
              {
                "nama": "Ciulu",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pamarican",
            "kelurahan": [
              {
                "nama": "Pamarican",
                "kodePos": ""
              },
              {
                "nama": "Sidamulih",
                "kodePos": ""
              },
              {
                "nama": "Kertahayu",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Bangunsari",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Bantarsari",
                "kodePos": ""
              },
              {
                "nama": "Margajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Sidaharja",
                "kodePos": ""
              },
              {
                "nama": "Pasirnagara",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimaragas",
            "kelurahan": [
              {
                "nama": "Cimaragas",
                "kodePos": ""
              },
              {
                "nama": "Beber",
                "kodePos": ""
              },
              {
                "nama": "Raksabaya",
                "kodePos": ""
              },
              {
                "nama": "Bojongmalang",
                "kodePos": ""
              },
              {
                "nama": "Jayaraksa",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisaga",
            "kelurahan": [
              {
                "nama": "Cisaga",
                "kodePos": ""
              },
              {
                "nama": "Sidamulya",
                "kodePos": ""
              },
              {
                "nama": "Kepel",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              },
              {
                "nama": "Bangunharja",
                "kodePos": ""
              },
              {
                "nama": "Tanjungjaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Danasari",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Karyamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sindangkasih",
            "kelurahan": [
              {
                "nama": "Sindangkasih",
                "kodePos": ""
              },
              {
                "nama": "Gunungcupu",
                "kodePos": ""
              },
              {
                "nama": "Budiasih",
                "kodePos": ""
              },
              {
                "nama": "Budiharja",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Sukasenang",
                "kodePos": ""
              },
              {
                "nama": "Sukaresik",
                "kodePos": ""
              },
              {
                "nama": "Wanasigra",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Baregbeg",
            "kelurahan": [
              {
                "nama": "Baregbeg",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Saguling",
                "kodePos": ""
              },
              {
                "nama": "Petirhilir",
                "kodePos": ""
              },
              {
                "nama": "Pusakanagara",
                "kodePos": ""
              },
              {
                "nama": "Jelat",
                "kodePos": ""
              },
              {
                "nama": "Karangampel",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukamantri",
            "kelurahan": [
              {
                "nama": "Sukamantri",
                "kodePos": ""
              },
              {
                "nama": "Tenggerraharja",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Sindanglaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lumbung",
            "kelurahan": [
              {
                "nama": "Cikupa",
                "kodePos": ""
              },
              {
                "nama": "Sukaraharja",
                "kodePos": ""
              },
              {
                "nama": "Lumbung",
                "kodePos": ""
              },
              {
                "nama": "Lumbungsari",
                "kodePos": ""
              },
              {
                "nama": "Awiluar",
                "kodePos": ""
              },
              {
                "nama": "Darmaraja",
                "kodePos": ""
              },
              {
                "nama": "Rawa",
                "kodePos": ""
              },
              {
                "nama": "Sadewata",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Purwadadi",
            "kelurahan": [
              {
                "nama": "Bantardawa",
                "kodePos": ""
              },
              {
                "nama": "Purwadadi",
                "kodePos": ""
              },
              {
                "nama": "Purwajaya",
                "kodePos": ""
              },
              {
                "nama": "Karangpaningal",
                "kodePos": ""
              },
              {
                "nama": "Sidarahayu",
                "kodePos": ""
              },
              {
                "nama": "Padaringan",
                "kodePos": ""
              },
              {
                "nama": "Pasirlawang",
                "kodePos": ""
              },
              {
                "nama": "Kutawaringin",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Banjaranyar",
            "kelurahan": [
              {
                "nama": "Pasawahan",
                "kodePos": ""
              },
              {
                "nama": "Banjaranyar",
                "kodePos": ""
              },
              {
                "nama": "Cigayam",
                "kodePos": ""
              },
              {
                "nama": "Langkapsari",
                "kodePos": ""
              },
              {
                "nama": "Kalijaya",
                "kodePos": ""
              },
              {
                "nama": "Sindangrasa",
                "kodePos": ""
              },
              {
                "nama": "Cikaso",
                "kodePos": ""
              },
              {
                "nama": "Cikupa",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Kuningan",
        "kecamatan": [
          {
            "nama": "Kadugede",
            "kelurahan": [
              {
                "nama": "Sindangjawa",
                "kodePos": ""
              },
              {
                "nama": "Ciketak",
                "kodePos": ""
              },
              {
                "nama": "Nangka",
                "kodePos": ""
              },
              {
                "nama": "Windujanten",
                "kodePos": ""
              },
              {
                "nama": "Kadugede",
                "kodePos": ""
              },
              {
                "nama": "Babatan",
                "kodePos": ""
              },
              {
                "nama": "Cipondok",
                "kodePos": ""
              },
              {
                "nama": "Bayuning",
                "kodePos": ""
              },
              {
                "nama": "Tinggar",
                "kodePos": ""
              },
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Cisukadana",
                "kodePos": ""
              },
              {
                "nama": "Margabakti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciniru",
            "kelurahan": [
              {
                "nama": "Pinara",
                "kodePos": ""
              },
              {
                "nama": "Cijemit",
                "kodePos": ""
              },
              {
                "nama": "Cipedes",
                "kodePos": ""
              },
              {
                "nama": "Ciniru",
                "kodePos": ""
              },
              {
                "nama": "Rambatan",
                "kodePos": ""
              },
              {
                "nama": "Longkewang",
                "kodePos": ""
              },
              {
                "nama": "Mungkaldatar",
                "kodePos": ""
              },
              {
                "nama": "Gunungmanik",
                "kodePos": ""
              },
              {
                "nama": "Pamupukan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Subang",
            "kelurahan": [
              {
                "nama": "Tangkolo",
                "kodePos": ""
              },
              {
                "nama": "Pamulihan",
                "kodePos": ""
              },
              {
                "nama": "Subang",
                "kodePos": ""
              },
              {
                "nama": "Gunungaci",
                "kodePos": ""
              },
              {
                "nama": "Situgede",
                "kodePos": ""
              },
              {
                "nama": "Bangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciwaru",
            "kelurahan": [
              {
                "nama": "Sumberjaya",
                "kodePos": ""
              },
              {
                "nama": "Cilayung",
                "kodePos": ""
              },
              {
                "nama": "Ciwaru",
                "kodePos": ""
              },
              {
                "nama": "Garajati",
                "kodePos": ""
              },
              {
                "nama": "Baok",
                "kodePos": ""
              },
              {
                "nama": "Andamui",
                "kodePos": ""
              },
              {
                "nama": "Sagaranten",
                "kodePos": ""
              },
              {
                "nama": "Citundun",
                "kodePos": ""
              },
              {
                "nama": "Lebakherang",
                "kodePos": ""
              },
              {
                "nama": "Karangbaru",
                "kodePos": ""
              },
              {
                "nama": "Linggajaya",
                "kodePos": ""
              },
              {
                "nama": "Citikur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibingbin",
            "kelurahan": [
              {
                "nama": "Cipondok",
                "kodePos": ""
              },
              {
                "nama": "Sindangjawa",
                "kodePos": ""
              },
              {
                "nama": "Ciangir",
                "kodePos": ""
              },
              {
                "nama": "Cibingbin",
                "kodePos": ""
              },
              {
                "nama": "Citenjo",
                "kodePos": ""
              },
              {
                "nama": "Dukuhbadag",
                "kodePos": ""
              },
              {
                "nama": "Bantarpanjang",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Sukaharja",
                "kodePos": ""
              },
              {
                "nama": "Cisaat",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Luragung",
            "kelurahan": [
              {
                "nama": "Dukuhpicung",
                "kodePos": ""
              },
              {
                "nama": "Walaharcageur",
                "kodePos": ""
              },
              {
                "nama": "Wilanagara",
                "kodePos": ""
              },
              {
                "nama": "Cigedang",
                "kodePos": ""
              },
              {
                "nama": "Luragungtonggoh",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Cirahayu",
                "kodePos": ""
              },
              {
                "nama": "Margasari",
                "kodePos": ""
              },
              {
                "nama": "Sindangsuka",
                "kodePos": ""
              },
              {
                "nama": "Cikandang",
                "kodePos": ""
              },
              {
                "nama": "Panyosogan",
                "kodePos": ""
              },
              {
                "nama": "Gunungkarung",
                "kodePos": ""
              },
              {
                "nama": "Luragunglandeuh",
                "kodePos": ""
              },
              {
                "nama": "Dukuhmaja",
                "kodePos": ""
              },
              {
                "nama": "Benda",
                "kodePos": ""
              },
              {
                "nama": "Cikaduwetan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lebakwangi",
            "kelurahan": [
              {
                "nama": "Langseb",
                "kodePos": ""
              },
              {
                "nama": "Cinagara",
                "kodePos": ""
              },
              {
                "nama": "Cineumbeuy",
                "kodePos": ""
              },
              {
                "nama": "Cipetir",
                "kodePos": ""
              },
              {
                "nama": "Lebakwangi",
                "kodePos": ""
              },
              {
                "nama": "Mancagar",
                "kodePos": ""
              },
              {
                "nama": "Bendungan",
                "kodePos": ""
              },
              {
                "nama": "Sindang",
                "kodePos": ""
              },
              {
                "nama": "Pasayangan",
                "kodePos": ""
              },
              {
                "nama": "Pajawankidul",
                "kodePos": ""
              },
              {
                "nama": "Pagundan",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Manggari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Garawangi",
            "kelurahan": [
              {
                "nama": "Gewok",
                "kodePos": ""
              },
              {
                "nama": "Cirukem",
                "kodePos": ""
              },
              {
                "nama": "Pakembangan",
                "kodePos": ""
              },
              {
                "nama": "Sukaimut",
                "kodePos": ""
              },
              {
                "nama": "Cikananga",
                "kodePos": ""
              },
              {
                "nama": "Tambakbaya",
                "kodePos": ""
              },
              {
                "nama": "Garawangi",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Mancagar",
                "kodePos": ""
              },
              {
                "nama": "Purwasari",
                "kodePos": ""
              },
              {
                "nama": "Lengkong",
                "kodePos": ""
              },
              {
                "nama": "Karamatwangi",
                "kodePos": ""
              },
              {
                "nama": "Citiusari",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Tembong",
                "kodePos": ""
              },
              {
                "nama": "Kutakembaran",
                "kodePos": ""
              },
              {
                "nama": "Kadatuan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kuningan",
            "kelurahan": [
              {
                "nama": "Citangtu",
                "kodePos": ""
              },
              {
                "nama": "Kuningan",
                "kodePos": ""
              },
              {
                "nama": "Winduhaji",
                "kodePos": ""
              },
              {
                "nama": "Windusengkahan",
                "kodePos": ""
              },
              {
                "nama": "Cijoho",
                "kodePos": ""
              },
              {
                "nama": "Purwawinangun",
                "kodePos": ""
              },
              {
                "nama": "Cigintung",
                "kodePos": ""
              },
              {
                "nama": "Cirendang",
                "kodePos": ""
              },
              {
                "nama": "Ciporang",
                "kodePos": ""
              },
              {
                "nama": "Awirarangan",
                "kodePos": ""
              },
              {
                "nama": "Cibinuang",
                "kodePos": ""
              },
              {
                "nama": "Karangtawang",
                "kodePos": ""
              },
              {
                "nama": "Kedungarum",
                "kodePos": ""
              },
              {
                "nama": "Ancaran",
                "kodePos": ""
              },
              {
                "nama": "Kasturi",
                "kodePos": ""
              },
              {
                "nama": "Padarek",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciawigebang",
            "kelurahan": [
              {
                "nama": "Geresik",
                "kodePos": ""
              },
              {
                "nama": "Kadurama",
                "kodePos": ""
              },
              {
                "nama": "Ciawigebang",
                "kodePos": ""
              },
              {
                "nama": "Lebaksiuh",
                "kodePos": ""
              },
              {
                "nama": "Ciputat",
                "kodePos": ""
              },
              {
                "nama": "Pajawanlor",
                "kodePos": ""
              },
              {
                "nama": "Sidaraja",
                "kodePos": ""
              },
              {
                "nama": "Kapandayan",
                "kodePos": ""
              },
              {
                "nama": "Pangkalan",
                "kodePos": ""
              },
              {
                "nama": "Ciomas",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Cihaur",
                "kodePos": ""
              },
              {
                "nama": "Ciawilor",
                "kodePos": ""
              },
              {
                "nama": "Cigarukgak",
                "kodePos": ""
              },
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Cihirup",
                "kodePos": ""
              },
              {
                "nama": "Karamatmulya",
                "kodePos": ""
              },
              {
                "nama": "Pamijahan",
                "kodePos": ""
              },
              {
                "nama": "Karangkamulyan",
                "kodePos": ""
              },
              {
                "nama": "Padarama",
                "kodePos": ""
              },
              {
                "nama": "Cikubangmulya",
                "kodePos": ""
              },
              {
                "nama": "Dukuhdalem",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Cijagamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cidahu",
            "kelurahan": [
              {
                "nama": "Cihideunggirang",
                "kodePos": ""
              },
              {
                "nama": "Cihideunghilir",
                "kodePos": ""
              },
              {
                "nama": "Cidahu",
                "kodePos": ""
              },
              {
                "nama": "Kertawinangun",
                "kodePos": ""
              },
              {
                "nama": "Datar",
                "kodePos": ""
              },
              {
                "nama": "Legok",
                "kodePos": ""
              },
              {
                "nama": "Cikeusik",
                "kodePos": ""
              },
              {
                "nama": "Cieurih",
                "kodePos": ""
              },
              {
                "nama": "Cibulan",
                "kodePos": ""
              },
              {
                "nama": "Nanggela",
                "kodePos": ""
              },
              {
                "nama": "Jatimulya",
                "kodePos": ""
              },
              {
                "nama": "Bunder",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jalaksana",
            "kelurahan": [
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Sidamulya",
                "kodePos": ""
              },
              {
                "nama": "Jalaksana",
                "kodePos": ""
              },
              {
                "nama": "Sangkanerang",
                "kodePos": ""
              },
              {
                "nama": "Sayana",
                "kodePos": ""
              },
              {
                "nama": "Peusing",
                "kodePos": ""
              },
              {
                "nama": "Sembawa",
                "kodePos": ""
              },
              {
                "nama": "Sadamantra",
                "kodePos": ""
              },
              {
                "nama": "Maniskidul",
                "kodePos": ""
              },
              {
                "nama": "Manislor",
                "kodePos": ""
              },
              {
                "nama": "Ciniru",
                "kodePos": ""
              },
              {
                "nama": "Padamenak",
                "kodePos": ""
              },
              {
                "nama": "Babakanmulya",
                "kodePos": ""
              },
              {
                "nama": "Sindangbarang",
                "kodePos": ""
              },
              {
                "nama": "Nanggerang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilimus",
            "kelurahan": [
              {
                "nama": "Bandorasawetan",
                "kodePos": ""
              },
              {
                "nama": "Bandorasakulon",
                "kodePos": ""
              },
              {
                "nama": "Linggasana",
                "kodePos": ""
              },
              {
                "nama": "Linggajati",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Cilimus",
                "kodePos": ""
              },
              {
                "nama": "Setianegara",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Kaliaren",
                "kodePos": ""
              },
              {
                "nama": "Sampora",
                "kodePos": ""
              },
              {
                "nama": "Caracas",
                "kodePos": ""
              },
              {
                "nama": "Linggamekar",
                "kodePos": ""
              },
              {
                "nama": "Linggaindah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mandirancan",
            "kelurahan": [
              {
                "nama": "Cirea",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Seda",
                "kodePos": ""
              },
              {
                "nama": "Trijaya",
                "kodePos": ""
              },
              {
                "nama": "Randobawagirang",
                "kodePos": ""
              },
              {
                "nama": "Pakembangan",
                "kodePos": ""
              },
              {
                "nama": "Randobawailir",
                "kodePos": ""
              },
              {
                "nama": "Kertawinangun",
                "kodePos": ""
              },
              {
                "nama": "Mandirancan",
                "kodePos": ""
              },
              {
                "nama": "Nanggela",
                "kodePos": ""
              },
              {
                "nama": "Nanggerangjaya",
                "kodePos": ""
              },
              {
                "nama": "Salakadomas",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Selajambe",
            "kelurahan": [
              {
                "nama": "Selajambe",
                "kodePos": ""
              },
              {
                "nama": "Cantilan",
                "kodePos": ""
              },
              {
                "nama": "Ciberung",
                "kodePos": ""
              },
              {
                "nama": "Kutawaringin",
                "kodePos": ""
              },
              {
                "nama": "Jamberama",
                "kodePos": ""
              },
              {
                "nama": "Bagawat",
                "kodePos": ""
              },
              {
                "nama": "Padahurip",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kramatmulya",
            "kelurahan": [
              {
                "nama": "Gereba",
                "kodePos": ""
              },
              {
                "nama": "Cilaja",
                "kodePos": ""
              },
              {
                "nama": "Cikubangsari",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Cilowa",
                "kodePos": ""
              },
              {
                "nama": "Cibentang",
                "kodePos": ""
              },
              {
                "nama": "Ragawacana",
                "kodePos": ""
              },
              {
                "nama": "Pajambon",
                "kodePos": ""
              },
              {
                "nama": "Gandasoli",
                "kodePos": ""
              },
              {
                "nama": "Kalapagunung",
                "kodePos": ""
              },
              {
                "nama": "Kramatmulya",
                "kodePos": ""
              },
              {
                "nama": "Cikaso",
                "kodePos": ""
              },
              {
                "nama": "Karangmangu",
                "kodePos": ""
              },
              {
                "nama": "Widarasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Darma",
            "kelurahan": [
              {
                "nama": "Cimenga",
                "kodePos": ""
              },
              {
                "nama": "Cageur",
                "kodePos": ""
              },
              {
                "nama": "Sakertabarat",
                "kodePos": ""
              },
              {
                "nama": "Sukarasa",
                "kodePos": ""
              },
              {
                "nama": "Paninggaran",
                "kodePos": ""
              },
              {
                "nama": "Cipasung",
                "kodePos": ""
              },
              {
                "nama": "Kawahmanuk",
                "kodePos": ""
              },
              {
                "nama": "Cikupa",
                "kodePos": ""
              },
              {
                "nama": "Parung",
                "kodePos": ""
              },
              {
                "nama": "Darma",
                "kodePos": ""
              },
              {
                "nama": "Jagara",
                "kodePos": ""
              },
              {
                "nama": "Bakom",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Sagarahiang",
                "kodePos": ""
              },
              {
                "nama": "Gunungsirah",
                "kodePos": ""
              },
              {
                "nama": "Sakertatimur",
                "kodePos": ""
              },
              {
                "nama": "Tugumulya",
                "kodePos": ""
              },
              {
                "nama": "Situsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cigugur",
            "kelurahan": [
              {
                "nama": "Cigugur",
                "kodePos": ""
              },
              {
                "nama": "Cigadung",
                "kodePos": ""
              },
              {
                "nama": "Winduherang",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Cipari",
                "kodePos": ""
              },
              {
                "nama": "Cileuleuy",
                "kodePos": ""
              },
              {
                "nama": "Puncak",
                "kodePos": ""
              },
              {
                "nama": "Gunungkeling",
                "kodePos": ""
              },
              {
                "nama": "Cisantana",
                "kodePos": ""
              },
              {
                "nama": "Babakanmulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pasawahan",
            "kelurahan": [
              {
                "nama": "Padabeunghar",
                "kodePos": ""
              },
              {
                "nama": "Kaduela",
                "kodePos": ""
              },
              {
                "nama": "Pasawahan",
                "kodePos": ""
              },
              {
                "nama": "Ciwiru",
                "kodePos": ""
              },
              {
                "nama": "Cidahu",
                "kodePos": ""
              },
              {
                "nama": "Cimara",
                "kodePos": ""
              },
              {
                "nama": "Paniis",
                "kodePos": ""
              },
              {
                "nama": "Cibuntu",
                "kodePos": ""
              },
              {
                "nama": "Singkup",
                "kodePos": ""
              },
              {
                "nama": "Padamatang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Nusaherang",
            "kelurahan": [
              {
                "nama": "Haurkuning",
                "kodePos": ""
              },
              {
                "nama": "Kertayuga",
                "kodePos": ""
              },
              {
                "nama": "Windusari",
                "kodePos": ""
              },
              {
                "nama": "Nusaherang",
                "kodePos": ""
              },
              {
                "nama": "Jambar",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Kertawirama",
                "kodePos": ""
              },
              {
                "nama": "Ciasih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipicung",
            "kelurahan": [
              {
                "nama": "Muncangela",
                "kodePos": ""
              },
              {
                "nama": "Karoya",
                "kodePos": ""
              },
              {
                "nama": "Susukan",
                "kodePos": ""
              },
              {
                "nama": "Cimaranten",
                "kodePos": ""
              },
              {
                "nama": "Cipicung",
                "kodePos": ""
              },
              {
                "nama": "Pamulihan",
                "kodePos": ""
              },
              {
                "nama": "Salareuma",
                "kodePos": ""
              },
              {
                "nama": "Suganangan",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pancalang",
            "kelurahan": [
              {
                "nama": "Silebu",
                "kodePos": ""
              },
              {
                "nama": "Patalagan",
                "kodePos": ""
              },
              {
                "nama": "Kahiyangan",
                "kodePos": ""
              },
              {
                "nama": "Tajurbuntu",
                "kodePos": ""
              },
              {
                "nama": "Pancalang",
                "kodePos": ""
              },
              {
                "nama": "Sumbakeling",
                "kodePos": ""
              },
              {
                "nama": "Sarewu",
                "kodePos": ""
              },
              {
                "nama": "Sindangkempeng",
                "kodePos": ""
              },
              {
                "nama": "Rajawetan",
                "kodePos": ""
              },
              {
                "nama": "Tenjolayar",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Tarikolot",
                "kodePos": ""
              },
              {
                "nama": "Danalampah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Japara",
            "kelurahan": [
              {
                "nama": "Garatengah",
                "kodePos": ""
              },
              {
                "nama": "Rajadanu",
                "kodePos": ""
              },
              {
                "nama": "Singkup",
                "kodePos": ""
              },
              {
                "nama": "Japara",
                "kodePos": ""
              },
              {
                "nama": "Wano",
                "kodePos": ""
              },
              {
                "nama": "Citapen",
                "kodePos": ""
              },
              {
                "nama": "Cengal",
                "kodePos": ""
              },
              {
                "nama": "Cikeleng",
                "kodePos": ""
              },
              {
                "nama": "Kalimati",
                "kodePos": ""
              },
              {
                "nama": "Dukuhdalem",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimahi",
            "kelurahan": [
              {
                "nama": "Cileuya",
                "kodePos": ""
              },
              {
                "nama": "Margamukti",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Cimahi",
                "kodePos": ""
              },
              {
                "nama": "Kananga",
                "kodePos": ""
              },
              {
                "nama": "Cikeusal",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Mulyajaya",
                "kodePos": ""
              },
              {
                "nama": "Cimulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilebak",
            "kelurahan": [
              {
                "nama": "Legokherang",
                "kodePos": ""
              },
              {
                "nama": "Bungurberes",
                "kodePos": ""
              },
              {
                "nama": "Cilebak",
                "kodePos": ""
              },
              {
                "nama": "Jalatrang",
                "kodePos": ""
              },
              {
                "nama": "Patala",
                "kodePos": ""
              },
              {
                "nama": "Mandapajaya",
                "kodePos": ""
              },
              {
                "nama": "Cilimusari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Hantara",
            "kelurahan": [
              {
                "nama": "Citapen",
                "kodePos": ""
              },
              {
                "nama": "Pasiragung",
                "kodePos": ""
              },
              {
                "nama": "Tundagan",
                "kodePos": ""
              },
              {
                "nama": "Bunigeulis",
                "kodePos": ""
              },
              {
                "nama": "Hantara",
                "kodePos": ""
              },
              {
                "nama": "Pakapasangirang",
                "kodePos": ""
              },
              {
                "nama": "Cikondang",
                "kodePos": ""
              },
              {
                "nama": "Pakapasanhilir",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kalimanggis",
            "kelurahan": [
              {
                "nama": "Kalimanggiskulon",
                "kodePos": ""
              },
              {
                "nama": "Partawangunan",
                "kodePos": ""
              },
              {
                "nama": "Cipancur",
                "kodePos": ""
              },
              {
                "nama": "Kertawana",
                "kodePos": ""
              },
              {
                "nama": "Wanasaraya",
                "kodePos": ""
              },
              {
                "nama": "Kalimanggiswetan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibeureum",
            "kelurahan": [
              {
                "nama": "Cimara",
                "kodePos": ""
              },
              {
                "nama": "Sumurwiru",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Tarikolot",
                "kodePos": ""
              },
              {
                "nama": "Randusari",
                "kodePos": ""
              },
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Kawungsari",
                "kodePos": ""
              },
              {
                "nama": "Sukarapih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karangkancana",
            "kelurahan": [
              {
                "nama": "Karangkancana",
                "kodePos": ""
              },
              {
                "nama": "Kaduagung",
                "kodePos": ""
              },
              {
                "nama": "Segong",
                "kodePos": ""
              },
              {
                "nama": "Tanjungkerta",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Margacina",
                "kodePos": ""
              },
              {
                "nama": "Jabranti",
                "kodePos": ""
              },
              {
                "nama": "Simpayjaya",
                "kodePos": ""
              },
              {
                "nama": "Cihanjaro",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Maleber",
            "kelurahan": [
              {
                "nama": "Garahaji",
                "kodePos": ""
              },
              {
                "nama": "Galaherang",
                "kodePos": ""
              },
              {
                "nama": "Cipakem",
                "kodePos": ""
              },
              {
                "nama": "Maleber",
                "kodePos": ""
              },
              {
                "nama": "Parakan",
                "kodePos": ""
              },
              {
                "nama": "Kutaraja",
                "kodePos": ""
              },
              {
                "nama": "Ciporang",
                "kodePos": ""
              },
              {
                "nama": "Dukuhtengah",
                "kodePos": ""
              },
              {
                "nama": "Karangtengah",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Padamulya",
                "kodePos": ""
              },
              {
                "nama": "Cikahuripan",
                "kodePos": ""
              },
              {
                "nama": "Kutamandarakan",
                "kodePos": ""
              },
              {
                "nama": "Mandalajaya",
                "kodePos": ""
              },
              {
                "nama": "Giriwaringin",
                "kodePos": ""
              },
              {
                "nama": "Buniasih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sindangagung",
            "kelurahan": [
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Kaduagung",
                "kodePos": ""
              },
              {
                "nama": "Kertaungaran",
                "kodePos": ""
              },
              {
                "nama": "Sindangagung",
                "kodePos": ""
              },
              {
                "nama": "Balong",
                "kodePos": ""
              },
              {
                "nama": "Kertayasa",
                "kodePos": ""
              },
              {
                "nama": "Kertawangunan",
                "kodePos": ""
              },
              {
                "nama": "Babakanreuma",
                "kodePos": ""
              },
              {
                "nama": "Tirtawangunan",
                "kodePos": ""
              },
              {
                "nama": "Dukuhlor",
                "kodePos": ""
              },
              {
                "nama": "Taraju",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cigandamekar",
            "kelurahan": [
              {
                "nama": "Bunigeulis",
                "kodePos": ""
              },
              {
                "nama": "Jambugeulis",
                "kodePos": ""
              },
              {
                "nama": "Koreak",
                "kodePos": ""
              },
              {
                "nama": "Karangmuncang",
                "kodePos": ""
              },
              {
                "nama": "Sangkanurip",
                "kodePos": ""
              },
              {
                "nama": "Panawuan",
                "kodePos": ""
              },
              {
                "nama": "Timbang",
                "kodePos": ""
              },
              {
                "nama": "Babakanjati",
                "kodePos": ""
              },
              {
                "nama": "Indapatra",
                "kodePos": ""
              },
              {
                "nama": "Cibuntu",
                "kodePos": ""
              },
              {
                "nama": "Sangkanmulya",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Cirebon",
        "kecamatan": [
          {
            "nama": "Waled",
            "kelurahan": [
              {
                "nama": "Waled Desa",
                "kodePos": ""
              },
              {
                "nama": "Waled Kota",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Waled Asem",
                "kodePos": ""
              },
              {
                "nama": "Ambit",
                "kodePos": ""
              },
              {
                "nama": "Ciuyah",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Cikulak Kidul",
                "kodePos": ""
              },
              {
                "nama": "Cikulak",
                "kodePos": ""
              },
              {
                "nama": "Cibogo",
                "kodePos": ""
              },
              {
                "nama": "Cisaat",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciledug",
            "kelurahan": [
              {
                "nama": "Leuweunggajah",
                "kodePos": ""
              },
              {
                "nama": "Tenjomaya",
                "kodePos": ""
              },
              {
                "nama": "Damarguna",
                "kodePos": ""
              },
              {
                "nama": "Jatiseeng",
                "kodePos": ""
              },
              {
                "nama": "Jatiseeng Kidul",
                "kodePos": ""
              },
              {
                "nama": "Ciledug Kulon",
                "kodePos": ""
              },
              {
                "nama": "Ciledug Wetan",
                "kodePos": ""
              },
              {
                "nama": "Ciledug Lor",
                "kodePos": ""
              },
              {
                "nama": "Ciledug Tengah",
                "kodePos": ""
              },
              {
                "nama": "Bojongnegara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Losari",
            "kelurahan": [
              {
                "nama": "Astanalanggar",
                "kodePos": ""
              },
              {
                "nama": "Barisan",
                "kodePos": ""
              },
              {
                "nama": "Losari Kidul",
                "kodePos": ""
              },
              {
                "nama": "Panggangsari",
                "kodePos": ""
              },
              {
                "nama": "Losari Lor",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Kalirahayu",
                "kodePos": ""
              },
              {
                "nama": "Kalisari",
                "kodePos": ""
              },
              {
                "nama": "Ambulu",
                "kodePos": ""
              },
              {
                "nama": "Tawangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pabedilan",
            "kelurahan": [
              {
                "nama": "Pabedilan Kidul",
                "kodePos": ""
              },
              {
                "nama": "Pabedilan Wetan",
                "kodePos": ""
              },
              {
                "nama": "Pabedilan Kulon",
                "kodePos": ""
              },
              {
                "nama": "Pabedilan Kaler",
                "kodePos": ""
              },
              {
                "nama": "Silihasih",
                "kodePos": ""
              },
              {
                "nama": "Tersana",
                "kodePos": ""
              },
              {
                "nama": "Pasuruan",
                "kodePos": ""
              },
              {
                "nama": "Dukuhwidara",
                "kodePos": ""
              },
              {
                "nama": "Kalibuntu",
                "kodePos": ""
              },
              {
                "nama": "Kalimukti",
                "kodePos": ""
              },
              {
                "nama": "Sidaresmi",
                "kodePos": ""
              },
              {
                "nama": "Babakan Losari",
                "kodePos": ""
              },
              {
                "nama": "Babakan Losari Lor",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Babakan",
            "kelurahan": [
              {
                "nama": "Cangkuang",
                "kodePos": ""
              },
              {
                "nama": "Serang Wetan",
                "kodePos": ""
              },
              {
                "nama": "Serang Kulon",
                "kodePos": ""
              },
              {
                "nama": "Gembongan Mekar",
                "kodePos": ""
              },
              {
                "nama": "Gembongan",
                "kodePos": ""
              },
              {
                "nama": "Babakan Gebang",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Bojonggebang",
                "kodePos": ""
              },
              {
                "nama": "Sumber Kidul",
                "kodePos": ""
              },
              {
                "nama": "Sumber Lor",
                "kodePos": ""
              },
              {
                "nama": "Kudumulya",
                "kodePos": ""
              },
              {
                "nama": "Kudukeras",
                "kodePos": ""
              },
              {
                "nama": "Pakusamben",
                "kodePos": ""
              },
              {
                "nama": "Karangwangun",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karangsembung",
            "kelurahan": [
              {
                "nama": "Tambelang",
                "kodePos": ""
              },
              {
                "nama": "Karangsuwung",
                "kodePos": ""
              },
              {
                "nama": "Karangtengah",
                "kodePos": ""
              },
              {
                "nama": "Kalimeang",
                "kodePos": ""
              },
              {
                "nama": "Karangmalang",
                "kodePos": ""
              },
              {
                "nama": "Karangmekar",
                "kodePos": ""
              },
              {
                "nama": "Kubangkarang",
                "kodePos": ""
              },
              {
                "nama": "Karangsembung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lemahabang",
            "kelurahan": [
              {
                "nama": "Leuwidingding",
                "kodePos": ""
              },
              {
                "nama": "Asem",
                "kodePos": ""
              },
              {
                "nama": "Cipeujeuh Kulon",
                "kodePos": ""
              },
              {
                "nama": "Cipeujeuh Wetan",
                "kodePos": ""
              },
              {
                "nama": "Sindanglaut",
                "kodePos": ""
              },
              {
                "nama": "Lemahabang Kulon",
                "kodePos": ""
              },
              {
                "nama": "Lemahabang",
                "kodePos": ""
              },
              {
                "nama": "Sigong",
                "kodePos": ""
              },
              {
                "nama": "Sarajaya",
                "kodePos": ""
              },
              {
                "nama": "Picungpugur",
                "kodePos": ""
              },
              {
                "nama": "Tuk Karangsuwung",
                "kodePos": ""
              },
              {
                "nama": "Belawa",
                "kodePos": ""
              },
              {
                "nama": "Wangkelang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Susukan Lebak",
            "kelurahan": [
              {
                "nama": "Karangamangu",
                "kodePos": ""
              },
              {
                "nama": "Susukan Lebak",
                "kodePos": ""
              },
              {
                "nama": "Susukan Agung",
                "kodePos": ""
              },
              {
                "nama": "Susukan Tonggoh",
                "kodePos": ""
              },
              {
                "nama": "Wilulang",
                "kodePos": ""
              },
              {
                "nama": "Sampih",
                "kodePos": ""
              },
              {
                "nama": "Pasawahan",
                "kodePos": ""
              },
              {
                "nama": "Ciawiasih",
                "kodePos": ""
              },
              {
                "nama": "Ciawijapura",
                "kodePos": ""
              },
              {
                "nama": "Curug",
                "kodePos": ""
              },
              {
                "nama": "Curug Wetan",
                "kodePos": ""
              },
              {
                "nama": "Kaligawe Wetan",
                "kodePos": ""
              },
              {
                "nama": "Kaligawe",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sedong",
            "kelurahan": [
              {
                "nama": "Karangwuni",
                "kodePos": ""
              },
              {
                "nama": "Sedong Kidul",
                "kodePos": ""
              },
              {
                "nama": "Sedong Lor",
                "kodePos": ""
              },
              {
                "nama": "Windujaya",
                "kodePos": ""
              },
              {
                "nama": "Winduhaji",
                "kodePos": ""
              },
              {
                "nama": "Kertawangun",
                "kodePos": ""
              },
              {
                "nama": "Panambangan",
                "kodePos": ""
              },
              {
                "nama": "Putat",
                "kodePos": ""
              },
              {
                "nama": "Panongan",
                "kodePos": ""
              },
              {
                "nama": "Panongan Lor",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Astanajapura",
            "kelurahan": [
              {
                "nama": "Munjul",
                "kodePos": ""
              },
              {
                "nama": "Sidamulya",
                "kodePos": ""
              },
              {
                "nama": "Mertapada Kulon",
                "kodePos": ""
              },
              {
                "nama": "Mertapada Wetan",
                "kodePos": ""
              },
              {
                "nama": "Buntet",
                "kodePos": ""
              },
              {
                "nama": "Kanci Kulon",
                "kodePos": ""
              },
              {
                "nama": "Kanci",
                "kodePos": ""
              },
              {
                "nama": "Astanajapura",
                "kodePos": ""
              },
              {
                "nama": "Kendal",
                "kodePos": ""
              },
              {
                "nama": "Japura Kidul",
                "kodePos": ""
              },
              {
                "nama": "Japurabakti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pangenan",
            "kelurahan": [
              {
                "nama": "Getrakmoyan",
                "kodePos": ""
              },
              {
                "nama": "Ender",
                "kodePos": ""
              },
              {
                "nama": "Pangenan",
                "kodePos": ""
              },
              {
                "nama": "Bendungan",
                "kodePos": ""
              },
              {
                "nama": "Rawaurip",
                "kodePos": ""
              },
              {
                "nama": "Beringin",
                "kodePos": ""
              },
              {
                "nama": "Japura Lor",
                "kodePos": ""
              },
              {
                "nama": "Pengarengan",
                "kodePos": ""
              },
              {
                "nama": "Astanamukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mundu",
            "kelurahan": [
              {
                "nama": "Setupatok",
                "kodePos": ""
              },
              {
                "nama": "Penpen",
                "kodePos": ""
              },
              {
                "nama": "Mundu Mesigit",
                "kodePos": ""
              },
              {
                "nama": "Luwung",
                "kodePos": ""
              },
              {
                "nama": "Waruduwur",
                "kodePos": ""
              },
              {
                "nama": "Citemu",
                "kodePos": ""
              },
              {
                "nama": "Bandengan",
                "kodePos": ""
              },
              {
                "nama": "Mundu Pesisir",
                "kodePos": ""
              },
              {
                "nama": "Suci",
                "kodePos": ""
              },
              {
                "nama": "Banjarwangunan",
                "kodePos": ""
              },
              {
                "nama": "Pamengkang",
                "kodePos": ""
              },
              {
                "nama": "Sinarancang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Beber",
            "kelurahan": [
              {
                "nama": "Wanayasa",
                "kodePos": ""
              },
              {
                "nama": "Sindangkasih",
                "kodePos": ""
              },
              {
                "nama": "Sindanghayu",
                "kodePos": ""
              },
              {
                "nama": "Ciawigajah",
                "kodePos": ""
              },
              {
                "nama": "Cikancas",
                "kodePos": ""
              },
              {
                "nama": "Halimpu",
                "kodePos": ""
              },
              {
                "nama": "Cipinang",
                "kodePos": ""
              },
              {
                "nama": "Beber",
                "kodePos": ""
              },
              {
                "nama": "Patapan",
                "kodePos": ""
              },
              {
                "nama": "Kondangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Talun",
            "kelurahan": [
              {
                "nama": "Sampiran",
                "kodePos": ""
              },
              {
                "nama": "Ciperna",
                "kodePos": ""
              },
              {
                "nama": "Kecomberan",
                "kodePos": ""
              },
              {
                "nama": "Cirebon Girang",
                "kodePos": ""
              },
              {
                "nama": "Kerandon",
                "kodePos": ""
              },
              {
                "nama": "Wanasaba Kidul",
                "kodePos": ""
              },
              {
                "nama": "Wanasaba Lor",
                "kodePos": ""
              },
              {
                "nama": "Cempaka",
                "kodePos": ""
              },
              {
                "nama": "Kepongpongan",
                "kodePos": ""
              },
              {
                "nama": "Sarwadadi",
                "kodePos": ""
              },
              {
                "nama": "Kubang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sumber",
            "kelurahan": [
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Sumber",
                "kodePos": ""
              },
              {
                "nama": "Perbutulan",
                "kodePos": ""
              },
              {
                "nama": "Kaliwadas",
                "kodePos": ""
              },
              {
                "nama": "Pasalakan",
                "kodePos": ""
              },
              {
                "nama": "Watubelah",
                "kodePos": ""
              },
              {
                "nama": "Pejambon",
                "kodePos": ""
              },
              {
                "nama": "Gegunung",
                "kodePos": ""
              },
              {
                "nama": "Kemantren",
                "kodePos": ""
              },
              {
                "nama": "Sendang",
                "kodePos": ""
              },
              {
                "nama": "Tukmudal",
                "kodePos": ""
              },
              {
                "nama": "Kenanga",
                "kodePos": ""
              },
              {
                "nama": "Matangaji",
                "kodePos": ""
              },
              {
                "nama": "Sidawangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Dukupuntang",
            "kelurahan": [
              {
                "nama": "Bobos",
                "kodePos": ""
              },
              {
                "nama": "Cikalahang",
                "kodePos": ""
              },
              {
                "nama": "Mandala",
                "kodePos": ""
              },
              {
                "nama": "Dukupuntang",
                "kodePos": ""
              },
              {
                "nama": "Balad",
                "kodePos": ""
              },
              {
                "nama": "Cangkoak",
                "kodePos": ""
              },
              {
                "nama": "Cisaat",
                "kodePos": ""
              },
              {
                "nama": "Sindangmekar",
                "kodePos": ""
              },
              {
                "nama": "Sindangjawa",
                "kodePos": ""
              },
              {
                "nama": "Kepunduan",
                "kodePos": ""
              },
              {
                "nama": "Girinata",
                "kodePos": ""
              },
              {
                "nama": "Cipanas",
                "kodePos": ""
              },
              {
                "nama": "Kedongdong Kidul",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Palimanan",
            "kelurahan": [
              {
                "nama": "Cilukrak",
                "kodePos": ""
              },
              {
                "nama": "Kepuh",
                "kodePos": ""
              },
              {
                "nama": "Balerante",
                "kodePos": ""
              },
              {
                "nama": "Panongan",
                "kodePos": ""
              },
              {
                "nama": "Beberan",
                "kodePos": ""
              },
              {
                "nama": "Semplo",
                "kodePos": ""
              },
              {
                "nama": "Palimanan Timur",
                "kodePos": ""
              },
              {
                "nama": "Pegagan",
                "kodePos": ""
              },
              {
                "nama": "Lungbenda",
                "kodePos": ""
              },
              {
                "nama": "Ciawi",
                "kodePos": ""
              },
              {
                "nama": "Tegalkarang",
                "kodePos": ""
              },
              {
                "nama": "Cengkuang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Plumbon",
            "kelurahan": [
              {
                "nama": "Cempaka",
                "kodePos": ""
              },
              {
                "nama": "Pamijahan",
                "kodePos": ""
              },
              {
                "nama": "Lurah",
                "kodePos": ""
              },
              {
                "nama": "Marikangen",
                "kodePos": ""
              },
              {
                "nama": "Bode Lor",
                "kodePos": ""
              },
              {
                "nama": "Bodesari",
                "kodePos": ""
              },
              {
                "nama": "Gombang",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              },
              {
                "nama": "Karangasem",
                "kodePos": ""
              },
              {
                "nama": "Plumbon",
                "kodePos": ""
              },
              {
                "nama": "Purbawinangun",
                "kodePos": ""
              },
              {
                "nama": "Kebarepan",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              },
              {
                "nama": "Kedungsana",
                "kodePos": ""
              },
              {
                "nama": "Danamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Weru",
            "kelurahan": [
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Megu Gede",
                "kodePos": ""
              },
              {
                "nama": "Megu Cilik",
                "kodePos": ""
              },
              {
                "nama": "Setu Wetan",
                "kodePos": ""
              },
              {
                "nama": "Setu Kulon",
                "kodePos": ""
              },
              {
                "nama": "Weru Kidul",
                "kodePos": ""
              },
              {
                "nama": "Weru Lor",
                "kodePos": ""
              },
              {
                "nama": "Tegalwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kedawung",
            "kelurahan": [
              {
                "nama": "Kedungdawa",
                "kodePos": ""
              },
              {
                "nama": "Kalikoa",
                "kodePos": ""
              },
              {
                "nama": "Tuk",
                "kodePos": ""
              },
              {
                "nama": "Kedungjaya",
                "kodePos": ""
              },
              {
                "nama": "Kedawung",
                "kodePos": ""
              },
              {
                "nama": "Kertawinangun",
                "kodePos": ""
              },
              {
                "nama": "Sutawinangun",
                "kodePos": ""
              },
              {
                "nama": "Pilangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gunung Jati",
            "kelurahan": [
              {
                "nama": "Adidharma",
                "kodePos": ""
              },
              {
                "nama": "Pasindangan",
                "kodePos": ""
              },
              {
                "nama": "Jadimulya",
                "kodePos": ""
              },
              {
                "nama": "Klayan",
                "kodePos": ""
              },
              {
                "nama": "Jatimerta",
                "kodePos": ""
              },
              {
                "nama": "Astana",
                "kodePos": ""
              },
              {
                "nama": "Kalisapu",
                "kodePos": ""
              },
              {
                "nama": "Wanakaya",
                "kodePos": ""
              },
              {
                "nama": "Grogol",
                "kodePos": ""
              },
              {
                "nama": "Babadan",
                "kodePos": ""
              },
              {
                "nama": "Buyut",
                "kodePos": ""
              },
              {
                "nama": "Mayung",
                "kodePos": ""
              },
              {
                "nama": "Mertasinga",
                "kodePos": ""
              },
              {
                "nama": "Sambeng",
                "kodePos": ""
              },
              {
                "nama": "Sirnabaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kepetakan",
            "kelurahan": [
              {
                "nama": "Kertasura",
                "kodePos": ""
              },
              {
                "nama": "Pegagan Kidul",
                "kodePos": ""
              },
              {
                "nama": "Pegagan Lor",
                "kodePos": ""
              },
              {
                "nama": "Dukuh",
                "kodePos": ""
              },
              {
                "nama": "Karangkendal",
                "kodePos": ""
              },
              {
                "nama": "Grogol",
                "kodePos": ""
              },
              {
                "nama": "Kapetakan",
                "kodePos": ""
              },
              {
                "nama": "Bungko",
                "kodePos": ""
              },
              {
                "nama": "Bungko Lor",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Klangenan",
            "kelurahan": [
              {
                "nama": "Serang",
                "kodePos": ""
              },
              {
                "nama": "Klangenan",
                "kodePos": ""
              },
              {
                "nama": "Danawinangun",
                "kodePos": ""
              },
              {
                "nama": "Pekantingan",
                "kodePos": ""
              },
              {
                "nama": "Jemaras Kidul",
                "kodePos": ""
              },
              {
                "nama": "Jemaras Lor",
                "kodePos": ""
              },
              {
                "nama": "Slangit",
                "kodePos": ""
              },
              {
                "nama": "Kreyo",
                "kodePos": ""
              },
              {
                "nama": "Bangodua",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Arjawinangun",
            "kelurahan": [
              {
                "nama": "Sende",
                "kodePos": ""
              },
              {
                "nama": "Jungjang Wetan",
                "kodePos": ""
              },
              {
                "nama": "Jungjang",
                "kodePos": ""
              },
              {
                "nama": "Arjawinangun",
                "kodePos": ""
              },
              {
                "nama": "Tegalgubug",
                "kodePos": ""
              },
              {
                "nama": "Tegalgubug Lor",
                "kodePos": ""
              },
              {
                "nama": "Rawagatel",
                "kodePos": ""
              },
              {
                "nama": "Karangsambung",
                "kodePos": ""
              },
              {
                "nama": "Bulak",
                "kodePos": ""
              },
              {
                "nama": "Geyongan",
                "kodePos": ""
              },
              {
                "nama": "Kebonturi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Panguragan",
            "kelurahan": [
              {
                "nama": "Kalianyar",
                "kodePos": ""
              },
              {
                "nama": "Pangurangan Kulon",
                "kodePos": ""
              },
              {
                "nama": "Pangurangan Wetan",
                "kodePos": ""
              },
              {
                "nama": "Pangurangan Lor",
                "kodePos": ""
              },
              {
                "nama": "Pangurangan",
                "kodePos": ""
              },
              {
                "nama": "Gujeg",
                "kodePos": ""
              },
              {
                "nama": "Lemahtamba",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Kroya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciwaringin",
            "kelurahan": [
              {
                "nama": "Budur",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Ciwaringin",
                "kodePos": ""
              },
              {
                "nama": "Gintungranjeng",
                "kodePos": ""
              },
              {
                "nama": "Gintung Kidul",
                "kodePos": ""
              },
              {
                "nama": "Gintung Tengah",
                "kodePos": ""
              },
              {
                "nama": "Bringin",
                "kodePos": ""
              },
              {
                "nama": "Galagamba",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Susukan",
            "kelurahan": [
              {
                "nama": "Tangkil",
                "kodePos": ""
              },
              {
                "nama": "Wiyong",
                "kodePos": ""
              },
              {
                "nama": "Kedongdong",
                "kodePos": ""
              },
              {
                "nama": "Gintung Lor",
                "kodePos": ""
              },
              {
                "nama": "Bojong Kulon",
                "kodePos": ""
              },
              {
                "nama": "Kejiwan",
                "kodePos": ""
              },
              {
                "nama": "Susukan",
                "kodePos": ""
              },
              {
                "nama": "Luwung Kencana",
                "kodePos": ""
              },
              {
                "nama": "Bunder",
                "kodePos": ""
              },
              {
                "nama": "Jatipura",
                "kodePos": ""
              },
              {
                "nama": "Ujunggebang",
                "kodePos": ""
              },
              {
                "nama": "Jatianom",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gegesik",
            "kelurahan": [
              {
                "nama": "Kedungdalem",
                "kodePos": ""
              },
              {
                "nama": "Panunggul",
                "kodePos": ""
              },
              {
                "nama": "Gegesik Wetan",
                "kodePos": ""
              },
              {
                "nama": "Gegesik Kidul",
                "kodePos": ""
              },
              {
                "nama": "Gegesik Lor",
                "kodePos": ""
              },
              {
                "nama": "Gegesik Kulon",
                "kodePos": ""
              },
              {
                "nama": "Slendra",
                "kodePos": ""
              },
              {
                "nama": "Jagapura Kidul",
                "kodePos": ""
              },
              {
                "nama": "Jagapura Wetan",
                "kodePos": ""
              },
              {
                "nama": "Jagapura Kulon",
                "kodePos": ""
              },
              {
                "nama": "Jagapura Lor",
                "kodePos": ""
              },
              {
                "nama": "Sibubut",
                "kodePos": ""
              },
              {
                "nama": "Bayalangu Lor",
                "kodePos": ""
              },
              {
                "nama": "Bayalangu Kidul",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kaliwedi",
            "kelurahan": [
              {
                "nama": "Kalideres",
                "kodePos": ""
              },
              {
                "nama": "Prajawinangun Kulon",
                "kodePos": ""
              },
              {
                "nama": "Prajawinangun Wetan",
                "kodePos": ""
              },
              {
                "nama": "Ujungsemi",
                "kodePos": ""
              },
              {
                "nama": "Wargabinangun",
                "kodePos": ""
              },
              {
                "nama": "Kaliwedi Lor",
                "kodePos": ""
              },
              {
                "nama": "Kaliwedi Kidul",
                "kodePos": ""
              },
              {
                "nama": "Guwa Kidul",
                "kodePos": ""
              },
              {
                "nama": "Guwa Lor",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gebang",
            "kelurahan": [
              {
                "nama": "Dompyong Kulon",
                "kodePos": ""
              },
              {
                "nama": "Dompyong Wetan",
                "kodePos": ""
              },
              {
                "nama": "Kalimekar",
                "kodePos": ""
              },
              {
                "nama": "Kalimaro",
                "kodePos": ""
              },
              {
                "nama": "Gagasari",
                "kodePos": ""
              },
              {
                "nama": "Kalipasung",
                "kodePos": ""
              },
              {
                "nama": "Gebang Kulon",
                "kodePos": ""
              },
              {
                "nama": "Gebang",
                "kodePos": ""
              },
              {
                "nama": "Gebang Ilir",
                "kodePos": ""
              },
              {
                "nama": "Gebang Udik",
                "kodePos": ""
              },
              {
                "nama": "Gebang Mekar",
                "kodePos": ""
              },
              {
                "nama": "Playangan",
                "kodePos": ""
              },
              {
                "nama": "Melakasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Depok",
            "kelurahan": [
              {
                "nama": "Cikeduk",
                "kodePos": ""
              },
              {
                "nama": "Warujaya",
                "kodePos": ""
              },
              {
                "nama": "Warukawung",
                "kodePos": ""
              },
              {
                "nama": "Warugede",
                "kodePos": ""
              },
              {
                "nama": "Waruroyom",
                "kodePos": ""
              },
              {
                "nama": "Depok",
                "kodePos": ""
              },
              {
                "nama": "Kasugengan Kidul",
                "kodePos": ""
              },
              {
                "nama": "Kasugengan Lor",
                "kodePos": ""
              },
              {
                "nama": "Keduanan",
                "kodePos": ""
              },
              {
                "nama": "Kejuden",
                "kodePos": ""
              },
              {
                "nama": "Getasan",
                "kodePos": ""
              },
              {
                "nama": "Karangwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pasaleman",
            "kelurahan": [
              {
                "nama": "Tonjong",
                "kodePos": ""
              },
              {
                "nama": "Tanjunganom",
                "kodePos": ""
              },
              {
                "nama": "Cilengkrang Girang",
                "kodePos": ""
              },
              {
                "nama": "Cilengkrang",
                "kodePos": ""
              },
              {
                "nama": "Pasaleman",
                "kodePos": ""
              },
              {
                "nama": "Cigobangwangi",
                "kodePos": ""
              },
              {
                "nama": "Cigobang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pabuaran",
            "kelurahan": [
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran Kidul",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran Wetan",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran Lor",
                "kodePos": ""
              },
              {
                "nama": "Jatirenggang",
                "kodePos": ""
              },
              {
                "nama": "Hulubanteng",
                "kodePos": ""
              },
              {
                "nama": "Hulubanteng Lor",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karangwareng",
            "kelurahan": [
              {
                "nama": "Seuseupan",
                "kodePos": ""
              },
              {
                "nama": "Blender",
                "kodePos": ""
              },
              {
                "nama": "Sumurkondang",
                "kodePos": ""
              },
              {
                "nama": "Kubangdeleg",
                "kodePos": ""
              },
              {
                "nama": "Jatipiring",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Karangwangi",
                "kodePos": ""
              },
              {
                "nama": "Karangwareng",
                "kodePos": ""
              },
              {
                "nama": "Karangasem",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tengah Tani",
            "kelurahan": [
              {
                "nama": "Palir",
                "kodePos": ""
              },
              {
                "nama": "Astapada",
                "kodePos": ""
              },
              {
                "nama": "Gesik",
                "kodePos": ""
              },
              {
                "nama": "Kemlakagede",
                "kodePos": ""
              },
              {
                "nama": "Dawuan",
                "kodePos": ""
              },
              {
                "nama": "Battembat",
                "kodePos": ""
              },
              {
                "nama": "Kalibaru",
                "kodePos": ""
              },
              {
                "nama": "Kalitengah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Plered",
            "kelurahan": [
              {
                "nama": "Tegalsari",
                "kodePos": ""
              },
              {
                "nama": "Kaliwulu",
                "kodePos": ""
              },
              {
                "nama": "Panembahan",
                "kodePos": ""
              },
              {
                "nama": "Trusmi Wetan",
                "kodePos": ""
              },
              {
                "nama": "Trusmi Kulon",
                "kodePos": ""
              },
              {
                "nama": "Wotgali",
                "kodePos": ""
              },
              {
                "nama": "Gamel",
                "kodePos": ""
              },
              {
                "nama": "Sarabau",
                "kodePos": ""
              },
              {
                "nama": "Cangkring",
                "kodePos": ""
              },
              {
                "nama": "Pangkalan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gempol",
            "kelurahan": [
              {
                "nama": "Cikeusal",
                "kodePos": ""
              },
              {
                "nama": "Palimanan Barat",
                "kodePos": ""
              },
              {
                "nama": "Kedungbunder",
                "kodePos": ""
              },
              {
                "nama": "Cupang",
                "kodePos": ""
              },
              {
                "nama": "Gempol",
                "kodePos": ""
              },
              {
                "nama": "Walahar",
                "kodePos": ""
              },
              {
                "nama": "Kempek",
                "kodePos": ""
              },
              {
                "nama": "Winong",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Greged",
            "kelurahan": [
              {
                "nama": "Gumulung Lebak",
                "kodePos": ""
              },
              {
                "nama": "Lebak Mekar",
                "kodePos": ""
              },
              {
                "nama": "Gumulung Tonggoh",
                "kodePos": ""
              },
              {
                "nama": "Kamarang",
                "kodePos": ""
              },
              {
                "nama": "Greged",
                "kodePos": ""
              },
              {
                "nama": "Kamarang Lebak",
                "kodePos": ""
              },
              {
                "nama": "Durajaya",
                "kodePos": ""
              },
              {
                "nama": "Jatipancur",
                "kodePos": ""
              },
              {
                "nama": "Sindang Kempeng",
                "kodePos": ""
              },
              {
                "nama": "Nanggela",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Suranenggala",
            "kelurahan": [
              {
                "nama": "Muara",
                "kodePos": ""
              },
              {
                "nama": "Purwawinangun",
                "kodePos": ""
              },
              {
                "nama": "Keraton",
                "kodePos": ""
              },
              {
                "nama": "Surakarta",
                "kodePos": ""
              },
              {
                "nama": "Karangreja",
                "kodePos": ""
              },
              {
                "nama": "Suranenggala Kidul",
                "kodePos": ""
              },
              {
                "nama": "Suranenggala Kulon",
                "kodePos": ""
              },
              {
                "nama": "Suranenggala Lor",
                "kodePos": ""
              },
              {
                "nama": "Suranenggala",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jamblang",
            "kelurahan": [
              {
                "nama": "Jamblang",
                "kodePos": ""
              },
              {
                "nama": "Sitiwinangun",
                "kodePos": ""
              },
              {
                "nama": "Wangunharja",
                "kodePos": ""
              },
              {
                "nama": "Bojong Wetan",
                "kodePos": ""
              },
              {
                "nama": "Bojong Lor",
                "kodePos": ""
              },
              {
                "nama": "Orimalang",
                "kodePos": ""
              },
              {
                "nama": "Bakung Kidul",
                "kodePos": ""
              },
              {
                "nama": "Bakung Lor",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Majalengka",
        "kecamatan": [
          {
            "nama": "Lemahsugih",
            "kelurahan": [
              {
                "nama": "Cipasung",
                "kodePos": ""
              },
              {
                "nama": "Bangbayang",
                "kodePos": ""
              },
              {
                "nama": "Borogojol",
                "kodePos": ""
              },
              {
                "nama": "Cibulan",
                "kodePos": ""
              },
              {
                "nama": "Lemahputih",
                "kodePos": ""
              },
              {
                "nama": "Sadawangi",
                "kodePos": ""
              },
              {
                "nama": "Kepuh",
                "kodePos": ""
              },
              {
                "nama": "Padarek",
                "kodePos": ""
              },
              {
                "nama": "Kalapadua",
                "kodePos": ""
              },
              {
                "nama": "Cigaleuh",
                "kodePos": ""
              },
              {
                "nama": "Margajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Sinargalih",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cisalak",
                "kodePos": ""
              },
              {
                "nama": "Dayeuhwangi",
                "kodePos": ""
              },
              {
                "nama": "Lemahsugih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bantarujeg",
            "kelurahan": [
              {
                "nama": "Cipeundeuy",
                "kodePos": ""
              },
              {
                "nama": "Cimangguhilir",
                "kodePos": ""
              },
              {
                "nama": "Salawangi",
                "kodePos": ""
              },
              {
                "nama": "Bantarujeg",
                "kodePos": ""
              },
              {
                "nama": "Gununglarang",
                "kodePos": ""
              },
              {
                "nama": "Cikidang",
                "kodePos": ""
              },
              {
                "nama": "Cinambo",
                "kodePos": ""
              },
              {
                "nama": "Haurgeulis",
                "kodePos": ""
              },
              {
                "nama": "Sukamenak",
                "kodePos": ""
              },
              {
                "nama": "Wadowetan",
                "kodePos": ""
              },
              {
                "nama": "Babakansari",
                "kodePos": ""
              },
              {
                "nama": "Silihwangi",
                "kodePos": ""
              },
              {
                "nama": "Sindanghurip",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikijing",
            "kelurahan": [
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Cisoka",
                "kodePos": ""
              },
              {
                "nama": "Sindangpanji",
                "kodePos": ""
              },
              {
                "nama": "Cikijing",
                "kodePos": ""
              },
              {
                "nama": "Sindang",
                "kodePos": ""
              },
              {
                "nama": "Banjaransari",
                "kodePos": ""
              },
              {
                "nama": "Kasturi",
                "kodePos": ""
              },
              {
                "nama": "Cidulang",
                "kodePos": ""
              },
              {
                "nama": "Jagasari",
                "kodePos": ""
              },
              {
                "nama": "Bagjasari",
                "kodePos": ""
              },
              {
                "nama": "Sunalari",
                "kodePos": ""
              },
              {
                "nama": "Cipulus",
                "kodePos": ""
              },
              {
                "nama": "Kancana",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Cilangcang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Talaga",
            "kelurahan": [
              {
                "nama": "Lampuyang",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Cikeusal",
                "kodePos": ""
              },
              {
                "nama": "Jatipamor",
                "kodePos": ""
              },
              {
                "nama": "Argasari",
                "kodePos": ""
              },
              {
                "nama": "Cicanir",
                "kodePos": ""
              },
              {
                "nama": "Campaga",
                "kodePos": ""
              },
              {
                "nama": "Sukaperna",
                "kodePos": ""
              },
              {
                "nama": "Talagakulon",
                "kodePos": ""
              },
              {
                "nama": "Talagawetan",
                "kodePos": ""
              },
              {
                "nama": "Ganeas",
                "kodePos": ""
              },
              {
                "nama": "Salado",
                "kodePos": ""
              },
              {
                "nama": "Gunungmanik",
                "kodePos": ""
              },
              {
                "nama": "Kertarahayu",
                "kodePos": ""
              },
              {
                "nama": "Mekarraharja",
                "kodePos": ""
              },
              {
                "nama": "Margamukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarhurip",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Argapura",
            "kelurahan": [
              {
                "nama": "Sagara",
                "kodePos": ""
              },
              {
                "nama": "Cibunut",
                "kodePos": ""
              },
              {
                "nama": "Tejamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukasari Kaler",
                "kodePos": ""
              },
              {
                "nama": "Argamukti",
                "kodePos": ""
              },
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Sadasari",
                "kodePos": ""
              },
              {
                "nama": "Haurseah",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Cikaracak",
                "kodePos": ""
              },
              {
                "nama": "Heubeulisuk",
                "kodePos": ""
              },
              {
                "nama": "Sukasari Kidul",
                "kodePos": ""
              },
              {
                "nama": "Gunungwangi",
                "kodePos": ""
              },
              {
                "nama": "Argalingga",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Maja",
            "kelurahan": [
              {
                "nama": "Cihaur",
                "kodePos": ""
              },
              {
                "nama": "Wanahayu",
                "kodePos": ""
              },
              {
                "nama": "Cengal",
                "kodePos": ""
              },
              {
                "nama": "Anggrawati",
                "kodePos": ""
              },
              {
                "nama": "Cipicung",
                "kodePos": ""
              },
              {
                "nama": "Malongpong",
                "kodePos": ""
              },
              {
                "nama": "Tegalsari",
                "kodePos": ""
              },
              {
                "nama": "Maja Utara",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              },
              {
                "nama": "Cieurih",
                "kodePos": ""
              },
              {
                "nama": "Kertabasuki",
                "kodePos": ""
              },
              {
                "nama": "Sindangkerta",
                "kodePos": ""
              },
              {
                "nama": "Banjaran",
                "kodePos": ""
              },
              {
                "nama": "Paniis",
                "kodePos": ""
              },
              {
                "nama": "Cicalung",
                "kodePos": ""
              },
              {
                "nama": "Pageraji",
                "kodePos": ""
              },
              {
                "nama": "Maja Selatan",
                "kodePos": ""
              },
              {
                "nama": "Nunuk Baru",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Majalengka",
            "kelurahan": [
              {
                "nama": "Munjul",
                "kodePos": ""
              },
              {
                "nama": "Babakan Jawa",
                "kodePos": ""
              },
              {
                "nama": "Cicurug",
                "kodePos": ""
              },
              {
                "nama": "Sindangkasih",
                "kodePos": ""
              },
              {
                "nama": "Majalengka Wetan",
                "kodePos": ""
              },
              {
                "nama": "Majalengka Kulon",
                "kodePos": ""
              },
              {
                "nama": "Tarikolot",
                "kodePos": ""
              },
              {
                "nama": "Cikasarung",
                "kodePos": ""
              },
              {
                "nama": "Tonjong",
                "kodePos": ""
              },
              {
                "nama": "Cijati",
                "kodePos": ""
              },
              {
                "nama": "Kulur",
                "kodePos": ""
              },
              {
                "nama": "Kawunggirang",
                "kodePos": ""
              },
              {
                "nama": "Sidamukti",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukahaji",
            "kelurahan": [
              {
                "nama": "Ciomas",
                "kodePos": ""
              },
              {
                "nama": "Padahanten",
                "kodePos": ""
              },
              {
                "nama": "Sukahaji",
                "kodePos": ""
              },
              {
                "nama": "Salagedang",
                "kodePos": ""
              },
              {
                "nama": "Cikeusik",
                "kodePos": ""
              },
              {
                "nama": "Jayi",
                "kodePos": ""
              },
              {
                "nama": "Nanggewer",
                "kodePos": ""
              },
              {
                "nama": "Palabuan",
                "kodePos": ""
              },
              {
                "nama": "Cikoneng",
                "kodePos": ""
              },
              {
                "nama": "Babakanmanjeti",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Cikalong",
                "kodePos": ""
              },
              {
                "nama": "Candrajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rajagaluh",
            "kelurahan": [
              {
                "nama": "Pajajar",
                "kodePos": ""
              },
              {
                "nama": "Teja",
                "kodePos": ""
              },
              {
                "nama": "Payung",
                "kodePos": ""
              },
              {
                "nama": "Babakankareo",
                "kodePos": ""
              },
              {
                "nama": "Sindangpano",
                "kodePos": ""
              },
              {
                "nama": "Sadomas",
                "kodePos": ""
              },
              {
                "nama": "Kumbung",
                "kodePos": ""
              },
              {
                "nama": "Rajagaluh Kidul",
                "kodePos": ""
              },
              {
                "nama": "Singawada",
                "kodePos": ""
              },
              {
                "nama": "Rajagaluh Lor",
                "kodePos": ""
              },
              {
                "nama": "Cipinang",
                "kodePos": ""
              },
              {
                "nama": "Cisetu",
                "kodePos": ""
              },
              {
                "nama": "Rajagaluh",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Leuwimunding",
            "kelurahan": [
              {
                "nama": "Parakan",
                "kodePos": ""
              },
              {
                "nama": "Patuanan",
                "kodePos": ""
              },
              {
                "nama": "Nanggerang",
                "kodePos": ""
              },
              {
                "nama": "Lame",
                "kodePos": ""
              },
              {
                "nama": "Mindi",
                "kodePos": ""
              },
              {
                "nama": "Rajawangi",
                "kodePos": ""
              },
              {
                "nama": "Leuwikujang",
                "kodePos": ""
              },
              {
                "nama": "Mirat",
                "kodePos": ""
              },
              {
                "nama": "Leuwimunding",
                "kodePos": ""
              },
              {
                "nama": "Ciparay",
                "kodePos": ""
              },
              {
                "nama": "Heuleut",
                "kodePos": ""
              },
              {
                "nama": "Karangasem",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Parungjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatiwangi",
            "kelurahan": [
              {
                "nama": "Burujul Kulon",
                "kodePos": ""
              },
              {
                "nama": "Burujul Wetan",
                "kodePos": ""
              },
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Andir",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja Wetan",
                "kodePos": ""
              },
              {
                "nama": "Pinangraja",
                "kodePos": ""
              },
              {
                "nama": "Cibentar",
                "kodePos": ""
              },
              {
                "nama": "Leuweunggede",
                "kodePos": ""
              },
              {
                "nama": "Cibolerang",
                "kodePos": ""
              },
              {
                "nama": "Sutawangi",
                "kodePos": ""
              },
              {
                "nama": "Jatisura",
                "kodePos": ""
              },
              {
                "nama": "Jatiwangi",
                "kodePos": ""
              },
              {
                "nama": "Loji",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja Kulon",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Surawangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Dawuan",
            "kelurahan": [
              {
                "nama": "Gandu",
                "kodePos": ""
              },
              {
                "nama": "Dawuan",
                "kodePos": ""
              },
              {
                "nama": "Genteng",
                "kodePos": ""
              },
              {
                "nama": "Mandapa",
                "kodePos": ""
              },
              {
                "nama": "Balida",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Salawana",
                "kodePos": ""
              },
              {
                "nama": "Bojongcideres",
                "kodePos": ""
              },
              {
                "nama": "Sinarjati",
                "kodePos": ""
              },
              {
                "nama": "Pasirmalati",
                "kodePos": ""
              },
              {
                "nama": "Baturuyuk",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kadipaten",
            "kelurahan": [
              {
                "nama": "Heuleut",
                "kodePos": ""
              },
              {
                "nama": "Kadipaten",
                "kodePos": ""
              },
              {
                "nama": "Babakananyar",
                "kodePos": ""
              },
              {
                "nama": "Karangsambung",
                "kodePos": ""
              },
              {
                "nama": "Liangjulang",
                "kodePos": ""
              },
              {
                "nama": "Pagandon",
                "kodePos": ""
              },
              {
                "nama": "Cipaku",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kertajati",
            "kelurahan": [
              {
                "nama": "Pakubeureum",
                "kodePos": ""
              },
              {
                "nama": "Sukawana",
                "kodePos": ""
              },
              {
                "nama": "Kertawinangun",
                "kodePos": ""
              },
              {
                "nama": "Palasah",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Kertajati",
                "kodePos": ""
              },
              {
                "nama": "Bantarjati",
                "kodePos": ""
              },
              {
                "nama": "Pasiripis",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Sukakerta",
                "kodePos": ""
              },
              {
                "nama": "Sahbandar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatitujuh",
            "kelurahan": [
              {
                "nama": "Biyawak",
                "kodePos": ""
              },
              {
                "nama": "Panyingkiran",
                "kodePos": ""
              },
              {
                "nama": "Panongan",
                "kodePos": ""
              },
              {
                "nama": "Randegan Wetan",
                "kodePos": ""
              },
              {
                "nama": "Putridalem",
                "kodePos": ""
              },
              {
                "nama": "Jatitengah",
                "kodePos": ""
              },
              {
                "nama": "Jatitujuh",
                "kodePos": ""
              },
              {
                "nama": "Babajurang",
                "kodePos": ""
              },
              {
                "nama": "Pilangsari",
                "kodePos": ""
              },
              {
                "nama": "Jatiraga",
                "kodePos": ""
              },
              {
                "nama": "Sumber Wetan",
                "kodePos": ""
              },
              {
                "nama": "Pangkalanpari",
                "kodePos": ""
              },
              {
                "nama": "Randegan Kulon",
                "kodePos": ""
              },
              {
                "nama": "Sumber Kulon",
                "kodePos": ""
              },
              {
                "nama": "Pasindangan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ligung",
            "kelurahan": [
              {
                "nama": "Cibogor",
                "kodePos": ""
              },
              {
                "nama": "Beber",
                "kodePos": ""
              },
              {
                "nama": "Beusi",
                "kodePos": ""
              },
              {
                "nama": "Tegalaren",
                "kodePos": ""
              },
              {
                "nama": "Buntu",
                "kodePos": ""
              },
              {
                "nama": "Ligung",
                "kodePos": ""
              },
              {
                "nama": "Wanasalam",
                "kodePos": ""
              },
              {
                "nama": "Ampel",
                "kodePos": ""
              },
              {
                "nama": "Bantarwaru",
                "kodePos": ""
              },
              {
                "nama": "Majasari",
                "kodePos": ""
              },
              {
                "nama": "Kedungkencana",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Leuweunghapit",
                "kodePos": ""
              },
              {
                "nama": "Ligung Lor",
                "kodePos": ""
              },
              {
                "nama": "Sukawera",
                "kodePos": ""
              },
              {
                "nama": "Gandawesi",
                "kodePos": ""
              },
              {
                "nama": "Kodasari",
                "kodePos": ""
              },
              {
                "nama": "Leuwiliang Baru",
                "kodePos": ""
              },
              {
                "nama": "Kedungsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sumberjaya",
            "kelurahan": [
              {
                "nama": "Bongas Wetan",
                "kodePos": ""
              },
              {
                "nama": "Bongas Kulon",
                "kodePos": ""
              },
              {
                "nama": "Garawangi",
                "kodePos": ""
              },
              {
                "nama": "Rancaputat",
                "kodePos": ""
              },
              {
                "nama": "Banjaran",
                "kodePos": ""
              },
              {
                "nama": "Sepat",
                "kodePos": ""
              },
              {
                "nama": "Paningkiran",
                "kodePos": ""
              },
              {
                "nama": "Parapatan",
                "kodePos": ""
              },
              {
                "nama": "Panjalin Kidul",
                "kodePos": ""
              },
              {
                "nama": "Cidenok",
                "kodePos": ""
              },
              {
                "nama": "Lojikobong",
                "kodePos": ""
              },
              {
                "nama": "Panjalin Lor",
                "kodePos": ""
              },
              {
                "nama": "Sumberjaya",
                "kodePos": ""
              },
              {
                "nama": "Pancaksuji",
                "kodePos": ""
              },
              {
                "nama": "Gelok Mulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Panyingkiran",
            "kelurahan": [
              {
                "nama": "Cijurey",
                "kodePos": ""
              },
              {
                "nama": "Pasirmuncang",
                "kodePos": ""
              },
              {
                "nama": "Jatipamor",
                "kodePos": ""
              },
              {
                "nama": "Bantrangsana",
                "kodePos": ""
              },
              {
                "nama": "Jatiserang",
                "kodePos": ""
              },
              {
                "nama": "Bonang",
                "kodePos": ""
              },
              {
                "nama": "Leuwiseeng",
                "kodePos": ""
              },
              {
                "nama": "Panyingkiran",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Palasah",
            "kelurahan": [
              {
                "nama": "Majasuka",
                "kodePos": ""
              },
              {
                "nama": "Cisambeng",
                "kodePos": ""
              },
              {
                "nama": "Palasah",
                "kodePos": ""
              },
              {
                "nama": "Weragati",
                "kodePos": ""
              },
              {
                "nama": "Trajaya",
                "kodePos": ""
              },
              {
                "nama": "Tarikolot",
                "kodePos": ""
              },
              {
                "nama": "Buniwangi",
                "kodePos": ""
              },
              {
                "nama": "Sindanghaji",
                "kodePos": ""
              },
              {
                "nama": "Waringin",
                "kodePos": ""
              },
              {
                "nama": "Pasir",
                "kodePos": ""
              },
              {
                "nama": "Karamat",
                "kodePos": ""
              },
              {
                "nama": "Enggalwangi",
                "kodePos": ""
              },
              {
                "nama": "Sindangwasa",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cigasong",
            "kelurahan": [
              {
                "nama": "Cigasong",
                "kodePos": ""
              },
              {
                "nama": "Simpeureum",
                "kodePos": ""
              },
              {
                "nama": "Cicenang",
                "kodePos": ""
              },
              {
                "nama": "Kawunghilir",
                "kodePos": ""
              },
              {
                "nama": "Tajur",
                "kodePos": ""
              },
              {
                "nama": "Tenjolayar",
                "kodePos": ""
              },
              {
                "nama": "Baribis",
                "kodePos": ""
              },
              {
                "nama": "Batujaya",
                "kodePos": ""
              },
              {
                "nama": "Kutamanggu",
                "kodePos": ""
              },
              {
                "nama": "Karayunan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sindangwangi",
            "kelurahan": [
              {
                "nama": "Bantaragung",
                "kodePos": ""
              },
              {
                "nama": "Padaherang",
                "kodePos": ""
              },
              {
                "nama": "Lengkong Kulon",
                "kodePos": ""
              },
              {
                "nama": "Jerukleueut",
                "kodePos": ""
              },
              {
                "nama": "Sindangwangi",
                "kodePos": ""
              },
              {
                "nama": "Buahkapas",
                "kodePos": ""
              },
              {
                "nama": "Ujungberung",
                "kodePos": ""
              },
              {
                "nama": "Balagedog",
                "kodePos": ""
              },
              {
                "nama": "Leuwilaja",
                "kodePos": ""
              },
              {
                "nama": "Lengkong Wetan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Banjaran",
            "kelurahan": [
              {
                "nama": "Genteng",
                "kodePos": ""
              },
              {
                "nama": "Sunia",
                "kodePos": ""
              },
              {
                "nama": "Darmalarang",
                "kodePos": ""
              },
              {
                "nama": "Sindangpala",
                "kodePos": ""
              },
              {
                "nama": "Banjaran",
                "kodePos": ""
              },
              {
                "nama": "Kagok",
                "kodePos": ""
              },
              {
                "nama": "Cimeong",
                "kodePos": ""
              },
              {
                "nama": "Panyindangan",
                "kodePos": ""
              },
              {
                "nama": "Kareo",
                "kodePos": ""
              },
              {
                "nama": "Sangiang",
                "kodePos": ""
              },
              {
                "nama": "Sunia Baru",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Girimulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cingambul",
            "kelurahan": [
              {
                "nama": "Sedareja",
                "kodePos": ""
              },
              {
                "nama": "Cidadap",
                "kodePos": ""
              },
              {
                "nama": "Maniis",
                "kodePos": ""
              },
              {
                "nama": "Nagarakembang",
                "kodePos": ""
              },
              {
                "nama": "Wangkelang",
                "kodePos": ""
              },
              {
                "nama": "Cimanggugirang",
                "kodePos": ""
              },
              {
                "nama": "Cingambul",
                "kodePos": ""
              },
              {
                "nama": "Cikondang",
                "kodePos": ""
              },
              {
                "nama": "Ciranjeng",
                "kodePos": ""
              },
              {
                "nama": "Rawa",
                "kodePos": ""
              },
              {
                "nama": "Kondangmekar",
                "kodePos": ""
              },
              {
                "nama": "Cintaasih",
                "kodePos": ""
              },
              {
                "nama": "Muktisari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kasokandel",
            "kelurahan": [
              {
                "nama": "Jatisawit",
                "kodePos": ""
              },
              {
                "nama": "Leuwikidang",
                "kodePos": ""
              },
              {
                "nama": "Ranji Kulon",
                "kodePos": ""
              },
              {
                "nama": "Ranji Wetan",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Kasokandel",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Jatimulya",
                "kodePos": ""
              },
              {
                "nama": "Wanajaya",
                "kodePos": ""
              },
              {
                "nama": "Gandasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sindang",
            "kelurahan": [
              {
                "nama": "Pasirayu",
                "kodePos": ""
              },
              {
                "nama": "Sindang",
                "kodePos": ""
              },
              {
                "nama": "Garawastu",
                "kodePos": ""
              },
              {
                "nama": "Indrakila",
                "kodePos": ""
              },
              {
                "nama": "Gunungkuning",
                "kodePos": ""
              },
              {
                "nama": "Sangkanhurip",
                "kodePos": ""
              },
              {
                "nama": "Bayureja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Malausma",
            "kelurahan": [
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Werasari",
                "kodePos": ""
              },
              {
                "nama": "Malausma",
                "kodePos": ""
              },
              {
                "nama": "Lebakwangi",
                "kodePos": ""
              },
              {
                "nama": "Cimuncang",
                "kodePos": ""
              },
              {
                "nama": "Ciranca",
                "kodePos": ""
              },
              {
                "nama": "Banyusari",
                "kodePos": ""
              },
              {
                "nama": "Buninagara",
                "kodePos": ""
              },
              {
                "nama": "Jagamulya",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Kramat Jaya",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Sumedang",
        "kecamatan": [
          {
            "nama": "Wado",
            "kelurahan": [
              {
                "nama": "Cimungkal",
                "kodePos": ""
              },
              {
                "nama": "Ganjarresik",
                "kodePos": ""
              },
              {
                "nama": "Cilengkrang",
                "kodePos": ""
              },
              {
                "nama": "Cikareo Selatan",
                "kodePos": ""
              },
              {
                "nama": "Cikareo Utara",
                "kodePos": ""
              },
              {
                "nama": "Wado",
                "kodePos": ""
              },
              {
                "nama": "Mulyajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Cisurat",
                "kodePos": ""
              },
              {
                "nama": "Sukapura",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatinunggal",
            "kelurahan": [
              {
                "nama": "Jatinunggal",
                "kodePos": ""
              },
              {
                "nama": "Tarikolot",
                "kodePos": ""
              },
              {
                "nama": "Pawenang",
                "kodePos": ""
              },
              {
                "nama": "Sarimekar",
                "kodePos": ""
              },
              {
                "nama": "Banjarsari",
                "kodePos": ""
              },
              {
                "nama": "Kirisik",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Cipeundeuy",
                "kodePos": ""
              },
              {
                "nama": "Cimanintin",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Darmaraja",
            "kelurahan": [
              {
                "nama": "Darmaraja",
                "kodePos": ""
              },
              {
                "nama": "Darmajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamenak",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Cikeusi",
                "kodePos": ""
              },
              {
                "nama": "Cipeuteuy",
                "kodePos": ""
              },
              {
                "nama": "Cieunteung",
                "kodePos": ""
              },
              {
                "nama": "Karangpakuan",
                "kodePos": ""
              },
              {
                "nama": "Pakualam",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Tarunajaya",
                "kodePos": ""
              },
              {
                "nama": "Ranggon",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibugel",
            "kelurahan": [
              {
                "nama": "Jayamekar",
                "kodePos": ""
              },
              {
                "nama": "Buanamekar",
                "kodePos": ""
              },
              {
                "nama": "Cibugel",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Cipasang",
                "kodePos": ""
              },
              {
                "nama": "Tamansari",
                "kodePos": ""
              },
              {
                "nama": "Jayamandiri",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisitu",
            "kelurahan": [
              {
                "nama": "Cisitu",
                "kodePos": ""
              },
              {
                "nama": "Situmekar",
                "kodePos": ""
              },
              {
                "nama": "Pajagan",
                "kodePos": ""
              },
              {
                "nama": "Cigintung",
                "kodePos": ""
              },
              {
                "nama": "Sundamekar",
                "kodePos": ""
              },
              {
                "nama": "Linggajaya",
                "kodePos": ""
              },
              {
                "nama": "Ranjeng",
                "kodePos": ""
              },
              {
                "nama": "Cilopang",
                "kodePos": ""
              },
              {
                "nama": "Cimarga",
                "kodePos": ""
              },
              {
                "nama": "Cinangsi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Situraja",
            "kelurahan": [
              {
                "nama": "Situraja Utara",
                "kodePos": ""
              },
              {
                "nama": "Situraja",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Bangbayang",
                "kodePos": ""
              },
              {
                "nama": "Kaduwulung",
                "kodePos": ""
              },
              {
                "nama": "Karangheuleut",
                "kodePos": ""
              },
              {
                "nama": "Cijeler",
                "kodePos": ""
              },
              {
                "nama": "Ambit",
                "kodePos": ""
              },
              {
                "nama": "Jatimekar",
                "kodePos": ""
              },
              {
                "nama": "Cijati",
                "kodePos": ""
              },
              {
                "nama": "Pamulihan",
                "kodePos": ""
              },
              {
                "nama": "Malaka",
                "kodePos": ""
              },
              {
                "nama": "Sukatali",
                "kodePos": ""
              },
              {
                "nama": "Cicarimanah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Conggeang",
            "kelurahan": [
              {
                "nama": "Conggeang Kulon",
                "kodePos": ""
              },
              {
                "nama": "Conggeang Wetan",
                "kodePos": ""
              },
              {
                "nama": "Cipamekar",
                "kodePos": ""
              },
              {
                "nama": "Cibeureuyeuh",
                "kodePos": ""
              },
              {
                "nama": "Jambu",
                "kodePos": ""
              },
              {
                "nama": "Babakan Asem",
                "kodePos": ""
              },
              {
                "nama": "Padaasih",
                "kodePos": ""
              },
              {
                "nama": "Ungkal",
                "kodePos": ""
              },
              {
                "nama": "Karanglayung",
                "kodePos": ""
              },
              {
                "nama": "Cacaban",
                "kodePos": ""
              },
              {
                "nama": "Narimbang",
                "kodePos": ""
              },
              {
                "nama": "Cibubuan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Paseh",
            "kelurahan": [
              {
                "nama": "Paseh Kidul",
                "kodePos": ""
              },
              {
                "nama": "Paseh Kaler",
                "kodePos": ""
              },
              {
                "nama": "Legok Kidul",
                "kodePos": ""
              },
              {
                "nama": "Legok Kaler",
                "kodePos": ""
              },
              {
                "nama": "Bongkok",
                "kodePos": ""
              },
              {
                "nama": "Padanaan",
                "kodePos": ""
              },
              {
                "nama": "Pasireungit",
                "kodePos": ""
              },
              {
                "nama": "Cijambe",
                "kodePos": ""
              },
              {
                "nama": "Haurkuning",
                "kodePos": ""
              },
              {
                "nama": "Citepok",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Surian",
            "kelurahan": [
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Wanajaya",
                "kodePos": ""
              },
              {
                "nama": "Pamekarsari",
                "kodePos": ""
              },
              {
                "nama": "Tanjung",
                "kodePos": ""
              },
              {
                "nama": "Surian",
                "kodePos": ""
              },
              {
                "nama": "Suriamukti",
                "kodePos": ""
              },
              {
                "nama": "Suriamedal",
                "kodePos": ""
              },
              {
                "nama": "Ranggasari",
                "kodePos": ""
              },
              {
                "nama": "Nanjungwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Buahdua",
            "kelurahan": [
              {
                "nama": "Buahdua",
                "kodePos": ""
              },
              {
                "nama": "Hariang",
                "kodePos": ""
              },
              {
                "nama": "Karangbungur",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Citaleus",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              },
              {
                "nama": "Cibitung",
                "kodePos": ""
              },
              {
                "nama": "Sekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Gendereh",
                "kodePos": ""
              },
              {
                "nama": "Panyindangan",
                "kodePos": ""
              },
              {
                "nama": "Cilangkap",
                "kodePos": ""
              },
              {
                "nama": "Bojongloa",
                "kodePos": ""
              },
              {
                "nama": "Cikurubuk",
                "kodePos": ""
              },
              {
                "nama": "Ciawitali",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tanjungsari",
            "kelurahan": [
              {
                "nama": "Gudang",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Kutamandiri",
                "kodePos": ""
              },
              {
                "nama": "Margajaya",
                "kodePos": ""
              },
              {
                "nama": "Raharja",
                "kodePos": ""
              },
              {
                "nama": "Cijambu",
                "kodePos": ""
              },
              {
                "nama": "Pasigaran",
                "kodePos": ""
              },
              {
                "nama": "Gunungmanik",
                "kodePos": ""
              },
              {
                "nama": "Kadakajaya",
                "kodePos": ""
              },
              {
                "nama": "Cinanjung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukasari",
            "kelurahan": [
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Genteng",
                "kodePos": ""
              },
              {
                "nama": "Banyuresmi",
                "kodePos": ""
              },
              {
                "nama": "Nanggerang",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Sukarapih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pamulihan",
            "kelurahan": [
              {
                "nama": "Cigendel",
                "kodePos": ""
              },
              {
                "nama": "Cijeruk",
                "kodePos": ""
              },
              {
                "nama": "Pamulihan",
                "kodePos": ""
              },
              {
                "nama": "Haurngombong",
                "kodePos": ""
              },
              {
                "nama": "Cilembu",
                "kodePos": ""
              },
              {
                "nama": "Cimarias",
                "kodePos": ""
              },
              {
                "nama": "Cinanggerang",
                "kodePos": ""
              },
              {
                "nama": "Mekarbakti",
                "kodePos": ""
              },
              {
                "nama": "Sukawangi",
                "kodePos": ""
              },
              {
                "nama": "Ciptasari",
                "kodePos": ""
              },
              {
                "nama": "Citali",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimanggung",
            "kelurahan": [
              {
                "nama": "Cimanggung",
                "kodePos": ""
              },
              {
                "nama": "Sindangpakuon",
                "kodePos": ""
              },
              {
                "nama": "Tegalmanggung",
                "kodePos": ""
              },
              {
                "nama": "Sindulang",
                "kodePos": ""
              },
              {
                "nama": "Sindanggalih",
                "kodePos": ""
              },
              {
                "nama": "Sawahdadap",
                "kodePos": ""
              },
              {
                "nama": "Cikahuripan",
                "kodePos": ""
              },
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Mangunarga",
                "kodePos": ""
              },
              {
                "nama": "Cihanjuang",
                "kodePos": ""
              },
              {
                "nama": "Pasirnanjung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatinangor",
            "kelurahan": [
              {
                "nama": "Cikeruh",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Cibeusi",
                "kodePos": ""
              },
              {
                "nama": "Cipacing",
                "kodePos": ""
              },
              {
                "nama": "Sayang",
                "kodePos": ""
              },
              {
                "nama": "Mekargalih",
                "kodePos": ""
              },
              {
                "nama": "Cintamulya",
                "kodePos": ""
              },
              {
                "nama": "Jatimukti",
                "kodePos": ""
              },
              {
                "nama": "Cisempur",
                "kodePos": ""
              },
              {
                "nama": "Jatiroke",
                "kodePos": ""
              },
              {
                "nama": "Cileles",
                "kodePos": ""
              },
              {
                "nama": "Cilayung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rancakalong",
            "kelurahan": [
              {
                "nama": "Nagarawangi",
                "kodePos": ""
              },
              {
                "nama": "Cibunar",
                "kodePos": ""
              },
              {
                "nama": "Pangadegan",
                "kodePos": ""
              },
              {
                "nama": "Sukahayu",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Pamekaran",
                "kodePos": ""
              },
              {
                "nama": "Rancakalong",
                "kodePos": ""
              },
              {
                "nama": "Sukasirnarasa",
                "kodePos": ""
              },
              {
                "nama": "Cibungur",
                "kodePos": ""
              },
              {
                "nama": "Pasirbiru",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sumedang Selatan",
            "kelurahan": [
              {
                "nama": "Pasanggrahan Baru",
                "kodePos": ""
              },
              {
                "nama": "Kota Kulon",
                "kodePos": ""
              },
              {
                "nama": "Regol Wetan",
                "kodePos": ""
              },
              {
                "nama": "Cipameungpeuk",
                "kodePos": ""
              },
              {
                "nama": "Sukagalih",
                "kodePos": ""
              },
              {
                "nama": "Baginda",
                "kodePos": ""
              },
              {
                "nama": "Cipancar",
                "kodePos": ""
              },
              {
                "nama": "Citengah",
                "kodePos": ""
              },
              {
                "nama": "Gunasari",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Margamekar",
                "kodePos": ""
              },
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Margalaksana",
                "kodePos": ""
              },
              {
                "nama": "Mekar Rahayu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sumedang Utara",
            "kelurahan": [
              {
                "nama": "Kota Kaler",
                "kodePos": ""
              },
              {
                "nama": "Situ",
                "kodePos": ""
              },
              {
                "nama": "Talun",
                "kodePos": ""
              },
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Margamukti",
                "kodePos": ""
              },
              {
                "nama": "Sirnamulya",
                "kodePos": ""
              },
              {
                "nama": "Kebonjati",
                "kodePos": ""
              },
              {
                "nama": "Jatihurip",
                "kodePos": ""
              },
              {
                "nama": "Jatimulya",
                "kodePos": ""
              },
              {
                "nama": "Rancamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ganeas",
            "kelurahan": [
              {
                "nama": "Ganeas",
                "kodePos": ""
              },
              {
                "nama": "Dayeuhluhur",
                "kodePos": ""
              },
              {
                "nama": "Cikoneng",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Sukawening",
                "kodePos": ""
              },
              {
                "nama": "Tanjunghurip",
                "kodePos": ""
              },
              {
                "nama": "Cikondang",
                "kodePos": ""
              },
              {
                "nama": "Cikoneng Kulon",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tanjungkerta",
            "kelurahan": [
              {
                "nama": "Sukamantri",
                "kodePos": ""
              },
              {
                "nama": "Cipanas",
                "kodePos": ""
              },
              {
                "nama": "Gunturmekar",
                "kodePos": ""
              },
              {
                "nama": "Mulyamekar",
                "kodePos": ""
              },
              {
                "nama": "Banyuasih",
                "kodePos": ""
              },
              {
                "nama": "Kertamekar",
                "kodePos": ""
              },
              {
                "nama": "Kertaharja",
                "kodePos": ""
              },
              {
                "nama": "Cigentur",
                "kodePos": ""
              },
              {
                "nama": "Tanjungmekar",
                "kodePos": ""
              },
              {
                "nama": "Tanjungmulya",
                "kodePos": ""
              },
              {
                "nama": "Boros",
                "kodePos": ""
              },
              {
                "nama": "Awilega",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tanjungmedar",
            "kelurahan": [
              {
                "nama": "Cikaramas",
                "kodePos": ""
              },
              {
                "nama": "Wargaluyu",
                "kodePos": ""
              },
              {
                "nama": "Jingkang",
                "kodePos": ""
              },
              {
                "nama": "Kamal",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Tanjungwangi",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Tanjungmedar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimalaka",
            "kelurahan": [
              {
                "nama": "Cimalaka",
                "kodePos": ""
              },
              {
                "nama": "Galudra",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum Kulon",
                "kodePos": ""
              },
              {
                "nama": "Naluk",
                "kodePos": ""
              },
              {
                "nama": "Nyalindung",
                "kodePos": ""
              },
              {
                "nama": "Trunamanggala",
                "kodePos": ""
              },
              {
                "nama": "Cikole",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum Wetan",
                "kodePos": ""
              },
              {
                "nama": "Mandalaherang",
                "kodePos": ""
              },
              {
                "nama": "Licin",
                "kodePos": ""
              },
              {
                "nama": "Citimun",
                "kodePos": ""
              },
              {
                "nama": "Serang",
                "kodePos": ""
              },
              {
                "nama": "Padasari",
                "kodePos": ""
              },
              {
                "nama": "Cimuja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisarua",
            "kelurahan": [
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Ciuyah",
                "kodePos": ""
              },
              {
                "nama": "Cimara",
                "kodePos": ""
              },
              {
                "nama": "Bantarmara",
                "kodePos": ""
              },
              {
                "nama": "Cipandanwangi",
                "kodePos": ""
              },
              {
                "nama": "Cisalak",
                "kodePos": ""
              },
              {
                "nama": "Kebonkalapa",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tomo",
            "kelurahan": [
              {
                "nama": "Tomo",
                "kodePos": ""
              },
              {
                "nama": "Tolengas",
                "kodePos": ""
              },
              {
                "nama": "Darmawangi",
                "kodePos": ""
              },
              {
                "nama": "Marongge",
                "kodePos": ""
              },
              {
                "nama": "Jembarwangi",
                "kodePos": ""
              },
              {
                "nama": "Bugel",
                "kodePos": ""
              },
              {
                "nama": "Cipeles",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ujungjaya",
            "kelurahan": [
              {
                "nama": "Ujungjaya",
                "kodePos": ""
              },
              {
                "nama": "Palabuan",
                "kodePos": ""
              },
              {
                "nama": "Palasari",
                "kodePos": ""
              },
              {
                "nama": "Keboncau",
                "kodePos": ""
              },
              {
                "nama": "Sakurjaya",
                "kodePos": ""
              },
              {
                "nama": "Kudangwangi",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Cipelang",
                "kodePos": ""
              },
              {
                "nama": "Cibuluh",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatigede",
            "kelurahan": [
              {
                "nama": "Cijeungjing",
                "kodePos": ""
              },
              {
                "nama": "Kadujaya",
                "kodePos": ""
              },
              {
                "nama": "Lebaksiuh",
                "kodePos": ""
              },
              {
                "nama": "Cintajaya",
                "kodePos": ""
              },
              {
                "nama": "Cipicung",
                "kodePos": ""
              },
              {
                "nama": "Mekarasih",
                "kodePos": ""
              },
              {
                "nama": "Ciranggem",
                "kodePos": ""
              },
              {
                "nama": "Cisampih",
                "kodePos": ""
              },
              {
                "nama": "Jemah",
                "kodePos": ""
              },
              {
                "nama": "Karedok",
                "kodePos": ""
              },
              {
                "nama": "Kadu",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Indramayu",
        "kecamatan": [
          {
            "nama": "Haurgeulis",
            "kelurahan": [
              {
                "nama": "Haurkolot",
                "kodePos": ""
              },
              {
                "nama": "Haurgeulis",
                "kodePos": ""
              },
              {
                "nama": "Sukajati",
                "kodePos": ""
              },
              {
                "nama": "Wanakaya",
                "kodePos": ""
              },
              {
                "nama": "Karangtumaritis",
                "kodePos": ""
              },
              {
                "nama": "Kertanegara",
                "kodePos": ""
              },
              {
                "nama": "Cipancuh",
                "kodePos": ""
              },
              {
                "nama": "Mekarjati",
                "kodePos": ""
              },
              {
                "nama": "Sidadadi",
                "kodePos": ""
              },
              {
                "nama": "Sumbermulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kroya",
            "kelurahan": [
              {
                "nama": "Tanjungkerta",
                "kodePos": ""
              },
              {
                "nama": "Kroya",
                "kodePos": ""
              },
              {
                "nama": "Sumbon",
                "kodePos": ""
              },
              {
                "nama": "Sukamelang",
                "kodePos": ""
              },
              {
                "nama": "Temiyang",
                "kodePos": ""
              },
              {
                "nama": "Tamiyangsari",
                "kodePos": ""
              },
              {
                "nama": "Jayamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukaslamet",
                "kodePos": ""
              },
              {
                "nama": "Sumberjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gabuswetan",
            "kelurahan": [
              {
                "nama": "Kedungdawa",
                "kodePos": ""
              },
              {
                "nama": "Babakanjaya",
                "kodePos": ""
              },
              {
                "nama": "Gabus Kulon",
                "kodePos": ""
              },
              {
                "nama": "Sekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Kedokangabus",
                "kodePos": ""
              },
              {
                "nama": "Rancamulya",
                "kodePos": ""
              },
              {
                "nama": "Rancahan",
                "kodePos": ""
              },
              {
                "nama": "Gabuswetan",
                "kodePos": ""
              },
              {
                "nama": "Drunten Wetan",
                "kodePos": ""
              },
              {
                "nama": "Drunten Kulon",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikedung",
            "kelurahan": [
              {
                "nama": "Loyang",
                "kodePos": ""
              },
              {
                "nama": "Amis",
                "kodePos": ""
              },
              {
                "nama": "Jatisura",
                "kodePos": ""
              },
              {
                "nama": "Jambak",
                "kodePos": ""
              },
              {
                "nama": "Cikedung",
                "kodePos": ""
              },
              {
                "nama": "Cikedung Lor",
                "kodePos": ""
              },
              {
                "nama": "Mundakjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lelea",
            "kelurahan": [
              {
                "nama": "Tunggulpayung",
                "kodePos": ""
              },
              {
                "nama": "Tugu",
                "kodePos": ""
              },
              {
                "nama": "Nunuk",
                "kodePos": ""
              },
              {
                "nama": "Tempel",
                "kodePos": ""
              },
              {
                "nama": "Pangauban",
                "kodePos": ""
              },
              {
                "nama": "Telagasari",
                "kodePos": ""
              },
              {
                "nama": "Langgengsari",
                "kodePos": ""
              },
              {
                "nama": "Tamansari",
                "kodePos": ""
              },
              {
                "nama": "Lelea",
                "kodePos": ""
              },
              {
                "nama": "Cempeh",
                "kodePos": ""
              },
              {
                "nama": "Tempel Kulon",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bangodua",
            "kelurahan": [
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Bangodua",
                "kodePos": ""
              },
              {
                "nama": "Beduyut",
                "kodePos": ""
              },
              {
                "nama": "Rancasari",
                "kodePos": ""
              },
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Karanggetas",
                "kodePos": ""
              },
              {
                "nama": "Tegalgirang",
                "kodePos": ""
              },
              {
                "nama": "Malangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Widasari",
            "kelurahan": [
              {
                "nama": "Bangkaloa Ilir",
                "kodePos": ""
              },
              {
                "nama": "Widasari",
                "kodePos": ""
              },
              {
                "nama": "Kalensari",
                "kodePos": ""
              },
              {
                "nama": "Bunder",
                "kodePos": ""
              },
              {
                "nama": "Ujungaris",
                "kodePos": ""
              },
              {
                "nama": "Kongsijaya",
                "kodePos": ""
              },
              {
                "nama": "Ujungjaya",
                "kodePos": ""
              },
              {
                "nama": "Ujungpondok Jaya",
                "kodePos": ""
              },
              {
                "nama": "Leuwigede",
                "kodePos": ""
              },
              {
                "nama": "Kasmaran",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kertasemaya",
            "kelurahan": [
              {
                "nama": "Tulungagung",
                "kodePos": ""
              },
              {
                "nama": "Jengkok",
                "kodePos": ""
              },
              {
                "nama": "Tegalwirangrong",
                "kodePos": ""
              },
              {
                "nama": "Manguntara",
                "kodePos": ""
              },
              {
                "nama": "Jambe",
                "kodePos": ""
              },
              {
                "nama": "Lemahayu",
                "kodePos": ""
              },
              {
                "nama": "Tenajar Kidul",
                "kodePos": ""
              },
              {
                "nama": "Kertasemaya",
                "kodePos": ""
              },
              {
                "nama": "Kliwed",
                "kodePos": ""
              },
              {
                "nama": "Tenajar",
                "kodePos": ""
              },
              {
                "nama": "Larangan Jambe",
                "kodePos": ""
              },
              {
                "nama": "Tenajar Lor",
                "kodePos": ""
              },
              {
                "nama": "Sukawera",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Krangkeng",
            "kelurahan": [
              {
                "nama": "Purwajaya",
                "kodePos": ""
              },
              {
                "nama": "Kapringan",
                "kodePos": ""
              },
              {
                "nama": "Singakerta",
                "kodePos": ""
              },
              {
                "nama": "Dukuhjati",
                "kodePos": ""
              },
              {
                "nama": "Tegalmulya",
                "kodePos": ""
              },
              {
                "nama": "Kedungwungu",
                "kodePos": ""
              },
              {
                "nama": "Srengseng",
                "kodePos": ""
              },
              {
                "nama": "Luwunggesik",
                "kodePos": ""
              },
              {
                "nama": "Kalianyar",
                "kodePos": ""
              },
              {
                "nama": "Krangkeng",
                "kodePos": ""
              },
              {
                "nama": "Tanjakan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karangampel",
            "kelurahan": [
              {
                "nama": "Tanjungpura",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Pringgacala",
                "kodePos": ""
              },
              {
                "nama": "Benda",
                "kodePos": ""
              },
              {
                "nama": "Sendang",
                "kodePos": ""
              },
              {
                "nama": "Karangampel Kidul",
                "kodePos": ""
              },
              {
                "nama": "Karangampel",
                "kodePos": ""
              },
              {
                "nama": "Dukuh Jeruk",
                "kodePos": ""
              },
              {
                "nama": "Dukuh Tengah",
                "kodePos": ""
              },
              {
                "nama": "Mundu",
                "kodePos": ""
              },
              {
                "nama": "Kaplongan Lor",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Juntinyuat",
            "kelurahan": [
              {
                "nama": "Segeran Kidul",
                "kodePos": ""
              },
              {
                "nama": "Segeran Lor",
                "kodePos": ""
              },
              {
                "nama": "Juntiweden",
                "kodePos": ""
              },
              {
                "nama": "Dadap",
                "kodePos": ""
              },
              {
                "nama": "Juntinyuat",
                "kodePos": ""
              },
              {
                "nama": "Juntikedokan",
                "kodePos": ""
              },
              {
                "nama": "Pondoh",
                "kodePos": ""
              },
              {
                "nama": "Sambimaya",
                "kodePos": ""
              },
              {
                "nama": "Tinumpuk",
                "kodePos": ""
              },
              {
                "nama": "Juntikebon",
                "kodePos": ""
              },
              {
                "nama": "Lombang",
                "kodePos": ""
              },
              {
                "nama": "Limbangan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sliyeg",
            "kelurahan": [
              {
                "nama": "Sleman",
                "kodePos": ""
              },
              {
                "nama": "Tambi",
                "kodePos": ""
              },
              {
                "nama": "Sudikampiran",
                "kodePos": ""
              },
              {
                "nama": "Tambi Lor",
                "kodePos": ""
              },
              {
                "nama": "Sleman Lor",
                "kodePos": ""
              },
              {
                "nama": "Majasari",
                "kodePos": ""
              },
              {
                "nama": "Majasih",
                "kodePos": ""
              },
              {
                "nama": "Sliyeg",
                "kodePos": ""
              },
              {
                "nama": "Gadingan",
                "kodePos": ""
              },
              {
                "nama": "Mekargading",
                "kodePos": ""
              },
              {
                "nama": "Sliyeg Lor",
                "kodePos": ""
              },
              {
                "nama": "Tugu Kidul",
                "kodePos": ""
              },
              {
                "nama": "Tugu",
                "kodePos": ""
              },
              {
                "nama": "Longok",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatibarang",
            "kelurahan": [
              {
                "nama": "Sukalila",
                "kodePos": ""
              },
              {
                "nama": "Pilangsari",
                "kodePos": ""
              },
              {
                "nama": "Jatibarang Baru",
                "kodePos": ""
              },
              {
                "nama": "Bulak",
                "kodePos": ""
              },
              {
                "nama": "Bulak Lor",
                "kodePos": ""
              },
              {
                "nama": "Jatibarang",
                "kodePos": ""
              },
              {
                "nama": "Kebulen",
                "kodePos": ""
              },
              {
                "nama": "Pawidean",
                "kodePos": ""
              },
              {
                "nama": "Jatisawit",
                "kodePos": ""
              },
              {
                "nama": "Jatisawit Lor",
                "kodePos": ""
              },
              {
                "nama": "Krasak",
                "kodePos": ""
              },
              {
                "nama": "Kalimati",
                "kodePos": ""
              },
              {
                "nama": "Malangsemirang",
                "kodePos": ""
              },
              {
                "nama": "Lobener",
                "kodePos": ""
              },
              {
                "nama": "Lobener Lor",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Balongan",
            "kelurahan": [
              {
                "nama": "Tegalsembadra",
                "kodePos": ""
              },
              {
                "nama": "Sukareja",
                "kodePos": ""
              },
              {
                "nama": "Sukaurip",
                "kodePos": ""
              },
              {
                "nama": "Rawadalem",
                "kodePos": ""
              },
              {
                "nama": "Gelarmendala",
                "kodePos": ""
              },
              {
                "nama": "Tegalurung",
                "kodePos": ""
              },
              {
                "nama": "Balongan",
                "kodePos": ""
              },
              {
                "nama": "Majakerta",
                "kodePos": ""
              },
              {
                "nama": "Sudimampir",
                "kodePos": ""
              },
              {
                "nama": "Sudimampir Lor",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Indramayu",
            "kelurahan": [
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Kepandean",
                "kodePos": ""
              },
              {
                "nama": "Karangmalang",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Lemahmekar",
                "kodePos": ""
              },
              {
                "nama": "Lemahabang",
                "kodePos": ""
              },
              {
                "nama": "Margadadi",
                "kodePos": ""
              },
              {
                "nama": "Paoman",
                "kodePos": ""
              },
              {
                "nama": "Telukagung",
                "kodePos": ""
              },
              {
                "nama": "Plumbon",
                "kodePos": ""
              },
              {
                "nama": "Dukuh",
                "kodePos": ""
              },
              {
                "nama": "Pekandangan Jaya",
                "kodePos": ""
              },
              {
                "nama": "Singaraja",
                "kodePos": ""
              },
              {
                "nama": "Singajaya",
                "kodePos": ""
              },
              {
                "nama": "Pekandangan",
                "kodePos": ""
              },
              {
                "nama": "Karangsong",
                "kodePos": ""
              },
              {
                "nama": "Pabeanudik",
                "kodePos": ""
              },
              {
                "nama": "Tambak",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sindang",
            "kelurahan": [
              {
                "nama": "Panyindangan Kulon",
                "kodePos": ""
              },
              {
                "nama": "Rambatan Wetan",
                "kodePos": ""
              },
              {
                "nama": "Panyindangan Wetan",
                "kodePos": ""
              },
              {
                "nama": "Kenanga",
                "kodePos": ""
              },
              {
                "nama": "Terusan",
                "kodePos": ""
              },
              {
                "nama": "Dermayu",
                "kodePos": ""
              },
              {
                "nama": "Sindang",
                "kodePos": ""
              },
              {
                "nama": "Penganjang",
                "kodePos": ""
              },
              {
                "nama": "Babadan",
                "kodePos": ""
              },
              {
                "nama": "Wanantara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cantigi",
            "kelurahan": [
              {
                "nama": "Cangkring",
                "kodePos": ""
              },
              {
                "nama": "Cantigi Kulon",
                "kodePos": ""
              },
              {
                "nama": "Cantigi Wetan",
                "kodePos": ""
              },
              {
                "nama": "Panyingkiran Kidul",
                "kodePos": ""
              },
              {
                "nama": "Panyingkiran Lor",
                "kodePos": ""
              },
              {
                "nama": "Lamarantarung",
                "kodePos": ""
              },
              {
                "nama": "Cemara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lohbener",
            "kelurahan": [
              {
                "nama": "Kiajaran Wetan",
                "kodePos": ""
              },
              {
                "nama": "Kiajaran Kulon",
                "kodePos": ""
              },
              {
                "nama": "Lanjan",
                "kodePos": ""
              },
              {
                "nama": "Langut",
                "kodePos": ""
              },
              {
                "nama": "Larangan",
                "kodePos": ""
              },
              {
                "nama": "Waru",
                "kodePos": ""
              },
              {
                "nama": "Legok",
                "kodePos": ""
              },
              {
                "nama": "Bojongslawi",
                "kodePos": ""
              },
              {
                "nama": "Lohbener",
                "kodePos": ""
              },
              {
                "nama": "Pamayahan",
                "kodePos": ""
              },
              {
                "nama": "Sindangkerta",
                "kodePos": ""
              },
              {
                "nama": "Rambatan Kulon",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Arahan",
            "kelurahan": [
              {
                "nama": "Arahan Kidul",
                "kodePos": ""
              },
              {
                "nama": "Arahan Lor",
                "kodePos": ""
              },
              {
                "nama": "Linggajati",
                "kodePos": ""
              },
              {
                "nama": "Cidempet",
                "kodePos": ""
              },
              {
                "nama": "Sukadadi",
                "kodePos": ""
              },
              {
                "nama": "Pranggong",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Tawangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Losarang",
            "kelurahan": [
              {
                "nama": "Ranjeng",
                "kodePos": ""
              },
              {
                "nama": "Krimun",
                "kodePos": ""
              },
              {
                "nama": "Puntang",
                "kodePos": ""
              },
              {
                "nama": "Pegagan",
                "kodePos": ""
              },
              {
                "nama": "Rajaiyang",
                "kodePos": ""
              },
              {
                "nama": "Jangga",
                "kodePos": ""
              },
              {
                "nama": "Jumbleng",
                "kodePos": ""
              },
              {
                "nama": "Pangkalan",
                "kodePos": ""
              },
              {
                "nama": "Losarang",
                "kodePos": ""
              },
              {
                "nama": "Muntur",
                "kodePos": ""
              },
              {
                "nama": "Santing",
                "kodePos": ""
              },
              {
                "nama": "Cemara Kulon",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kandanghaur",
            "kelurahan": [
              {
                "nama": "Curug",
                "kodePos": ""
              },
              {
                "nama": "Pranti",
                "kodePos": ""
              },
              {
                "nama": "Wirakanan",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Wirapanjunan",
                "kodePos": ""
              },
              {
                "nama": "Pareangirang",
                "kodePos": ""
              },
              {
                "nama": "Bulak",
                "kodePos": ""
              },
              {
                "nama": "Ilir",
                "kodePos": ""
              },
              {
                "nama": "Soge",
                "kodePos": ""
              },
              {
                "nama": "Eretan Wetan",
                "kodePos": ""
              },
              {
                "nama": "Eretan Kulon",
                "kodePos": ""
              },
              {
                "nama": "Kertawinangun",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bongas",
            "kelurahan": [
              {
                "nama": "Cipedang",
                "kodePos": ""
              },
              {
                "nama": "Sidamulya",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Bongas",
                "kodePos": ""
              },
              {
                "nama": "Cipaat",
                "kodePos": ""
              },
              {
                "nama": "Kertamulya",
                "kodePos": ""
              },
              {
                "nama": "Plawangan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Anjatan",
            "kelurahan": [
              {
                "nama": "Anjatan",
                "kodePos": ""
              },
              {
                "nama": "Mangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Bugis",
                "kodePos": ""
              },
              {
                "nama": "Bugistua",
                "kodePos": ""
              },
              {
                "nama": "Salamdarma",
                "kodePos": ""
              },
              {
                "nama": "Kedungwungu",
                "kodePos": ""
              },
              {
                "nama": "Wanguk",
                "kodePos": ""
              },
              {
                "nama": "Lempuyang",
                "kodePos": ""
              },
              {
                "nama": "Kopyah",
                "kodePos": ""
              },
              {
                "nama": "Anjatan Baru",
                "kodePos": ""
              },
              {
                "nama": "Cilandak",
                "kodePos": ""
              },
              {
                "nama": "Cilandak Lor",
                "kodePos": ""
              },
              {
                "nama": "Anjatan Utara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukra",
            "kelurahan": [
              {
                "nama": "Bogor",
                "kodePos": ""
              },
              {
                "nama": "Sukra",
                "kodePos": ""
              },
              {
                "nama": "Ujunggebang",
                "kodePos": ""
              },
              {
                "nama": "Tegaltaman",
                "kodePos": ""
              },
              {
                "nama": "Sukra Wetan",
                "kodePos": ""
              },
              {
                "nama": "Sumuradem",
                "kodePos": ""
              },
              {
                "nama": "Sumuradem Timur",
                "kodePos": ""
              },
              {
                "nama": "Karanglayung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gantar",
            "kelurahan": [
              {
                "nama": "Bantarwaru",
                "kodePos": ""
              },
              {
                "nama": "Sanca",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Gantar",
                "kodePos": ""
              },
              {
                "nama": "Situraja",
                "kodePos": ""
              },
              {
                "nama": "Balareja",
                "kodePos": ""
              },
              {
                "nama": "Mekarwaru",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Terisi",
            "kelurahan": [
              {
                "nama": "Cikawung",
                "kodePos": ""
              },
              {
                "nama": "Jatimulya",
                "kodePos": ""
              },
              {
                "nama": "Jatimunggul",
                "kodePos": ""
              },
              {
                "nama": "Plosokerep",
                "kodePos": ""
              },
              {
                "nama": "Rajasinga",
                "kodePos": ""
              },
              {
                "nama": "Karangasem",
                "kodePos": ""
              },
              {
                "nama": "Cibereng",
                "kodePos": ""
              },
              {
                "nama": "Kendayakan",
                "kodePos": ""
              },
              {
                "nama": "Manggungan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukagumiwang",
            "kelurahan": [
              {
                "nama": "Cibeber",
                "kodePos": ""
              },
              {
                "nama": "Bondan",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Sukagumiwang",
                "kodePos": ""
              },
              {
                "nama": "Tersana",
                "kodePos": ""
              },
              {
                "nama": "Cadang Pinggan",
                "kodePos": ""
              },
              {
                "nama": "Gedangan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kedokan Bunder",
            "kelurahan": [
              {
                "nama": "Cangkingan",
                "kodePos": ""
              },
              {
                "nama": "Jayawinangun",
                "kodePos": ""
              },
              {
                "nama": "Kedokan Agung",
                "kodePos": ""
              },
              {
                "nama": "Kedokanbunder",
                "kodePos": ""
              },
              {
                "nama": "Kedokanbunder Wetan",
                "kodePos": ""
              },
              {
                "nama": "Kaplongan",
                "kodePos": ""
              },
              {
                "nama": "Jayalaksana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pasekan",
            "kelurahan": [
              {
                "nama": "Brondong",
                "kodePos": ""
              },
              {
                "nama": "Pabeanilir",
                "kodePos": ""
              },
              {
                "nama": "Pagirikan",
                "kodePos": ""
              },
              {
                "nama": "Pasekan",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Totoran",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tukdana",
            "kelurahan": [
              {
                "nama": "Bodas",
                "kodePos": ""
              },
              {
                "nama": "Gadel",
                "kodePos": ""
              },
              {
                "nama": "Rancajawat",
                "kodePos": ""
              },
              {
                "nama": "Kerticala",
                "kodePos": ""
              },
              {
                "nama": "Cangko",
                "kodePos": ""
              },
              {
                "nama": "Karangkerta",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Lajer",
                "kodePos": ""
              },
              {
                "nama": "Tukdana",
                "kodePos": ""
              },
              {
                "nama": "Sukadana",
                "kodePos": ""
              },
              {
                "nama": "Pagedangan",
                "kodePos": ""
              },
              {
                "nama": "Sukaperna",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Patrol",
            "kelurahan": [
              {
                "nama": "Limpas",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Patrol Baru",
                "kodePos": ""
              },
              {
                "nama": "Patrol Lor",
                "kodePos": ""
              },
              {
                "nama": "Patrol",
                "kodePos": ""
              },
              {
                "nama": "Bugel",
                "kodePos": ""
              },
              {
                "nama": "Arjasari",
                "kodePos": ""
              },
              {
                "nama": "Sukahaji",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Subang",
        "kecamatan": [
          {
            "nama": "Sagalaherang",
            "kelurahan": [
              {
                "nama": "Sukamandi",
                "kodePos": ""
              },
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Sagalaherang Kidul",
                "kodePos": ""
              },
              {
                "nama": "Dayeuh Kolot",
                "kodePos": ""
              },
              {
                "nama": "Leles",
                "kodePos": ""
              },
              {
                "nama": "Curugagung",
                "kodePos": ""
              },
              {
                "nama": "Sagalaherang Kaler",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisalak",
            "kelurahan": [
              {
                "nama": "Cupunagara",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu",
                "kodePos": ""
              },
              {
                "nama": "Gardusayang",
                "kodePos": ""
              },
              {
                "nama": "Mayang",
                "kodePos": ""
              },
              {
                "nama": "Sukakerti",
                "kodePos": ""
              },
              {
                "nama": "Darmaga",
                "kodePos": ""
              },
              {
                "nama": "Cisalak",
                "kodePos": ""
              },
              {
                "nama": "Cigadog",
                "kodePos": ""
              },
              {
                "nama": "Pakuhaji",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Subang",
            "kelurahan": [
              {
                "nama": "Parung",
                "kodePos": ""
              },
              {
                "nama": "Cigadung",
                "kodePos": ""
              },
              {
                "nama": "Pasirkareumbi",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Soklat",
                "kodePos": ""
              },
              {
                "nama": "Sukamelang",
                "kodePos": ""
              },
              {
                "nama": "Dangdeur",
                "kodePos": ""
              },
              {
                "nama": "Wanareja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kalijati",
            "kelurahan": [
              {
                "nama": "Marengmang",
                "kodePos": ""
              },
              {
                "nama": "Kalijati Timur",
                "kodePos": ""
              },
              {
                "nama": "Kaliangsana",
                "kodePos": ""
              },
              {
                "nama": "Kalijati Barat",
                "kodePos": ""
              },
              {
                "nama": "Tanggulun Timur",
                "kodePos": ""
              },
              {
                "nama": "Tanggulun Barat",
                "kodePos": ""
              },
              {
                "nama": "Caracas",
                "kodePos": ""
              },
              {
                "nama": "Ciruluk",
                "kodePos": ""
              },
              {
                "nama": "Jalupang",
                "kodePos": ""
              },
              {
                "nama": "Banggalamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pabuaran",
            "kelurahan": [
              {
                "nama": "Cihambulu",
                "kodePos": ""
              },
              {
                "nama": "Siluman",
                "kodePos": ""
              },
              {
                "nama": "Pringkasap",
                "kodePos": ""
              },
              {
                "nama": "Pabuaran",
                "kodePos": ""
              },
              {
                "nama": "Karanghegar",
                "kodePos": ""
              },
              {
                "nama": "Salamjaya",
                "kodePos": ""
              },
              {
                "nama": "Kadawung",
                "kodePos": ""
              },
              {
                "nama": "Balebandung Jaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Purwadadi",
            "kelurahan": [
              {
                "nama": "Wanakerta",
                "kodePos": ""
              },
              {
                "nama": "Pagon",
                "kodePos": ""
              },
              {
                "nama": "Prapatan",
                "kodePos": ""
              },
              {
                "nama": "Purwadadi",
                "kodePos": ""
              },
              {
                "nama": "Belendung",
                "kodePos": ""
              },
              {
                "nama": "Koranji",
                "kodePos": ""
              },
              {
                "nama": "Panyingkiran",
                "kodePos": ""
              },
              {
                "nama": "Pasirbungur",
                "kodePos": ""
              },
              {
                "nama": "Purwadadi Barat",
                "kodePos": ""
              },
              {
                "nama": "Rancamahi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pagaden",
            "kelurahan": [
              {
                "nama": "Gunungsembung",
                "kodePos": ""
              },
              {
                "nama": "Gembor",
                "kodePos": ""
              },
              {
                "nama": "Kamarung",
                "kodePos": ""
              },
              {
                "nama": "Gambarsari",
                "kodePos": ""
              },
              {
                "nama": "Pagaden",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Sumbersari",
                "kodePos": ""
              },
              {
                "nama": "Gunungsari",
                "kodePos": ""
              },
              {
                "nama": "Jabong",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Binong",
            "kelurahan": [
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Kihiyang",
                "kodePos": ""
              },
              {
                "nama": "Binong",
                "kodePos": ""
              },
              {
                "nama": "Kediri",
                "kodePos": ""
              },
              {
                "nama": "Citrajaya",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Karangwangi",
                "kodePos": ""
              },
              {
                "nama": "Nanggerang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciasem",
            "kelurahan": [
              {
                "nama": "Ciasem Girang",
                "kodePos": ""
              },
              {
                "nama": "Ciasem Tengah",
                "kodePos": ""
              },
              {
                "nama": "Dukuh",
                "kodePos": ""
              },
              {
                "nama": "Ciasem Hilir",
                "kodePos": ""
              },
              {
                "nama": "Sukahaji",
                "kodePos": ""
              },
              {
                "nama": "Sukamandijaya",
                "kodePos": ""
              },
              {
                "nama": "Ciasem Baru",
                "kodePos": ""
              },
              {
                "nama": "Pinangsari",
                "kodePos": ""
              },
              {
                "nama": "Jatibaru",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pusakanagara",
            "kelurahan": [
              {
                "nama": "Pusakaratu",
                "kodePos": ""
              },
              {
                "nama": "Gempol",
                "kodePos": ""
              },
              {
                "nama": "Kalentambo",
                "kodePos": ""
              },
              {
                "nama": "Patimban",
                "kodePos": ""
              },
              {
                "nama": "Rancadaka",
                "kodePos": ""
              },
              {
                "nama": "Kotasari",
                "kodePos": ""
              },
              {
                "nama": "Mundusari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pamanukan",
            "kelurahan": [
              {
                "nama": "Rancasari",
                "kodePos": ""
              },
              {
                "nama": "Rancahilir",
                "kodePos": ""
              },
              {
                "nama": "Pamanukan",
                "kodePos": ""
              },
              {
                "nama": "Pamanukan Hilir",
                "kodePos": ""
              },
              {
                "nama": "Pamanukan Sebrang",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Lengkongjaya",
                "kodePos": ""
              },
              {
                "nama": "Bongas",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jalancagak",
            "kelurahan": [
              {
                "nama": "Curugrendeng",
                "kodePos": ""
              },
              {
                "nama": "Tambakan",
                "kodePos": ""
              },
              {
                "nama": "Bunihayu",
                "kodePos": ""
              },
              {
                "nama": "Kumpay",
                "kodePos": ""
              },
              {
                "nama": "Sarireja",
                "kodePos": ""
              },
              {
                "nama": "Tambakmekar",
                "kodePos": ""
              },
              {
                "nama": "Jalancagak",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Blanakan",
            "kelurahan": [
              {
                "nama": "Tanjungtiga",
                "kodePos": ""
              },
              {
                "nama": "Muara",
                "kodePos": ""
              },
              {
                "nama": "Blanakan",
                "kodePos": ""
              },
              {
                "nama": "Rawameneng",
                "kodePos": ""
              },
              {
                "nama": "Cilamayagirang",
                "kodePos": ""
              },
              {
                "nama": "Jayamukti",
                "kodePos": ""
              },
              {
                "nama": "Cilamayahilir",
                "kodePos": ""
              },
              {
                "nama": "Rawamekar",
                "kodePos": ""
              },
              {
                "nama": "Langensari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tanjungsiang",
            "kelurahan": [
              {
                "nama": "Buniara",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsiang",
                "kodePos": ""
              },
              {
                "nama": "Cimeuhmal",
                "kodePos": ""
              },
              {
                "nama": "Sirap",
                "kodePos": ""
              },
              {
                "nama": "Kawungluwuk",
                "kodePos": ""
              },
              {
                "nama": "Cibuluh",
                "kodePos": ""
              },
              {
                "nama": "Sindanglaya",
                "kodePos": ""
              },
              {
                "nama": "Rancamanggung",
                "kodePos": ""
              },
              {
                "nama": "Cikawung",
                "kodePos": ""
              },
              {
                "nama": "Gandasoli",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Compreng",
            "kelurahan": [
              {
                "nama": "Jatimulya",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Jatireja",
                "kodePos": ""
              },
              {
                "nama": "Compreng",
                "kodePos": ""
              },
              {
                "nama": "Kalensari",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Kiarasari",
                "kodePos": ""
              },
              {
                "nama": "Sukadana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Patokbeusi",
            "kelurahan": [
              {
                "nama": "Rancabango",
                "kodePos": ""
              },
              {
                "nama": "Tanjungrasa",
                "kodePos": ""
              },
              {
                "nama": "Ciberes",
                "kodePos": ""
              },
              {
                "nama": "Jatiragas Hilir",
                "kodePos": ""
              },
              {
                "nama": "Tambakjati",
                "kodePos": ""
              },
              {
                "nama": "Rancajaya",
                "kodePos": ""
              },
              {
                "nama": "Gempolsari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungrasa Kidul",
                "kodePos": ""
              },
              {
                "nama": "Rancaasih",
                "kodePos": ""
              },
              {
                "nama": "Rancamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibogo",
            "kelurahan": [
              {
                "nama": "Sumurbarang",
                "kodePos": ""
              },
              {
                "nama": "Cibogo",
                "kodePos": ""
              },
              {
                "nama": "Cinangsi",
                "kodePos": ""
              },
              {
                "nama": "Padaasih",
                "kodePos": ""
              },
              {
                "nama": "Sadawarna",
                "kodePos": ""
              },
              {
                "nama": "Majasari",
                "kodePos": ""
              },
              {
                "nama": "Cisaga",
                "kodePos": ""
              },
              {
                "nama": "Belendung",
                "kodePos": ""
              },
              {
                "nama": "Cibalandong Jaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipunagara",
            "kelurahan": [
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Sidamulya",
                "kodePos": ""
              },
              {
                "nama": "Tanjung",
                "kodePos": ""
              },
              {
                "nama": "Jati",
                "kodePos": ""
              },
              {
                "nama": "Simpar",
                "kodePos": ""
              },
              {
                "nama": "Parigimulya",
                "kodePos": ""
              },
              {
                "nama": "Sidajaya",
                "kodePos": ""
              },
              {
                "nama": "Padamulya",
                "kodePos": ""
              },
              {
                "nama": "Kosambi",
                "kodePos": ""
              },
              {
                "nama": "Manyingsal",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cijambe",
            "kelurahan": [
              {
                "nama": "Gunungtua",
                "kodePos": ""
              },
              {
                "nama": "Cijambe",
                "kodePos": ""
              },
              {
                "nama": "Cirangkong",
                "kodePos": ""
              },
              {
                "nama": "Cimenteng",
                "kodePos": ""
              },
              {
                "nama": "Bantarsari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungwangi",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipeundeuy",
            "kelurahan": [
              {
                "nama": "Karangmukti",
                "kodePos": ""
              },
              {
                "nama": "Cimayasari",
                "kodePos": ""
              },
              {
                "nama": "Lengkong",
                "kodePos": ""
              },
              {
                "nama": "Cipeundeuy",
                "kodePos": ""
              },
              {
                "nama": "Wantilan",
                "kodePos": ""
              },
              {
                "nama": "Kosar",
                "kodePos": ""
              },
              {
                "nama": "Sawangan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Legonkulon",
            "kelurahan": [
              {
                "nama": "Tegalurung",
                "kodePos": ""
              },
              {
                "nama": "Bobos",
                "kodePos": ""
              },
              {
                "nama": "Legonkulon",
                "kodePos": ""
              },
              {
                "nama": "Mayangan",
                "kodePos": ""
              },
              {
                "nama": "Legonwetan",
                "kodePos": ""
              },
              {
                "nama": "Pangarengan",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikaum",
            "kelurahan": [
              {
                "nama": "Kawunganten",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Cikaum Barat",
                "kodePos": ""
              },
              {
                "nama": "Cikaum Timur",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari Barat",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari Timur",
                "kodePos": ""
              },
              {
                "nama": "Gandasari",
                "kodePos": ""
              },
              {
                "nama": "Pasirmuncang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Serangpanjang",
            "kelurahan": [
              {
                "nama": "Cijengkol",
                "kodePos": ""
              },
              {
                "nama": "Talagasari",
                "kodePos": ""
              },
              {
                "nama": "Cintamekar",
                "kodePos": ""
              },
              {
                "nama": "Ponggang",
                "kodePos": ""
              },
              {
                "nama": "Cikujang",
                "kodePos": ""
              },
              {
                "nama": "Cipancar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukasari",
            "kelurahan": [
              {
                "nama": "Anggasari",
                "kodePos": ""
              },
              {
                "nama": "Batangsari",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Mandalawangi",
                "kodePos": ""
              },
              {
                "nama": "Curugreja",
                "kodePos": ""
              },
              {
                "nama": "Sukareja",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tambakdahan",
            "kelurahan": [
              {
                "nama": "Tanjungrasa",
                "kodePos": ""
              },
              {
                "nama": "Wanajaya",
                "kodePos": ""
              },
              {
                "nama": "Gardumukti",
                "kodePos": ""
              },
              {
                "nama": "Mariuk",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Tambakdahan",
                "kodePos": ""
              },
              {
                "nama": "Rancaudik",
                "kodePos": ""
              },
              {
                "nama": "Bojongkeding",
                "kodePos": ""
              },
              {
                "nama": "Bojonegara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kasomalang",
            "kelurahan": [
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              },
              {
                "nama": "Bojongloa",
                "kodePos": ""
              },
              {
                "nama": "Sukamelang",
                "kodePos": ""
              },
              {
                "nama": "Tenjolaya",
                "kodePos": ""
              },
              {
                "nama": "Kasomalang Wetan",
                "kodePos": ""
              },
              {
                "nama": "Kasomalang Kulon",
                "kodePos": ""
              },
              {
                "nama": "Cimanglid",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Dawuan",
            "kelurahan": [
              {
                "nama": "Manyeti",
                "kodePos": ""
              },
              {
                "nama": "Rawalele",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Situsari",
                "kodePos": ""
              },
              {
                "nama": "Dawuan Kaler",
                "kodePos": ""
              },
              {
                "nama": "Dawuan Kidul",
                "kodePos": ""
              },
              {
                "nama": "Cisampih",
                "kodePos": ""
              },
              {
                "nama": "Margasari",
                "kodePos": ""
              },
              {
                "nama": "Batusari",
                "kodePos": ""
              },
              {
                "nama": "Jambelaer",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pagaden Barat",
            "kelurahan": [
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Bendungan",
                "kodePos": ""
              },
              {
                "nama": "Munjul",
                "kodePos": ""
              },
              {
                "nama": "Margahayu",
                "kodePos": ""
              },
              {
                "nama": "Pangsor",
                "kodePos": ""
              },
              {
                "nama": "Sumurgintung",
                "kodePos": ""
              },
              {
                "nama": "Balingbing",
                "kodePos": ""
              },
              {
                "nama": "Cidahu",
                "kodePos": ""
              },
              {
                "nama": "Cidadap",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciater",
            "kelurahan": [
              {
                "nama": "Cisaat",
                "kodePos": ""
              },
              {
                "nama": "Ciater",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              },
              {
                "nama": "Cibeusi",
                "kodePos": ""
              },
              {
                "nama": "Cibitung",
                "kodePos": ""
              },
              {
                "nama": "Palasari",
                "kodePos": ""
              },
              {
                "nama": "Sanca",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pusakajaya",
            "kelurahan": [
              {
                "nama": "Kebondanas",
                "kodePos": ""
              },
              {
                "nama": "Pusakajaya",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Bojongtengah",
                "kodePos": ""
              },
              {
                "nama": "Bojongjaya",
                "kodePos": ""
              },
              {
                "nama": "Cigugur",
                "kodePos": ""
              },
              {
                "nama": "Cigugur Kaler",
                "kodePos": ""
              },
              {
                "nama": "Rangdu",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Purwakarta",
        "kecamatan": [
          {
            "nama": "Purwakarta",
            "kelurahan": [
              {
                "nama": "Nagri Kidul",
                "kodePos": ""
              },
              {
                "nama": "Nagri Kaler",
                "kodePos": ""
              },
              {
                "nama": "Nagri Tengah",
                "kodePos": ""
              },
              {
                "nama": "Sindangkasih",
                "kodePos": ""
              },
              {
                "nama": "Cipaisan",
                "kodePos": ""
              },
              {
                "nama": "Purwamekar",
                "kodePos": ""
              },
              {
                "nama": "Ciseureuh",
                "kodePos": ""
              },
              {
                "nama": "Tegalmunjul",
                "kodePos": ""
              },
              {
                "nama": "Munjuljaya",
                "kodePos": ""
              },
              {
                "nama": "Citalang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Campaka",
            "kelurahan": [
              {
                "nama": "Campaka",
                "kodePos": ""
              },
              {
                "nama": "Campakasari",
                "kodePos": ""
              },
              {
                "nama": "Benteng",
                "kodePos": ""
              },
              {
                "nama": "Cirende",
                "kodePos": ""
              },
              {
                "nama": "Cikumpay",
                "kodePos": ""
              },
              {
                "nama": "Cijaya",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Cimahi",
                "kodePos": ""
              },
              {
                "nama": "Cijunti",
                "kodePos": ""
              },
              {
                "nama": "Cisaat",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatiluhur",
            "kelurahan": [
              {
                "nama": "Cikaobandung",
                "kodePos": ""
              },
              {
                "nama": "Jatimekar",
                "kodePos": ""
              },
              {
                "nama": "Jatiluhur",
                "kodePos": ""
              },
              {
                "nama": "Cilegong",
                "kodePos": ""
              },
              {
                "nama": "Kembangkuning",
                "kodePos": ""
              },
              {
                "nama": "Cibinong",
                "kodePos": ""
              },
              {
                "nama": "Bunder",
                "kodePos": ""
              },
              {
                "nama": "Mekargalih",
                "kodePos": ""
              },
              {
                "nama": "Cisalada",
                "kodePos": ""
              },
              {
                "nama": "Parakanlima",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Plered",
            "kelurahan": [
              {
                "nama": "Plered",
                "kodePos": ""
              },
              {
                "nama": "Palinggihan",
                "kodePos": ""
              },
              {
                "nama": "Cibogohilir",
                "kodePos": ""
              },
              {
                "nama": "Linggarsari",
                "kodePos": ""
              },
              {
                "nama": "Gandasoli",
                "kodePos": ""
              },
              {
                "nama": "Citeko",
                "kodePos": ""
              },
              {
                "nama": "Liunggunung",
                "kodePos": ""
              },
              {
                "nama": "Rawasari",
                "kodePos": ""
              },
              {
                "nama": "Anjun",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Babakansari",
                "kodePos": ""
              },
              {
                "nama": "Gandamekar",
                "kodePos": ""
              },
              {
                "nama": "Citekokaler",
                "kodePos": ""
              },
              {
                "nama": "Pamoyanan",
                "kodePos": ""
              },
              {
                "nama": "Sempur",
                "kodePos": ""
              },
              {
                "nama": "Cibogo Girang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukatani",
            "kelurahan": [
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Malangnengah",
                "kodePos": ""
              },
              {
                "nama": "Cilalawi",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cipicung",
                "kodePos": ""
              },
              {
                "nama": "Cianting Utara",
                "kodePos": ""
              },
              {
                "nama": "Cianting",
                "kodePos": ""
              },
              {
                "nama": "Pasirmunjul",
                "kodePos": ""
              },
              {
                "nama": "Tajursindang",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Cijantung",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Panyindangan",
                "kodePos": ""
              },
              {
                "nama": "Sindanglaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Darangdan",
            "kelurahan": [
              {
                "nama": "Darangdan",
                "kodePos": ""
              },
              {
                "nama": "Depok",
                "kodePos": ""
              },
              {
                "nama": "Cilingga",
                "kodePos": ""
              },
              {
                "nama": "Nangewer",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Linggasari",
                "kodePos": ""
              },
              {
                "nama": "Sawit",
                "kodePos": ""
              },
              {
                "nama": "Linggamukti",
                "kodePos": ""
              },
              {
                "nama": "Gununghejo",
                "kodePos": ""
              },
              {
                "nama": "Pasirangin",
                "kodePos": ""
              },
              {
                "nama": "Legoksari",
                "kodePos": ""
              },
              {
                "nama": "Sirnamanah",
                "kodePos": ""
              },
              {
                "nama": "Sadarkarya",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Nagrak",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Maniis",
            "kelurahan": [
              {
                "nama": "Gunungkarung",
                "kodePos": ""
              },
              {
                "nama": "Citamiang",
                "kodePos": ""
              },
              {
                "nama": "Sinargalih",
                "kodePos": ""
              },
              {
                "nama": "Tegaldatar",
                "kodePos": ""
              },
              {
                "nama": "Cijati",
                "kodePos": ""
              },
              {
                "nama": "Ciramahilir",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Pasirjambu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tegalwaru",
            "kelurahan": [
              {
                "nama": "Batutumpang",
                "kodePos": ""
              },
              {
                "nama": "Citalang",
                "kodePos": ""
              },
              {
                "nama": "Tegalwaru",
                "kodePos": ""
              },
              {
                "nama": "Tegalsari",
                "kodePos": ""
              },
              {
                "nama": "Warungjeruk",
                "kodePos": ""
              },
              {
                "nama": "Galumpit",
                "kodePos": ""
              },
              {
                "nama": "Sukahaji",
                "kodePos": ""
              },
              {
                "nama": "Karoya",
                "kodePos": ""
              },
              {
                "nama": "Cadassari",
                "kodePos": ""
              },
              {
                "nama": "Cadasmekar",
                "kodePos": ""
              },
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Wanayasa",
            "kelurahan": [
              {
                "nama": "Wanayasa",
                "kodePos": ""
              },
              {
                "nama": "Sukadami",
                "kodePos": ""
              },
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Simpang",
                "kodePos": ""
              },
              {
                "nama": "Nagrog",
                "kodePos": ""
              },
              {
                "nama": "Cibuntu",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Nangerang",
                "kodePos": ""
              },
              {
                "nama": "Ciawi",
                "kodePos": ""
              },
              {
                "nama": "Sumurugul",
                "kodePos": ""
              },
              {
                "nama": "Raharja",
                "kodePos": ""
              },
              {
                "nama": "Sakambang",
                "kodePos": ""
              },
              {
                "nama": "Taringgul Tonggoh",
                "kodePos": ""
              },
              {
                "nama": "Legok Huni",
                "kodePos": ""
              },
              {
                "nama": "Taringgul Tengah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pasawahan",
            "kelurahan": [
              {
                "nama": "Pasawahananyar",
                "kodePos": ""
              },
              {
                "nama": "Pasawahan",
                "kodePos": ""
              },
              {
                "nama": "Sawahkulon",
                "kodePos": ""
              },
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Cidahu",
                "kodePos": ""
              },
              {
                "nama": "Pasawahankidul",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Lebakanyar",
                "kodePos": ""
              },
              {
                "nama": "Selaawi",
                "kodePos": ""
              },
              {
                "nama": "Margasari",
                "kodePos": ""
              },
              {
                "nama": "Warungkadu",
                "kodePos": ""
              },
              {
                "nama": "Cihuni",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojong",
            "kelurahan": [
              {
                "nama": "Bojong Barat",
                "kodePos": ""
              },
              {
                "nama": "Bojong Timur",
                "kodePos": ""
              },
              {
                "nama": "Cikeris",
                "kodePos": ""
              },
              {
                "nama": "Cihanjawar",
                "kodePos": ""
              },
              {
                "nama": "Cipeundeuy",
                "kodePos": ""
              },
              {
                "nama": "Cileunca",
                "kodePos": ""
              },
              {
                "nama": "Cibingbin",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Pangkalan",
                "kodePos": ""
              },
              {
                "nama": "Pawenang",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Sindangpanon",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Babakancikao",
            "kelurahan": [
              {
                "nama": "Cilangkap",
                "kodePos": ""
              },
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Babakancikao",
                "kodePos": ""
              },
              {
                "nama": "Kadumekar",
                "kodePos": ""
              },
              {
                "nama": "Maracang",
                "kodePos": ""
              },
              {
                "nama": "Ciwareng",
                "kodePos": ""
              },
              {
                "nama": "Mulyamekar",
                "kodePos": ""
              },
              {
                "nama": "Cigelam",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bungursari",
            "kelurahan": [
              {
                "nama": "Ciwangi",
                "kodePos": ""
              },
              {
                "nama": "Cibening",
                "kodePos": ""
              },
              {
                "nama": "Bungursari",
                "kodePos": ""
              },
              {
                "nama": "Dangdeur",
                "kodePos": ""
              },
              {
                "nama": "Cibungur",
                "kodePos": ""
              },
              {
                "nama": "Wanakerta",
                "kodePos": ""
              },
              {
                "nama": "Cinangka",
                "kodePos": ""
              },
              {
                "nama": "Cikopo",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Karangmukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibatu",
            "kelurahan": [
              {
                "nama": "Cibatu",
                "kodePos": ""
              },
              {
                "nama": "Cilandak",
                "kodePos": ""
              },
              {
                "nama": "Karyamekar",
                "kodePos": ""
              },
              {
                "nama": "Cipinang",
                "kodePos": ""
              },
              {
                "nama": "Ciparungsari",
                "kodePos": ""
              },
              {
                "nama": "Cirangkong",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Cibukamanah",
                "kodePos": ""
              },
              {
                "nama": "Wanawali",
                "kodePos": ""
              },
              {
                "nama": "Cipancur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukasari",
            "kelurahan": [
              {
                "nama": "Kutamanah",
                "kodePos": ""
              },
              {
                "nama": "Kertamanah",
                "kodePos": ""
              },
              {
                "nama": "Ciririp",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Parungbanteng",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pondoksalam",
            "kelurahan": [
              {
                "nama": "Parakansalam",
                "kodePos": ""
              },
              {
                "nama": "Pondokbungur",
                "kodePos": ""
              },
              {
                "nama": "Salem",
                "kodePos": ""
              },
              {
                "nama": "Galudra",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Salammulya",
                "kodePos": ""
              },
              {
                "nama": "Salamjaya",
                "kodePos": ""
              },
              {
                "nama": "Bungurjaya",
                "kodePos": ""
              },
              {
                "nama": "Gurudug",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Situ",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kiarapedes",
            "kelurahan": [
              {
                "nama": "Kiarapedes",
                "kodePos": ""
              },
              {
                "nama": "Ciracas",
                "kodePos": ""
              },
              {
                "nama": "Parakangarokgek",
                "kodePos": ""
              },
              {
                "nama": "Taringgul Landeuh",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Gardu",
                "kodePos": ""
              },
              {
                "nama": "Cibeber",
                "kodePos": ""
              },
              {
                "nama": "Pusakamulya",
                "kodePos": ""
              },
              {
                "nama": "Sumbersari",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Karawang",
        "kecamatan": [
          {
            "nama": "Karawang Barat",
            "kelurahan": [
              {
                "nama": "Karawang Kulon",
                "kodePos": ""
              },
              {
                "nama": "Adiarsa Barat",
                "kodePos": ""
              },
              {
                "nama": "Tanjungpura",
                "kodePos": ""
              },
              {
                "nama": "Tanjungmekar",
                "kodePos": ""
              },
              {
                "nama": "Tunggakjati",
                "kodePos": ""
              },
              {
                "nama": "Karangpawitan",
                "kodePos": ""
              },
              {
                "nama": "Nagasari",
                "kodePos": ""
              },
              {
                "nama": "Mekarjati",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pangkalan",
            "kelurahan": [
              {
                "nama": "Ciptasari",
                "kodePos": ""
              },
              {
                "nama": "Tamanmekar",
                "kodePos": ""
              },
              {
                "nama": "Tamansari",
                "kodePos": ""
              },
              {
                "nama": "Jatilaksana",
                "kodePos": ""
              },
              {
                "nama": "Cintaasih",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Mulangsari",
                "kodePos": ""
              },
              {
                "nama": "Medalsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Telukjambe Timur",
            "kelurahan": [
              {
                "nama": "Telukjambe",
                "kodePos": ""
              },
              {
                "nama": "Sukaharja",
                "kodePos": ""
              },
              {
                "nama": "Sirnabaya",
                "kodePos": ""
              },
              {
                "nama": "Puseurjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Wadas",
                "kodePos": ""
              },
              {
                "nama": "Purwadana",
                "kodePos": ""
              },
              {
                "nama": "Sukamakmur",
                "kodePos": ""
              },
              {
                "nama": "Pinayungan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ciampel",
            "kelurahan": [
              {
                "nama": "Kutapohaci",
                "kodePos": ""
              },
              {
                "nama": "Parungmulya",
                "kodePos": ""
              },
              {
                "nama": "Kutamekar",
                "kodePos": ""
              },
              {
                "nama": "Kutanegara",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Mulyasejati",
                "kodePos": ""
              },
              {
                "nama": "Tegallega",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Klari",
            "kelurahan": [
              {
                "nama": "Duren",
                "kodePos": ""
              },
              {
                "nama": "Pancawati",
                "kodePos": ""
              },
              {
                "nama": "Walahar",
                "kodePos": ""
              },
              {
                "nama": "Kiarapayung",
                "kodePos": ""
              },
              {
                "nama": "Sumurkondang",
                "kodePos": ""
              },
              {
                "nama": "Cibalongsari",
                "kodePos": ""
              },
              {
                "nama": "Klari",
                "kodePos": ""
              },
              {
                "nama": "Belendung",
                "kodePos": ""
              },
              {
                "nama": "Anggadita",
                "kodePos": ""
              },
              {
                "nama": "Gintungkerta",
                "kodePos": ""
              },
              {
                "nama": "Curug",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Cimahi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rengasdengklok",
            "kelurahan": [
              {
                "nama": "Rengasdengklok Selatan",
                "kodePos": ""
              },
              {
                "nama": "Rengasdengklok Utara",
                "kodePos": ""
              },
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Dewisari",
                "kodePos": ""
              },
              {
                "nama": "Amansari",
                "kodePos": ""
              },
              {
                "nama": "Karyasari",
                "kodePos": ""
              },
              {
                "nama": "Dukuhkarya",
                "kodePos": ""
              },
              {
                "nama": "Kalangsari",
                "kodePos": ""
              },
              {
                "nama": "Kalangsurya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kutawaluya",
            "kelurahan": [
              {
                "nama": "Waluya",
                "kodePos": ""
              },
              {
                "nama": "Mulyajaya",
                "kodePos": ""
              },
              {
                "nama": "Kutakarya",
                "kodePos": ""
              },
              {
                "nama": "Kutagandok",
                "kodePos": ""
              },
              {
                "nama": "Kutamukti",
                "kodePos": ""
              },
              {
                "nama": "Kutajaya",
                "kodePos": ""
              },
              {
                "nama": "Sampalan",
                "kodePos": ""
              },
              {
                "nama": "Sindangmulya",
                "kodePos": ""
              },
              {
                "nama": "Sindangmukti",
                "kodePos": ""
              },
              {
                "nama": "Kutaraja",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangkarya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Batujaya",
            "kelurahan": [
              {
                "nama": "Batujaya",
                "kodePos": ""
              },
              {
                "nama": "Telukambulu",
                "kodePos": ""
              },
              {
                "nama": "Telukbango",
                "kodePos": ""
              },
              {
                "nama": "Karyabhakti",
                "kodePos": ""
              },
              {
                "nama": "Baturaden",
                "kodePos": ""
              },
              {
                "nama": "Segaran",
                "kodePos": ""
              },
              {
                "nama": "Segarjaya",
                "kodePos": ""
              },
              {
                "nama": "Kutaampel",
                "kodePos": ""
              },
              {
                "nama": "Karyamulya",
                "kodePos": ""
              },
              {
                "nama": "Karyamakmur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tirtajaya",
            "kelurahan": [
              {
                "nama": "Sabajaya",
                "kodePos": ""
              },
              {
                "nama": "Pisangsambo",
                "kodePos": ""
              },
              {
                "nama": "Gempolkarya",
                "kodePos": ""
              },
              {
                "nama": "Medankarya",
                "kodePos": ""
              },
              {
                "nama": "Tambaksumur",
                "kodePos": ""
              },
              {
                "nama": "Tambaksari",
                "kodePos": ""
              },
              {
                "nama": "Sumurlaban",
                "kodePos": ""
              },
              {
                "nama": "Srijaya",
                "kodePos": ""
              },
              {
                "nama": "Kutamakmur",
                "kodePos": ""
              },
              {
                "nama": "Bolang",
                "kodePos": ""
              },
              {
                "nama": "Srikamulyan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pedes",
            "kelurahan": [
              {
                "nama": "Payungsari",
                "kodePos": ""
              },
              {
                "nama": "Karangjaya",
                "kodePos": ""
              },
              {
                "nama": "Kertaraharja",
                "kodePos": ""
              },
              {
                "nama": "Sungaibuntu",
                "kodePos": ""
              },
              {
                "nama": "Dongkal",
                "kodePos": ""
              },
              {
                "nama": "Kertamulya",
                "kodePos": ""
              },
              {
                "nama": "Puspasari",
                "kodePos": ""
              },
              {
                "nama": "Labanjaya",
                "kodePos": ""
              },
              {
                "nama": "Jatimulya",
                "kodePos": ""
              },
              {
                "nama": "Rangdumulya",
                "kodePos": ""
              },
              {
                "nama": "Kendaljaya",
                "kodePos": ""
              },
              {
                "nama": "Malangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibuaya",
            "kelurahan": [
              {
                "nama": "Pajaten",
                "kodePos": ""
              },
              {
                "nama": "Cibuaya",
                "kodePos": ""
              },
              {
                "nama": "Kertarahayu",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Kedungjeruk",
                "kodePos": ""
              },
              {
                "nama": "Kalidungjaya",
                "kodePos": ""
              },
              {
                "nama": "Sedari",
                "kodePos": ""
              },
              {
                "nama": "Cemarajaya",
                "kodePos": ""
              },
              {
                "nama": "Jayamulya",
                "kodePos": ""
              },
              {
                "nama": "Kedungjaya",
                "kodePos": ""
              },
              {
                "nama": "Gebangjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pakisjaya",
            "kelurahan": [
              {
                "nama": "Tanjungmekar",
                "kodePos": ""
              },
              {
                "nama": "Telagajaya",
                "kodePos": ""
              },
              {
                "nama": "Telukbuyung",
                "kodePos": ""
              },
              {
                "nama": "Tanahbaru",
                "kodePos": ""
              },
              {
                "nama": "Solokan",
                "kodePos": ""
              },
              {
                "nama": "Tanjungbungin",
                "kodePos": ""
              },
              {
                "nama": "Telukjaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjungpakis",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikampek",
            "kelurahan": [
              {
                "nama": "Dawuan Timur",
                "kodePos": ""
              },
              {
                "nama": "Kalihurip",
                "kodePos": ""
              },
              {
                "nama": "Cikampek Kota",
                "kodePos": ""
              },
              {
                "nama": "Dawuan Tengah",
                "kodePos": ""
              },
              {
                "nama": "Cikampek Selatan",
                "kodePos": ""
              },
              {
                "nama": "Cikampek Pusaka",
                "kodePos": ""
              },
              {
                "nama": "Cikampek Barat",
                "kodePos": ""
              },
              {
                "nama": "Cikampek Timur",
                "kodePos": ""
              },
              {
                "nama": "Kamojing",
                "kodePos": ""
              },
              {
                "nama": "Dawuan Barat",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatisari",
            "kelurahan": [
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              },
              {
                "nama": "Barugbug",
                "kodePos": ""
              },
              {
                "nama": "Cikalongsari",
                "kodePos": ""
              },
              {
                "nama": "Cirejag",
                "kodePos": ""
              },
              {
                "nama": "Jatibaru",
                "kodePos": ""
              },
              {
                "nama": "Jatiragas",
                "kodePos": ""
              },
              {
                "nama": "Jatiwangi",
                "kodePos": ""
              },
              {
                "nama": "Kalijati",
                "kodePos": ""
              },
              {
                "nama": "Balonggandu",
                "kodePos": ""
              },
              {
                "nama": "Pacing",
                "kodePos": ""
              },
              {
                "nama": "Situdam",
                "kodePos": ""
              },
              {
                "nama": "Sukamekar",
                "kodePos": ""
              },
              {
                "nama": "Telarsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilamaya Wetan",
            "kelurahan": [
              {
                "nama": "Mekarmaya",
                "kodePos": ""
              },
              {
                "nama": "Cilamaya",
                "kodePos": ""
              },
              {
                "nama": "Muara",
                "kodePos": ""
              },
              {
                "nama": "Muarabaru",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Tegalwaru",
                "kodePos": ""
              },
              {
                "nama": "Tegalsari",
                "kodePos": ""
              },
              {
                "nama": "Cikalong",
                "kodePos": ""
              },
              {
                "nama": "Cikarang",
                "kodePos": ""
              },
              {
                "nama": "Rawagempol Wetan",
                "kodePos": ""
              },
              {
                "nama": "Rawagempol Kulon",
                "kodePos": ""
              },
              {
                "nama": "Sukakerta",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tirtamulya",
            "kelurahan": [
              {
                "nama": "Citarik",
                "kodePos": ""
              },
              {
                "nama": "Karangsinom",
                "kodePos": ""
              },
              {
                "nama": "Karangjaya",
                "kodePos": ""
              },
              {
                "nama": "Parakan",
                "kodePos": ""
              },
              {
                "nama": "Parakanmulya",
                "kodePos": ""
              },
              {
                "nama": "Kamurang",
                "kodePos": ""
              },
              {
                "nama": "Cipondoh",
                "kodePos": ""
              },
              {
                "nama": "Kertawaluya",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Tirtasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Telagasari",
            "kelurahan": [
              {
                "nama": "Telagamulya",
                "kodePos": ""
              },
              {
                "nama": "Telagasari",
                "kodePos": ""
              },
              {
                "nama": "Pasirtalaga",
                "kodePos": ""
              },
              {
                "nama": "Cariumulya",
                "kodePos": ""
              },
              {
                "nama": "Pasirmukti",
                "kodePos": ""
              },
              {
                "nama": "Kalibuaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirkamuning",
                "kodePos": ""
              },
              {
                "nama": "Kalijaya",
                "kodePos": ""
              },
              {
                "nama": "Kalisari",
                "kodePos": ""
              },
              {
                "nama": "Cadas Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Cilewo",
                "kodePos": ""
              },
              {
                "nama": "Ciwulan",
                "kodePos": ""
              },
              {
                "nama": "Linggarsari",
                "kodePos": ""
              },
              {
                "nama": "Pulosari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rawamerta",
            "kelurahan": [
              {
                "nama": "Sukamerta",
                "kodePos": ""
              },
              {
                "nama": "Kutawargi",
                "kodePos": ""
              },
              {
                "nama": "Panyingkiran",
                "kodePos": ""
              },
              {
                "nama": "Pasirkaliki",
                "kodePos": ""
              },
              {
                "nama": "Pasirawi",
                "kodePos": ""
              },
              {
                "nama": "Balongsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Sekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Purwamekar",
                "kodePos": ""
              },
              {
                "nama": "Sukapura",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Gombongsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lemahabang",
            "kelurahan": [
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Ciwaringin",
                "kodePos": ""
              },
              {
                "nama": "Waringinkarya",
                "kodePos": ""
              },
              {
                "nama": "Kedawung",
                "kodePos": ""
              },
              {
                "nama": "Karangtanjung",
                "kodePos": ""
              },
              {
                "nama": "Pasirtanjung",
                "kodePos": ""
              },
              {
                "nama": "Lemahabang",
                "kodePos": ""
              },
              {
                "nama": "Lemahmukti",
                "kodePos": ""
              },
              {
                "nama": "Pulojaya",
                "kodePos": ""
              },
              {
                "nama": "Pulokalapa",
                "kodePos": ""
              },
              {
                "nama": "Pulomulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tempuran",
            "kelurahan": [
              {
                "nama": "Pancakarya",
                "kodePos": ""
              },
              {
                "nama": "Dayeuhluhur",
                "kodePos": ""
              },
              {
                "nama": "Lemahduhur",
                "kodePos": ""
              },
              {
                "nama": "Lemahkarya",
                "kodePos": ""
              },
              {
                "nama": "Lemahsubur",
                "kodePos": ""
              },
              {
                "nama": "Lemahmakmur",
                "kodePos": ""
              },
              {
                "nama": "Purwajaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjungjaya",
                "kodePos": ""
              },
              {
                "nama": "Sumberjaya",
                "kodePos": ""
              },
              {
                "nama": "Pagadungan",
                "kodePos": ""
              },
              {
                "nama": "Tempuran",
                "kodePos": ""
              },
              {
                "nama": "Cikuntul",
                "kodePos": ""
              },
              {
                "nama": "Jayanegara",
                "kodePos": ""
              },
              {
                "nama": "Ciparagejaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Majalaya",
            "kelurahan": [
              {
                "nama": "Majalaya",
                "kodePos": ""
              },
              {
                "nama": "Ciranggon",
                "kodePos": ""
              },
              {
                "nama": "Pasirjengkol",
                "kodePos": ""
              },
              {
                "nama": "Sarijaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirmulya",
                "kodePos": ""
              },
              {
                "nama": "Lemahmulya",
                "kodePos": ""
              },
              {
                "nama": "Bengle",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jayakerta",
            "kelurahan": [
              {
                "nama": "Jayamakmur",
                "kodePos": ""
              },
              {
                "nama": "Kemiri",
                "kodePos": ""
              },
              {
                "nama": "Makmurjaya",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Jayakerta",
                "kodePos": ""
              },
              {
                "nama": "Medangasem",
                "kodePos": ""
              },
              {
                "nama": "Ciptamarga",
                "kodePos": ""
              },
              {
                "nama": "Kampungsawah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilamaya Kulon",
            "kelurahan": [
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Tegalurung",
                "kodePos": ""
              },
              {
                "nama": "Langensari",
                "kodePos": ""
              },
              {
                "nama": "Bayur Lor",
                "kodePos": ""
              },
              {
                "nama": "Bayur Kidul",
                "kodePos": ""
              },
              {
                "nama": "Kiara",
                "kodePos": ""
              },
              {
                "nama": "Manggungjaya",
                "kodePos": ""
              },
              {
                "nama": "Sumurgede",
                "kodePos": ""
              },
              {
                "nama": "Muktijaya",
                "kodePos": ""
              },
              {
                "nama": "Pasirukem",
                "kodePos": ""
              },
              {
                "nama": "Pasirjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Banyusari",
            "kelurahan": [
              {
                "nama": "Gembongan",
                "kodePos": ""
              },
              {
                "nama": "Gempol",
                "kodePos": ""
              },
              {
                "nama": "Gempol Kolot",
                "kodePos": ""
              },
              {
                "nama": "Banyuasih",
                "kodePos": ""
              },
              {
                "nama": "Kertaraharja",
                "kodePos": ""
              },
              {
                "nama": "Tanjung",
                "kodePos": ""
              },
              {
                "nama": "Jayamukti",
                "kodePos": ""
              },
              {
                "nama": "Cicinde Utara",
                "kodePos": ""
              },
              {
                "nama": "Cicinde Selatan",
                "kodePos": ""
              },
              {
                "nama": "Mekarasih",
                "kodePos": ""
              },
              {
                "nama": "Talunjaya",
                "kodePos": ""
              },
              {
                "nama": "Pamekaran",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kota Baru",
            "kelurahan": [
              {
                "nama": "Wancimekar",
                "kodePos": ""
              },
              {
                "nama": "Pangulah Selatan",
                "kodePos": ""
              },
              {
                "nama": "Pangulah Utara",
                "kodePos": ""
              },
              {
                "nama": "Pangulah Baru",
                "kodePos": ""
              },
              {
                "nama": "Pucung",
                "kodePos": ""
              },
              {
                "nama": "Jomin Timur",
                "kodePos": ""
              },
              {
                "nama": "Jomin Barat",
                "kodePos": ""
              },
              {
                "nama": "Sarimulya",
                "kodePos": ""
              },
              {
                "nama": "Cikampek Utara",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karawang Timur",
            "kelurahan": [
              {
                "nama": "Karawang Wetan",
                "kodePos": ""
              },
              {
                "nama": "Adiarsa Timur",
                "kodePos": ""
              },
              {
                "nama": "Palumbonsari",
                "kodePos": ""
              },
              {
                "nama": "Plawad",
                "kodePos": ""
              },
              {
                "nama": "Margasari",
                "kodePos": ""
              },
              {
                "nama": "Warungbambu",
                "kodePos": ""
              },
              {
                "nama": "Kondangjaya",
                "kodePos": ""
              },
              {
                "nama": "Tegal Sawah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Telukjambe Barat",
            "kelurahan": [
              {
                "nama": "Margakaya",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              },
              {
                "nama": "Karangligar",
                "kodePos": ""
              },
              {
                "nama": "Mekarmulya",
                "kodePos": ""
              },
              {
                "nama": "Parungsari",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              },
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Wanakerta",
                "kodePos": ""
              },
              {
                "nama": "Wanajaya",
                "kodePos": ""
              },
              {
                "nama": "Mulyajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tegalwaru",
            "kelurahan": [
              {
                "nama": "Cigunungsari",
                "kodePos": ""
              },
              {
                "nama": "Wargasetra",
                "kodePos": ""
              },
              {
                "nama": "Mekarbuana",
                "kodePos": ""
              },
              {
                "nama": "Cintalaksana",
                "kodePos": ""
              },
              {
                "nama": "Cintawargi",
                "kodePos": ""
              },
              {
                "nama": "Cintalanggeng",
                "kodePos": ""
              },
              {
                "nama": "Kutalanggeng",
                "kodePos": ""
              },
              {
                "nama": "Kutamaneuh",
                "kodePos": ""
              },
              {
                "nama": "Cipurwasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Purwasari",
            "kelurahan": [
              {
                "nama": "Darawolong",
                "kodePos": ""
              },
              {
                "nama": "Tegalsari",
                "kodePos": ""
              },
              {
                "nama": "Purwasari",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Tamelang",
                "kodePos": ""
              },
              {
                "nama": "Cengkong",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilebar",
            "kelurahan": [
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Rawasari",
                "kodePos": ""
              },
              {
                "nama": "Pusakajaya Selatan",
                "kodePos": ""
              },
              {
                "nama": "Cikande",
                "kodePos": ""
              },
              {
                "nama": "Kosambibatu",
                "kodePos": ""
              },
              {
                "nama": "Pusakajaya Utara",
                "kodePos": ""
              },
              {
                "nama": "Sukaratu",
                "kodePos": ""
              },
              {
                "nama": "Ciptamargi",
                "kodePos": ""
              },
              {
                "nama": "Mekarpohaci",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Bekasi",
        "kecamatan": [
          {
            "nama": "Tarumajaya",
            "kelurahan": [
              {
                "nama": "Setia Asih",
                "kodePos": ""
              },
              {
                "nama": "Sagara Makmur",
                "kodePos": ""
              },
              {
                "nama": "Segarajaya",
                "kodePos": ""
              },
              {
                "nama": "Pusaka Rakyat",
                "kodePos": ""
              },
              {
                "nama": "Pahlawan Setia",
                "kodePos": ""
              },
              {
                "nama": "Setia Mulya",
                "kodePos": ""
              },
              {
                "nama": "Samudra Jaya",
                "kodePos": ""
              },
              {
                "nama": "Pantai Makmur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Babelan",
            "kelurahan": [
              {
                "nama": "Bahagia",
                "kodePos": ""
              },
              {
                "nama": "Kebalen",
                "kodePos": ""
              },
              {
                "nama": "Bunibakti",
                "kodePos": ""
              },
              {
                "nama": "Muarabakti",
                "kodePos": ""
              },
              {
                "nama": "Kedung Pengawas",
                "kodePos": ""
              },
              {
                "nama": "Hurip Jaya",
                "kodePos": ""
              },
              {
                "nama": "Pantaihurip",
                "kodePos": ""
              },
              {
                "nama": "Babelankota",
                "kodePos": ""
              },
              {
                "nama": "Kedungjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukawangi",
            "kelurahan": [
              {
                "nama": "Sukaringin",
                "kodePos": ""
              },
              {
                "nama": "Sukabudi",
                "kodePos": ""
              },
              {
                "nama": "Sukadaya",
                "kodePos": ""
              },
              {
                "nama": "Sukawangi",
                "kodePos": ""
              },
              {
                "nama": "Sukakerta",
                "kodePos": ""
              },
              {
                "nama": "Sukatenang",
                "kodePos": ""
              },
              {
                "nama": "Sukamekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tambelang",
            "kelurahan": [
              {
                "nama": "Sukawijaya",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              },
              {
                "nama": "Sukarapih",
                "kodePos": ""
              },
              {
                "nama": "Sukarahayu",
                "kodePos": ""
              },
              {
                "nama": "Sukamantri",
                "kodePos": ""
              },
              {
                "nama": "Sukabakti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tambun Utara",
            "kelurahan": [
              {
                "nama": "Satriajaya",
                "kodePos": ""
              },
              {
                "nama": "Jejalenjaya",
                "kodePos": ""
              },
              {
                "nama": "Satriamekar",
                "kodePos": ""
              },
              {
                "nama": "Sriamur",
                "kodePos": ""
              },
              {
                "nama": "Srimukti",
                "kodePos": ""
              },
              {
                "nama": "Srijaya",
                "kodePos": ""
              },
              {
                "nama": "Srimahi",
                "kodePos": ""
              },
              {
                "nama": "Karangsatria",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tambun Selatan",
            "kelurahan": [
              {
                "nama": "Jatimulya",
                "kodePos": ""
              },
              {
                "nama": "Lambangsari",
                "kodePos": ""
              },
              {
                "nama": "Lambangjaya",
                "kodePos": ""
              },
              {
                "nama": "Tambun",
                "kodePos": ""
              },
              {
                "nama": "Setiadarma",
                "kodePos": ""
              },
              {
                "nama": "Setiamekar",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Tridaya Sakti",
                "kodePos": ""
              },
              {
                "nama": "Mangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Sumberjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibitung",
            "kelurahan": [
              {
                "nama": "Wanasari",
                "kodePos": ""
              },
              {
                "nama": "Wanajaya",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Muktiwari",
                "kodePos": ""
              },
              {
                "nama": "Sarimukti",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Cibuntu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikarang Barat",
            "kelurahan": [
              {
                "nama": "Telaga Asih",
                "kodePos": ""
              },
              {
                "nama": "Telagamurni",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Jatiwangi",
                "kodePos": ""
              },
              {
                "nama": "Danau Indah",
                "kodePos": ""
              },
              {
                "nama": "Gandamekar",
                "kodePos": ""
              },
              {
                "nama": "Gandasari",
                "kodePos": ""
              },
              {
                "nama": "Sukadanau",
                "kodePos": ""
              },
              {
                "nama": "Kalijaya",
                "kodePos": ""
              },
              {
                "nama": "Telajung",
                "kodePos": ""
              },
              {
                "nama": "Cikedokan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikarang Utara",
            "kelurahan": [
              {
                "nama": "Cikarangkota",
                "kodePos": ""
              },
              {
                "nama": "Karangbaru",
                "kodePos": ""
              },
              {
                "nama": "Karangasih",
                "kodePos": ""
              },
              {
                "nama": "Waluya",
                "kodePos": ""
              },
              {
                "nama": "Karangraharja",
                "kodePos": ""
              },
              {
                "nama": "Pasirgombong",
                "kodePos": ""
              },
              {
                "nama": "Simpangan",
                "kodePos": ""
              },
              {
                "nama": "Tanjungsari",
                "kodePos": ""
              },
              {
                "nama": "Harjamekar",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Wangunharja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Karang Bahagia",
            "kelurahan": [
              {
                "nama": "Sukaraya",
                "kodePos": ""
              },
              {
                "nama": "Karangrahayu",
                "kodePos": ""
              },
              {
                "nama": "Karangsetia",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Karangbahagia",
                "kodePos": ""
              },
              {
                "nama": "Karangsentosa",
                "kodePos": ""
              },
              {
                "nama": "Karangsatu",
                "kodePos": ""
              },
              {
                "nama": "Karangmukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikarang Timur",
            "kelurahan": [
              {
                "nama": "Sertajaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjungbaru",
                "kodePos": ""
              },
              {
                "nama": "Cipayung",
                "kodePos": ""
              },
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Jatireja",
                "kodePos": ""
              },
              {
                "nama": "Jatibaru",
                "kodePos": ""
              },
              {
                "nama": "Labansari",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kedung Waringin",
            "kelurahan": [
              {
                "nama": "Karangsambung",
                "kodePos": ""
              },
              {
                "nama": "Waringinjaya",
                "kodePos": ""
              },
              {
                "nama": "Karangmekar",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Karangharum",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Kedungwaringin",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pebayuran",
            "kelurahan": [
              {
                "nama": "Kertasari",
                "kodePos": ""
              },
              {
                "nama": "Karangharja",
                "kodePos": ""
              },
              {
                "nama": "Karangsegar",
                "kodePos": ""
              },
              {
                "nama": "Sumberurip",
                "kodePos": ""
              },
              {
                "nama": "Sumbereja",
                "kodePos": ""
              },
              {
                "nama": "Karangreja",
                "kodePos": ""
              },
              {
                "nama": "Karangjaya",
                "kodePos": ""
              },
              {
                "nama": "Sumbersari",
                "kodePos": ""
              },
              {
                "nama": "Karangpatri",
                "kodePos": ""
              },
              {
                "nama": "Karanghaur",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Bantarsari",
                "kodePos": ""
              },
              {
                "nama": "Bantarjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukakarya",
            "kelurahan": [
              {
                "nama": "Sukamurni",
                "kodePos": ""
              },
              {
                "nama": "Sukaindah",
                "kodePos": ""
              },
              {
                "nama": "Sukakarya",
                "kodePos": ""
              },
              {
                "nama": "Sukalaksana",
                "kodePos": ""
              },
              {
                "nama": "Sukajadi",
                "kodePos": ""
              },
              {
                "nama": "Sukakarsa",
                "kodePos": ""
              },
              {
                "nama": "Sukamakmur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukatani",
            "kelurahan": [
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              },
              {
                "nama": "Sukaasih",
                "kodePos": ""
              },
              {
                "nama": "Sukarukun",
                "kodePos": ""
              },
              {
                "nama": "Banjarsari",
                "kodePos": ""
              },
              {
                "nama": "Sukadarma",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cabangbungin",
            "kelurahan": [
              {
                "nama": "Jayabakti",
                "kodePos": ""
              },
              {
                "nama": "Jayalaksana",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangjaya",
                "kodePos": ""
              },
              {
                "nama": "Setialaksana",
                "kodePos": ""
              },
              {
                "nama": "Setiajaya",
                "kodePos": ""
              },
              {
                "nama": "Lenggahjaya",
                "kodePos": ""
              },
              {
                "nama": "Lenggahsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Muaragembong",
            "kelurahan": [
              {
                "nama": "Pantai Mekar",
                "kodePos": ""
              },
              {
                "nama": "Pantai Bahagia",
                "kodePos": ""
              },
              {
                "nama": "Pantai Bakti",
                "kodePos": ""
              },
              {
                "nama": "Pantai Harapanjaya",
                "kodePos": ""
              },
              {
                "nama": "Pantai Sederhana",
                "kodePos": ""
              },
              {
                "nama": "Jayasakti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Setu",
            "kelurahan": [
              {
                "nama": "Cijengkol",
                "kodePos": ""
              },
              {
                "nama": "Lubangbuaya",
                "kodePos": ""
              },
              {
                "nama": "Burangkeng",
                "kodePos": ""
              },
              {
                "nama": "Ciledug",
                "kodePos": ""
              },
              {
                "nama": "Cibening",
                "kodePos": ""
              },
              {
                "nama": "Taman Sari",
                "kodePos": ""
              },
              {
                "nama": "Taman Rahayu",
                "kodePos": ""
              },
              {
                "nama": "Cikarageman",
                "kodePos": ""
              },
              {
                "nama": "Ragemanunggal",
                "kodePos": ""
              },
              {
                "nama": "Muktijaya",
                "kodePos": ""
              },
              {
                "nama": "Kertarahayu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikarang Selatan",
            "kelurahan": [
              {
                "nama": "Cibatu",
                "kodePos": ""
              },
              {
                "nama": "Sukasejati",
                "kodePos": ""
              },
              {
                "nama": "Ciantra",
                "kodePos": ""
              },
              {
                "nama": "Sukadami",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Serang",
                "kodePos": ""
              },
              {
                "nama": "Pasirsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikarang Pusat",
            "kelurahan": [
              {
                "nama": "Cicau",
                "kodePos": ""
              },
              {
                "nama": "Sukamahi",
                "kodePos": ""
              },
              {
                "nama": "Pasiranji",
                "kodePos": ""
              },
              {
                "nama": "Hegarmukti",
                "kodePos": ""
              },
              {
                "nama": "Jayamukti",
                "kodePos": ""
              },
              {
                "nama": "Pasirtanjung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Serang Baru",
            "kelurahan": [
              {
                "nama": "Sukaragam",
                "kodePos": ""
              },
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Jayamulya",
                "kodePos": ""
              },
              {
                "nama": "Nagacipta",
                "kodePos": ""
              },
              {
                "nama": "Nagasari",
                "kodePos": ""
              },
              {
                "nama": "Cilangkara",
                "kodePos": ""
              },
              {
                "nama": "Jayasampurna",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibarusah",
            "kelurahan": [
              {
                "nama": "Sirnajati",
                "kodePos": ""
              },
              {
                "nama": "Ridogalih",
                "kodePos": ""
              },
              {
                "nama": "Ridomanah",
                "kodePos": ""
              },
              {
                "nama": "Wibawamulya",
                "kodePos": ""
              },
              {
                "nama": "Cibarusah Kota",
                "kodePos": ""
              },
              {
                "nama": "Cibarusah Jaya",
                "kodePos": ""
              },
              {
                "nama": "Sindangmulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojongmangu",
            "kelurahan": [
              {
                "nama": "Karangmulya",
                "kodePos": ""
              },
              {
                "nama": "Karangindah",
                "kodePos": ""
              },
              {
                "nama": "Bojongmangu",
                "kodePos": ""
              },
              {
                "nama": "Sukabungah",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Medalkrisna",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Bandung Barat",
        "kecamatan": [
          {
            "nama": "Lembang",
            "kelurahan": [
              {
                "nama": "Pagerwangi",
                "kodePos": ""
              },
              {
                "nama": "Kayuambon",
                "kodePos": ""
              },
              {
                "nama": "Lembang",
                "kodePos": ""
              },
              {
                "nama": "Cikidang",
                "kodePos": ""
              },
              {
                "nama": "Cikahuripan",
                "kodePos": ""
              },
              {
                "nama": "Cikole",
                "kodePos": ""
              },
              {
                "nama": "Gudangkahuripan",
                "kodePos": ""
              },
              {
                "nama": "Jayagiri",
                "kodePos": ""
              },
              {
                "nama": "Cibodas",
                "kodePos": ""
              },
              {
                "nama": "Langensari",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Cibogo",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Suntenjaya",
                "kodePos": ""
              },
              {
                "nama": "Wangunharja",
                "kodePos": ""
              },
              {
                "nama": "Wangunsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Parongpong",
            "kelurahan": [
              {
                "nama": "Karyawangi",
                "kodePos": ""
              },
              {
                "nama": "Cihanjuang",
                "kodePos": ""
              },
              {
                "nama": "Cihanjuangrahayu",
                "kodePos": ""
              },
              {
                "nama": "Cihideung",
                "kodePos": ""
              },
              {
                "nama": "Ciwaruga",
                "kodePos": ""
              },
              {
                "nama": "Cigugurgirang",
                "kodePos": ""
              },
              {
                "nama": "Sariwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cisarua",
            "kelurahan": [
              {
                "nama": "Jambudipa",
                "kodePos": ""
              },
              {
                "nama": "Padaasih",
                "kodePos": ""
              },
              {
                "nama": "Pasirhalang",
                "kodePos": ""
              },
              {
                "nama": "Pasirlangu",
                "kodePos": ""
              },
              {
                "nama": "Cipada",
                "kodePos": ""
              },
              {
                "nama": "Kertawangi",
                "kodePos": ""
              },
              {
                "nama": "Tugumukti",
                "kodePos": ""
              },
              {
                "nama": "Sadangmekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikalongwetan",
            "kelurahan": [
              {
                "nama": "Ciptagumati",
                "kodePos": ""
              },
              {
                "nama": "Cikalong",
                "kodePos": ""
              },
              {
                "nama": "Cipada",
                "kodePos": ""
              },
              {
                "nama": "Cisomangbarat",
                "kodePos": ""
              },
              {
                "nama": "Ganjarsari",
                "kodePos": ""
              },
              {
                "nama": "Kanangasari",
                "kodePos": ""
              },
              {
                "nama": "Mandalasari",
                "kodePos": ""
              },
              {
                "nama": "Mandalamukti",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Puteran",
                "kodePos": ""
              },
              {
                "nama": "Rende",
                "kodePos": ""
              },
              {
                "nama": "Tenjolaut",
                "kodePos": ""
              },
              {
                "nama": "Wangunjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipeundeuy",
            "kelurahan": [
              {
                "nama": "Cipeundeuy",
                "kodePos": ""
              },
              {
                "nama": "Ciharashas",
                "kodePos": ""
              },
              {
                "nama": "Bojongmekar",
                "kodePos": ""
              },
              {
                "nama": "Ciroyom",
                "kodePos": ""
              },
              {
                "nama": "Jatimekar",
                "kodePos": ""
              },
              {
                "nama": "Margalaksana",
                "kodePos": ""
              },
              {
                "nama": "Margaluyu",
                "kodePos": ""
              },
              {
                "nama": "Nanggeleng",
                "kodePos": ""
              },
              {
                "nama": "Nyenang",
                "kodePos": ""
              },
              {
                "nama": "Sirnaraja",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Sukahaji",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ngamprah",
            "kelurahan": [
              {
                "nama": "Ngamprah",
                "kodePos": ""
              },
              {
                "nama": "Cimareme",
                "kodePos": ""
              },
              {
                "nama": "Cilame",
                "kodePos": ""
              },
              {
                "nama": "Tanimulya",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu",
                "kodePos": ""
              },
              {
                "nama": "Bojongkoneng",
                "kodePos": ""
              },
              {
                "nama": "Margajaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Gadobangkong",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Pakuhaji",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipatat",
            "kelurahan": [
              {
                "nama": "Ciptaharja",
                "kodePos": ""
              },
              {
                "nama": "Cipatat",
                "kodePos": ""
              },
              {
                "nama": "Citatah",
                "kodePos": ""
              },
              {
                "nama": "Rajamandalakulon",
                "kodePos": ""
              },
              {
                "nama": "Mandalawangi",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Nyalindung",
                "kodePos": ""
              },
              {
                "nama": "Gunungmasigit",
                "kodePos": ""
              },
              {
                "nama": "Cirawamekar",
                "kodePos": ""
              },
              {
                "nama": "Mandalasari",
                "kodePos": ""
              },
              {
                "nama": "Sumurbandung",
                "kodePos": ""
              },
              {
                "nama": "Sarimukti",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Padalarang",
            "kelurahan": [
              {
                "nama": "Kertamulya",
                "kodePos": ""
              },
              {
                "nama": "Padalarang",
                "kodePos": ""
              },
              {
                "nama": "Cimerang",
                "kodePos": ""
              },
              {
                "nama": "Campaka Mekar",
                "kodePos": ""
              },
              {
                "nama": "Tagogapu",
                "kodePos": ""
              },
              {
                "nama": "Ciburuy",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Cipeundeuy",
                "kodePos": ""
              },
              {
                "nama": "Jayamekar",
                "kodePos": ""
              },
              {
                "nama": "Laksanamekar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Batujajar",
            "kelurahan": [
              {
                "nama": "Batujajar Timur",
                "kodePos": ""
              },
              {
                "nama": "Batujajar Barat",
                "kodePos": ""
              },
              {
                "nama": "Galanggang",
                "kodePos": ""
              },
              {
                "nama": "Cangkorah",
                "kodePos": ""
              },
              {
                "nama": "Selacau",
                "kodePos": ""
              },
              {
                "nama": "Pangauban",
                "kodePos": ""
              },
              {
                "nama": "Giriasih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cihampelas",
            "kelurahan": [
              {
                "nama": "Cipatik",
                "kodePos": ""
              },
              {
                "nama": "Citapen",
                "kodePos": ""
              },
              {
                "nama": "Cihampelas",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarmukti",
                "kodePos": ""
              },
              {
                "nama": "Pataruman",
                "kodePos": ""
              },
              {
                "nama": "Situwangi",
                "kodePos": ""
              },
              {
                "nama": "Singajaya",
                "kodePos": ""
              },
              {
                "nama": "Tanjungwangi",
                "kodePos": ""
              },
              {
                "nama": "Tanjungjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cililin",
            "kelurahan": [
              {
                "nama": "Cililin",
                "kodePos": ""
              },
              {
                "nama": "Budiharja",
                "kodePos": ""
              },
              {
                "nama": "Batulayang",
                "kodePos": ""
              },
              {
                "nama": "Bongas",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Karangtanjung",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Kidangpananjung",
                "kodePos": ""
              },
              {
                "nama": "Mukapayung",
                "kodePos": ""
              },
              {
                "nama": "Nanggerang",
                "kodePos": ""
              },
              {
                "nama": "Rancapanggung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipongkor",
            "kelurahan": [
              {
                "nama": "Sarinagen",
                "kodePos": ""
              },
              {
                "nama": "Baranangsiang",
                "kodePos": ""
              },
              {
                "nama": "Citalem",
                "kodePos": ""
              },
              {
                "nama": "Cijenuk",
                "kodePos": ""
              },
              {
                "nama": "Cijambu",
                "kodePos": ""
              },
              {
                "nama": "Cibenda",
                "kodePos": ""
              },
              {
                "nama": "Cintaasih",
                "kodePos": ""
              },
              {
                "nama": "Cicangkanghilir",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rongga",
            "kelurahan": [
              {
                "nama": "Cibedug",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Bojongsalam",
                "kodePos": ""
              },
              {
                "nama": "Cibitung",
                "kodePos": ""
              },
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Cinengah",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sindangkerta",
            "kelurahan": [
              {
                "nama": "Cintakarya",
                "kodePos": ""
              },
              {
                "nama": "Sindangkerta",
                "kodePos": ""
              },
              {
                "nama": "Buninagara",
                "kodePos": ""
              },
              {
                "nama": "Cikadu",
                "kodePos": ""
              },
              {
                "nama": "Cicangkanggirang",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Pasirpogor",
                "kodePos": ""
              },
              {
                "nama": "Puncaksari",
                "kodePos": ""
              },
              {
                "nama": "Rancasenggang",
                "kodePos": ""
              },
              {
                "nama": "Weninggalih",
                "kodePos": ""
              },
              {
                "nama": "Wangunsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gununghalu",
            "kelurahan": [
              {
                "nama": "Sirnajaya",
                "kodePos": ""
              },
              {
                "nama": "Gununghalu",
                "kodePos": ""
              },
              {
                "nama": "Bunijaya",
                "kodePos": ""
              },
              {
                "nama": "Celak",
                "kodePos": ""
              },
              {
                "nama": "Cilangari",
                "kodePos": ""
              },
              {
                "nama": "Sindangjaya",
                "kodePos": ""
              },
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Tamanjaya",
                "kodePos": ""
              },
              {
                "nama": "Wargasaluyu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Saguling",
            "kelurahan": [
              {
                "nama": "Cikande",
                "kodePos": ""
              },
              {
                "nama": "Jati",
                "kodePos": ""
              },
              {
                "nama": "Girimukti",
                "kodePos": ""
              },
              {
                "nama": "Bojonghaleuang",
                "kodePos": ""
              },
              {
                "nama": "Cipangeran",
                "kodePos": ""
              },
              {
                "nama": "Saguling",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kabupaten Pangandaran",
        "kecamatan": [
          {
            "nama": "Parigi",
            "kelurahan": [
              {
                "nama": "Parigi",
                "kodePos": ""
              },
              {
                "nama": "Karangbenda",
                "kodePos": ""
              },
              {
                "nama": "Ciliang",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Cintaratu",
                "kodePos": ""
              },
              {
                "nama": "Selasari",
                "kodePos": ""
              },
              {
                "nama": "Karangjaladri",
                "kodePos": ""
              },
              {
                "nama": "Cibenda",
                "kodePos": ""
              },
              {
                "nama": "Cintakarya",
                "kodePos": ""
              },
              {
                "nama": "Parakanmanggu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cijulang",
            "kelurahan": [
              {
                "nama": "Batukaras",
                "kodePos": ""
              },
              {
                "nama": "Ciakar",
                "kodePos": ""
              },
              {
                "nama": "Cibanten",
                "kodePos": ""
              },
              {
                "nama": "Kertayasa",
                "kodePos": ""
              },
              {
                "nama": "Cijulang",
                "kodePos": ""
              },
              {
                "nama": "Kondangjajar",
                "kodePos": ""
              },
              {
                "nama": "Margacinta",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimerak",
            "kelurahan": [
              {
                "nama": "Kertaharja",
                "kodePos": ""
              },
              {
                "nama": "Ciparanti",
                "kodePos": ""
              },
              {
                "nama": "Legokjawa",
                "kodePos": ""
              },
              {
                "nama": "Masawah",
                "kodePos": ""
              },
              {
                "nama": "Cimerak",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Kertamukti",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Batumalang",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Limusgede",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cigugur",
            "kelurahan": [
              {
                "nama": "Cigugur",
                "kodePos": ""
              },
              {
                "nama": "Cimindi",
                "kodePos": ""
              },
              {
                "nama": "Pagerbumi",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Bunisari",
                "kodePos": ""
              },
              {
                "nama": "Campaka",
                "kodePos": ""
              },
              {
                "nama": "Harumandala",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Langkaplancar",
            "kelurahan": [
              {
                "nama": "Karangkamiri",
                "kodePos": ""
              },
              {
                "nama": "Cimanggu",
                "kodePos": ""
              },
              {
                "nama": "Langkaplancar",
                "kodePos": ""
              },
              {
                "nama": "Pangkalan",
                "kodePos": ""
              },
              {
                "nama": "Bojongkondang",
                "kodePos": ""
              },
              {
                "nama": "Bangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Jayasari",
                "kodePos": ""
              },
              {
                "nama": "Jadimulya",
                "kodePos": ""
              },
              {
                "nama": "Jadikarya",
                "kodePos": ""
              },
              {
                "nama": "Bojong",
                "kodePos": ""
              },
              {
                "nama": "Bangunkarya",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Mekarwangi",
                "kodePos": ""
              },
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Bungur Raya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mangunjaya",
            "kelurahan": [
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Kertajaya",
                "kodePos": ""
              },
              {
                "nama": "Mangunjaya",
                "kodePos": ""
              },
              {
                "nama": "Sindangjaya",
                "kodePos": ""
              },
              {
                "nama": "Jangraga",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Padaherang",
            "kelurahan": [
              {
                "nama": "Panyutran",
                "kodePos": ""
              },
              {
                "nama": "Ciganjeng",
                "kodePos": ""
              },
              {
                "nama": "Karangsari",
                "kodePos": ""
              },
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Paledah",
                "kodePos": ""
              },
              {
                "nama": "Karangpawitan",
                "kodePos": ""
              },
              {
                "nama": "Padaherang",
                "kodePos": ""
              },
              {
                "nama": "Kedungwuluh",
                "kodePos": ""
              },
              {
                "nama": "Cibogo",
                "kodePos": ""
              },
              {
                "nama": "Pasirgeulis",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangwangi",
                "kodePos": ""
              },
              {
                "nama": "Maruyungsari",
                "kodePos": ""
              },
              {
                "nama": "Karangmulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kalipucang",
            "kelurahan": [
              {
                "nama": "Putrapinggan",
                "kodePos": ""
              },
              {
                "nama": "Emplak",
                "kodePos": ""
              },
              {
                "nama": "Bagolo",
                "kodePos": ""
              },
              {
                "nama": "Pamotan",
                "kodePos": ""
              },
              {
                "nama": "Kalipucang",
                "kodePos": ""
              },
              {
                "nama": "Cibuluh",
                "kodePos": ""
              },
              {
                "nama": "Banjarharja",
                "kodePos": ""
              },
              {
                "nama": "Tunggilis",
                "kodePos": ""
              },
              {
                "nama": "Ciparakan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pangandaran",
            "kelurahan": [
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              },
              {
                "nama": "Purbahayu",
                "kodePos": ""
              },
              {
                "nama": "Pangandaran",
                "kodePos": ""
              },
              {
                "nama": "Wonoharjo",
                "kodePos": ""
              },
              {
                "nama": "Sidomulyo",
                "kodePos": ""
              },
              {
                "nama": "Pananjung",
                "kodePos": ""
              },
              {
                "nama": "Pagergunung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sidamulih",
            "kelurahan": [
              {
                "nama": "Sidamulih",
                "kodePos": ""
              },
              {
                "nama": "Cikalong",
                "kodePos": ""
              },
              {
                "nama": "Sukaresik",
                "kodePos": ""
              },
              {
                "nama": "Cikembulan",
                "kodePos": ""
              },
              {
                "nama": "Pajaten",
                "kodePos": ""
              },
              {
                "nama": "Kersaratu",
                "kodePos": ""
              },
              {
                "nama": "Kalijati",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Bogor",
        "kecamatan": [
          {
            "nama": "Bogor Selatan",
            "kelurahan": [
              {
                "nama": "Batu Tulis",
                "kodePos": ""
              },
              {
                "nama": "Bondongan",
                "kodePos": ""
              },
              {
                "nama": "Empang",
                "kodePos": ""
              },
              {
                "nama": "Lawanggintung",
                "kodePos": ""
              },
              {
                "nama": "Pamoyanan",
                "kodePos": ""
              },
              {
                "nama": "Rangga Mekar",
                "kodePos": ""
              },
              {
                "nama": "Mulya Harja",
                "kodePos": ""
              },
              {
                "nama": "Cikaret",
                "kodePos": ""
              },
              {
                "nama": "Bojong Kerta",
                "kodePos": ""
              },
              {
                "nama": "Rancamaya",
                "kodePos": ""
              },
              {
                "nama": "Kertamaya",
                "kodePos": ""
              },
              {
                "nama": "Harjasari",
                "kodePos": ""
              },
              {
                "nama": "Muara Sari",
                "kodePos": ""
              },
              {
                "nama": "Genteng",
                "kodePos": ""
              },
              {
                "nama": "Pakuan",
                "kodePos": ""
              },
              {
                "nama": "Cipaku",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bogor Timur",
            "kelurahan": [
              {
                "nama": "Sukasari",
                "kodePos": ""
              },
              {
                "nama": "Baranangsiang",
                "kodePos": ""
              },
              {
                "nama": "Katulampa",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              },
              {
                "nama": "Sindangrasa",
                "kodePos": ""
              },
              {
                "nama": "Tajur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bogor Tengah",
            "kelurahan": [
              {
                "nama": "Gudang",
                "kodePos": ""
              },
              {
                "nama": "Paledang",
                "kodePos": ""
              },
              {
                "nama": "Pabaton",
                "kodePos": ""
              },
              {
                "nama": "Cibogor",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Sempur",
                "kodePos": ""
              },
              {
                "nama": "Tegallega",
                "kodePos": ""
              },
              {
                "nama": "Babakan Pasar",
                "kodePos": ""
              },
              {
                "nama": "Panaragan",
                "kodePos": ""
              },
              {
                "nama": "Ciwaringin",
                "kodePos": ""
              },
              {
                "nama": "Kebon Kalapa",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bogor Barat",
            "kelurahan": [
              {
                "nama": "Menteng",
                "kodePos": ""
              },
              {
                "nama": "Sindang Barang",
                "kodePos": ""
              },
              {
                "nama": "Bubulak",
                "kodePos": ""
              },
              {
                "nama": "Marga jaya",
                "kodePos": ""
              },
              {
                "nama": "Balumbang Jaya",
                "kodePos": ""
              },
              {
                "nama": "Situ Gede",
                "kodePos": ""
              },
              {
                "nama": "Semplak",
                "kodePos": ""
              },
              {
                "nama": "Cilendek Barat",
                "kodePos": ""
              },
              {
                "nama": "Cilendek Timur",
                "kodePos": ""
              },
              {
                "nama": "Curug Mekar",
                "kodePos": ""
              },
              {
                "nama": "Curug",
                "kodePos": ""
              },
              {
                "nama": "Pasir Jaya",
                "kodePos": ""
              },
              {
                "nama": "Pasir Kuda",
                "kodePos": ""
              },
              {
                "nama": "Pasir Mulya",
                "kodePos": ""
              },
              {
                "nama": "Gunung Batu",
                "kodePos": ""
              },
              {
                "nama": "Loji",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bogor Utara",
            "kelurahan": [
              {
                "nama": "Bantarjati",
                "kodePos": ""
              },
              {
                "nama": "Tegal Gundil",
                "kodePos": ""
              },
              {
                "nama": "Kedung Halang",
                "kodePos": ""
              },
              {
                "nama": "Ciparigi",
                "kodePos": ""
              },
              {
                "nama": "Cibuluh",
                "kodePos": ""
              },
              {
                "nama": "Ciluar",
                "kodePos": ""
              },
              {
                "nama": "Tanah Baru",
                "kodePos": ""
              },
              {
                "nama": "Cimahpar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tanah Sareal",
            "kelurahan": [
              {
                "nama": "Tanah Sareal",
                "kodePos": ""
              },
              {
                "nama": "Kebon Pedes",
                "kodePos": ""
              },
              {
                "nama": "Kedung Badak",
                "kodePos": ""
              },
              {
                "nama": "Sukaresmi",
                "kodePos": ""
              },
              {
                "nama": "Kedung Waringin",
                "kodePos": ""
              },
              {
                "nama": "Kedung Jaya",
                "kodePos": ""
              },
              {
                "nama": "Sukadamai",
                "kodePos": ""
              },
              {
                "nama": "Mekar Wangi",
                "kodePos": ""
              },
              {
                "nama": "Kencana",
                "kodePos": ""
              },
              {
                "nama": "Kayu Manis",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Sukabumi",
        "kecamatan": [
          {
            "nama": "Gunung Puyuh",
            "kelurahan": [
              {
                "nama": "Gunung Puyuh",
                "kodePos": ""
              },
              {
                "nama": "Karamat",
                "kodePos": ""
              },
              {
                "nama": "Sriwidari",
                "kodePos": ""
              },
              {
                "nama": "Karang Tengah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cikole",
            "kelurahan": [
              {
                "nama": "Cikole",
                "kodePos": ""
              },
              {
                "nama": "Selabatu",
                "kodePos": ""
              },
              {
                "nama": "Gunung Parang",
                "kodePos": ""
              },
              {
                "nama": "Kebonjati",
                "kodePos": ""
              },
              {
                "nama": "Cisarua",
                "kodePos": ""
              },
              {
                "nama": "Subangjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Citamiang",
            "kelurahan": [
              {
                "nama": "Citamiang",
                "kodePos": ""
              },
              {
                "nama": "Tipar",
                "kodePos": ""
              },
              {
                "nama": "Nanggeleng",
                "kodePos": ""
              },
              {
                "nama": "Gedong Panjang",
                "kodePos": ""
              },
              {
                "nama": "Cikondang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Warudoyong",
            "kelurahan": [
              {
                "nama": "Warudoyong",
                "kodePos": ""
              },
              {
                "nama": "Nyomplong",
                "kodePos": ""
              },
              {
                "nama": "Dayeuhluhur",
                "kodePos": ""
              },
              {
                "nama": "Sukakarya",
                "kodePos": ""
              },
              {
                "nama": "Benteng",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Baros",
            "kelurahan": [
              {
                "nama": "Baros",
                "kodePos": ""
              },
              {
                "nama": "Jayaraksa",
                "kodePos": ""
              },
              {
                "nama": "Jayamekar",
                "kodePos": ""
              },
              {
                "nama": "Sudajaya Hilir",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lembursitu",
            "kelurahan": [
              {
                "nama": "Cipanengah",
                "kodePos": ""
              },
              {
                "nama": "Situmekar",
                "kodePos": ""
              },
              {
                "nama": "Lembursitu",
                "kodePos": ""
              },
              {
                "nama": "Cikundul",
                "kodePos": ""
              },
              {
                "nama": "Sindangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibeureum",
            "kelurahan": [
              {
                "nama": "Cibeureum Hilir",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Sindangpalay",
                "kodePos": ""
              },
              {
                "nama": "Limusnunggal",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Bandung",
        "kecamatan": [
          {
            "nama": "Sukasari",
            "kelurahan": [
              {
                "nama": "Sukarasa",
                "kodePos": ""
              },
              {
                "nama": "Gegerkalong",
                "kodePos": ""
              },
              {
                "nama": "Isola",
                "kodePos": ""
              },
              {
                "nama": "Sarijadi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Coblong",
            "kelurahan": [
              {
                "nama": "Cipaganti",
                "kodePos": ""
              },
              {
                "nama": "Lebak Gede",
                "kodePos": ""
              },
              {
                "nama": "Sadang Serang",
                "kodePos": ""
              },
              {
                "nama": "Dago",
                "kodePos": ""
              },
              {
                "nama": "Sekeloa",
                "kodePos": ""
              },
              {
                "nama": "Lebak Siliwangi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Babakan Ciparay",
            "kelurahan": [
              {
                "nama": "Babakan Ciparay",
                "kodePos": ""
              },
              {
                "nama": "Babakan",
                "kodePos": ""
              },
              {
                "nama": "Sukahaji",
                "kodePos": ""
              },
              {
                "nama": "Margahayu Utara",
                "kodePos": ""
              },
              {
                "nama": "Margasuka",
                "kodePos": ""
              },
              {
                "nama": "Cirangrang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojongloa Kaler",
            "kelurahan": [
              {
                "nama": "Kopo",
                "kodePos": ""
              },
              {
                "nama": "Babakan Tarogong",
                "kodePos": ""
              },
              {
                "nama": "Jamika",
                "kodePos": ""
              },
              {
                "nama": "Babakan Asih",
                "kodePos": ""
              },
              {
                "nama": "Suka Asih",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Andir",
            "kelurahan": [
              {
                "nama": "Maleber",
                "kodePos": ""
              },
              {
                "nama": "Dungus Cariang",
                "kodePos": ""
              },
              {
                "nama": "Ciroyom",
                "kodePos": ""
              },
              {
                "nama": "Kebon Jeruk",
                "kodePos": ""
              },
              {
                "nama": "Garuda",
                "kodePos": ""
              },
              {
                "nama": "Campaka",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cicendo",
            "kelurahan": [
              {
                "nama": "Husein Sastranegara",
                "kodePos": ""
              },
              {
                "nama": "Arjuna",
                "kodePos": ""
              },
              {
                "nama": "Pajajaran",
                "kodePos": ""
              },
              {
                "nama": "Pasirkaliki",
                "kodePos": ""
              },
              {
                "nama": "Pamoyanan",
                "kodePos": ""
              },
              {
                "nama": "Sukaraja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukajadi",
            "kelurahan": [
              {
                "nama": "Pasteur",
                "kodePos": ""
              },
              {
                "nama": "Cipedes",
                "kodePos": ""
              },
              {
                "nama": "Sukawarna",
                "kodePos": ""
              },
              {
                "nama": "Sukagalih",
                "kodePos": ""
              },
              {
                "nama": "Sukabungah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cidadap",
            "kelurahan": [
              {
                "nama": "Hegarmanah",
                "kodePos": ""
              },
              {
                "nama": "Ciumbuleuit",
                "kodePos": ""
              },
              {
                "nama": "Ledeng",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bandung Wetan",
            "kelurahan": [
              {
                "nama": "Cihapit",
                "kodePos": ""
              },
              {
                "nama": "Taman Sari",
                "kodePos": ""
              },
              {
                "nama": "Citarum",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Astanaanyar",
            "kelurahan": [
              {
                "nama": "Karasak",
                "kodePos": ""
              },
              {
                "nama": "Nyengseret",
                "kodePos": ""
              },
              {
                "nama": "Karang Anyar",
                "kodePos": ""
              },
              {
                "nama": "Panjunan",
                "kodePos": ""
              },
              {
                "nama": "Cibadak",
                "kodePos": ""
              },
              {
                "nama": "Pelindung Hewan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Regol",
            "kelurahan": [
              {
                "nama": "Cigereleng",
                "kodePos": ""
              },
              {
                "nama": "Ancol",
                "kodePos": ""
              },
              {
                "nama": "Pungkur",
                "kodePos": ""
              },
              {
                "nama": "Balong Gede",
                "kodePos": ""
              },
              {
                "nama": "Ciseureuh",
                "kodePos": ""
              },
              {
                "nama": "Ciateul",
                "kodePos": ""
              },
              {
                "nama": "Pasirluyu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Batununggal",
            "kelurahan": [
              {
                "nama": "Gumuruh",
                "kodePos": ""
              },
              {
                "nama": "Maleer",
                "kodePos": ""
              },
              {
                "nama": "Cibangkong",
                "kodePos": ""
              },
              {
                "nama": "Kacapiring",
                "kodePos": ""
              },
              {
                "nama": "Kebon Waru",
                "kodePos": ""
              },
              {
                "nama": "Kebon Gedang",
                "kodePos": ""
              },
              {
                "nama": "Samoja",
                "kodePos": ""
              },
              {
                "nama": "Binong",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lengkong",
            "kelurahan": [
              {
                "nama": "Cijagra",
                "kodePos": ""
              },
              {
                "nama": "Lingkar Selatan",
                "kodePos": ""
              },
              {
                "nama": "Burangrang",
                "kodePos": ""
              },
              {
                "nama": "Paledang",
                "kodePos": ""
              },
              {
                "nama": "Turangga",
                "kodePos": ""
              },
              {
                "nama": "Malabar",
                "kodePos": ""
              },
              {
                "nama": "Cikawao",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibeunying Kidul",
            "kelurahan": [
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Cikutra",
                "kodePos": ""
              },
              {
                "nama": "Cicadas",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Sukapada",
                "kodePos": ""
              },
              {
                "nama": "Pasirlayung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bandung Kulon",
            "kelurahan": [
              {
                "nama": "Cijerah",
                "kodePos": ""
              },
              {
                "nama": "Cibuntu",
                "kodePos": ""
              },
              {
                "nama": "Warung Muncang",
                "kodePos": ""
              },
              {
                "nama": "Caringin",
                "kodePos": ""
              },
              {
                "nama": "Cigondewah Kaler",
                "kodePos": ""
              },
              {
                "nama": "Gempol Sari",
                "kodePos": ""
              },
              {
                "nama": "Cigondewah Rahayu",
                "kodePos": ""
              },
              {
                "nama": "Cigondewah Kidul",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kiaracondong",
            "kelurahan": [
              {
                "nama": "Sukapura",
                "kodePos": ""
              },
              {
                "nama": "Kebon Jayanti",
                "kodePos": ""
              },
              {
                "nama": "Babakan Surabaya",
                "kodePos": ""
              },
              {
                "nama": "Cicaheum",
                "kodePos": ""
              },
              {
                "nama": "Babakan Sari",
                "kodePos": ""
              },
              {
                "nama": "Kebon Kangkung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojongloa Kidul",
            "kelurahan": [
              {
                "nama": "Situsaeur",
                "kodePos": ""
              },
              {
                "nama": "Kebon Lega",
                "kodePos": ""
              },
              {
                "nama": "Cibaduyut",
                "kodePos": ""
              },
              {
                "nama": "Mekar Wangi",
                "kodePos": ""
              },
              {
                "nama": "Cibaduyut Kidul",
                "kodePos": ""
              },
              {
                "nama": "Cibaduyut Wetan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibeunying Kaler",
            "kelurahan": [
              {
                "nama": "Cihaur Geulis",
                "kodePos": ""
              },
              {
                "nama": "Sukaluyu",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Cigadung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sumur Bandung",
            "kelurahan": [
              {
                "nama": "Braga",
                "kodePos": ""
              },
              {
                "nama": "Merdeka",
                "kodePos": ""
              },
              {
                "nama": "Kebon Pisang",
                "kodePos": ""
              },
              {
                "nama": "Babakan Ciamis",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Antapani",
            "kelurahan": [
              {
                "nama": "Antapani Kulon",
                "kodePos": ""
              },
              {
                "nama": "Antapani Tengah",
                "kodePos": ""
              },
              {
                "nama": "Antapani Kidul",
                "kodePos": ""
              },
              {
                "nama": "Antapani Wetan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bandung Kidul",
            "kelurahan": [
              {
                "nama": "Batununggal",
                "kodePos": ""
              },
              {
                "nama": "Wates",
                "kodePos": ""
              },
              {
                "nama": "Mengger",
                "kodePos": ""
              },
              {
                "nama": "Kujangsari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Buahbatu",
            "kelurahan": [
              {
                "nama": "Sekejati",
                "kodePos": ""
              },
              {
                "nama": "Margasari",
                "kodePos": ""
              },
              {
                "nama": "Cijaura",
                "kodePos": ""
              },
              {
                "nama": "Jati Sari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rancasari",
            "kelurahan": [
              {
                "nama": "Cipamokolan",
                "kodePos": ""
              },
              {
                "nama": "Derwati",
                "kodePos": ""
              },
              {
                "nama": "Manjahlega",
                "kodePos": ""
              },
              {
                "nama": "Mekar Jaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Arcamanik",
            "kelurahan": [
              {
                "nama": "Sukamiskin",
                "kodePos": ""
              },
              {
                "nama": "Cisaranten Bina Harapan",
                "kodePos": ""
              },
              {
                "nama": "Cisaranten Kulon",
                "kodePos": ""
              },
              {
                "nama": "Cisaranten Endah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibiru",
            "kelurahan": [
              {
                "nama": "Palasari",
                "kodePos": ""
              },
              {
                "nama": "Cipadung",
                "kodePos": ""
              },
              {
                "nama": "Pasir Biru",
                "kodePos": ""
              },
              {
                "nama": "Cisurupan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Ujungberung",
            "kelurahan": [
              {
                "nama": "Pasir Endah",
                "kodePos": ""
              },
              {
                "nama": "Cigending",
                "kodePos": ""
              },
              {
                "nama": "Pasirwangi",
                "kodePos": ""
              },
              {
                "nama": "Pasirjati",
                "kodePos": ""
              },
              {
                "nama": "Pasanggrahan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Gedebage",
            "kelurahan": [
              {
                "nama": "Cimincrang",
                "kodePos": ""
              },
              {
                "nama": "Cisaranten Kidul",
                "kodePos": ""
              },
              {
                "nama": "Rancabolang",
                "kodePos": ""
              },
              {
                "nama": "Rancanumpang",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Panyileukan",
            "kelurahan": [
              {
                "nama": "Cipadung Kulon",
                "kodePos": ""
              },
              {
                "nama": "Cipadung Kidul",
                "kodePos": ""
              },
              {
                "nama": "Cipadung Wetan",
                "kodePos": ""
              },
              {
                "nama": "Mekar Mulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cinambo",
            "kelurahan": [
              {
                "nama": "Cisaranten Wetan",
                "kodePos": ""
              },
              {
                "nama": "Pakemitan",
                "kodePos": ""
              },
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Babakan Penghulu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mandalajati",
            "kelurahan": [
              {
                "nama": "Jatihandap",
                "kodePos": ""
              },
              {
                "nama": "Karang Pamulang",
                "kodePos": ""
              },
              {
                "nama": "Pasir Impun",
                "kodePos": ""
              },
              {
                "nama": "Sindang Jaya",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Cirebon",
        "kecamatan": [
          {
            "nama": "Kejaksan",
            "kelurahan": [
              {
                "nama": "Kejaksan",
                "kodePos": ""
              },
              {
                "nama": "Sukapura",
                "kodePos": ""
              },
              {
                "nama": "Kesenden",
                "kodePos": ""
              },
              {
                "nama": "Kebonbaru",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Lemahwungkuk",
            "kelurahan": [
              {
                "nama": "Pegambiran",
                "kodePos": ""
              },
              {
                "nama": "Lemahwungkuk",
                "kodePos": ""
              },
              {
                "nama": "Kesepuhan",
                "kodePos": ""
              },
              {
                "nama": "Panjunan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Harjamukti",
            "kelurahan": [
              {
                "nama": "Kalijaga",
                "kodePos": ""
              },
              {
                "nama": "Harjamukti",
                "kodePos": ""
              },
              {
                "nama": "Kecapi",
                "kodePos": ""
              },
              {
                "nama": "Larangan",
                "kodePos": ""
              },
              {
                "nama": "Argasunya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pekalipan",
            "kelurahan": [
              {
                "nama": "Jagasatru",
                "kodePos": ""
              },
              {
                "nama": "Pekalipan",
                "kodePos": ""
              },
              {
                "nama": "Pulasaren",
                "kodePos": ""
              },
              {
                "nama": "Pekalangan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kesambi",
            "kelurahan": [
              {
                "nama": "Pekiringan",
                "kodePos": ""
              },
              {
                "nama": "Sunyaragi",
                "kodePos": ""
              },
              {
                "nama": "Kesambi",
                "kodePos": ""
              },
              {
                "nama": "Drajat",
                "kodePos": ""
              },
              {
                "nama": "Karyamulya",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Bekasi",
        "kecamatan": [
          {
            "nama": "Bekasi Timur",
            "kelurahan": [
              {
                "nama": "Bekasijaya",
                "kodePos": ""
              },
              {
                "nama": "Margahayu",
                "kodePos": ""
              },
              {
                "nama": "Durenjaya",
                "kodePos": ""
              },
              {
                "nama": "Arenjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bekasi Barat",
            "kelurahan": [
              {
                "nama": "Bintara",
                "kodePos": ""
              },
              {
                "nama": "Kranji",
                "kodePos": ""
              },
              {
                "nama": "Kotabaru",
                "kodePos": ""
              },
              {
                "nama": "Bintarajaya",
                "kodePos": ""
              },
              {
                "nama": "Jakasampurna",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bekasi Utara",
            "kelurahan": [
              {
                "nama": "Kaliabang Tengah",
                "kodePos": ""
              },
              {
                "nama": "Perwira",
                "kodePos": ""
              },
              {
                "nama": "Harapanbaru",
                "kodePos": ""
              },
              {
                "nama": "Teluk Pucung",
                "kodePos": ""
              },
              {
                "nama": "Margamulya",
                "kodePos": ""
              },
              {
                "nama": "Harapanjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bekasi Selatan",
            "kelurahan": [
              {
                "nama": "Pekayonjaya",
                "kodePos": ""
              },
              {
                "nama": "Margajaya",
                "kodePos": ""
              },
              {
                "nama": "Jakamulya",
                "kodePos": ""
              },
              {
                "nama": "Jakasetia",
                "kodePos": ""
              },
              {
                "nama": "Kayuringinjaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Rawalumbu",
            "kelurahan": [
              {
                "nama": "Bojong Rawalumbu",
                "kodePos": ""
              },
              {
                "nama": "Pengasinan",
                "kodePos": ""
              },
              {
                "nama": "Sepanjangjaya",
                "kodePos": ""
              },
              {
                "nama": "Bojongmenteng",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Medansatria",
            "kelurahan": [
              {
                "nama": "Medansatria",
                "kodePos": ""
              },
              {
                "nama": "Harapanmulya",
                "kodePos": ""
              },
              {
                "nama": "Pejuang",
                "kodePos": ""
              },
              {
                "nama": "Kalibaru",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bantargebang",
            "kelurahan": [
              {
                "nama": "Bantargebang",
                "kodePos": ""
              },
              {
                "nama": "Cikiwul",
                "kodePos": ""
              },
              {
                "nama": "Ciketingudik",
                "kodePos": ""
              },
              {
                "nama": "Sumurbatu",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pondokgede",
            "kelurahan": [
              {
                "nama": "Jatiwaringin",
                "kodePos": ""
              },
              {
                "nama": "Jatibening",
                "kodePos": ""
              },
              {
                "nama": "Jatimakmur",
                "kodePos": ""
              },
              {
                "nama": "Jatibening Baru",
                "kodePos": ""
              },
              {
                "nama": "Jaticempaka",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatiasih",
            "kelurahan": [
              {
                "nama": "Jatimekar",
                "kodePos": ""
              },
              {
                "nama": "Jatiasih",
                "kodePos": ""
              },
              {
                "nama": "Jatikramat",
                "kodePos": ""
              },
              {
                "nama": "Jatirasa",
                "kodePos": ""
              },
              {
                "nama": "Jatiluhur",
                "kodePos": ""
              },
              {
                "nama": "Jatisari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Jatisampurna",
            "kelurahan": [
              {
                "nama": "Jatisampurna",
                "kodePos": ""
              },
              {
                "nama": "Jatikarya",
                "kodePos": ""
              },
              {
                "nama": "Jatiranggon",
                "kodePos": ""
              },
              {
                "nama": "Jatirangga",
                "kodePos": ""
              },
              {
                "nama": "Jatiraden",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mustikajaya",
            "kelurahan": [
              {
                "nama": "Padurenan",
                "kodePos": ""
              },
              {
                "nama": "Cimuning",
                "kodePos": ""
              },
              {
                "nama": "Mustikajaya",
                "kodePos": ""
              },
              {
                "nama": "Mustikasari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pondokmelati",
            "kelurahan": [
              {
                "nama": "Jatirahayu",
                "kodePos": ""
              },
              {
                "nama": "Jatiwarna",
                "kodePos": ""
              },
              {
                "nama": "Jatimelati",
                "kodePos": ""
              },
              {
                "nama": "Jatimurni",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Depok",
        "kecamatan": [
          {
            "nama": "Pancoran Mas",
            "kelurahan": [
              {
                "nama": "Depok",
                "kodePos": ""
              },
              {
                "nama": "Depok Jaya",
                "kodePos": ""
              },
              {
                "nama": "Pancoran Mas",
                "kodePos": ""
              },
              {
                "nama": "Mampang",
                "kodePos": ""
              },
              {
                "nama": "Rangkapan Jaya Baru",
                "kodePos": ""
              },
              {
                "nama": "Rangkapan Jaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimanggis",
            "kelurahan": [
              {
                "nama": "Harjamukti",
                "kodePos": ""
              },
              {
                "nama": "Curug",
                "kodePos": ""
              },
              {
                "nama": "Tugu",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Pasir Gunung Selatan",
                "kodePos": ""
              },
              {
                "nama": "Cisalak Pasar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sawangan",
            "kelurahan": [
              {
                "nama": "Pasir Putih",
                "kodePos": ""
              },
              {
                "nama": "Bedahan",
                "kodePos": ""
              },
              {
                "nama": "Pengasinan",
                "kodePos": ""
              },
              {
                "nama": "Cinangka",
                "kodePos": ""
              },
              {
                "nama": "Sawangan",
                "kodePos": ""
              },
              {
                "nama": "Sawangan Baru",
                "kodePos": ""
              },
              {
                "nama": "Kedaung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Limo",
            "kelurahan": [
              {
                "nama": "Meruyung",
                "kodePos": ""
              },
              {
                "nama": "Grogol",
                "kodePos": ""
              },
              {
                "nama": "Krukut",
                "kodePos": ""
              },
              {
                "nama": "Limo",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Sukmajaya",
            "kelurahan": [
              {
                "nama": "Sukmajaya",
                "kodePos": ""
              },
              {
                "nama": "Abadijaya",
                "kodePos": ""
              },
              {
                "nama": "Mekarjaya",
                "kodePos": ""
              },
              {
                "nama": "Baktijaya",
                "kodePos": ""
              },
              {
                "nama": "Cisalak",
                "kodePos": ""
              },
              {
                "nama": "Tirtajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Beji",
            "kelurahan": [
              {
                "nama": "Beji",
                "kodePos": ""
              },
              {
                "nama": "Kukusan",
                "kodePos": ""
              },
              {
                "nama": "Tanah Baru",
                "kodePos": ""
              },
              {
                "nama": "Kemiri Muka",
                "kodePos": ""
              },
              {
                "nama": "Pondok Cina",
                "kodePos": ""
              },
              {
                "nama": "Beji Timur",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipayung",
            "kelurahan": [
              {
                "nama": "Cipayung",
                "kodePos": ""
              },
              {
                "nama": "Cipayung Jaya",
                "kodePos": ""
              },
              {
                "nama": "Ratu Jaya",
                "kodePos": ""
              },
              {
                "nama": "Bojong Pondok Terong",
                "kodePos": ""
              },
              {
                "nama": "Pondok Jaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cilodong",
            "kelurahan": [
              {
                "nama": "Sukamaju",
                "kodePos": ""
              },
              {
                "nama": "Cilodong",
                "kodePos": ""
              },
              {
                "nama": "Kalibaru",
                "kodePos": ""
              },
              {
                "nama": "Kalimulya",
                "kodePos": ""
              },
              {
                "nama": "Jatimulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cinere",
            "kelurahan": [
              {
                "nama": "Cinere",
                "kodePos": ""
              },
              {
                "nama": "Gandul",
                "kodePos": ""
              },
              {
                "nama": "Pangkalan Jati",
                "kodePos": ""
              },
              {
                "nama": "Pangkalan Jati Baru",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tapos",
            "kelurahan": [
              {
                "nama": "Tapos",
                "kodePos": ""
              },
              {
                "nama": "Leuwinanggung",
                "kodePos": ""
              },
              {
                "nama": "Sukatani",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju Baru",
                "kodePos": ""
              },
              {
                "nama": "Jatijajar",
                "kodePos": ""
              },
              {
                "nama": "Cilangkap",
                "kodePos": ""
              },
              {
                "nama": "Cimpaeun",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bojongsari",
            "kelurahan": [
              {
                "nama": "Bojongsari",
                "kodePos": ""
              },
              {
                "nama": "Bojongsari Baru",
                "kodePos": ""
              },
              {
                "nama": "Serua",
                "kodePos": ""
              },
              {
                "nama": "Pondok Petir",
                "kodePos": ""
              },
              {
                "nama": "Curug",
                "kodePos": ""
              },
              {
                "nama": "Duren Mekar",
                "kodePos": ""
              },
              {
                "nama": "Duren Seribu",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Cimahi",
        "kecamatan": [
          {
            "nama": "Cimahi Selatan",
            "kelurahan": [
              {
                "nama": "Melong",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Utama",
                "kodePos": ""
              },
              {
                "nama": "Leuwigajah",
                "kodePos": ""
              },
              {
                "nama": "Cibeber",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimahi Tengah",
            "kelurahan": [
              {
                "nama": "Baros",
                "kodePos": ""
              },
              {
                "nama": "Cigugur Tengah",
                "kodePos": ""
              },
              {
                "nama": "Karangmekar",
                "kodePos": ""
              },
              {
                "nama": "Setiamanah",
                "kodePos": ""
              },
              {
                "nama": "Padasuka",
                "kodePos": ""
              },
              {
                "nama": "Cimahi",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cimahi Utara",
            "kelurahan": [
              {
                "nama": "Pasirkaliki",
                "kodePos": ""
              },
              {
                "nama": "Cibabat",
                "kodePos": ""
              },
              {
                "nama": "Citeureup",
                "kodePos": ""
              },
              {
                "nama": "Cipageran",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Tasikmalaya",
        "kecamatan": [
          {
            "nama": "Cihideung",
            "kelurahan": [
              {
                "nama": "Yudanagara",
                "kodePos": ""
              },
              {
                "nama": "Nagarawangi",
                "kodePos": ""
              },
              {
                "nama": "Cilembang",
                "kodePos": ""
              },
              {
                "nama": "Argasari",
                "kodePos": ""
              },
              {
                "nama": "Tugujaya",
                "kodePos": ""
              },
              {
                "nama": "Tuguraja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cipedes",
            "kelurahan": [
              {
                "nama": "Panglayungan",
                "kodePos": ""
              },
              {
                "nama": "Cipedes",
                "kodePos": ""
              },
              {
                "nama": "Nagarasari",
                "kodePos": ""
              },
              {
                "nama": "Sukamanah",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tawang",
            "kelurahan": [
              {
                "nama": "Tawangsari",
                "kodePos": ""
              },
              {
                "nama": "Empangsari",
                "kodePos": ""
              },
              {
                "nama": "Lengkongsari",
                "kodePos": ""
              },
              {
                "nama": "Cikalang",
                "kodePos": ""
              },
              {
                "nama": "Kahuripan",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Indihiang",
            "kelurahan": [
              {
                "nama": "Indihiang",
                "kodePos": ""
              },
              {
                "nama": "Sirnagalih",
                "kodePos": ""
              },
              {
                "nama": "Parakannyasag",
                "kodePos": ""
              },
              {
                "nama": "Panyingkiran",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju Kaler",
                "kodePos": ""
              },
              {
                "nama": "Sukamaju Kidul",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Kawalu",
            "kelurahan": [
              {
                "nama": "Kersamenak",
                "kodePos": ""
              },
              {
                "nama": "Cilamajang",
                "kodePos": ""
              },
              {
                "nama": "Gunung Tandala",
                "kodePos": ""
              },
              {
                "nama": "Urug",
                "kodePos": ""
              },
              {
                "nama": "Tanjung",
                "kodePos": ""
              },
              {
                "nama": "Cibeuti",
                "kodePos": ""
              },
              {
                "nama": "Karanganyar",
                "kodePos": ""
              },
              {
                "nama": "Talagasari",
                "kodePos": ""
              },
              {
                "nama": "Leuwiliang",
                "kodePos": ""
              },
              {
                "nama": "Gunung Gede",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Cibeureum",
            "kelurahan": [
              {
                "nama": "Setiaratu",
                "kodePos": ""
              },
              {
                "nama": "Kersanagara",
                "kodePos": ""
              },
              {
                "nama": "Kota Baru",
                "kodePos": ""
              },
              {
                "nama": "Awipari",
                "kodePos": ""
              },
              {
                "nama": "Setianagara",
                "kodePos": ""
              },
              {
                "nama": "Ciherang",
                "kodePos": ""
              },
              {
                "nama": "Ciakar",
                "kodePos": ""
              },
              {
                "nama": "Margabakti",
                "kodePos": ""
              },
              {
                "nama": "Setiajaya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Tamansari",
            "kelurahan": [
              {
                "nama": "Tamansari",
                "kodePos": ""
              },
              {
                "nama": "Mugarsari",
                "kodePos": ""
              },
              {
                "nama": "Tamanjaya",
                "kodePos": ""
              },
              {
                "nama": "Sumelap",
                "kodePos": ""
              },
              {
                "nama": "Setiawargi",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Sukahurip",
                "kodePos": ""
              },
              {
                "nama": "Setiamulya",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Mangkubumi",
            "kelurahan": [
              {
                "nama": "Mangkubumi",
                "kodePos": ""
              },
              {
                "nama": "Cigantang",
                "kodePos": ""
              },
              {
                "nama": "Karikil",
                "kodePos": ""
              },
              {
                "nama": "Linggajaya",
                "kodePos": ""
              },
              {
                "nama": "Cipawitra",
                "kodePos": ""
              },
              {
                "nama": "Sambongpari",
                "kodePos": ""
              },
              {
                "nama": "Sambongjaya",
                "kodePos": ""
              },
              {
                "nama": "Cipari",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Bungursari",
            "kelurahan": [
              {
                "nama": "Sukamulya",
                "kodePos": ""
              },
              {
                "nama": "Sukarindik",
                "kodePos": ""
              },
              {
                "nama": "Bungursari",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Cibunigeulis",
                "kodePos": ""
              },
              {
                "nama": "Bantarsari",
                "kodePos": ""
              },
              {
                "nama": "Sukalaksana",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Purbaratu",
            "kelurahan": [
              {
                "nama": "Sukanagara",
                "kodePos": ""
              },
              {
                "nama": "Sukamenak",
                "kodePos": ""
              },
              {
                "nama": "Purbaratu",
                "kodePos": ""
              },
              {
                "nama": "Sukaasih",
                "kodePos": ""
              },
              {
                "nama": "Sukajaya",
                "kodePos": ""
              },
              {
                "nama": "Singkup",
                "kodePos": ""
              }
            ]
          }
        ]
      },
      {
        "nama": "Kota Banjar",
        "kecamatan": [
          {
            "nama": "Banjar",
            "kelurahan": [
              {
                "nama": "Banjar",
                "kodePos": ""
              },
              {
                "nama": "Mekarsari",
                "kodePos": ""
              },
              {
                "nama": "Situbatu",
                "kodePos": ""
              },
              {
                "nama": "Balokang",
                "kodePos": ""
              },
              {
                "nama": "Cibeureum",
                "kodePos": ""
              },
              {
                "nama": "Neglasari",
                "kodePos": ""
              },
              {
                "nama": "Jajawar",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Pataruman",
            "kelurahan": [
              {
                "nama": "Hegarsari",
                "kodePos": ""
              },
              {
                "nama": "Pataruman",
                "kodePos": ""
              },
              {
                "nama": "Mulyasari",
                "kodePos": ""
              },
              {
                "nama": "Batulawang",
                "kodePos": ""
              },
              {
                "nama": "Karyamukti",
                "kodePos": ""
              },
              {
                "nama": "Binangun",
                "kodePos": ""
              },
              {
                "nama": "Sukamukti",
                "kodePos": ""
              },
              {
                "nama": "Sinartanjung",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Purwaharja",
            "kelurahan": [
              {
                "nama": "Purwaharja",
                "kodePos": ""
              },
              {
                "nama": "Karangpanimbal",
                "kodePos": ""
              },
              {
                "nama": "Raharja",
                "kodePos": ""
              },
              {
                "nama": "Mekarharja",
                "kodePos": ""
              }
            ]
          },
          {
            "nama": "Langensari",
            "kelurahan": [
              {
                "nama": "Muktisari",
                "kodePos": ""
              },
              {
                "nama": "Bojongkantong",
                "kodePos": ""
              },
              {
                "nama": "Langensari",
                "kodePos": ""
              },
              {
                "nama": "Rejasari",
                "kodePos": ""
              },
              {
                "nama": "Waringinsari",
                "kodePos": ""
              },
              {
                "nama": "Kujangsari",
                "kodePos": ""
              }
            ]
          }
        ]
      }
    ]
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
