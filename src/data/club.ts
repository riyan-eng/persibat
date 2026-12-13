// Sumber: Wikipedia (id & en) "Persibat Batang", Bola.com, Mojok.co, Jawa Pos.

export const club = {
  name: 'Persibat Batang',
  javanese: 'ꦥꦼꦂꦱꦶꦧꦠ꧀ꦧꦠꦁ',
  fullName: 'Persatuan Sepak Bola Indonesia Batang',
  founded: '5 September 1974',
  nicknames: ['Laskar Banteng Alas Roban', 'Laskar Alas Roban'],
  stadium: 'Stadion Moh. Sarengat',
  capacity: 15000,
  league: 'Liga 4 Jawa Tengah',
  owner: 'PT. Persibat Batang Indonesia',
};

export const navLinks = [
  { href: '#sejarah', label: 'Sejarah' },
  { href: '#perjalanan', label: 'Perjalanan' },
  { href: '#jersey', label: 'Jersey' },
  { href: '#stadion', label: 'Stadion' },
  { href: '#suporter', label: 'Suporter' },
];

export const stats = [
  { value: 1974, suffix: '', label: 'Tahun berdiri' },
  { value: 15000, suffix: '', label: 'Kapasitas Moh. Sarengat' },
  { value: 4, suffix: 'x', label: 'Promosi ke kasta atas' },
  { value: 3, suffix: '', label: 'Musim di Liga 2' },
];

export const timeline = [
  {
    year: '1974',
    title: 'Lahir sebagai Persiba Batang',
    body: 'Didirikan 5 September 1974. Atas rekomendasi PSSI nama diganti menjadi Persibat, karena sudah ada Persiba Bantul dan Persiba Balikpapan.',
  },
  {
    year: '2004',
    title: 'Promosi ke Divisi Satu',
    body: 'Finis ketiga di babak 16 besar Divisi Dua dan naik kasta. Era pemain asing seperti Jetsada Jitsawad dan Sakda Joemdee.',
  },
  {
    year: '2006',
    title: 'Menahan Persija',
    body: 'Di Copa Dji Sam Soe babak 32 besar, Persibat menahan imbang Persija Jakarta di Stadion Moh. Sarengat pada leg pertama.',
  },
  {
    year: '2007',
    title: 'Tembus Divisi Utama',
    body: 'Promosi ke Divisi Utama Liga Indonesia 2008/09. Ferdinand Sinaga muda sempat membela Laskar Alas Roban.',
  },
  {
    year: '2014',
    title: 'Runner-up Divisi Satu',
    body: 'Menjadi runner-up Divisi Satu dan kembali promosi ke Divisi Utama.',
  },
  {
    year: '2017–19',
    title: 'Tiga musim di Liga 2',
    body: 'Bersaing di kasta kedua sepak bola nasional, termasuk lolos ke babak 16 besar Liga 2 2017.',
  },
  {
    year: '2024/25',
    title: 'Semifinal Liga 4 Jateng',
    body: 'Melaju ke semifinal zona Jawa Tengah dan berlanjut hingga babak ketiga fase nasional Liga 4.',
  },
  {
    year: 'Kini',
    title: 'Bangkit di Liga 4',
    body: 'Berkompetisi di Liga 4 Jawa Tengah dengan satu target: mengembalikan kejayaan Persibat.',
  },
];

export type Move = 'naik' | 'turun' | null;

export const seasons: { season: string; division: string; result: string; move: Move }[] = [
  { season: '2004', division: 'Divisi Dua', result: 'Babak 16 besar, peringkat 3 grup', move: 'naik' },
  { season: '2005', division: 'Divisi Satu', result: 'Peringkat 5 Grup I', move: null },
  { season: '2006', division: 'Divisi Satu', result: 'Peringkat 6 Grup I', move: null },
  { season: '2007', division: 'Divisi Satu', result: 'Peringkat 4 Grup II', move: 'naik' },
  { season: '2008/09', division: 'Divisi Utama', result: 'Peringkat 14 Wilayah Barat', move: 'turun' },
  { season: '2009/10', division: 'Divisi Satu', result: 'Peringkat 5 Grup VII', move: null },
  { season: '2010/11', division: 'Divisi Satu', result: 'Mengundurkan diri', move: 'turun' },
  { season: '2012', division: 'Divisi Dua', result: 'Babak 8 besar, peringkat 3 grup', move: 'naik' },
  { season: '2013', division: 'Divisi Satu', result: 'Peringkat 3 Grup VI', move: null },
  { season: '2014', division: 'Divisi Satu', result: 'Runner-up', move: 'naik' },
  { season: '2015', division: 'Divisi Utama', result: 'Kompetisi dihentikan', move: null },
  { season: '2016', division: 'ISC B', result: 'Peringkat 4 grup', move: null },
  { season: '2017', division: 'Liga 2', result: 'Babak 16 besar, peringkat 3 Grup B', move: null },
  { season: '2018', division: 'Liga 2', result: 'Peringkat 9 Wilayah Barat', move: null },
  { season: '2019', division: 'Liga 2', result: 'Terdegradasi', move: 'turun' },
  { season: '2021/22', division: 'Liga 3', result: 'Tersingkir di babak provinsi', move: null },
  { season: '2024/25', division: 'Liga 4', result: 'Semifinal Jateng, babak ketiga nasional', move: null },
  { season: '2025/26', division: 'Liga 4', result: 'Tersingkir di babak provinsi', move: null },
];

export type Kit = {
  id: string;
  label: string;
  shirt: string;
  trim: string;
  shorts: string;
  socks: string;
  note: string;
};

export const kits: Kit[] = [
  {
    id: 'kandang',
    label: 'Kandang',
    shirt: '#d7141a',
    trim: '#ffc928',
    shorts: '#111114',
    socks: '#111114',
    note: 'Merah menyala dengan kerah V kuning, celana dan kaus kaki hitam.',
  },
  {
    id: 'tandang',
    label: 'Tandang',
    shirt: '#f4f1ec',
    trim: '#d7141a',
    shorts: '#d7141a',
    socks: '#d7141a',
    note: 'Putih bersih dengan aksen merah, celana dan kaus kaki merah.',
  },
  {
    id: 'ketiga',
    label: 'Ketiga',
    shirt: '#0f6b2f',
    trim: '#ffc928',
    shorts: '#111114',
    socks: '#111114',
    note: 'Hijau dengan kerah kuning, celana dan kaus kaki hitam.',
  },
];

export const supporters = [
  {
    name: 'Roban Mania',
    image: '/images/roban-mania.jpg',
    alt: 'Roban Mania berbaju merah di depan papan nama Stadion Moh. Sarengat',
    body: 'Lautan kaus merah di depan papan nama Stadion Moh. Sarengat.',
  },
  {
    name: 'Brigata Ultras Roban',
    image: '/images/bur.jpg',
    alt: 'Bendera merah-hitam Brigata Ultras Roban di tribun',
    body: 'Bendera merah-hitam raksasa yang dikibarkan dari tribun.',
  },
  {
    name: 'Roban Rewo-Rewo',
    image: '/images/rewo-rewo.jpg',
    alt: 'Bendera Roban Rewo-Rewo berkibar di tribun',
    body: 'Spanduk dan bendera kelompok yang memenuhi pagar tribun.',
  },
];

export const legends = [
  { name: 'Ferdinand Sinaga', years: '2007', pos: 'Indonesia' },
  { name: 'Budiman Yunus', years: '2006–2008', pos: 'Indonesia' },
  { name: "Su'ari", years: '2004–2008', pos: 'Indonesia' },
  { name: 'Jetsada Jitsawad', years: '2004–2005', pos: 'Thailand' },
  { name: 'Ronnie Von de Carvalho', years: '2007', pos: 'Brasil' },
  { name: 'Roberto Kwateh', years: '2005', pos: 'Liberia' },
];

export const credits = [
  { what: 'Lambang Persibat, foto stadion & suporter', who: 'Tehoribas31', license: 'CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Stadion_Moh._Sarengat,_Batang.jpg' },
  { what: 'Foto Mohammad Sarengat (1962)', who: 'Tidak diketahui', license: 'Domain publik', href: 'https://commons.wikimedia.org/wiki/File:Mohammad_Sarengat,_1962_(cropped).jpg' },
];
