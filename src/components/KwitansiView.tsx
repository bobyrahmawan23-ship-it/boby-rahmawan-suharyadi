import React, { useState } from 'react';
import { PenerimaanTransaction } from '../types';
import {
  generateKwitansiWAMessage,
  getWhatsAppKwitansiLink,
  formatRupiah,
} from '../utils/whatsapp';
import {
  MessageSquareCode,
  Send,
  Copy,
  Printer,
  CheckCircle2,
  BookOpen,
  Smartphone,
  X,
} from 'lucide-react';

interface KwitansiViewProps {
  penerimaanList: PenerimaanTransaction[];
  selectedTrx?: PenerimaanTransaction | null;
  onCloseModal?: () => void;
}

export const KwitansiView: React.FC<KwitansiViewProps> = ({
  penerimaanList,
  selectedTrx,
  onCloseModal,
}) => {
  const [activeTrxId, setActiveTrxId] = useState<string>(
    selectedTrx?.id || penerimaanList[0]?.id || ''
  );

  const currentTrx =
    penerimaanList.find((t) => t.id === activeTrxId) || selectedTrx || penerimaanList[0];

  const [customPhone, setCustomPhone] = useState<string>(
    currentTrx?.noHpOrtu || ''
  );

  const [isCopied, setIsCopied] = useState<boolean>(false);

  if (!currentTrx) {
    return (
      <div className="p-8 text-center text-slate-500">
        Belum ada data transaksi untuk diterbitkan kwitansi.
      </div>
    );
  }

  const waMessage = generateKwitansiWAMessage(currentTrx);
  const waLink = getWhatsAppKwitansiLink(customPhone || currentTrx.noHpOrtu, currentTrx);

  const handleCopyText = () => {
    navigator.clipboard.writeText(waMessage);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Header Modal/View Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <MessageSquareCode className="w-5 h-5 text-emerald-600" />
            <span>Generator Kwitansi Digital & WhatsApp Link</span>
          </h2>
          <p className="text-xs text-slate-500">
            Kirimkan konfirmasi pembayaran resmi secara instan ke WhatsApp Orang Tua Santri
          </p>
        </div>

        {onCloseModal && (
          <button
            onClick={onCloseModal}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Select Transaction Selector Bar */}
      {!selectedTrx && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <label className="text-xs font-bold text-slate-700">Pilih Transaksi Terbitan Kwitansi:</label>
          <select
            value={activeTrxId}
            onChange={(e) => {
              setActiveTrxId(e.target.value);
              const found = penerimaanList.find((t) => t.id === e.target.value);
              if (found) setCustomPhone(found.noHpOrtu);
            }}
            className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 outline-none max-w-md"
          >
            {penerimaanList.map((t) => (
              <option key={t.id} value={t.id}>
                {t.noKwitansi} - {t.namaSantri} ({t.kategori} - {formatRupiah(t.jumlah)})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Two Column Layout: Kwitansi Card vs WA Message Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Official Digital Receipt Layout (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl border-2 border-emerald-800 p-6 shadow-md relative overflow-hidden print:p-0 print:border-none">
          
          {/* Watermark Stamp */}
          <div className="absolute right-4 top-16 opacity-10 pointer-events-none transform rotate-12">
            <div className="border-4 border-emerald-800 rounded-full w-40 h-40 flex items-center justify-center font-black text-emerald-900 text-center text-sm p-2 uppercase">
              MTQ DARUL ABIDIN <br /> LUNAS TERVERIFIKASI
            </div>
          </div>

          {/* Receipt Header */}
          <div className="flex items-center justify-between pb-4 border-b-2 border-emerald-800">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-slate-900">MTQ DARUL ABIDIN</h3>
                <p className="text-[10px] text-slate-500">Majelis Ta'lim & Tahfidz Quran</p>
              </div>
            </div>

            <div className="text-right">
              <span className="bg-emerald-100 text-emerald-800 font-extrabold text-[10px] px-2.5 py-1 rounded-full border border-emerald-300 uppercase">
                KWITANSI RESMI
              </span>
              <p className="text-xs font-bold text-slate-900 mt-1">{currentTrx.noKwitansi}</p>
            </div>
          </div>

          {/* Details Table */}
          <div className="mt-4 space-y-2.5 text-xs">
            <div className="grid grid-cols-3 py-1 border-b border-slate-100">
              <span className="text-slate-500">Tanggal Bayar:</span>
              <span className="col-span-2 font-bold text-slate-900">{currentTrx.tanggal}</span>
            </div>

            <div className="grid grid-cols-3 py-1 border-b border-slate-100">
              <span className="text-slate-500">Nama Santri:</span>
              <span className="col-span-2 font-extrabold text-emerald-900 text-sm">
                {currentTrx.namaSantri}
              </span>
            </div>

            <div className="grid grid-cols-3 py-1 border-b border-slate-100">
              <span className="text-slate-500">NIS Santri:</span>
              <span className="col-span-2 font-semibold text-slate-800">{currentTrx.nis}</span>
            </div>

            <div className="grid grid-cols-3 py-1 border-b border-slate-100">
              <span className="text-slate-500">Kategori Pembayaran:</span>
              <span className="col-span-2 font-bold text-slate-900">
                {currentTrx.kategori} {currentTrx.bulanSpp ? `(${currentTrx.bulanSpp})` : ''}
              </span>
            </div>

            <div className="grid grid-cols-3 py-1 border-b border-slate-100">
              <span className="text-slate-500">Metode Bayar:</span>
              <span className="col-span-2 font-semibold text-slate-800">{currentTrx.metode}</span>
            </div>

            <div className="grid grid-cols-3 py-1 border-b border-slate-100">
              <span className="text-slate-500">Catatan/Keterangan:</span>
              <span className="col-span-2 text-slate-700 italic">{currentTrx.catatan || '-'}</span>
            </div>

            {/* Total Highlight */}
            <div className="mt-4 p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
              <span className="font-bold text-slate-700 text-xs uppercase">Jumlah Pembayaran:</span>
              <span className="text-xl font-black text-emerald-800">
                {formatRupiah(currentTrx.jumlah)}
              </span>
            </div>
          </div>

          {/* Receipt Footer */}
          <div className="mt-6 pt-4 border-t border-slate-200 flex justify-between items-end text-[11px] text-slate-600">
            <div>
              <p className="text-[10px] text-slate-400">Dicetak otomatis dari Sistem Keuangan MTQ</p>
              <p className="font-semibold">Status: LUNAS & SAH</p>
            </div>
            <div className="text-right">
              <p className="text-[10px]">Petugas Bendahara,</p>
              <p className="font-bold text-slate-900 mt-6">{currentTrx.operator}</p>
            </div>
          </div>

        </div>

        {/* Right Column: Live WA Preview & Trigger Buttons (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
          
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h3 className="font-bold text-sm text-emerald-400 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-emerald-400" />
                <span>Format Pesan Teks WhatsApp</span>
              </h3>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                Otomatis wa.me
              </span>
            </div>

            {/* Editable Phone Input */}
            <div className="mb-4">
              <label className="block text-xs text-slate-400 font-medium mb-1">
                Nomor WhatsApp Wali Santri (Format: 0812... atau 62812...):
              </label>
              <input
                type="text"
                value={customPhone}
                onChange={(e) => setCustomPhone(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-emerald-400 font-mono font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            {/* WA Text Preview Box */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto scrollbar-thin">
              {waMessage}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 pt-4 border-t border-slate-800 space-y-2.5">
            
            {/* Primary WA Link Button */}
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold py-3 px-4 rounded-xl transition shadow-lg flex items-center justify-center gap-2 text-xs active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Buka Aplikasi WhatsApp & Kirim Kwitansi</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              
              {/* Copy Message Button */}
              <button
                onClick={handleCopyText}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-2.5 px-3 rounded-xl transition text-xs flex items-center justify-center gap-1.5 border border-slate-700 active:scale-95"
              >
                {isCopied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{isCopied ? 'Tersalin!' : 'Salin Pesan'}</span>
              </button>

              {/* Print Receipt Button */}
              <button
                onClick={handlePrint}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold py-2.5 px-3 rounded-xl transition text-xs flex items-center justify-center gap-1.5 border border-slate-700 active:scale-95"
              >
                <Printer className="w-4 h-4 text-slate-400" />
                <span>Cetak / PDF</span>
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
