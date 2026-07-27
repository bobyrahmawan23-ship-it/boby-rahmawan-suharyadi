import React, { useState } from 'react';
import {
  PengeluaranTransaction,
  ExpenseCategory,
  EXPENSE_CATEGORIES,
  KasSource,
} from '../types';
import { formatRupiah } from '../utils/whatsapp';
import {
  PlusCircle,
  Search,
  Filter,
  Trash2,
  Building2,
  HeartHandshake,
  Receipt,
  CheckCircle2,
} from 'lucide-react';

interface PengeluaranViewProps {
  pengeluaranList: PengeluaranTransaction[];
  onAddExpense: (exp: Omit<PengeluaranTransaction, 'id' | 'createdAt'>) => void;
  onDeleteExpense: (id: string) => void;
}

export const PengeluaranView: React.FC<PengeluaranViewProps> = ({
  pengeluaranList,
  onAddExpense,
  onDeleteExpense,
}) => {
  // Form state
  const [sumberKas, setSumberKas] = useState<KasSource>('Kas MTQ');
  const [kategori, setKategori] = useState<ExpenseCategory>('Honor Pengajar & Ustadz');
  const [jumlah, setJumlah] = useState<string>('500000');
  const [penerima, setPenerima] = useState<string>('');
  const [keterangan, setKeterangan] = useState<string>('');
  const [tanggal, setTanggal] = useState<string>(new Date().toISOString().split('T')[0]);
  const [operator, setOperator] = useState<string>('Bendahara MTQ');

  // Filter state
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [filterSumberKas, setFilterSumberKas] = useState<string>('SEMUA');

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numJumlah = parseFloat(jumlah);
    if (isNaN(numJumlah) || numJumlah <= 0) {
      alert('Mohon masukkan nominal pengeluaran yang valid!');
      return;
    }

    if (!penerima.trim()) {
      alert('Mohon isi nama penerima / penanggung jawab pengeluaran!');
      return;
    }

    // Auto Voucher Number e.g. VCH/2026/07/005
    const dateObj = new Date(tanggal);
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const seq = String(pengeluaranList.length + 1).padStart(3, '0');
    const noVoucher = `VCH/${year}/${month}/${seq}`;

    onAddExpense({
      noVoucher,
      tanggal,
      sumberKas,
      kategori,
      jumlah: numJumlah,
      penerima: penerima.trim(),
      keterangan: keterangan.trim() || `Pengeluaran ${kategori}`,
      operator,
    });

    setToastMessage(`Pengeluaran dari ${sumberKas} sebesar ${formatRupiah(numJumlah)} berhasil disimpan!`);
    setTimeout(() => setToastMessage(null), 4000);

    // Reset fields
    setKeterangan('');
    setPenerima('');
  };

  // Calculations
  const totalMTQ = pengeluaranList
    .filter((e) => e.sumberKas === 'Kas MTQ')
    .reduce((sum, e) => sum + e.jumlah, 0);

  const totalDonatur = pengeluaranList
    .filter((e) => e.sumberKas === 'Kas Donatur')
    .reduce((sum, e) => sum + e.jumlah, 0);

  const totalAll = totalMTQ + totalDonatur;

  // Filtered List
  const filteredList = pengeluaranList.filter((item) => {
    const matchesSearch =
      item.keterangan.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      item.penerima.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      item.noVoucher.toLowerCase().includes(searchKeyword.toLowerCase());

    const matchesKas =
      filterSumberKas === 'SEMUA' || item.sumberKas === filterSumberKas;

    return matchesSearch && matchesKas;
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

      {/* Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase">Pengeluaran Kas MTQ</span>
            <p className="text-xl font-extrabold text-blue-700 mt-1">{formatRupiah(totalMTQ)}</p>
          </div>
          <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase">Pengeluaran Kas Donatur</span>
            <p className="text-xl font-extrabold text-amber-700 mt-1">{formatRupiah(totalDonatur)}</p>
          </div>
          <div className="w-9 h-9 bg-amber-100 text-amber-700 rounded-lg flex items-center justify-center">
            <HeartHandshake className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-slate-900 text-white rounded-xl p-4 shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase">Total Seluruh Pengeluaran</span>
            <p className="text-xl font-black text-rose-400 mt-1">{formatRupiah(totalAll)}</p>
          </div>
          <div className="w-9 h-9 bg-rose-500/20 text-rose-400 rounded-lg flex items-center justify-center border border-rose-500/30">
            <Receipt className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Main Form & Table Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Form Pengeluaran (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="pb-3 border-b border-slate-100 mb-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-rose-600" />
              <span>Input Pengeluaran Kas MTQ / Donatur</span>
            </h3>
            <p className="text-xs text-slate-500">
              Pencatatan beban operasional, honor ustadz, dan penyaluran donasi
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            
            {/* Sumber Kas Toggle (Kas MTQ vs Kas Donatur) */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1.5">
                Sumber Kas (Pilih Alokasi Kas)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSumberKas('Kas MTQ')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    sumberKas === 'Kas MTQ'
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Kas MTQ (Operasional)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSumberKas('Kas Donatur')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                    sumberKas === 'Kas Donatur'
                      ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <HeartHandshake className="w-4 h-4" />
                  <span>Kas Donatur (Sosial)</span>
                </button>
              </div>
            </div>

            {/* Tanggal & Operator */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tanggal Pengeluaran</label>
                <input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-rose-500 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Petugas Operator</label>
                <input
                  type="text"
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-rose-500 outline-none"
                />
              </div>
            </div>

            {/* Kategori Pengeluaran */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Kategori Pengeluaran
              </label>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value as ExpenseCategory)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-semibold focus:ring-2 focus:ring-rose-500 outline-none"
              >
                {EXPENSE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Nominal */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Nominal Pengeluaran (Rp)</label>
              <input
                type="number"
                value={jumlah}
                onChange={(e) => setJumlah(e.target.value)}
                required
                placeholder="Nominal pengeluaran"
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-extrabold text-sm focus:ring-2 focus:ring-rose-500 outline-none"
              />
              <div className="flex gap-1.5 mt-1.5">
                {[150000, 350000, 500000, 1500000, 3500000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setJumlah(preset.toString())}
                    className="bg-slate-100 hover:bg-rose-100 hover:text-rose-800 text-slate-600 px-2 py-1 rounded text-[10px] font-semibold border border-slate-200"
                  >
                    {formatRupiah(preset)}
                  </button>
                ))}
              </div>
            </div>

            {/* Penerima & Keterangan */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Penerima / Toko / PJ</label>
              <input
                type="text"
                value={penerima}
                onChange={(e) => setPenerima(e.target.value)}
                placeholder="Misal: Tim Ustadz, Toko Bangunan, PLN..."
                required
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Uraian / Keterangan Detil</label>
              <textarea
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
                placeholder="Rincian penggunaan dana kas..."
                rows={2}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-slate-900 font-medium focus:ring-2 focus:ring-rose-500 outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 rounded-xl transition shadow-md flex items-center justify-center gap-2 text-xs active:scale-95 mt-2"
            >
              <Receipt className="w-4 h-4" />
              <span>Simpan Pengeluaran Kas</span>
            </button>

          </form>
        </div>

        {/* Tabel History Pengeluaran (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col">
          
          <div className="pb-3 border-b border-slate-100 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">Riwayat Pengeluaran Kas</h3>
              <p className="text-xs text-slate-500">
                Total {pengeluaranList.length} transaksi pengeluaran tercatat
              </p>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="Cari uraian, penerima, voucher..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={filterSumberKas}
                onChange={(e) => setFilterSumberKas(e.target.value)}
                className="w-full py-2 px-3 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-semibold text-slate-700"
              >
                <option value="SEMUA">Semua Kas (MTQ & Donatur)</option>
                <option value="Kas MTQ">Hanya Kas MTQ</option>
                <option value="Kas Donatur">Hanya Kas Donatur</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-xl flex-1">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-800 text-white font-semibold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-2.5 px-3">No. Voucher / Tgl</th>
                  <th className="py-2.5 px-3">Kas & Kategori</th>
                  <th className="py-2.5 px-3">Uraian / Penerima</th>
                  <th className="py-2.5 px-3 text-right">Nominal</th>
                  <th className="py-2.5 px-3 text-center">Hapus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredList.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      Tidak ada transaksi pengeluaran.
                    </td>
                  </tr>
                ) : (
                  filteredList.map((exp) => (
                    <tr key={exp.id} className="hover:bg-rose-50/30 transition">
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{exp.noVoucher}</div>
                        <div className="text-[10px] text-slate-500">{exp.tanggal}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`inline-block font-semibold px-2 py-0.5 rounded text-[10px] ${
                            exp.sumberKas === 'Kas MTQ'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {exp.sumberKas}
                        </span>
                        <div className="text-[10px] text-slate-500 mt-0.5">{exp.kategori}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-slate-900">{exp.keterangan}</div>
                        <div className="text-[10px] text-slate-500">Penerima: {exp.penerima}</div>
                      </td>
                      <td className="py-2.5 px-3 text-right font-black text-rose-600">
                        -{formatRupiah(exp.jumlah)}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <button
                          onClick={() => {
                            if (confirm(`Hapus pengeluaran ${exp.noVoucher}?`)) {
                              onDeleteExpense(exp.id);
                            }
                          }}
                          className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-1.5 rounded-md transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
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
