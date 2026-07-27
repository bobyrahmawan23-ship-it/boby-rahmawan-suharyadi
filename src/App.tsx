import React, { useState, useEffect } from 'react';
import {
  Santri,
  PenerimaanTransaction,
  PengeluaranTransaction,
} from './types';
import {
  INITIAL_SANTRI,
  INITIAL_PENERIMAAN,
  INITIAL_PENGELUARAN,
} from './data/initialData';

import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { DashboardView } from './components/DashboardView';
import { PenerimaanView } from './components/PenerimaanView';
import { PengeluaranView } from './components/PengeluaranView';
import { KartuKendaliView } from './components/KartuKendaliView';
import { LaporanView } from './components/LaporanView';
import { KwitansiView } from './components/KwitansiView';
import { PanduanExcelView } from './components/PanduanExcelView';
import { SantriManagerModal } from './components/SantriManagerModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  // Persistent States
  const [santriList, setSantriList] = useState<Santri[]>(() => {
    const saved = localStorage.getItem('mtq_santri_list');
    return saved ? JSON.parse(saved) : INITIAL_SANTRI;
  });

  const [penerimaanList, setPenerimaanList] = useState<PenerimaanTransaction[]>(() => {
    const saved = localStorage.getItem('mtq_penerimaan_list');
    return saved ? JSON.parse(saved) : INITIAL_PENERIMAAN;
  });

  const [pengeluaranList, setPengeluaranList] = useState<PengeluaranTransaction[]>(() => {
    const saved = localStorage.getItem('mtq_pengeluaran_list');
    return saved ? JSON.parse(saved) : INITIAL_PENGELUARAN;
  });

  // Modals & Popup State
  const [isSantriModalOpen, setIsSantriModalOpen] = useState<boolean>(false);
  const [selectedKwitansiTrx, setSelectedKwitansiTrx] =
    useState<PenerimaanTransaction | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('mtq_santri_list', JSON.stringify(santriList));
  }, [santriList]);

  useEffect(() => {
    localStorage.setItem('mtq_penerimaan_list', JSON.stringify(penerimaanList));
  }, [penerimaanList]);

  useEffect(() => {
    localStorage.setItem('mtq_pengeluaran_list', JSON.stringify(pengeluaranList));
  }, [pengeluaranList]);

  // Handlers
  const handleResetData = () => {
    if (confirm('Apakah Anda yakin ingin mengembalikan seluruh data ke default awal?')) {
      setSantriList(INITIAL_SANTRI);
      setPenerimaanList(INITIAL_PENERIMAAN);
      setPengeluaranList(INITIAL_PENGELUARAN);
      localStorage.removeItem('mtq_santri_list');
      localStorage.removeItem('mtq_penerimaan_list');
      localStorage.removeItem('mtq_pengeluaran_list');
      alert('Data berhasil di-reset ke kondisi awal!');
    }
  };

  const handleAddSantri = (newSantri: Omit<Santri, 'id'>) => {
    const id = `SAN-${String(santriList.length + 1).padStart(3, '0')}`;
    setSantriList((prev) => [...prev, { ...newSantri, id }]);
  };

  const handleUpdateSantri = (updatedSantri: Santri) => {
    setSantriList((prev) => prev.map((s) => (s.id === updatedSantri.id ? updatedSantri : s)));
  };

  const handleDeleteSantri = (id: string) => {
    setSantriList((prev) => prev.filter((s) => s.id !== id));
  };

  const handleAddIncomeTransaction = (
    newTrx: Omit<PenerimaanTransaction, 'id' | 'createdAt'>
  ) => {
    const id = `TRX-INC-${Date.now()}`;
    const createdAt = new Date().toISOString();
    const fullTrx: PenerimaanTransaction = { ...newTrx, id, createdAt };

    setPenerimaanList((prev) => [fullTrx, ...prev]);
  };

  const handleDeleteIncomeTransaction = (id: string) => {
    setPenerimaanList((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddExpenseTransaction = (
    newExp: Omit<PengeluaranTransaction, 'id' | 'createdAt'>
  ) => {
    const id = `TRX-EXP-${Date.now()}`;
    const createdAt = new Date().toISOString();
    const fullExp: PengeluaranTransaction = { ...newExp, id, createdAt };

    setPengeluaranList((prev) => [fullExp, ...prev]);
  };

  const handleDeleteExpenseTransaction = (id: string) => {
    setPengeluaranList((prev) => prev.filter((e) => e.id !== id));
  };

  const handleOpenKwitansiModal = (trx: PenerimaanTransaction) => {
    setSelectedKwitansiTrx(trx);
    setActiveTab('kwitansi-wa');
  };

  // Calculations for Header
  const totalIncome = penerimaanList.reduce((sum, item) => sum + item.jumlah, 0);

  const totalExpenseMTQ = pengeluaranList
    .filter((e) => e.sumberKas === 'Kas MTQ')
    .reduce((sum, e) => sum + e.jumlah, 0);

  const totalExpenseDonatur = pengeluaranList
    .filter((e) => e.sumberKas === 'Kas Donatur')
    .reduce((sum, e) => sum + e.jumlah, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col lg:flex-row font-sans antialiased pb-16 lg:pb-0">
      
      {/* Sidebar Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main App Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Bar */}
        <Header
          totalIncome={totalIncome}
          totalExpenseMTQ={totalExpenseMTQ}
          totalExpenseDonatur={totalExpenseDonatur}
          totalSantri={santriList.length}
          activeTab={activeTab}
          onResetData={handleResetData}
          onOpenSantriModal={() => setIsSantriModalOpen(true)}
        />

        {/* Views Container */}
        <main className="p-4 sm:p-6 lg:p-8 flex-1 space-y-6">
          {activeTab === 'dashboard' && (
            <DashboardView
              penerimaan={penerimaanList}
              pengeluaran={pengeluaranList}
              onNavigate={(tab) => setActiveTab(tab)}
              onSelectKwitansi={handleOpenKwitansiModal}
            />
          )}

          {activeTab === 'penerimaan' && (
            <PenerimaanView
              santriList={santriList}
              penerimaanList={penerimaanList}
              onAddTransaction={handleAddIncomeTransaction}
              onDeleteTransaction={handleDeleteIncomeTransaction}
              onSelectKwitansi={handleOpenKwitansiModal}
            />
          )}

          {activeTab === 'pengeluaran' && (
            <PengeluaranView
              pengeluaranList={pengeluaranList}
              onAddExpense={handleAddExpenseTransaction}
              onDeleteExpense={handleDeleteExpenseTransaction}
            />
          )}

          {activeTab === 'kartu-kendali' && (
            <KartuKendaliView santriList={santriList} penerimaanList={penerimaanList} />
          )}

          {activeTab === 'rekap-laporan' && (
            <LaporanView penerimaanList={penerimaanList} pengeluaranList={pengeluaranList} />
          )}

          {activeTab === 'kwitansi-wa' && (
            <KwitansiView
              penerimaanList={penerimaanList}
              selectedTrx={selectedKwitansiTrx}
              onCloseModal={() => setSelectedKwitansiTrx(null)}
            />
          )}

          {activeTab === 'panduan-excel' && <PanduanExcelView />}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500 mt-auto">
          <div className="max-w-7xl mx-auto px-4">
            <p>© 2026 MTQ Darul Abidin. Sistem Penginputan & Pelaporan Keuangan Santri & Kwitansi WhatsApp.</p>
          </div>
        </footer>
      </div>

      {/* Santri Manager Modal */}
      {isSantriModalOpen && (
        <SantriManagerModal
          santriList={santriList}
          onAddSantri={handleAddSantri}
          onUpdateSantri={handleUpdateSantri}
          onDeleteSantri={handleDeleteSantri}
          onClose={() => setIsSantriModalOpen(false)}
        />
      )}

    </div>
  );
}
