import React, { useState } from 'react';
import {
  PenerimaanTransaction,
  PengeluaranTransaction,
  PaymentCategory,
  PAYMENT_CATEGORIES,
  EXPENSE_CATEGORIES,
  MonthlySummary,
} from '../types';
import { formatRupiah, getWhatsAppFinancialReportLink } from '../utils/whatsapp';
import { generateWordFinancialReport } from '../utils/wordExport';
import {
  BarChart3,
  Calendar,
  Download,
  Send,
  Printer,
  TrendingUp,
  TrendingDown,
  Building2,
  HeartHandshake,
  Wallet,
  CheckCircle2,
} from 'lucide-react';

interface LaporanViewProps {
  penerimaanList: PenerimaanTransaction[];
  pengeluaranList: PengeluaranTransaction[];
}

export const LaporanView: React.FC<LaporanViewProps> = ({
  penerimaanList,
  pengeluaranList,
}) => {
  const [reportType, setReportType] = useState<'monthly' | 'annual'>('monthly');
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth() + 1); // 1-12
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [waPhone, setWaPhone] = useState<string>('081234567890');

  const monthNames = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];

  // Filter transactions for chosen period
  const filteredIncome = penerimaanList.filter((item) => {
    const date = new Date(item.tanggal);
    const m = date.getMonth() + 1;
    const y = date.getFullYear();

    if (reportType === 'monthly') {
      return m === selectedMonth && y === selectedYear;
    } else {
      return y === selectedYear;
    }
  });

  const filteredExpense = pengeluaranList.filter((item) => {
    const date = new Date(item.tanggal);
    const m = date.getMonth() + 1;
    const y = date.getFullYear();

    if (reportType === 'monthly') {
      return m === selectedMonth && y === selectedYear;
    } else {
      return y === selectedYear;
    }
  });

  // Calculate Income breakdown
  const totalIncome = filteredIncome.reduce((sum, item) => sum + item.jumlah, 0);

  const incomeByCategory = PAYMENT_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = filteredIncome
      .filter((item) => item.kategori === cat)
      .reduce((sum, item) => sum + item.jumlah, 0);
    return acc;
  }, {} as Record<PaymentCategory, number>);

  // Calculate Expense breakdown
  const totalExpenseMTQ = filteredExpense
    .filter((item) => item.sumberKas === 'Kas MTQ')
    .reduce((sum, item) => sum + item.jumlah, 0);

  const totalExpenseDonatur = filteredExpense
    .filter((item) => item.sumberKas === 'Kas Donatur')
    .reduce((sum, item) => sum + item.jumlah, 0);

  const totalExpense = totalExpenseMTQ + totalExpenseDonatur;
  const netIncome = totalIncome - totalExpense;

  const expenseByCategory = EXPENSE_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = filteredExpense
      .filter((item) => item.kategori === cat)
      .reduce((sum, item) => sum + item.jumlah, 0);
    return acc;
  }, {} as Record<any, number>);

  const periodLabel =
    reportType === 'monthly'
      ? `${monthNames[selectedMonth - 1]} ${selectedYear}`
      : `Tahun ${selectedYear}`;

  const summaryData: MonthlySummary = {
    month: selectedMonth,
    monthName: reportType === 'monthly' ? monthNames[selectedMonth - 1] : `Tahunan`,
    year: selectedYear,
    totalIncome,
    totalExpenseMTQ,
    totalExpenseDonatur,
    totalExpense,
    netIncome,
    incomeByCategory,
    expenseByCategory,
  };

  const handleDownloadWord = () => {
    generateWordFinancialReport(summaryData, filteredIncome, filteredExpense);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Controls Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-emerald-600" />
            <span>Laporan Rekapitulasi Keuangan Bulanan & Tahunan</span>
          </h2>
          <p className="text-xs text-slate-500">
            Bahan laporan resmi pengurus MTQ Darul Abidin untuk Pembina & Donatur
          </p>
        </div>

        {/* Period Selectors */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          
          {/* Mode Switcher */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
            <button
              onClick={() => setReportType('monthly')}
              className={`px-3 py-1.5 rounded-lg font-bold transition ${
                reportType === 'monthly' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              Bulanan
            </button>
            <button
              onClick={() => setReportType('annual')}
              className={`px-3 py-1.5 rounded-lg font-bold transition ${
                reportType === 'annual' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              Tahunan
            </button>
          </div>

          {/* Month Dropdown */}
          {reportType === 'monthly' && (
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-bold text-slate-800 outline-none"
            >
              {monthNames.map((m, idx) => (
                <option key={m} value={idx + 1}>
                  {m}
                </option>
              ))}
            </select>
          )}

          {/* Year Dropdown */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 font-bold text-slate-800 outline-none"
          >
            {[2025, 2026, 2027].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* Export & Sharing Bar */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs">
          <Send className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Kirim ringkasan laporan ini via WA ke Pembina / Pengurus:</span>
          <input
            type="text"
            value={waPhone}
            onChange={(e) => setWaPhone(e.target.value)}
            placeholder="Nomor WA Pengurus"
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white font-mono w-32 focus:ring-1 focus:ring-emerald-400 outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Send WA Button */}
          <a
            href={getWhatsAppFinancialReportLink(waPhone, summaryData)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs transition flex items-center gap-1.5 shadow-sm active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Kirim via WA</span>
          </a>

          {/* Export Word Button */}
          <button
            onClick={handleDownloadWord}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs transition flex items-center gap-1.5 shadow-sm active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Word (.docx)</span>
          </button>

          {/* Print Button */}
          <button
            onClick={handlePrint}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-3 py-2 rounded-xl text-xs border border-slate-700 transition flex items-center gap-1.5 active:scale-95"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Financial Statement Body */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6 print:p-0 print:border-none print:shadow-none">
        
        {/* Official Header */}
        <div className="text-center pb-4 border-b-2 border-emerald-800">
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            MAJELIS TA'LIM & TAHFIDZ QURAN (MTQ) DARUL ABIDIN
          </h2>
          <p className="text-sm font-bold text-emerald-700 mt-0.5 uppercase tracking-wide">
            LAPORAN REKAPITULASI KEUANGAN - PERIODE {periodLabel.toUpperCase()}
          </p>
          <p className="text-xs text-slate-500 italic mt-0.5">
            Kompleks Islamic Center MTQ Darul Abidin, Indonesia
          </p>
        </div>

        {/* 3 Executive Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-4">
            <span className="text-xs font-bold text-emerald-800 block">TOTAL PENERIMAAN</span>
            <span className="text-2xl font-black text-emerald-900 mt-1 block">
              {formatRupiah(totalIncome)}
            </span>
            <span className="text-[10px] text-emerald-700 font-medium">{filteredIncome.length} transaksi penerimaan</span>
          </div>

          <div className="bg-rose-50/80 border border-rose-200 rounded-xl p-4">
            <span className="text-xs font-bold text-rose-800 block">TOTAL PENGELUARAN KAS</span>
            <span className="text-2xl font-black text-rose-900 mt-1 block">
              {formatRupiah(totalExpense)}
            </span>
            <span className="text-[10px] text-rose-700 font-medium">MTQ: {formatRupiah(totalExpenseMTQ)} | Donatur: {formatRupiah(totalExpenseDonatur)}</span>
          </div>

          <div className="bg-slate-900 text-white rounded-xl p-4">
            <span className="text-xs font-bold text-slate-400 block">SURPLUS / SALDO NETTO</span>
            <span className={`text-2xl font-black mt-1 block ${netIncome >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {formatRupiah(netIncome)}
            </span>
            <span className="text-[10px] text-slate-400 font-medium">Sisa saldo akumulasi periode ini</span>
          </div>

        </div>

        {/* Section 1: Rincian Penerimaan 8 Item */}
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 pb-1 border-b border-slate-200 flex items-center justify-between">
            <span>I. RINCIAN PENERIMAAN PER ITEM PEMBAYARAN SANTRI</span>
            <span className="text-emerald-700 font-bold text-xs">Total: {formatRupiah(totalIncome)}</span>
          </h3>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-emerald-800 text-white font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">No</th>
                  <th className="py-2.5 px-3">Item / Kategori Pembayaran</th>
                  <th className="py-2.5 px-3 text-right">Total Diterima (Rp)</th>
                  <th className="py-2.5 px-3 text-right">Persentase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PAYMENT_CATEGORIES.map((cat, idx) => {
                  const amt = incomeByCategory[cat] || 0;
                  const pct = totalIncome > 0 ? (amt / totalIncome) * 100 : 0;

                  return (
                    <tr key={cat} className="hover:bg-slate-50">
                      <td className="py-2 px-3 text-slate-500 font-medium">{idx + 1}</td>
                      <td className="py-2 px-3 font-bold text-slate-900">{cat}</td>
                      <td className="py-2 px-3 text-right font-extrabold text-emerald-800">
                        {formatRupiah(amt)}
                      </td>
                      <td className="py-2 px-3 text-right font-medium text-slate-600">
                        {pct.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-emerald-50 font-black text-emerald-950 border-t-2 border-emerald-800">
                <tr>
                  <td colSpan={2} className="py-2.5 px-3">TOTAL REKAP PENERIMAAN</td>
                  <td className="py-2.5 px-3 text-right text-emerald-800">{formatRupiah(totalIncome)}</td>
                  <td className="py-2.5 px-3 text-right">100%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Section 2: Rincian Pengeluaran Kas MTQ & Kas Donatur */}
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-3 pb-1 border-b border-slate-200 flex items-center justify-between">
            <span>II. RINCIAN PENGELUARAN KAS (MTQ & DONATUR)</span>
            <span className="text-rose-700 font-bold text-xs">Total: {formatRupiah(totalExpense)}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Kas MTQ Expenses */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-xs text-blue-900 uppercase flex items-center gap-1">
                  <Building2 className="w-4 h-4 text-blue-700" />
                  <span>Pengeluaran Kas MTQ</span>
                </span>
                <span className="font-extrabold text-xs text-blue-800">{formatRupiah(totalExpenseMTQ)}</span>
              </div>
              <ul className="text-xs space-y-1.5 divide-y divide-slate-200">
                {filteredExpense
                  .filter((e) => e.sumberKas === 'Kas MTQ')
                  .map((e) => (
                    <li key={e.id} className="pt-1.5 flex justify-between">
                      <div>
                        <div className="font-semibold text-slate-800">{e.keterangan}</div>
                        <div className="text-[10px] text-slate-500">{e.kategori} • {e.tanggal}</div>
                      </div>
                      <span className="font-bold text-rose-600">{formatRupiah(e.jumlah)}</span>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Kas Donatur Expenses */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-xs text-amber-900 uppercase flex items-center gap-1">
                  <HeartHandshake className="w-4 h-4 text-amber-700" />
                  <span>Pengeluaran Kas Donatur</span>
                </span>
                <span className="font-extrabold text-xs text-amber-800">{formatRupiah(totalExpenseDonatur)}</span>
              </div>
              <ul className="text-xs space-y-1.5 divide-y divide-slate-200">
                {filteredExpense
                  .filter((e) => e.sumberKas === 'Kas Donatur')
                  .map((e) => (
                    <li key={e.id} className="pt-1.5 flex justify-between">
                      <div>
                        <div className="font-semibold text-slate-800">{e.keterangan}</div>
                        <div className="text-[10px] text-slate-500">{e.kategori} • {e.tanggal}</div>
                      </div>
                      <span className="font-bold text-rose-600">{formatRupiah(e.jumlah)}</span>
                    </li>
                  ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Signature Block */}
        <div className="pt-8 grid grid-cols-2 text-center text-xs text-slate-800 border-t border-slate-200">
          <div>
            <p>Mengetahui,</p>
            <p className="font-bold">Pimpinan MTQ Darul Abidin</p>
            <div className="h-16" />
            <p className="font-bold underline">( KH. Abdullah Zaki, M.Ag )</p>
          </div>
          <div>
            <p>Jakarta, {new Date().getDate()} {monthNames[selectedMonth - 1]} {selectedYear}</p>
            <p className="font-bold">Bendahara Keuangan MTQ</p>
            <div className="h-16" />
            <p className="font-bold underline">( H. Ahmad Fauzi, S.E.I )</p>
          </div>
        </div>

      </div>

    </div>
  );
};
