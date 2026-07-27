import React from 'react';
import {
  LayoutDashboard,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  BarChart3,
  MessageSquareCode,
  FileSpreadsheet,
  BookOpen,
} from 'lucide-react';

export type TabType =
  | 'dashboard'
  | 'penerimaan'
  | 'pengeluaran'
  | 'kartu-kendali'
  | 'rekap-laporan'
  | 'kwitansi-wa'
  | 'panduan-excel';

interface NavigationProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    {
      id: 'dashboard' as TabType,
      label: 'Dashboard Keuangan',
      shortLabel: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'penerimaan' as TabType,
      label: 'Input Transaksi',
      shortLabel: 'Penerimaan',
      icon: ArrowDownLeft,
      badge: 'Santri',
    },
    {
      id: 'pengeluaran' as TabType,
      label: 'Input Pengeluaran',
      shortLabel: 'Pengeluaran',
      icon: ArrowUpRight,
      badge: 'Kas',
    },
    {
      id: 'kartu-kendali' as TabType,
      label: 'Kartu Kendali Santri',
      shortLabel: 'Kartu',
      icon: CreditCard,
      badge: null,
    },
    {
      id: 'rekap-laporan' as TabType,
      label: 'Laporan Bulanan',
      shortLabel: 'Laporan',
      icon: BarChart3,
      badge: 'Word/WA',
    },
    {
      id: 'kwitansi-wa' as TabType,
      label: 'Kwitansi WhatsApp',
      shortLabel: 'Kwitansi',
      icon: MessageSquareCode,
      badge: 'Live',
    },
    {
      id: 'panduan-excel' as TabType,
      label: 'Panduan & Formula',
      shortLabel: 'Formula',
      icon: FileSpreadsheet,
      badge: 'Code',
    },
  ];

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col shadow-xl shrink-0 min-h-screen sticky top-0 h-screen border-r border-slate-800/80">
        {/* Brand Header */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/20">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold leading-none text-sm tracking-tight">Darul Abidin</h1>
            <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-widest">
              MTQ Management
            </p>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto scrollbar-thin">
          <div className="px-3 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            Menu Utama
          </div>

          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-xs transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 font-semibold'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span className="truncate">{tab.label}</span>
                </div>

                {tab.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded-md uppercase font-bold shrink-0 ${
                      isActive
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-slate-800 text-slate-500 border border-slate-700'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Status Box in Sidebar */}
        <div className="p-4 bg-slate-950/60 m-4 rounded-2xl border border-slate-800/90 shadow-inner">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1.5">
            Status Sistem
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shrink-0" />
            <span className="truncate">Connected to Google Sheets</span>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Bar Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-50 px-2 py-1.5 shadow-2xl">
        <div className="grid grid-cols-7 gap-0.5 text-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-lg transition ${
                  isActive
                    ? 'text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span className="text-[9px] leading-tight truncate w-full px-0.5">
                  {tab.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};

