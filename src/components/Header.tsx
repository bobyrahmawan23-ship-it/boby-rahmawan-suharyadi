import React from 'react';
import { Wallet, Users, ArrowUpRight, ArrowDownRight, RefreshCw, Sparkles } from 'lucide-react';
import { formatRupiah } from '../utils/whatsapp';
import { TabType } from './Navigation';

interface HeaderProps {
  totalIncome: number;
  totalExpenseMTQ: number;
  totalExpenseDonatur: number;
  totalSantri: number;
  activeTab?: TabType;
  onResetData?: () => void;
  onOpenSantriModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  totalIncome,
  totalExpenseMTQ,
  totalExpenseDonatur,
  totalSantri,
  activeTab = 'dashboard',
  onResetData,
  onOpenSantriModal,
}) => {
  const totalExpense = totalExpenseMTQ + totalExpenseDonatur;
  const netBalance = totalIncome - totalExpense;

  const getPageTitle = (tab: TabType) => {
    switch (tab) {
      case 'penerimaan':
        return { title: 'Input Transaksi Penerimaan', sub: 'Pencatatan 8 Komponen Pembayaran Santri' };
      case 'pengeluaran':
        return { title: 'Input Transaksi Pengeluaran', sub: 'Pencatatan Kas MTQ & Kas Donatur' };
      case 'kartu-kendali':
        return { title: 'Kartu Kendali Santri', sub: 'Monitoring Tunggakan & Histori Per Santri' };
      case 'rekap-laporan':
        return { title: 'Laporan Keuangan Bulanan', sub: 'Laporan Rekapitulasi, Word & WA' };
      case 'kwitansi-wa':
        return { title: 'Kwitansi WhatsApp', sub: 'Generator Link Pesan Confirmation Instant' };
      case 'panduan-excel':
        return { title: 'Panduan & Skrip Formula', sub: 'Google Apps Script, Excel VBA & Spreadsheet' };
      case 'dashboard':
      default:
        return { title: 'Dashboard Keuangan', sub: 'Sistem Keuangan MTQ Darul Abidin 2026' };
    }
  };

  const pageInfo = getPageTitle(activeTab);

  return (
    <header className="bg-white border-b border-slate-200 min-h-20 flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 py-3 shrink-0 sticky top-0 z-30 shadow-2xs">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">{pageInfo.title}</h2>
          <span className="hidden sm:inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
            <Sparkles className="w-2.5 h-2.5 text-emerald-600" />
            <span>Aktif</span>
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">{pageInfo.sub}</p>
      </div>

      {/* Quick Action & Balance Badges */}
      <div className="flex flex-wrap items-center gap-2.5 mt-2 md:mt-0 text-xs">
        
        {/* Net Saldo Stat */}
        <div className="bg-slate-50 border border-slate-200/90 px-3 py-1.5 rounded-xl flex items-center gap-2 shadow-2xs">
          <Wallet className="w-4 h-4 text-emerald-600" />
          <div>
            <span className="text-slate-400 text-[10px] block font-semibold leading-none uppercase tracking-wider">Saldo Netto</span>
            <span className={`font-bold text-xs ${netBalance >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
              {formatRupiah(netBalance)}
            </span>
          </div>
        </div>

        {/* Total Income Stat (Desktop) */}
        <div className="hidden xl:flex bg-slate-50 border border-slate-200/90 px-3 py-1.5 rounded-xl items-center gap-2 shadow-2xs">
          <ArrowUpRight className="w-4 h-4 text-emerald-600" />
          <div>
            <span className="text-slate-400 text-[10px] block font-semibold leading-none uppercase tracking-wider">Total Masuk</span>
            <span className="font-bold text-xs text-slate-800">{formatRupiah(totalIncome)}</span>
          </div>
        </div>

        {/* Total Expense Stat (Desktop) */}
        <div className="hidden xl:flex bg-slate-50 border border-slate-200/90 px-3 py-1.5 rounded-xl items-center gap-2 shadow-2xs">
          <ArrowDownRight className="w-4 h-4 text-rose-500" />
          <div>
            <span className="text-slate-400 text-[10px] block font-semibold leading-none uppercase tracking-wider">Total Keluar</span>
            <span className="font-bold text-xs text-slate-800">{formatRupiah(totalExpense)}</span>
          </div>
        </div>

        {/* Data Santri Button */}
        <button
          onClick={onOpenSantriModal}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-2 rounded-xl font-bold transition flex items-center gap-1.5 shadow-md shadow-emerald-600/20 active:scale-95 text-xs"
        >
          <Users className="w-3.5 h-3.5" />
          <span>Data Santri ({totalSantri})</span>
        </button>

        {/* Reset Data Button */}
        {onResetData && (
          <button
            onClick={onResetData}
            title="Reset Data ke Default"
            className="bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 p-2 rounded-xl transition border border-slate-300 shadow-2xs active:scale-95"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}

      </div>
    </header>
  );
};

