// ============================================================
//  DATA OBJEK WISATA ALAM LAMPUNG SELATAN
//  Sumber: Dataset Hawwa Zikriana Meisy — NPM 2313034050
//  Koordinat: sesuai file Excel & GeoJSON resmi
// ============================================================

const dataWisata = [
  { no:1,  nama:"Gunung Rajabasa",                   kategori:"Gunung/Bukit",     kecamatan:"Kalianda",    desa:"Sumur Kumbang / Kecapi",  alamat:"Kec. Kalianda, Kab. Lampung Selatan",                                                               lat:-5.781966, lng:105.625747, icon:"⛰️"  },
  { no:2,  nama:"Pantai Minang Rua",                 kategori:"Pantai",           kecamatan:"Bakauheni",   desa:"Kelawi",                  alamat:"Jl. Pariwisata Batu Alif, Dusun Minang Rua, Desa Kelawi, Kec. Bakauheni",                             lat:-5.857666, lng:105.714370, icon:"🏖️" },
  { no:3,  nama:"Pulau Sebesi",                      kategori:"Pulau",            kecamatan:"Rajabasa",    desa:"Tejang",                  alamat:"Desa Tejang, Kec. Rajabasa, Kab. Lampung Selatan",                                                   lat:-5.939295, lng:105.508498, icon:"🏝️" },
  { no:4,  nama:"Pulau Sebuku",                      kategori:"Pulau",            kecamatan:"Rajabasa",    desa:"Perairan Rajabasa",        alamat:"Perairan Kec. Rajabasa, Kab. Lampung Selatan",                                                       lat:-5.874687, lng:105.518574, icon:"🏝️" },
  { no:5,  nama:"Pemandian Air Panas Way Belerang",  kategori:"Sumber Air Panas", kecamatan:"Kalianda",    desa:"Sumur Kumbang",            alamat:"Gg. Nunyai, Desa Sumur Kumbang, Kec. Kalianda, Kab. Lampung Selatan",                               lat:-5.750712, lng:105.603961, icon:"♨️"  },
  { no:6,  nama:"Air Terjun Cicurug Sarmun",         kategori:"Air Terjun",       kecamatan:"Rajabasa",    desa:"Sukaraja Pesisir",         alamat:"Kaki Gunung Rajabasa, Kec. Rajabasa, Kab. Lampung Selatan",                                         lat:-5.819286, lng:105.658094, icon:"💧"  },
  { no:7,  nama:"Air Terjun Way Kalam",              kategori:"Air Terjun",       kecamatan:"Penengahan",  desa:"Way Kalam",                alamat:"Desa Way Kalam, Kec. Penengahan, Kab. Lampung Selatan",                                              lat:-5.776222, lng:105.664440, icon:"💧"  },
  { no:8,  nama:"Air Terjun Curug Layang (Curug 7)", kategori:"Air Terjun",       kecamatan:"Penengahan",  desa:"Tanjung Heran",            alamat:"Kampung Jati, Kec. Penengahan, Kab. Lampung Selatan",                                               lat:-5.793084, lng:105.686595, icon:"💧"  },
  { no:9,  nama:"Pantai Pasir Putih Katibung",       kategori:"Pantai",           kecamatan:"Katibung",    desa:"Rangai Tri Tunggal",       alamat:"Desa Rangai Tri Tunggal, Kec. Katibung, Kab. Lampung Selatan",                                      lat:-5.530152, lng:105.357560, icon:"🏖️" },
  { no:10, nama:"Pantai Canti Kalianda",             kategori:"Pantai",           kecamatan:"Rajabasa",    desa:"Canti",                   alamat:"Desa Canti, Kec. Rajabasa, Kab. Lampung Selatan",                                                    lat:-5.794681, lng:105.584780, icon:"🏖️" },
  { no:11, nama:"Pantai Guci Batu Kapal",            kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Merak Belantung",          alamat:"Kec. Kalianda, Kab. Lampung Selatan",                                                               lat:-5.760808, lng:105.583861, icon:"🏖️" },
  { no:12, nama:"Pantai Teluk Nipah",                kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Bulok",                   alamat:"Desa Bulok, Kec. Kalianda, Kab. Lampung Selatan",                                                    lat:-5.669286, lng:105.502641, icon:"🏖️" },
  { no:13, nama:"Pantai Wartawan (Way Muli)",        kategori:"Pantai",           kecamatan:"Rajabasa",    desa:"Way Muli",                 alamat:"Pesisir Selatan Gunung Rajabasa, Kec. Rajabasa",                                                     lat:-5.836236, lng:105.628844, icon:"🏖️" },
  { no:14, nama:"Pantai Kahai",                      kategori:"Pantai",           kecamatan:"Rajabasa",    desa:"Kahai",                   alamat:"Pesisir Selatan Gunung Rajabasa, Kec. Rajabasa",                                                     lat:-5.836294, lng:105.664823, icon:"🏖️" },
  { no:15, nama:"Pulau Mengkudu",                    kategori:"Pulau",            kecamatan:"Bakauheni",   desa:"Totoharjo",               alamat:"Desa Totoharjo, Kec. Bakauheni, Kab. Lampung Selatan",                                               lat:-5.847790, lng:105.684413, icon:"🏝️" },
  { no:16, nama:"Cagar Alam Krakatau",               kategori:"Hutan/Alam",       kecamatan:"Selat Sunda", desa:"Pulau Rakata",             alamat:"Perairan Selat Sunda, Kab. Lampung Selatan",                                                        lat:-6.101184, lng:105.424310, icon:"🌋"  },
  { no:17, nama:"Air Terjun Way Tayas",              kategori:"Air Terjun",       kecamatan:"Rajabasa",    desa:"Sukaraja",                alamat:"Dusun Pangkul, Desa Sukaraja, Kec. Rajabasa, Kab. Lampung Selatan",                                  lat:-5.813768, lng:105.621914, icon:"💧"  },
  { no:18, nama:"Wisata Way Guyuran",                kategori:"Sungai/Jurang",    kecamatan:"Rajabasa",    desa:"Kota Guring",              alamat:"Desa Kota Guring, Kec. Rajabasa, Kab. Lampung Selatan",                                             lat:-5.770258, lng:105.586888, icon:"🌊"  },
  { no:19, nama:"Pemandian Way Belerang Simpur",     kategori:"Sumber Air Panas", kecamatan:"Kalianda",    desa:"Kecapi",                  alamat:"Desa Kecapi, Kec. Kalianda, Kab. Lampung Selatan",                                                   lat:-5.738936, lng:105.626825, icon:"♨️"  },
  { no:20, nama:"Way Tebing Ceppa (WTC)",            kategori:"Sungai/Jurang",    kecamatan:"Penengahan",  desa:"Taman Baru",               alamat:"Jln. Khatu Menangsi, Desa Taman Baru, Kec. Penengahan, Kab. Lampung Selatan",                        lat:-5.745278, lng:105.656454, icon:"🌊"  },
  { no:21, nama:"Pantai Sebalang",                   kategori:"Pantai",           kecamatan:"Katibung",    desa:"Tarahan",                 alamat:"Dusun Sebalang, Desa Tarahan, Kec. Katibung, Kab. Lampung Selatan",                                  lat:-5.569945, lng:105.377316, icon:"🏖️" },
  { no:22, nama:"Pantai Tapak Kera",                 kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Merak Belantung",          alamat:"Dusun Kenjuruan, Kel. Merak Belantung, Kec. Kalianda, Kab. Lampung Selatan",                         lat:-5.686125, lng:105.517050, icon:"🏖️" },
  { no:23, nama:"Pantai Kunjir (Desa Wisata Kunjir)",kategori:"Pantai",           kecamatan:"Rajabasa",    desa:"Kunjir",                  alamat:"Desa Kunjir, Kec. Rajabasa, Kab. Lampung Selatan",                                                   lat:-5.835665, lng:105.645937, icon:"🏖️" },
  { no:24, nama:"Pulau Umang-Umang",                 kategori:"Pulau",            kecamatan:"Kalianda",    desa:"Way Urang",               alamat:"Kec. Kalianda, Kab. Lampung Selatan",                                                               lat:-5.929372, lng:105.514234, icon:"🏝️" },
  { no:25, nama:"Pulau Rimau Balak",                 kategori:"Pulau",            kecamatan:"Rajabasa",    desa:"Perairan Rajabasa",        alamat:"Perairan Kec. Rajabasa, Kab. Lampung Selatan",                                                       lat:-5.857431, lng:105.782206, icon:"🏝️" },
  { no:26, nama:"Pantai Bagus Beach Walk / Bagus Beach", kategori:"Pantai",       kecamatan:"Kalianda",    desa:"Merak Belantung",          alamat:"Kawasan Krakatoa Nirwana Resort, Jl. Trans Sumatera KM 45, Kec. Kalianda",                           lat:-5.667286, lng:105.555801, icon:"🏖️" },
  { no:27, nama:"Pantai Arang Lampung Grill & Beach",kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Way Urang",               alamat:"Kel. Way Urang, Kec. Kalianda, Kab. Lampung Selatan",                                                lat:-5.675067, lng:105.510834, icon:"🏖️" },
  { no:28, nama:"Pantai Mbeach",                     kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Merak Belantung",          alamat:"Desa Merak Belantung, Kec. Kalianda, Kab. Lampung Selatan",                                         lat:-5.666973, lng:105.540913, icon:"🏖️" },
  { no:29, nama:"Sanggar Beach",                     kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Way Urang",               alamat:"Kel. Way Urang, Kec. Kalianda, Kab. Lampung Selatan",                                                lat:-5.727854, lng:105.584953, icon:"🏖️" },
  { no:30, nama:"Rio By The Beach",                  kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Bulok",                   alamat:"Desa Bulok, Kec. Kalianda, Kab. Lampung Selatan",                                                    lat:-5.673016, lng:105.507086, icon:"🏖️" },
  { no:31, nama:"Titian Mutiara Beach",              kategori:"Pantai",           kecamatan:"Rajabasa",    desa:"Betung",                  alamat:"Jalan Pesisir Rajabasa, Desa Betung, Kec. Rajabasa, Kab. Lampung Selatan",                            lat:-5.781230, lng:105.580661, icon:"🏖️" },
  { no:32, nama:"Pantai Setigi Heni (Batok Kelapa)", kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Canggung",                alamat:"Desa Canggung, Kec. Kalianda, Kab. Lampung Selatan",                                                 lat:-5.789802, lng:105.581288, icon:"🏖️" },
  { no:33, nama:"Pantai Pelangi Indah",              kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Way Urang",               alamat:"Jalan Sinar Laut, Kel. Way Urang, Kec. Kalianda, Kab. Lampung Selatan",                              lat:-5.721482, lng:105.580171, icon:"🏖️" },
  { no:34, nama:"Air Terjun Way Tumbai",             kategori:"Air Terjun",       kecamatan:"Rajabasa",    desa:"Kunjir",                  alamat:"Desa Kunjir, Kec. Rajabasa, Kab. Lampung Selatan",                                                   lat:-5.826022, lng:105.644943, icon:"💧"  },
  { no:35, nama:"Pantai Marina Kalianda",            kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Merak Belantung",          alamat:"Desa Merak Belantung, Kec. Kalianda, Kab. Lampung Selatan",                                         lat:-5.681671, lng:105.515683, icon:"🏖️" },
  { no:36, nama:"Pantai Kedu Warna",                 kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Way Urang",               alamat:"Jl. Sinar Laut No. 54, Kel. Way Urang, Kec. Kalianda, Kab. Lampung Selatan",                         lat:-5.718496, lng:105.577043, icon:"🏖️" },
  { no:37, nama:"Pantai Ketang",                     kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Way Urang",               alamat:"Way Urang, Kec. Kalianda, Kabupaten Lampung Selatan, Lampung 35551",                                 lat:-5.711084, lng:105.568396, icon:"🏖️" },
  { no:38, nama:"Bukit Pemantang Sunrise",           kategori:"Gunung/Bukit",     kecamatan:"Bakauheni",   desa:"Bakauheni",               alamat:"Bakauheni, Kec. Bakauheni, Kabupaten Lampung Selatan, Lampung 35592",                                lat:-5.870280, lng:105.726525, icon:"⛰️"  },
  { no:39, nama:"Cemara Beach",                      kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Merak Belantung",          alamat:"Merak Belantung, Kec. Kalianda, Kabupaten Lampung Selatan, Lampung 35551",                           lat:-5.685707, lng:105.529601, icon:"🏖️" },
  { no:40, nama:"Pantai Semukuk",                    kategori:"Pantai",           kecamatan:"Kalianda",    desa:"Tanjung Iman",             alamat:"Pauh Tj. Iman, Kec. Kalianda, Kabupaten Lampung Selatan, Lampung 35551",                            lat:-5.761426, lng:105.583229, icon:"🏖️" },
];

function getKategoriGroup(kategori) {
  if (kategori === "Pantai")                         return "Pantai";
  if (kategori === "Pulau")                          return "Pulau";
  if (kategori === "Air Terjun")                     return "Air Terjun";
  if (["Gunung/Bukit","Bukit/Alam"].includes(kategori)) return "Gunung/Bukit";
  return "Lainnya";
}

function getMarkerColor(kategori) {
  const map = {
    "Pantai":            "#1e90d4",
    "Pulau":             "#00d4aa",
    "Air Terjun":        "#5bc4f5",
    "Gunung/Bukit":      "#ff7055",
    "Hutan/Alam":        "#4caf50",
    "Sumber Air Panas":  "#ff9800",
    "Sungai/Jurang":     "#7c4dff",
  };
  return map[kategori] || "#888";
}
