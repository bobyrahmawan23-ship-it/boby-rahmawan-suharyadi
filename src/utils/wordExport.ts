import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  HeadingLevel,
  BorderStyle,
  Header,
  Footer,
} from 'docx';
import { saveAs } from 'file-saver';
import { MonthlySummary, PenerimaanTransaction, PengeluaranTransaction, Santri } from '../types';
import { formatRupiah } from './whatsapp';

/**
 * Generate & Download Word (.docx) Financial Report for MTQ Darul Abidin
 */
export async function generateWordFinancialReport(
  summary: MonthlySummary,
  penerimaanList: PenerimaanTransaction[],
  pengeluaranList: PengeluaranTransaction[]
) {
  const doc = new Document({
    sections: [
      {
        properties: {},
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: 'Laporan Keuangan MTQ Darul Abidin',
                    size: 18,
                    italics: true,
                    color: '666666',
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: `Dokumen Resmi Laporan Keuangan MTQ Darul Abidin - ${summary.monthName} ${summary.year}`,
                    size: 18,
                    color: '888888',
                  }),
                ],
              }),
            ],
          }),
        },
        children: [
          // Header Judul Laporan
          new Paragraph({
            alignment: AlignmentType.CENTER,
            heading: HeadingLevel.HEADING_1,
            children: [
              new TextRun({
                text: 'MAJELIS TA\'LIM & TAHFIDZ QURAN (MTQ)',
                bold: true,
                size: 28,
                color: '1E3A8A', // Deep primary blue
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'DARUL ABIDIN',
                bold: true,
                size: 32,
                color: '047857', // Emerald green
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `LAPORAN REKAPITULASI KEUANGAN - PERIODE ${summary.monthName.toUpperCase()} ${summary.year}`,
                bold: true,
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'Jl. Raya Darul Abidin No. 45, Kompleks Islamic Center, Indonesia',
                size: 18,
                italics: true,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: '========================================================================',
                color: '047857',
              }),
            ],
          }),
          new Paragraph({ text: '' }), // Spacing

          // Section 1: Ringkasan Eksekutif
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: 'I. RINGKASAN REKAPITULASI KAS', bold: true, size: 24, color: '1E3A8A' })],
          }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    shading: { fill: '1E3A8A' },
                    children: [new Paragraph({ children: [new TextRun({ text: 'KOMPONEN KEUANGAN', bold: true, color: 'FFFFFF' })] })],
                  }),
                  new TableCell({
                    shading: { fill: '1E3A8A' },
                    children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'NOMINAL (RP)', bold: true, color: 'FFFFFF' })] })],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Total Penerimaan Kas (Pemasukan)', bold: true })] })] }),
                  new TableCell({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: formatRupiah(summary.totalIncome), bold: true, color: '047857' })] })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Total Pengeluaran Kas MTQ' })] })] }),
                  new TableCell({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: formatRupiah(summary.totalExpenseMTQ) })] })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'Total Pengeluaran Kas Donatur' })] })] }),
                  new TableCell({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: formatRupiah(summary.totalExpenseDonatur) })] })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: 'TOTAL PENGELUARAN KAS', bold: true })] })] }),
                  new TableCell({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: formatRupiah(summary.totalExpense), bold: true, color: 'DC2626' })] })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    shading: { fill: 'F3F4F6' },
                    children: [new Paragraph({ children: [new TextRun({ text: 'SALDO NETTO / SURPLUS PERIODE INI', bold: true, size: 22 })] })],
                  }),
                  new TableCell({
                    shading: { fill: 'F3F4F6' },
                    children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: formatRupiah(summary.netIncome), bold: true, size: 22, color: '1E3A8A' })] })],
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '' }), // Spacing

          // Section 2: Breakdown Penerimaan Per Kategori
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: 'II. RINCIAN PENERIMAAN PER ITEM PEMBAYARAN', bold: true, size: 24, color: '1E3A8A' })],
          }),

          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ shading: { fill: '047857' }, children: [new Paragraph({ children: [new TextRun({ text: 'NO', bold: true, color: 'FFFFFF' })] })] }),
                  new TableCell({ shading: { fill: '047857' }, children: [new Paragraph({ children: [new TextRun({ text: 'ITEM/KATEGORI PEMBAYARAN', bold: true, color: 'FFFFFF' })] })] }),
                  new TableCell({ shading: { fill: '047857' }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'TOTAL PENERIMAAN', bold: true, color: 'FFFFFF' })] })] }),
                ],
              }),
              ...Object.entries(summary.incomeByCategory).map(([cat, amount], idx) => (
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: `${idx + 1}` })] })] }),
                    new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: cat, bold: true })] })] }),
                    new TableCell({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: formatRupiah(amount) })] })] }),
                  ],
                })
              )),
              new TableRow({
                children: [
                  new TableCell({ shading: { fill: 'ECFDF5' }, children: [new Paragraph({ children: [new TextRun({ text: '' })] })] }),
                  new TableCell({ shading: { fill: 'ECFDF5' }, children: [new Paragraph({ children: [new TextRun({ text: 'TOTAL REKAP PENERIMAAN', bold: true })] })] }),
                  new TableCell({ shading: { fill: 'ECFDF5' }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: formatRupiah(summary.totalIncome), bold: true, color: '047857' })] })] }),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '' }), // Spacing

          // Section 3: Tanda Tangan Pengurus
          new Paragraph({ text: '' }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            borders: {
              top: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.NONE },
              left: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE },
              insideHorizontal: { style: BorderStyle.NONE },
              insideVertical: { style: BorderStyle.NONE },
            },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Mengetahui,' })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Pimpinan MTQ Darul Abidin', bold: true })] }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: '( KH. Abdullah Zaki, M.Ag )', bold: true, underline: {} })] }),
                    ],
                  }),
                  new TableCell({
                    children: [
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `Jakarta, ${new Date().getDate()} ${summary.monthName} ${summary.year}` })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Bendahara Keuangan MTQ', bold: true })] }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: '( H. Ahmad Fauzi, S.E.I )', bold: true, underline: {} })] }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Laporan_Keuangan_MTQ_Darul_Abidin_${summary.monthName}_${summary.year}.docx`);
}

/**
 * Generate & Download Word (.docx) Kartu Kendali Santri Report
 */
export async function generateWordKartuKendali(
  santri: Santri,
  trxList: PenerimaanTransaction[]
) {
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: 'KARTU KENDALI KEWAJIBAN & PEMBAYARAN SANTRI', bold: true, size: 26, color: '1E3A8A' })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: 'MTQ DARUL ABIDIN', bold: true, size: 28, color: '047857' })],
          }),
          new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: '====================================================', color: '047857' })] }),
          new Paragraph({ text: '' }),

          // Profile Info
          new Paragraph({ children: [new TextRun({ text: `Nama Santri   : `, bold: true }), new TextRun({ text: santri.nama })] }),
          new Paragraph({ children: [new TextRun({ text: `NIS           : `, bold: true }), new TextRun({ text: santri.nis })] }),
          new Paragraph({ children: [new TextRun({ text: `Kelas/Halaqah : `, bold: true }), new TextRun({ text: santri.kelas })] }),
          new Paragraph({ children: [new TextRun({ text: `Pembina       : `, bold: true }), new TextRun({ text: santri.pembina })] }),
          new Paragraph({ children: [new TextRun({ text: `Nama Wali     : `, bold: true }), new TextRun({ text: santri.namaOrtu })] }),
          new Paragraph({ children: [new TextRun({ text: `Kontak HP     : `, bold: true }), new TextRun({ text: santri.noHpOrtu })] }),
          new Paragraph({ text: '' }),

          // History Table
          new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: 'Histori Pembayaran Diterima:', bold: true })] }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ shading: { fill: '1E3A8A' }, children: [new Paragraph({ children: [new TextRun({ text: 'Tanggal', bold: true, color: 'FFFFFF' })] })] }),
                  new TableCell({ shading: { fill: '1E3A8A' }, children: [new Paragraph({ children: [new TextRun({ text: 'No. Kwitansi', bold: true, color: 'FFFFFF' })] })] }),
                  new TableCell({ shading: { fill: '1E3A8A' }, children: [new Paragraph({ children: [new TextRun({ text: 'Kategori Pembayaran', bold: true, color: 'FFFFFF' })] })] }),
                  new TableCell({ shading: { fill: '1E3A8A' }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'Jumlah', bold: true, color: 'FFFFFF' })] })] }),
                ],
              }),
              ...trxList.map((t) => (
                new TableRow({
                  children: [
                    new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: t.tanggal })] })] }),
                    new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: t.noKwitansi })] })] }),
                    new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: `${t.kategori} ${t.bulanSpp ? `(${t.bulanSpp})` : ''}` })] })] }),
                    new TableCell({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: formatRupiah(t.jumlah) })] })] }),
                  ],
                })
              )),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Kartu_Kendali_${santri.nama.replace(/\s+/g, '_')}_MTQ_Darul_Abidin.docx`);
}
