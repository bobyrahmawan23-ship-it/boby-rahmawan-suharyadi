import { PenerimaanTransaction, Santri, MonthlySummary } from '../types';

/**
 * Format phone number into international format without + or spaces (e.g. 6281234567890)
 */
export function formatPhoneNumber(phone: string): string {
  if (!phone) return '';
  let cleaned = phone.replace(/\D/g, ''); // remove non-digits
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.substring(1);
  }
  return cleaned;
}

/**
 * Format currency to IDR string (e.g. Rp 350.000)
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Generate formatted WhatsApp receipt message for a transaction
 */
export function generateKwitansiWAMessage(trx: PenerimaanTransaction): string {
  const tglFormatted = new Date(trx.tanggal).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return `*KWITANSI PEMBAYARAN DIGITAL*
*MTQ DARUL ABIDIN*
----------------------------------------
No. Kwitansi : *${trx.noKwitansi}*
Tanggal      : ${tglFormatted}

*DATA SANTRI:*
• NIS        : ${trx.nis}
• Nama Santri: *${trx.namaSantri}*

*RINCIAN PEMBAYARAN:*
• Kategori   : *${trx.kategori}*
${trx.bulanSpp ? `• Periode SPP: ${trx.bulanSpp}\n` : ''}• Jumlah     : *${formatRupiah(trx.jumlah)}*
• Metode     : ${trx.metode}
• Catatan    : ${trx.catatan || '-'}

----------------------------------------
*STATUS: LUNAS / TERVERIFIKASI*
Petugas/Operator: ${trx.operator || 'Bendahara MTQ'}

_Jazakumullah Khairan Katsiran atas kepercayaannya menyalurkan pembayaran/infaq ke MTQ Darul Abidin. Semoga menjadi amal jariyah dan membawa keberkahan._ 🤲
----------------------------------------
_Pesan otomatis dari Sistem Keuangan MTQ Darul Abidin_`;
}

/**
 * Generate direct WhatsApp Web/App URL for receipt
 */
export function getWhatsAppKwitansiLink(phone: string, trx: PenerimaanTransaction): string {
  const formattedPhone = formatPhoneNumber(phone || trx.noHpOrtu);
  const text = generateKwitansiWAMessage(trx);
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(text)}`;
}

/**
 * Generate WhatsApp Bill / Kartu Kendali Status Message
 */
export function generateKartuKendaliWAMessage(
  santri: Santri,
  paidItems: { kategori: string; total: number }[],
  sppUnpaidMonths: string[],
  totalTunggakanSpp: number
): string {
  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  let message = `*KARTU KENDALI & STATUS KEBAJIKAN PEMBAYARAN*
*MTQ DARUL ABIDIN*
_Per tanggal: ${todayFormatted}_
----------------------------------------
Yth. Bapak/Ibu Wali Santri dari:
• Nama Santri : *${santri.nama}* (NIS: ${santri.nis})
• Kelas/Halaqah: ${santri.kelas}
• Pembina     : ${santri.pembina}

*RINCIAN PEMBAYARAN YANG TELAH DITERIMA:*
`;

  if (paidItems.length === 0) {
    message += `_(Belum ada catatan pembayaran)_\n`;
  } else {
    paidItems.forEach((item) => {
      message += `• ${item.kategori}: *${formatRupiah(item.total)}*\n`;
    });
  }

  message += `\n*STATUS SPP BULANAN (${new Date().getFullYear()}):*\n`;
  if (sppUnpaidMonths.length === 0) {
    message += `• *Alhamdulillah SPP Lunas sampai bulan berjalan.* ✨\n`;
  } else {
    message += `• Belum Terbayar: *${sppUnpaidMonths.join(', ')}*\n`;
    message += `• Estimasi Tunggakan SPP: *${formatRupiah(totalTunggakanSpp)}*\n`;
  }

  message += `----------------------------------------
Bila terdapat kekeliruan data atau pertanyaan, mohon konfirmasi ke Bendahara MTQ Darul Abidin.
_Jazakumullah Khairan Katsiran._ 🌿`;

  return message;
}

/**
 * Get WhatsApp link for Kartu Kendali status
 */
export function getWhatsAppKartuKendaliLink(
  santri: Santri,
  paidItems: { kategori: string; total: number }[],
  sppUnpaidMonths: string[],
  totalTunggakanSpp: number
): string {
  const formattedPhone = formatPhoneNumber(santri.noHpOrtu);
  const text = generateKartuKendaliWAMessage(santri, paidItems, sppUnpaidMonths, totalTunggakanSpp);
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(text)}`;
}

/**
 * Generate WhatsApp Financial Report Summary (Bulanan / Tahunan)
 */
export function generateFinancialReportWAMessage(summary: MonthlySummary): string {
  return `*LAPORAN RINGKASAN KEUANGAN MTQ DARUL ABIDIN*
Periode: *${summary.monthName} ${summary.year}*
----------------------------------------
*1. PENERIMAAN (INCOME):*
• Total Penerimaan : *${formatRupiah(summary.totalIncome)}*

_Breakdown Penerimaan:_
• UDT                       : ${formatRupiah(summary.incomeByCategory['UDT'] || 0)}
• INFAQ PENDAFTARAN        : ${formatRupiah(summary.incomeByCategory['INFAQ PENDAFTARAN'] || 0)}
• Buku                      : ${formatRupiah(summary.incomeByCategory['Buku'] || 0)}
• Wakaf Bangunan            : ${formatRupiah(summary.incomeByCategory['Wakaf Bangunan'] || 0)}
• SPP Bulanan               : ${formatRupiah(summary.incomeByCategory['SPP Bulanan'] || 0)}
• Infaq Hafidz Holiday      : ${formatRupiah(summary.incomeByCategory['Infaq Kegiatan Hafidz Holiday'] || 0)}
• Karantina Langit          : ${formatRupiah(summary.incomeByCategory['Karantina Langit'] || 0)}
• Infaq Donatur Tetap       : ${formatRupiah(summary.incomeByCategory['Infaq Donatur Tetap'] || 0)}

*2. PENGELUARAN (EXPENSES):*
• Pengeluaran Kas MTQ       : ${formatRupiah(summary.totalExpenseMTQ)}
• Pengeluaran Kas Donatur   : ${formatRupiah(summary.totalExpenseDonatur)}
• *Total Pengeluaran Kas*    : *${formatRupiah(summary.totalExpense)}*

----------------------------------------
*SURPLUS / SALDO NETTO PERIODE INI:*
💰 *${formatRupiah(summary.netIncome)}*
----------------------------------------
_Demikian Laporan Keuangan ini disampaikan sebagai bentuk akuntabilitas & transparansi pengurus MTQ Darul Abidin._`;
}

export function getWhatsAppFinancialReportLink(phone: string, summary: MonthlySummary): string {
  const formattedPhone = formatPhoneNumber(phone);
  const text = generateFinancialReportWAMessage(summary);
  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(text)}`;
}
