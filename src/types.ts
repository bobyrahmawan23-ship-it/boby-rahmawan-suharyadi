export type PaymentCategory = 
  | 'UDT'
  | 'INFAQ PENDAFTARAN'
  | 'Buku'
  | 'Wakaf Bangunan'
  | 'SPP Bulanan'
  | 'Infaq Kegiatan Hafidz Holiday'
  | 'Karantina Langit'
  | 'Infaq Donatur Tetap';

export const PAYMENT_CATEGORIES: PaymentCategory[] = [
  'UDT',
  'INFAQ PENDAFTARAN',
  'Buku',
  'Wakaf Bangunan',
  'SPP Bulanan',
  'Infaq Kegiatan Hafidz Holiday',
  'Karantina Langit',
  'Infaq Donatur Tetap',
];

export type ExpenseCategory =
  | 'Honor Pengajar & Ustadz'
  | 'Operasional & Listrik'
  | 'Konsumsi & Logistik Santri'
  | 'Buku & Bahan Ajar'
  | 'Pemeliharaan Gedung & Fasilitas'
  | 'Kegiatan Hafidz Holiday'
  | 'Program Karantina Langit'
  | 'Santunan & Beasiswa Santri'
  | 'Lain-lain';

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Honor Pengajar & Ustadz',
  'Operasional & Listrik',
  'Konsumsi & Logistik Santri',
  'Buku & Bahan Ajar',
  'Pemeliharaan Gedung & Fasilitas',
  'Kegiatan Hafidz Holiday',
  'Program Karantina Langit',
  'Santunan & Beasiswa Santri',
  'Lain-lain',
];

export type KasSource = 'Kas MTQ' | 'Kas Donatur';
export type PaymentMethod = 'Tunai' | 'Transfer Bank' | 'QRIS' | 'Lainnya';

export interface Santri {
  id: string;
  nis: string;
  nama: string;
  kelas: string;
  pembina: string;
  namaOrtu: string;
  noHpOrtu: string; // format e.g. 08123456789
  nominalSpp: number;
  status: 'Aktif' | 'Alumni' | 'Non-Aktif';
}

export interface PenerimaanTransaction {
  id: string;
  noKwitansi: string;
  tanggal: string; // YYYY-MM-DD
  nis: string;
  namaSantri: string;
  kategori: PaymentCategory;
  bulanSpp?: string; // e.g. "Januari 2026"
  jumlah: number;
  metode: PaymentMethod;
  catatan: string;
  noHpOrtu: string;
  operator: string;
  createdAt: string;
}

export interface PengeluaranTransaction {
  id: string;
  noVoucher: string;
  tanggal: string; // YYYY-MM-DD
  sumberKas: KasSource;
  kategori: ExpenseCategory;
  jumlah: number;
  penerima: string;
  keterangan: string;
  buktiNota?: string;
  operator: string;
  createdAt: string;
}

export interface KewajibanSantri {
  kategori: PaymentCategory;
  targetNominal: number;
  sudahDibayar: number;
  sisaTunggakan: number;
}

export interface MonthlySummary {
  month: number; // 1-12
  monthName: string;
  year: number;
  totalIncome: number;
  totalExpenseMTQ: number;
  totalExpenseDonatur: number;
  totalExpense: number;
  netIncome: number;
  incomeByCategory: Record<PaymentCategory, number>;
  expenseByCategory: Record<ExpenseCategory, number>;
}
