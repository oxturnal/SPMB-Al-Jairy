export interface ImageSlotDefinition {
  slotKey: string;
  section: 'Hero Banner' | 'Pilihan Jenjang' | 'Galeri Aktivitas';
  label: string;
  description: string;
  defaultUrl: string;
  defaultAlt: string;
  sortOrder: number;
}

export const IMAGE_SLOTS: ImageSlotDefinition[] = [
  {
    slotKey: 'hero_banner',
    section: 'Hero Banner',
    label: 'Banner Utama (Hero)',
    description: 'Rasio disarankan 12:5 (misal 1440 x 600 px).',
    defaultUrl: '/assets/hero-banner.webp',
    defaultAlt: 'SPMB Al-Jairy Islamic School 2026/2027',
    sortOrder: 1,
  },
  {
    slotKey: 'program_kb',
    section: 'Pilihan Jenjang',
    label: 'Jenjang Kelompok Bermain (KB)',
    description: 'Kartu program KB (tinggi area gambar 340 px).',
    defaultUrl: '/assets/program-kb.webp',
    defaultAlt: 'Kelompok Bermain',
    sortOrder: 2,
  },
  {
    slotKey: 'program_tka',
    section: 'Pilihan Jenjang',
    label: 'Jenjang TK A',
    description: 'Kartu program TK A (tinggi area gambar 340 px).',
    defaultUrl: '/assets/program-tka.webp',
    defaultAlt: 'TK A',
    sortOrder: 3,
  },
  {
    slotKey: 'program_tkb',
    section: 'Pilihan Jenjang',
    label: 'Jenjang TK B',
    description: 'Kartu program TK B (tinggi area gambar 340 px).',
    defaultUrl: '/assets/program-tkb.webp',
    defaultAlt: 'TK B',
    sortOrder: 4,
  },
  {
    slotKey: 'program_mi',
    section: 'Pilihan Jenjang',
    label: 'Jenjang MI',
    description: 'Kartu program Madrasah Ibtidaiyah (tinggi area gambar 340 px).',
    defaultUrl: '/assets/program-mi.webp',
    defaultAlt: 'MI',
    sortOrder: 5,
  },
  {
    slotKey: 'gallery_top_1',
    section: 'Galeri Aktivitas',
    label: 'Galeri Baris Atas — Foto 1',
    description: 'Kolom 1 baris atas galeri aktivitas.',
    defaultUrl: '/assets/gallery-top-1.webp',
    defaultAlt: 'Aktivitas belajar siswa Al-Jairy 1',
    sortOrder: 6,
  },
  {
    slotKey: 'gallery_top_2',
    section: 'Galeri Aktivitas',
    label: 'Galeri Baris Atas — Foto 2',
    description: 'Kolom 2 baris atas galeri aktivitas.',
    defaultUrl: '/assets/gallery-top-2.webp',
    defaultAlt: 'Aktivitas belajar siswa Al-Jairy 2',
    sortOrder: 7,
  },
  {
    slotKey: 'gallery_top_3',
    section: 'Galeri Aktivitas',
    label: 'Galeri Baris Atas — Foto 3',
    description: 'Kolom 3 baris atas galeri aktivitas.',
    defaultUrl: '/assets/gallery-top-3.webp',
    defaultAlt: 'Kegiatan ekstrakurikuler tari siswa Al-Jairy',
    sortOrder: 8,
  },
  {
    slotKey: 'gallery_bottom_1',
    section: 'Galeri Aktivitas',
    label: 'Galeri Baris Bawah — Foto 1',
    description: 'Kolom 1 baris bawah galeri aktivitas.',
    defaultUrl: '/assets/gallery-bottom-1.webp',
    defaultAlt: 'Aktivitas siswa Al-Jairy 4',
    sortOrder: 9,
  },
  {
    slotKey: 'gallery_bottom_2',
    section: 'Galeri Aktivitas',
    label: 'Galeri Baris Bawah — Foto 2',
    description: 'Kolom 2 baris bawah galeri aktivitas.',
    defaultUrl: '/assets/gallery-bottom-2.webp',
    defaultAlt: 'Aktivitas siswa Al-Jairy 5',
    sortOrder: 10,
  },
  {
    slotKey: 'gallery_bottom_3',
    section: 'Galeri Aktivitas',
    label: 'Galeri Baris Bawah — Foto 3 (Lebar)',
    description: 'Foto lebar 2 kolom pada baris bawah galeri aktivitas.',
    defaultUrl: '/assets/gallery-bottom-3.webp',
    defaultAlt: 'Kebersamaan siswa Al-Jairy',
    sortOrder: 11,
  },
];

export const IMAGE_SLOT_MAP = new Map(IMAGE_SLOTS.map((slot) => [slot.slotKey, slot]));
