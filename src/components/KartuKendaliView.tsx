import React, { useState } from 'react';
import { Santri, PenerimaanTransaction, PAYMENT_CATEGORIES } from '../types';
import { formatRupiah, getWhatsAppKartuKendaliLink } from '../utils/whatsapp';
import { generateWordKartuKendali } from '../utils/wordExport';
import {
  CreditCard,
  Search,
  Send,
  FileText,
  CheckCircle2,
  AlertCircle,
  User,
  Phone,
  BookOpen,
  Download,
} from 'lucide-react';

interface KartuKendaliViewProps {
  santriList: Santri[];
  penerimaanList: PenerimaanTransaction[];
}

export const KartuKendaliView: React.FC<KartuKendaliViewProps> = ({
  santriList,
  penerimaanList,
}) => {
  const [selectedSantriId, setSelectedSantriId] = useState<string>(santriList[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentSantri = santriList.find((s) => s.id === selectedSantriId) || santriList[0];

  if (!currentSantri) {
    return <div className="p-8 text-center text-slate-500">Belum ada data santri.</div>;
  }

  // Transactions for current santri
  const santriTransactions = penerimaanList.filter(
    (t) => t.nis === currentSantri.nis || t.namaSantri.toLowerCase() === currentSantri.nama.toLowerCase()
  );

  // SPP Months Status (Januari - Desember 2026)
  const allMonths = [
    'Januari 2026',
    'Februari 2026',
    'Maret 2026',
    'April 2026',
    'Mei 2026',
    'Juni 2026',
    'Juli 2026',
    'Agustus 2026',
    'September 2026',
    'Oktober 2026',
    'November 2026',
    'Desember 2026',
  ];

  // Map paid SPP months
  const sppTrxByMonth: Record<string, PenerimaanTransaction> = {};
  santriTransactions
    .filter((t) => t.kategori === 'SPP Bulanan' && t.bulanSpp)
    .forEach((t) => {
      if (t.bulanSpp) {
        sppTrxByMonth[t.bulanSpp] = t;
      }
    });

  const unpaidMonths = allMonths.filter((m) => !sppTrxByMonth[m]);
  const currentMonthIndex = new Date().getMonth(); // 0-based
  const elapsedMonths = allMonths.slice(0, currentMonthIndex + 1);
  const overdueMonths = elapsedMonths.filter((m) => !sppTrxByMonth[m]);
  const totalArrearsSpp = overdueMonths.length * currentSantri.nominalSpp;

  // Breakdown of paid items per category
  const paidCategoryTotals = PAYMENT_CATEGORIES.map((cat) => {
    const total = santriTransactions
      .filter((t) => t.kategori === cat)
      .reduce((sum, t) => sum + t.jumlah, 0);
    return { kategori: cat, total };
  });

  const grandTotalPaid = paidCategoryTotals.reduce((sum, item) => sum + item.total, 0);

  // Search filter for dropdown
  const filteredSantri = santriList.filter(
    (s) =>
      s.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nis.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.kelas.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-emerald-600" />
            <span>Kartu Kendali Keuangan & Tunggakan Santri</span>
          </h2>
          <p className="text-xs text-slate-500">
            Histori lengkap seluruh pembayaran dan monitor status SPP santri per individu
          </p>
        </div>

        {/* Santri Selector Dropdown */}
        <div className="flex items-center gap-2 min-w-[300px]">
          <select
            value={selectedSantriId}
            onChange={(e) => setSelectedSantriId(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none"
          >
            {santriList.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nama} ({s.kelas}) - NIS: {s.nis}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Santri Detail Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Santri Profile & Action Buttons (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Profile Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-5 shadow-md">
            <div className="flex items-center space-x-3 pb-4 border-b border-slate-700">
              <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center font-black text-lg text-white shadow-md">
                {currentSantri.nama.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-base text-white">{currentSantri.nama}</h3>
                <span className="text-xs text-emerald-400 font-medium">NIS: {currentSantri.nis}</span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Kelas / Halaqah:</span>
                <span className="font-semibold text-white">{currentSantri.kelas}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Pembina:</span>
                <span className="font-semibold text-white">{currentSantri.pembina}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Orang Tua / Wali:</span>
                <span className="font-semibold text-white">{currentSantri.namaOrtu}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">No. HP / WA Wali:</span>
                <span className="font-semibold text-emerald-400">{currentSantri.noHpOrtu}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-700">
                <span className="text-slate-400">Tarif SPP Bulanan:</span>
                <span className="font-extrabold text-white">{formatRupiah(currentSantri.nominalSpp)}</span>
              </div>
            </div>

            {/* Quick Summary Box */}
            <div className="mt-5 p-3.5 bg-slate-800/80 rounded-xl border border-slate-700 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Total Terbayar:</span>
                <span className="font-black text-emerald-400">{formatRupiah(grandTotalPaid)}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Estimasi Tunggakan SPP:</span>
                <span className={`font-black ${totalArrearsSpp > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {formatRupiah(totalArrearsSpp)}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-5 space-y-2">
              <a
                href={getWhatsAppKartuKendaliLink(
                  currentSantri,
                  paidCategoryTotals.filter((i) => i.total > 0),
                  overdueMonths,
                  totalArrearsSpp
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-3 rounded-xl transition text-xs flex items-center justify-center gap-2 shadow-sm active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Kartu Kendali via WA</span>
              </a>

              <button
                onClick={() => generateWordKartuKendali(currentSantri, santriTransactions)}
                className="w-full bg-slate-700 hover:bg-slate-600 text-slate-100 font-semibold py-2.5 px-3 rounded-xl transition text-xs flex items-center justify-center gap-2 border border-slate-600 active:scale-95"
              >
                <Download className="w-4 h-4 text-slate-300" />
                <span>Download Word (.docx)</span>
              </button>
            </div>

          </div>

        </div>

        {/* Right Column: SPP Matrix & History (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* SPP Matrix (Jan-Des 2026) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <div className="pb-3 border-b border-slate-100 mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Matriks Lunas SPP Bulanan (Tahun 2026)</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Status pembayaran SPP 12 Bulan Santri
                </p>
              </div>
              {overdueMonths.length > 0 && (
                <span className="bg-rose-100 text-rose-800 text-[11px] font-bold px-2.5 py-1 rounded-full border border-rose-200 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {overdueMonths.length} Bulan Tunggakan
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {allMonths.map((month) => {
                const trx = sppTrxByMonth[month];
                const isPaid = !!trx;

                return (
                  <div
                    key={month}
                    className={`p-3 rounded-xl border transition ${
                      isPaid
                        ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50/60 border-rose-200 text-rose-900'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold">{month.split(' ')[0]}</span>
                      {isPaid ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-500" />
                      )}
                    </div>
                    <div className="text-[10px] font-medium">
                      {isPaid ? (
                        <span className="text-emerald-700 font-semibold">{trx.noKwitansi}</span>
                      ) : (
                        <span className="text-rose-600 font-bold">Belum Dibayar</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Breakdown Per Item Keuangan (8 Categories) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">
              Rekap Total Pembayaran Santri Per Kategori
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {paidCategoryTotals.map((item) => (
                <div key={item.kategori} className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] font-semibold text-slate-600 block truncate" title={item.kategori}>
                    {item.kategori}
                  </span>
                  <div className="text-sm font-extrabold text-slate-900 mt-1">
                    {formatRupiah(item.total)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction Log Table */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">
              Histori Transaksi Penerimaan Santri Ini ({santriTransactions.length})
            </h3>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-800 text-white font-semibold uppercase text-[10px]">
                  <tr>
                    <th className="py-2.5 px-3">Tanggal</th>
                    <th className="py-2.5 px-3">No. Kwitansi</th>
                    <th className="py-2.5 px-3">Kategori</th>
                    <th className="py-2.5 px-3 text-right">Jumlah</th>
                    <th className="py-2.5 px-3">Metode</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {santriTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-400">
                        Belum ada riwayat transaksi pembayaran.
                      </td>
                    </tr>
                  ) : (
                    santriTransactions.map((trx) => (
                      <tr key={trx.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-medium">{trx.tanggal}</td>
                        <td className="py-2.5 px-3 font-bold text-slate-900">{trx.noKwitansi}</td>
                        <td className="py-2.5 px-3">
                          <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-semibold">
                            {trx.kategori}
                          </span>
                          {trx.bulanSpp && <span className="text-[10px] text-slate-500 ml-1">({trx.bulanSpp})</span>}
                        </td>
                        <td className="py-2.5 px-3 text-right font-extrabold text-emerald-700">
                          {formatRupiah(trx.jumlah)}
                        </td>
                        <td className="py-2.5 px-3 text-slate-500">{trx.metode}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
