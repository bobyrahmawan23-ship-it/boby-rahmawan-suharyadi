import React, { useState } from 'react';
import {
  PenerimaanTransaction,
  Santri,
  PaymentCategory,
  PAYMENT_CATEGORIES,
  PaymentMethod,
} from '../types';
import { formatRupiah, getWhatsAppKwitansiLink } from '../utils/whatsapp';
import {
  PlusCircle,
  Search,
  Filter,
  Send,
  Printer,
  Trash2,
  CheckCircle2,
  UserCheck,
  Calendar,
  CreditCard,
  FileText,
  Smartphone,
} from 'lucide-react';

interface PenerimaanViewProps {
  santriList: Santri[];
  penerimaanList: PenerimaanTransaction[];
  onAddTransaction: (trx: Omit<PenerimaanTransaction, 'id' | 'createdAt'>) => void;
  onDeleteTransaction: (id: string) => void;
  onSelectKwitansi: (trx: PenerimaanTransaction) => void;
}

export const PenerimaanView: React.FC<PenerimaanViewProps> = ({
  santriList,
  penerimaanList,
  onAddTransaction,
  onDeleteTransaction,
  onSelectKwitansi,
}) => {
  // Form state
  const [selectedSantriId, setSelectedSantriId] = useState<string>(santriList[0]?.id || '');
  const [kategori, setKategori] = useState<PaymentCategory>('SPP Bulanan');
  const [bulanSpp, setBulanSpp] = useState<string>('Juli 2026');
  const [jumlah, setJumlah] = useState<string>('350000');
  const [metode, setMetode] = useState<PaymentMethod>('Transfer Bank');
  const [catatan, setCatatan] = useState<string>('');
  const [tanggal, setTanggal] = useState<string>(new Date().toISOString().split('T')[0]);
  const [operator, setOperator] = useState<string>('Bendahara MTQ');

  // Filter state
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [filterKategori, setFilterKategori] = useState<string>('SEMUA');

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentSantri = santriList.find((s) => s.id === selectedSantriId) || santriList[0];

  const handleSantriChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const sId = e.target.value;
    setSelectedSantriId(sId);
    const found = santriList.find((s) => s.id === sId);
    if (found && kategori === 'SPP Bulanan') {
      setJumlah(found.nominalSpp.toString());
    }
  };

  const handleKategoriChange = (cat: PaymentCategory) => {
    setKategori(cat);
    if (cat === 'SPP Bulanan' && currentSantri) {
      setJumlah(currentSantri.nominalSpp.toString());
    } else if (cat === 'UDT') {
      setJumlah('250000');
    } else if (cat === 'INFAQ PENDAFTARAN') {
      setJumlah('500000');
    } else if (cat === 'Buku') {
      setJumlah('200000');
    } else if (cat === 'Wakaf Bangunan') {
      setJumlah('1000000');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSantri) return;

    const numJumlah = parseFloat(jumlah);
    if (isNaN(numJumlah) || numJumlah <= 0) {
      alert('Mohon masukkan nominal yang valid!');
      return;
    }

    // Auto Kwitansi Number generator e.g. KWT/2026/07/008
    const dateObj = new Date(tanggal);
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const seq = String(penerimaanList.length + 1).padStart(3, '0');
    const noKwitansi = `KWT/${year}/${month}/${seq}`;

    onAddTransaction({
      noKwitansi,
      tanggal,
      nis: currentSantri.nis,
      namaSantri: currentSantri.nama,
      kategori,
      bulanSpp: kategori === 'SPP Bulanan' ? bulanSpp : undefined,
      jumlah: numJumlah,
      metode,
      catatan: catatan.trim() || `Pembayaran ${kategori}`,
      noHpOrtu: currentSantri.noHpOrtu,
      operator,
    });

    setToastMessage(`Penerimaan ${kategori} atas nama ${currentSantri.nama} berhasil dicatat!`);
    setTimeout(() => setToastMessage(null), 4000);

    // Reset form notes
    setCatatan('');
  };

  // Filtered transactions
  const filteredList = penerimaanList.filter((item) => {
    const matchesSearch =
      item.namaSantri.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      item.nis.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      item.noKwitansi.toLowerCase().includes(searchKeyword.toLowerCase());

    const matchesKategori =
      filterKategori === 'SEMUA' || item.kategori === filterKategori;

    return matchesSearch && matchesKategori;
  });

  return (
    <div className="space-y-6">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="bg-emerald-600 text-white p-4 rounded-xl shadow-lg flex items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-white text-xs underline">
            Tutup
          </button>
        </div>
      )}

      {/* Main Grid: Form Input (Left) & Transaction History (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Input Section (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="pb-3 border-b border-slate-100 mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-600" />
              <span>Form Input Penerimaan Santri</span>
            </h3>
            <p className="text-xs text-slate-500">
              Catat pembayaran masuk dan terbitkan kwitansi WhatsApp otomatis
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {/* Tanggal & Operator */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tanggal Bayar</label>
                <div className="relative">
                  <input
                    type="date"
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                    required
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Petugas / Operator</label>
                <input
                  type="text"
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                  placeholder="Nama Bendahara"
                  required
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            {/* Pilih Santri */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1 flex justify-between">
                <span>Pilih Santri</span>
                <span className="text-emerald-700 font-normal">NIS: {currentSantri?.nis}</span>
              </label>
              <select
                value={selectedSantriId}
                onChange={handleSantriChange}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                {santriList.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nama} ({s.kelas}) - NIS: {s.nis}
                  </option>
                ))}
              </select>
              {currentSantri && (
                <div className="mt-1.5 p-2 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-between text-[11px] text-emerald-900">
                  <span>Wali: <strong>{currentSantri.namaOrtu}</strong></span>
                  <span className="flex items-center gap-1 font-semibold text-emerald-700">
                    <Smartphone className="w-3 h-3" />
                    {currentSantri.noHpOrtu}
                  </span>
                </div>
              )}
            </div>

            {/* Kategori Pembayaran (8 Component Buttons/Dropdown) */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Kategori Keuangan Santri (8 Item)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-1.5 mb-2">
                {PAYMENT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleKategoriChange(cat)}
                    className={`p-2 rounded-lg text-[11px] text-left font-medium border transition truncate ${
                      kategori === cat
                        ? 'bg-emerald-600 text-white border-emerald-600 font-bold shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Periode Bulan SPP (if SPP Bulanan) */}
            {kategori === 'SPP Bulanan' && (
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Periode SPP Bulan</label>
                <select
                  value={bulanSpp}
                  onChange={(e) => setBulanSpp(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-semibold focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  {[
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
                  ].map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Jumlah Nominal */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Jumlah / Nominal (Rp)</label>
              <input
                type="number"
                value={jumlah}
                onChange={(e) => setJumlah(e.target.value)}
                required
                placeholder="Masukkan nominal"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-extrabold text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <div className="flex gap-1.5 mt-1.5">
                {[250000, 350000, 500000, 1000000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setJumlah(preset.toString())}
                    className="bg-slate-100 hover:bg-emerald-100 hover:text-emerald-800 text-slate-600 px-2 py-1 rounded text-[10px] font-semibold border border-slate-200"
                  >
                    {formatRupiah(preset)}
                  </button>
                ))}
              </div>
            </div>

            {/* Metode Pembayaran & Catatan */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Metode Bayar</label>
                <select
                  value={metode}
                  onChange={(e) => setMetode(e.target.value as PaymentMethod)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="Transfer Bank">Transfer Bank</option>
                  <option value="Tunai">Tunai</option>
                  <option value="QRIS">QRIS</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Catatan Transaksi</label>
                <input
                  type="text"
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Contoh: Bukti trf BCA no 88..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs active:scale-95 mt-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simpan & Terbitkan Transaksi</span>
            </button>

          </form>
        </div>

        {/* Transaction History Section (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Data Transaksi Penerimaan</h3>
              <p className="text-xs text-slate-500">
                Total {penerimaanList.length} transaksi pembayaran tercatat
              </p>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="Cari nama santri, NIS, kwitansi..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={filterKategori}
                onChange={(e) => setFilterKategori(e.target.value)}
                className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-semibold text-slate-700"
              >
                <option value="SEMUA">Semua Kategori (8 Item)</option>
                {PAYMENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto border border-slate-200 rounded-xl flex-1">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-800 text-white font-semibold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-2.5 px-3">No. Kwitansi / Tgl</th>
                  <th className="py-2.5 px-3">Santri & NIS</th>
                  <th className="py-2.5 px-3">Kategori</th>
                  <th className="py-2.5 px-3 text-right">Nominal</th>
                  <th className="py-2.5 px-3 text-center">Aksi WA / Cetak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredList.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      Tidak ada data transaksi yang sesuai filter.
                    </td>
                  </tr>
                ) : (
                  filteredList.map((trx) => (
                    <tr key={trx.id} className="hover:bg-emerald-50/40 transition">
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{trx.noKwitansi}</div>
                        <div className="text-[10px] text-slate-500">{trx.tanggal}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{trx.namaSantri}</div>
                        <div className="text-[10px] text-slate-500">NIS: {trx.nis}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="inline-block bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded text-[10px]">
                          {trx.kategori}
                        </span>
                        {trx.bulanSpp && (
                          <div className="text-[10px] text-slate-500 mt-0.5">{trx.bulanSpp}</div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <div className="font-extrabold text-emerald-700">
                          {formatRupiah(trx.jumlah)}
                        </div>
                        <div className="text-[10px] text-slate-400">{trx.metode}</div>
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-1">
                          
                          {/* Send WA Button */}
                          <a
                            href={getWhatsAppKwitansiLink(trx.noHpOrtu, trx)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Kirim Kwitansi Langsung ke WhatsApp Ortu"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white p-1.5 rounded-md text-[11px] font-semibold transition flex items-center gap-1 shadow-xs"
                          >
                            <Send className="w-3 h-3" />
                            <span className="hidden sm:inline">WA</span>
                          </a>

                          {/* Print Modal Button */}
                          <button
                            onClick={() => onSelectKwitansi(trx)}
                            title="Pratinjau / Cetak Kwitansi"
                            className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-1.5 rounded-md transition"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete Button */}
                          <button
                            onClick={() => {
                              if (confirm(`Hapus transaksi ${trx.noKwitansi}?`)) {
                                onDeleteTransaction(trx.id);
                              }
                            }}
                            title="Hapus"
                            className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-1.5 rounded-md transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>

    </div>
  );
};
