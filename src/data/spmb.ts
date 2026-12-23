export interface FeatureItem {
  title: string;
  icon: string;
}

export interface ProgramLevelItem {
  slotKey?: string;
  title: string;
  description: string;
  image: string;
  imageClass?: string;
  pdfUrl: string;
}

export interface GalleryItem {
  slotKey?: string;
  src: string;
  alt: string;
  wrapperClass: string;
  imgClass: string;
}

export interface AdmissionPathItem {
  title: string;
  icon: string;
}

export interface RegistrationStepItem {
  step: number;
  label: string;
}

export interface CalendarRow {
  tahap: string;
  periode: string;
  seleksi: string;
  pengumuman: string;
  laporDiri: string;
}

export interface FeeRow {
  kategori: string;
  formTes: string;
  dspp: string;
  ipp: string;
  seragam: string;
  buku: string;
  kegiatan: string;
  total: string;
}

export interface FeePackage {
  id: string;
  title: string;
  rows: FeeRow[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  brandName: 'Al-Jairy',
  schoolFullName: 'Al-Jairy Islamic School',
  academicYear: '2026/2027',
  title: 'SPMB Al-Jairy 2026/2027 — Seleksi Penerimaan Murid Baru',
  description:
    'Portal informasi resmi Seleksi Penerimaan Murid Baru (SPMB) Al-Jairy Islamic School. Informasi pilihan jenjang KB, TK A, TK B, MI, jalur penerimaan, alur pendaftaran, kalender, dan rincian biaya.',
  registrationUrl: 'https://forms.gle/KYhyAUDkNbskgfwPA',
  whatsappUrl: 'https://wa.me/6285117517244',
  instagramUrl: 'https://www.instagram.com/aljairy.official/',
  tiktokUrl: 'https://www.tiktok.com/@aljairy.official',
  youtubeUrl: 'https://www.youtube.com/@YayasanPontrenModernAl-Jairy',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+H.+Jairi+RT+01+RW+02+Rawa+Buaya+Cengkareng+Jakarta+Barat+11740',
  email: 'aljairy.official@gmail.com',
  addressLines: [
    'Jl. H. Jairi RT 01 RW 02, Rawa Buaya,',
    'Cengkareng, Kota Jakarta Barat,',
    'Daerah Khusus Ibukota Jakarta 11740.',
  ],
  contacts: {
    kbtk: '0814-1006-4058',
    mi: '0898-4015-048',
  },
  copyright: 'Copyright @ 2026 Seka Kreasi Ekosistem',
};

export const whyChooseFeatures: FeatureItem[] = [
  { title: 'Karakter Islami', icon: '/assets/icon-why-1.svg' },
  { title: 'Pembelajaran Seimbang', icon: '/assets/icon-why-2.svg' },
  { title: 'Tumbuh Sesuai Tahapnya', icon: '/assets/icon-why-3.svg' },
  { title: 'Biaya Jelas & Terjangkau', icon: '/assets/icon-why-4.svg' },
];

export const programLevels: ProgramLevelItem[] = [
  {
    slotKey: 'program_kb',
    title: 'Kelompok Bermain',
    description:
      'Menghadirkan pengalaman belajar sambil bermain yang aman dan ceria. Fokus pada stimulasi motorik, kemandirian awal, serta pembiasaan doa dan adab Islami sejak dini.',
    image: '/assets/program-kb.webp',
    pdfUrl: 'https://drive.google.com/file/d/163T8keJqCRId8-FC6iawyQX0cJ7wLZ9u/view?usp=sharing',
  },
  {
    slotKey: 'program_tka',
    title: 'TK A',
    description:
      'Mengasah rasa ingin tahu, kreativitas, dan kemampuan bersosialisasi anak. Pembelajaran memadukan pengenalan dasar literasi-numerasi dengan hafalan surat pendek serta akhlak mulia.',
    image: '/assets/program-tka.webp',
    pdfUrl: 'https://drive.google.com/file/d/163T8keJqCRId8-FC6iawyQX0cJ7wLZ9u/view?usp=sharing',
  },
  {
    slotKey: 'program_tkb',
    title: 'TK B',
    description:
      'Mematangkan kesiapan akademik, kemandirian, dan kepercayaan diri sebelum masuk sekolah dasar. Anak dibimbing menguasai calistung dasar, bacaan Al-Qur’an, serta pembiasaan ibadah harian.',
    image: '/assets/program-tkb.webp',
    pdfUrl: 'https://drive.google.com/file/d/163T8keJqCRId8-FC6iawyQX0cJ7wLZ9u/view?usp=sharing',
  },
  {
    slotKey: 'program_mi',
    title: 'MI',
    description:
      'Pendidikan dasar yang memadukan kurikulum umum dan nilai keislaman secara seimbang. Berfokus pada penguasaan baca tulis Al-Qur’an, fondasi akademik kuat, serta karakter disiplin dan santun.',
    image: '/assets/program-mi.webp',
    imageClass: 'object-cover object-center',
    pdfUrl: 'https://drive.google.com/file/d/1VIS85DMv5nN6s12tlLtIzwkkA-ZvWUUB/view?usp=sharing',
  },
];

export const galleryTopRow: GalleryItem[] = [
  {
    slotKey: 'gallery_top_1',
    src: '/assets/gallery-top-1.webp',
    alt: 'Aktivitas belajar siswa Al-Jairy 1',
    wrapperClass: 'md:flex-1',
    imgClass: 'h-full w-full object-cover',
  },
  {
    slotKey: 'gallery_top_2',
    src: '/assets/gallery-top-2.webp',
    alt: 'Aktivitas belajar siswa Al-Jairy 2',
    wrapperClass: 'md:flex-1',
    imgClass: 'h-full w-full object-cover',
  },
  {
    slotKey: 'gallery_top_3',
    src: '/assets/gallery-top-3.webp',
    alt: 'Kegiatan ekstrakurikuler tari siswa Al-Jairy',
    wrapperClass: 'md:flex-1',
    imgClass: 'h-full w-full object-cover',
  },
];

export const galleryBottomRow: GalleryItem[] = [
  {
    slotKey: 'gallery_bottom_1',
    src: '/assets/gallery-bottom-1.webp',
    alt: 'Aktivitas siswa Al-Jairy 4',
    wrapperClass: 'md:flex-1',
    imgClass: 'h-full w-full object-cover',
  },
  {
    slotKey: 'gallery_bottom_2',
    src: '/assets/gallery-bottom-2.webp',
    alt: 'Aktivitas siswa Al-Jairy 5',
    wrapperClass: 'md:flex-1',
    imgClass: 'h-full w-full object-cover',
  },
  {
    slotKey: 'gallery_bottom_3',
    src: '/assets/gallery-bottom-3.webp',
    alt: 'Kebersamaan siswa Al-Jairy',
    wrapperClass: 'md:w-[640px] md:shrink-0',
    imgClass: 'h-full w-full object-cover',
  },
];

export const admissionPaths: AdmissionPathItem[] = [
  { title: 'Reguler', icon: '/assets/icon-path-reguler.svg' },
  { title: 'Afirmasi', icon: '/assets/icon-path-afirmasi.svg' },
  { title: 'Internal', icon: '/assets/icon-path-internal.svg' },
];

export const registrationSteps: RegistrationStepItem[] = [
  { step: 1, label: 'Pendaftaran' },
  { step: 2, label: 'Verifikasi' },
  { step: 3, label: 'Pembayaran' },
  { step: 4, label: 'Koordinasi WA' },
  { step: 5, label: 'Seleksi' },
  { step: 6, label: 'Pengumuman' },
  { step: 7, label: 'Lapor Diri' },
  { step: 8, label: 'Orientasi' },
];

export const registrationCalendar: CalendarRow[] = [
  {
    tahap: 'Early Bird I',
    periode: '18 Nov - 31 Des 2026',
    seleksi: '9 Jan 2027',
    pengumuman: '13 Jan 2027',
    laporDiri: '23 Jan 2027',
  },
  {
    tahap: 'Early Bird II',
    periode: '1 Jan - 26 Feb 2027',
    seleksi: '27 Feb 2027',
    pengumuman: '3 Maret 2027',
    laporDiri: '13 Mar 2027',
  },
  {
    tahap: 'Gelombang 1 - I',
    periode: '1 Mar - 15 Apr 2027',
    seleksi: '17 Apr 2027',
    pengumuman: '21 Apr 2027',
    laporDiri: '30 Apr 2027',
  },
  {
    tahap: 'Gelombang 1 - II',
    periode: '16 Apr - 28 Mei 2027',
    seleksi: '29 Mei 2027',
    pengumuman: '2 Jun 2027',
    laporDiri: '12 Jun 2027',
  },
  {
    tahap: 'Gelombang 2',
    periode: '31 Mei - 25 Jun 2027',
    seleksi: '26 Jun 2027',
    pengumuman: '30 Jun 2027',
    laporDiri: '7 Jul 2027',
  },
];

const kbFeeRows: FeeRow[] = [
  {
    kategori: 'Reguler · Early Bird',
    formTes: '50.000',
    dspp: '550.000',
    ipp: '150.000',
    seragam: '850.000',
    buku: '475.000',
    kegiatan: '1.000.000',
    total: '3.075.000',
  },
  {
    kategori: 'Reguler · Gelombang 1',
    formTes: '50.000',
    dspp: '700.000',
    ipp: '150.000',
    seragam: '850.000',
    buku: '475.000',
    kegiatan: '1.000.000',
    total: '3.225.000',
  },
  {
    kategori: 'Reguler · Gelombang 2',
    formTes: '50.000',
    dspp: '850.000',
    ipp: '150.000',
    seragam: '850.000',
    buku: '475.000',
    kegiatan: '1.000.000',
    total: '3.375.000',
  },
  {
    kategori: 'Reguler · Prioritas',
    formTes: '0',
    dspp: '120.000',
    ipp: '150.000',
    seragam: '0',
    buku: '475.000',
    kegiatan: '1.000.000',
    total: '1.745.000',
  },
  {
    kategori: 'Afirmasi · Khusus',
    formTes: '50.000',
    dspp: '0',
    ipp: '0',
    seragam: '850.000',
    buku: '475.000',
    kegiatan: '0',
    total: '1.375.000',
  },
  {
    kategori: 'Afirmasi · Prioritas',
    formTes: '0',
    dspp: '0',
    ipp: '0',
    seragam: '0',
    buku: '475.000',
    kegiatan: '0',
    total: '475.000',
  },
  {
    kategori: 'Internal · Khusus*',
    formTes: '50.000',
    dspp: '300.000',
    ipp: '75.000',
    seragam: '850.000',
    buku: '475.000',
    kegiatan: '1.000.000',
    total: '2.750.000',
  },
  {
    kategori: 'Internal · Prioritas*',
    formTes: '0',
    dspp: '120.000',
    ipp: '75.000',
    seragam: '0',
    buku: '475.000',
    kegiatan: '1.000.000',
    total: '1.670.000',
  },
];

export const feePackages: FeePackage[] = [
  {
    id: 'KB',
    title: 'Paket biaya KB — 8 kategori',
    rows: kbFeeRows,
  },
  {
    id: 'TK A',
    title: 'Paket biaya TK A — 8 kategori',
    rows: [
      {
        kategori: 'Reguler · Early Bird',
        formTes: '50.000',
        dspp: '550.000',
        ipp: '200.000',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '1.400.000',
        total: '3.530.000',
      },
      {
        kategori: 'Reguler · Gelombang 1',
        formTes: '50.000',
        dspp: '700.000',
        ipp: '200.000',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '1.400.000',
        total: '3.680.000',
      },
      {
        kategori: 'Reguler · Gelombang 2',
        formTes: '50.000',
        dspp: '850.000',
        ipp: '200.000',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '1.400.000',
        total: '3.830.000',
      },
      {
        kategori: 'Reguler · Prioritas',
        formTes: '0',
        dspp: '120.000',
        ipp: '200.000',
        seragam: '0',
        buku: '480.000',
        kegiatan: '1.400.000',
        total: '2.200.000',
      },
      {
        kategori: 'Afirmasi · Khusus',
        formTes: '50.000',
        dspp: '0',
        ipp: '0',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '0',
        total: '1.380.000',
      },
      {
        kategori: 'Afirmasi · Prioritas',
        formTes: '0',
        dspp: '0',
        ipp: '0',
        seragam: '0',
        buku: '480.000',
        kegiatan: '0',
        total: '480.000',
      },
      {
        kategori: 'Internal · Khusus*',
        formTes: '50.000',
        dspp: '300.000',
        ipp: '100.000',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '1.400.000',
        total: '3.180.000',
      },
      {
        kategori: 'Internal · Prioritas*',
        formTes: '0',
        dspp: '120.000',
        ipp: '100.000',
        seragam: '0',
        buku: '480.000',
        kegiatan: '1.400.000',
        total: '2.100.000',
      },
    ],
  },
  {
    id: 'TK B',
    title: 'Paket biaya TK B — 8 kategori',
    rows: [
      {
        kategori: 'Reguler · Early Bird',
        formTes: '50.000',
        dspp: '550.000',
        ipp: '200.000',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '2.000.000',
        total: '4.130.000',
      },
      {
        kategori: 'Reguler · Gelombang 1',
        formTes: '50.000',
        dspp: '700.000',
        ipp: '200.000',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '2.000.000',
        total: '4.280.000',
      },
      {
        kategori: 'Reguler · Gelombang 2',
        formTes: '50.000',
        dspp: '850.000',
        ipp: '200.000',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '2.000.000',
        total: '4.430.000',
      },
      {
        kategori: 'Reguler · Prioritas',
        formTes: '0',
        dspp: '120.000',
        ipp: '200.000',
        seragam: '0',
        buku: '480.000',
        kegiatan: '2.000.000',
        total: '2.800.000',
      },
      {
        kategori: 'Afirmasi · Khusus',
        formTes: '50.000',
        dspp: '0',
        ipp: '0',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '0',
        total: '1.380.000',
      },
      {
        kategori: 'Afirmasi · Prioritas',
        formTes: '0',
        dspp: '0',
        ipp: '0',
        seragam: '0',
        buku: '480.000',
        kegiatan: '0',
        total: '480.000',
      },
      {
        kategori: 'Internal · Khusus*',
        formTes: '50.000',
        dspp: '300.000',
        ipp: '100.000',
        seragam: '850.000',
        buku: '480.000',
        kegiatan: '2.000.000',
        total: '3.780.000',
      },
      {
        kategori: 'Internal · Prioritas*',
        formTes: '0',
        dspp: '120.000',
        ipp: '100.000',
        seragam: '0',
        buku: '480.000',
        kegiatan: '2.000.000',
        total: '2.700.000',
      },
    ],
  },
  {
    id: 'MI',
    title: 'Paket biaya MI — 5 kategori',
    rows: [
      {
        kategori: 'Reguler · Early Bird',
        formTes: '150.000',
        dspp: '1.360.000',
        ipp: '250.000',
        seragam: '1.140.000',
        buku: '1.100.000',
        kegiatan: '1.500.000',
        total: '5.500.000',
      },
      {
        kategori: 'Reguler · Gelombang 1',
        formTes: '150.000',
        dspp: '2.260.000',
        ipp: '250.000',
        seragam: '1.140.000',
        buku: '1.100.000',
        kegiatan: '1.500.000',
        total: '6.400.000',
      },
      {
        kategori: 'Reguler · Gelombang 2',
        formTes: '150.000',
        dspp: '2.775.000',
        ipp: '250.000',
        seragam: '1.140.000',
        buku: '1.100.000',
        kegiatan: '1.500.000',
        total: '6.915.000',
      },
      {
        kategori: 'Afirmasi · Khusus',
        formTes: '150.000',
        dspp: '0',
        ipp: '0',
        seragam: '1.140.000',
        buku: '1.100.000',
        kegiatan: '0',
        total: '2.390.000',
      },
      {
        kategori: 'Internal · Khusus*',
        formTes: '150.000',
        dspp: '1.230.000',
        ipp: '125.000',
        seragam: '1.140.000',
        buku: '1.100.000',
        kegiatan: '1.500.000',
        total: '5.245.000',
      },
    ],
  },
];

export const faqs: FaqItem[] = [
  {
    question: '1. Jenjang apa yang dibuka?',
    answer:
      'Al-Jairy Islamic School membuka pendaftaran untuk jenjang Kelompok Bermain (KB), TK A, TK B, dan Madrasah Ibtidaiyah (MI).',
  },
  {
    question: '2. Bagaimana cara mendaftar?',
    answer:
      'Klik tombol "Daftar Sekarang" pada halaman ini untuk mengisi formulir pendaftaran online melalui Google Form, lalu ikuti langkah verifikasi dan koordinasi WhatsApp bersama panitia.',
  },
  {
    question: '3. Berapa lama dihubungi petugas?',
    answer:
      'Setelah formulir dan verifikasi berkas diterima, petugas SPMB akan menghubungi orang tua/wali melalui WhatsApp pada jam operasional (Senin – Jumat, 07:00 – 16:00 WIB) maksimal 1–2 hari kerja.',
  },
  {
    question: '4. Berapa biayanya?',
    answer:
      'Rincian lengkap biaya pendidikan untuk jenjang MI (5 kategori) dan KB/TK (8 kategori) tersedia pada bagian "Informasi Biaya" di halaman ini, mulai dari Early Bird hingga Gelombang 2 serta jalur Afirmasi dan Internal.',
  },
  {
    question: '5. Apa itu Early Bird?',
    answer:
      'Early Bird adalah periode pendaftaran paling awal (Early Bird I: 18 Nov – 31 Des 2026 dan Early Bird II: 1 Jan – 26 Feb 2027) dengan potongan DSPP yang lebih terjangkau serta jadwal seleksi lebih awal.',
  },
  {
    question: '6. Apakah pembayaran biaya pendidikan bisa dicicil?',
    answer:
      'Ya. Skema pembayaran yang disediakan meliputi pembayaran lunas maupun cicilan 3x, cicilan 6x, atau cicilan 10x sesuai ketentuan yayasan.',
  },
  {
    question: '7. Apakah pra-pendaftaran berarti diterima?',
    answer:
      'Belum. Calon murid tetap wajib menyelesaikan tahapan verifikasi berkas, pembayaran biaya formulir/tes (sesuai jalur), serta mengikuti proses seleksi sebelum pengumuman kelulusan resmi.',
  },
  {
    question: '8. Bagaimana hasil seleksi disampaikan?',
    answer:
      'Hasil seleksi disampaikan secara resmi oleh panitia SPMB melalui pesan WhatsApp sesuai jadwal pengumuman pada masing-masing periode gelombang.',
  },
  {
    question: '9. Apakah calon Wali Murid dapat berkonsultsi sebelum mendaftar?',
    answer:
      'Tentu. Calon wali murid dapat berkonsultasi terlebih dahulu melalui tombol WhatsApp di kanan bawah atau menghubungi kontak resmi KB/TK (0814-1006-4058) dan MI (0898-4015-048).',
  },
  {
    question: '10. Apakah semua calon murid wajib mengikuti seleksi?',
    answer:
      'Ya, seluruh calon murid pada semua jalur penerimaan wajib mengikuti tahapan seleksi/observasi kesiapan belajar sesuai jadwal yang telah ditentukan.',
  },
  {
    question: '11. Apakah orang tua juga mengikuti proses seleksi?',
    answer:
      'Ya, orang tua/wali murid akan mengikuti sesi wawancara/koordinasi bersama pihak sekolah untuk menyelaraskan komitmen pendidikan dan pengasuhan.',
  },
];
