import React from 'react';
import {
  PenerimaanTransaction,
  PengeluaranTransaction,
  PaymentCategory,
  PAYMENT_CATEGORIES,
} from '../types';
import { formatRupiah, getWhatsAppKwitansiLink } from '../utils/whatsapp';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Building2,
  HeartHandshake,
  ArrowRight,
  Send,
  PlusCircle,
  FileCheck2,
  Calendar,
} from 'lucide-react';

interface DashboardViewProps {
  penerimaan: PenerimaanTransaction[];
  pengeluaran: PengeluaranTransaction[];
  onNavigate: (tab: any) => void;
  onSelectKwitansi: (trx: PenerimaanTransaction) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  penerimaan,
  pengeluaran,
  onNavigate,
  onSelectKwitansi,
}) => {
  // Totals calculation
  const totalIncome = penerimaan.reduce((sum, item) => sum + item.jumlah, 0);

  const totalExpenseMTQ = pengeluaran
    .filter((item) => item.sumberKas === 'Kas MTQ')
    .reduce((sum, item) => sum + item.jumlah, 0);

  const totalExpenseDonatur = pengeluaran
    .filter((item) => item.sumberKas === 'Kas Donatur')
    .reduce((sum, item) => sum + item.jumlah, 0);

  const totalExpense = totalExpenseMTQ + totalExpenseDonatur;
  const netBalance = totalIncome - totalExpense;

  // Category breakdown
  const categoryIncomeTotals: Record<PaymentCategory, number> = PAYMENT_CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat] = penerimaan
        .filter((item) => item.kategori === cat)
        .reduce((sum, item) => sum + item.jumlah, 0);
      return acc;
    },
    {} as Record<PaymentCategory, number>
  );

  return (
    <div className="space-y-6">
      
      {/* Welcome & Quick CTA Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-medium text-emerald-200 mb-2">
              <Calendar className="w-3.5 h-3.5 text-emerald-300" />
              <span>Tahun Ajaran & Operasional 2026</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Aplikasi Keuangan MTQ Darul Abidin
            </h2>
            <p className="text-emerald-100 text-sm mt-1 max-w-2xl leading-relaxed">
              Kelola pencatatan 8 komponen penerimaan santri, pengeluaran Kas MTQ & Donatur, 
              serta pengiriman kwitansi WhatsApp otomatis secara sistematis dan transparan.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onNavigate('penerimaan')}
              className="bg-white hover:bg-emerald-50 text-emerald-800 font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-1.5 shadow-md active:scale-95"
            >
              <PlusCircle className="w-4 h-4 text-emerald-700" />
              <span>Input Penerimaan</span>
            </button>
            <button
              onClick={() => onNavigate('pengeluaran')}
              className="bg-emerald-900/80 hover:bg-emerald-900 text-white font-bold px-4 py-2.5 rounded-xl text-xs border border-emerald-500/40 transition flex items-center gap-1.5 shadow-md active:scale-95"
            >
              <PlusCircle className="w-4 h-4 text-emerald-300" />
              <span>Input Pengeluaran</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Key Financial Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Penerimaan */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-emerald-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total Penerimaan
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-slate-900">
              {formatRupiah(totalIncome)}
            </p>
            <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
              <span>{penerimaan.length} transaksi terbayar</span>
            </p>
          </div>
        </div>

        {/* Card 2: Pengeluaran Kas MTQ */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-blue-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Pengeluaran Kas MTQ
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-slate-900">
              {formatRupiah(totalExpenseMTQ)}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Honor, operasional, fasilitas
            </p>
          </div>
        </div>

        {/* Card 3: Pengeluaran Kas Donatur */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-amber-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Pengeluaran Donatur
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-2xl font-extrabold text-slate-900">
              {formatRupiah(totalExpenseDonatur)}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Beasiswa, santunan, event khusus
            </p>
          </div>
        </div>

        {/* Card 4: Saldo Netto Kas */}
        <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-md text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Saldo Netto Kas
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className={`text-2xl font-black ${netBalance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {formatRupiah(netBalance)}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Total masuk minus total keluar
            </p>
          </div>
        </div>

      </div>

      {/* 8 Kategori Keuangan Santri - Breakdown Card Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-emerald-600" />
              <span>Rekapitulasi 8 Komponen Pembayaran Santri</span>
            </h3>
            <p className="text-xs text-slate-500">
              Perolehan total dana per jenis/kategori keuangan MTQ Darul Abidin
            </p>
          </div>
          <button
            onClick={() => onNavigate('rekap-laporan')}
            className="text-xs text-emerald-700 font-semibold hover:text-emerald-800 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Buka Laporan Lengkap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PAYMENT_CATEGORIES.map((category) => {
            const amount = categoryIncomeTotals[category] || 0;
            const percentage = totalIncome > 0 ? (amount / totalIncome) * 100 : 0;

            return (
              <div
                key={category}
                className="bg-slate-50/80 rounded-xl p-4 border border-slate-200/80 hover:bg-emerald-50/30 hover:border-emerald-200 transition"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-800 truncate max-w-[170px]" title={category}>
                    {category}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                    {percentage.toFixed(1)}%
                  </span>
                </div>
                <div className="text-lg font-extrabold text-slate-900">
                  {formatRupiah(amount)}
                </div>
                {/* Progress Bar */}
                <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2 overflow-hidden">
                  <div
                    className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(3, percentage))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout: Recent Income & Recent Expenses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Income List */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>Transaksi Penerimaan Terbaru</span>
              </h4>
              <button
                onClick={() => onNavigate('penerimaan')}
                className="text-xs text-emerald-600 font-semibold hover:underline"
              >
                Lihat Semua ({penerimaan.length})
              </button>
            </div>

            <div className="space-y-2.5">
              {penerimaan.slice(0, 5).map((trx) => (
                <div
                  key={trx.id}
                  className="p-3 bg-slate-50 hover:bg-emerald-50/40 rounded-xl border border-slate-200/70 flex items-center justify-between gap-2 transition"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {trx.namaSantri}
                      </span>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.2 rounded shrink-0">
                        {trx.kategori}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
                      <span>{trx.tanggal}</span>
                      <span>•</span>
                      <span>{trx.metode}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0 flex items-center gap-2">
                    <div>
                      <div className="text-xs font-black text-emerald-700">
                        {formatRupiah(trx.jumlah)}
                      </div>
                      <span className="text-[10px] text-slate-400 block">{trx.noKwitansi}</span>
                    </div>

                    <button
                      onClick={() => onSelectKwitansi(trx)}
                      title="Kirim Kwitansi WA"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg transition text-xs flex items-center gap-1 shadow-xs active:scale-95"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Expense List */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-rose-600" />
                <span>Transaksi Pengeluaran Terbaru</span>
              </h4>
              <button
                onClick={() => onNavigate('pengeluaran')}
                className="text-xs text-rose-600 font-semibold hover:underline"
              >
                Lihat Semua ({pengeluaran.length})
              </button>
            </div>

            <div className="space-y-2.5">
              {pengeluaran.slice(0, 5).map((exp) => (
                <div
                  key={exp.id}
                  className="p-3 bg-slate-50 hover:bg-rose-50/40 rounded-xl border border-slate-200/70 flex items-center justify-between gap-2 transition"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {exp.keterangan}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.2 rounded shrink-0 ${
                          exp.sumberKas === 'Kas MTQ'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {exp.sumberKas}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
                      <span>{exp.tanggal}</span>
                      <span>•</span>
                      <span>{exp.kategori}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-black text-rose-600">
                      -{formatRupiah(exp.jumlah)}
                    </div>
                    <span className="text-[10px] text-slate-400 block">{exp.penerima}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
