import React, { useState } from 'react';
import {
  GOOGLE_APPS_SCRIPT_CODE,
  EXCEL_VBA_CODE,
  FORMULA_REFERENCE,
} from '../utils/codeTemplates';
import { saveAs } from 'file-saver';
import {
  FileSpreadsheet,
  Code,
  Copy,
  Download,
  CheckCircle2,
  Smartphone,
  Laptop,
  HelpCircle,
  Table,
  Terminal,
  Layers,
  Sparkles,
} from 'lucide-react';

export const PanduanExcelView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<
    'struktur' | 'formula' | 'apps-script' | 'vba' | 'panduan-hp'
  >('struktur');

  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, sectionName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(null), 3000);
  };

  const handleDownloadFile = (content: string, fileName: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, fileName);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold mb-2 border border-emerald-500/30">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>Panduan Teknis & Generator Kode Integrasi</span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight">
              Panduan Rumus, Database Spreadsheet & Otomatisasi Skrip
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Gunakan struktur sheet, rumus Excel/Google Sheets, skrip Apps Script (.gs), 
              dan makro VBA (.bas) untuk mengotomatisasi pengiriman kwitansi WhatsApp di laptop maupun HP.
            </p>
          </div>
        </div>

        {/* Sub Navigation Bar */}
        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-slate-800 text-xs">
          {[
            { id: 'struktur', label: '1. Struktur Sheet/Tab', icon: Layers },
            { id: 'formula', label: '2. Rumus Excel/Sheets', icon: Table },
            { id: 'apps-script', label: '3. Google Apps Script (.gs)', icon: Code },
            { id: 'vba', label: '4. Excel VBA Macro (.bas)', icon: Terminal },
            { id: 'panduan-hp', label: '5. Panduan HP & Laptop', icon: Smartphone },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeSubTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSubTab(item.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SUB-TAB 1: STRUKTUR SHEET/TAB */}
      {activeSubTab === 'struktur' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              <span>Rekomendasi Struktur Sheet / Tab (Google Sheets & Excel)</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Buat 6 buah Tab/Sheet dalam 1 file Workbook untuk performa optimal di Laptop & Smartphone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            
            {/* Sheet 1 */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-2">
                <span className="font-extrabold text-emerald-800">1. Data_Santri</span>
                <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded font-mono">Master</span>
              </div>
              <p className="text-slate-600 mb-2">Database seluruh santri MTQ Darul Abidin.</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 font-mono text-[11px]">
                <li>A: ID_Santri</li>
                <li>B: NIS</li>
                <li>C: Nama_Santri</li>
                <li>D: Kelas_Halaqah</li>
                <li>E: Pembina</li>
                <li>F: Nama_Wali</li>
                <li>G: No_HP_Wali</li>
                <li>H: Nominal_SPP</li>
              </ul>
            </div>

            {/* Sheet 2 */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-2">
                <span className="font-extrabold text-emerald-800">2. Input_Penerimaan</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono">Penerimaan</span>
              </div>
              <p className="text-slate-600 mb-2">Pencatatan harian pembayaran santri (8 Komponen).</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 font-mono text-[11px]">
                <li>A: No_Kwitansi</li>
                <li>B: Tanggal</li>
                <li>C: NIS</li>
                <li>D: Nama_Santri</li>
                <li>E: Kategori_Pembayaran</li>
                <li>F: Jumlah_Nominal</li>
                <li>G: Metode_Bayar</li>
                <li>H: No_HP_Wali</li>
                <li>I: Link_WhatsApp_Kwitansi</li>
              </ul>
            </div>

            {/* Sheet 3 */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-2">
                <span className="font-extrabold text-emerald-800">3. Input_Pengeluaran</span>
                <span className="text-[10px] bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-mono">Pengeluaran</span>
              </div>
              <p className="text-slate-600 mb-2">Pencatatan beban Kas MTQ & Kas Donatur.</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 font-mono text-[11px]">
                <li>A: No_Voucher</li>
                <li>B: Tanggal</li>
                <li>C: Sumber_Kas (MTQ/Donatur)</li>
                <li>D: Kategori_Pengeluaran</li>
                <li>E: Nominal</li>
                <li>F: Penerima_PJ</li>
                <li>G: Uraian_Keterangan</li>
              </ul>
            </div>

            {/* Sheet 4 */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-2">
                <span className="font-extrabold text-emerald-800">4. Rekap_Pendapatan</span>
                <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono">Report</span>
              </div>
              <p className="text-slate-600 mb-2">Laporan summary bulanan/tahunan per item.</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 font-mono text-[11px]">
                <li>A: Kategori_Pembayaran</li>
                <li>B: Total_Januari</li>
                <li>C: Total_Februari</li>
                <li>...</li>
                <li>N: Total_Tahunan</li>
              </ul>
            </div>

            {/* Sheet 5 */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-2">
                <span className="font-extrabold text-emerald-800">5. Kartu_Kendali</span>
                <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-mono">Individual</span>
              </div>
              <p className="text-slate-600 mb-2">Pengecekan tunggakan & histori 1 santri.</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 font-mono text-[11px]">
                <li>A1: Cell Input NIS Santri</li>
                <li>C4: VLOOKUP Nama & Kelas</li>
                <li>Matriks SPP Bulan Jan - Des</li>
                <li>Formula Tunggakan & WA Link</li>
              </ul>
            </div>

            {/* Sheet 6 */}
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-2">
                <span className="font-extrabold text-emerald-800">6. Kwitansi_WA</span>
                <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-mono">WA Link</span>
              </div>
              <p className="text-slate-600 mb-2">Template pesan otomatis untuk WhatsApp API.</p>
              <ul className="list-disc list-inside text-slate-700 space-y-1 font-mono text-[11px]">
                <li>Formula ENCODEURL</li>
                <li>Generator URL wa.me</li>
                <li>Format Teks Berisi Cetak Tebal</li>
              </ul>
            </div>

          </div>
        </div>
      )}

      {/* SUB-TAB 2: RUMUS EXCEL & GOOGLE SHEETS */}
      {activeSubTab === 'formula' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Table className="w-5 h-5 text-emerald-600" />
              <span>Kumpulan Formula Rekapitulasi & WhatsApp Auto Link</span>
            </h3>
            <p className="text-xs text-slate-500">
              Salin rumus di bawah langsung ke sel Google Sheets / Excel Anda
            </p>
          </div>

          <div className="space-y-4 text-xs">
            {FORMULA_REFERENCE.map((item, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-slate-900">{item.kategori}</span>
                  <button
                    onClick={() => handleCopy(item.formula, `formula-${idx}`)}
                    className="bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition flex items-center gap-1 active:scale-95"
                  >
                    {copiedSection === `formula-${idx}` ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedSection === `formula-${idx}` ? 'Tersalin!' : 'Salin Rumus'}</span>
                  </button>
                </div>

                <p className="text-slate-600">{item.deskripsi}</p>

                <div className="bg-slate-900 text-emerald-400 font-mono p-3 rounded-lg overflow-x-auto text-[11px] border border-slate-800">
                  {item.formula}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: GOOGLE APPS SCRIPT */}
      {activeSubTab === 'apps-script' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Code className="w-5 h-5 text-emerald-600" />
                <span>Skrip Google Apps Script (Code.gs)</span>
              </h3>
              <p className="text-xs text-slate-500">
                Membuat Menu Khusus "🟢 MTQ Darul Abidin" di Google Sheets untuk kirim WA 1-Klik
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(GOOGLE_APPS_SCRIPT_CODE, 'apps-script')}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-3 py-1.5 rounded-lg text-xs transition flex items-center gap-1.5 shadow-xs"
              >
                {copiedSection === 'apps-script' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copiedSection === 'apps-script' ? 'Tersalin!' : 'Salin Kode'}</span>
              </button>

              <button
                onClick={() => handleDownloadFile(GOOGLE_APPS_SCRIPT_CODE, 'Code.gs')}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition flex items-center gap-1.5 shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Download .gs</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950 text-slate-200 font-mono p-4 rounded-xl text-xs overflow-x-auto max-h-[450px] border border-slate-800 leading-relaxed scrollbar-thin">
            <pre>{GOOGLE_APPS_SCRIPT_CODE}</pre>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: EXCEL VBA MACRO */}
      {activeSubTab === 'vba' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-emerald-600" />
                <span>Skrip Makro Excel VBA (Module1.bas)</span>
              </h3>
              <p className="text-xs text-slate-500">
                Gunakan di Microsoft Excel Laptop/PC untuk membuka WhatsApp Web otomatis
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopy(EXCEL_VBA_CODE, 'vba-code')}
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-3 py-1.5 rounded-lg text-xs transition flex items-center gap-1.5 shadow-xs"
              >
                {copiedSection === 'vba-code' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copiedSection === 'vba-code' ? 'Tersalin!' : 'Salin Kode'}</span>
              </button>

              <button
                onClick={() => handleDownloadFile(EXCEL_VBA_CODE, 'Module1.bas')}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition flex items-center gap-1.5 shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Download .bas</span>
              </button>
            </div>
          </div>

          <div className="bg-slate-950 text-slate-200 font-mono p-4 rounded-xl text-xs overflow-x-auto max-h-[450px] border border-slate-800 leading-relaxed scrollbar-thin">
            <pre>{EXCEL_VBA_CODE}</pre>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: PANDUAN CARA PENGGUNAAN LAPTOP & HP */}
      {activeSubTab === 'panduan-hp' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-emerald-600" />
              <span>Petunjuk Langkah Demi Langkah Operasional (Laptop & HP)</span>
            </h3>
            <p className="text-xs text-slate-500">
              Panduan praktis pengelolaan keuangan MTQ Darul Abidin untuk pengurus harian
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            
            {/* Guide Laptop */}
            <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm pb-2 border-b border-slate-200">
                <Laptop className="w-5 h-5 text-emerald-600" />
                <span>A. Penggunaan via Laptop / Komputer (Web App / Excel / Sheets)</span>
              </div>

              <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                <li>
                  <strong>Gunakan Web App Ini:</strong> Cukup buka browser, pilih tab <em>Input Penerimaan</em> atau <em>Input Pengeluaran</em> untuk menginput transaksi secara instan.
                </li>
                <li>
                  <strong>Pengiriman Kwitansi WA:</strong> Klik tombol 📲 <strong>WA</strong> pada baris transaksi. Browser akan otomatis membuka WhatsApp Web dengan pesan kwitansi yang sudah terformat rapi.
                </li>
                <li>
                  <strong>Penggunaan Google Sheets:</strong> Buka Google Sheets &gt; pilih menu <em>Ekstensi</em> &gt; <em>Apps Script</em> &gt; Paste kode <code>Code.gs</code> yang disediakan di tab nomor 3. Simpan dan beri izin skrip.
                </li>
                <li>
                  <strong>Penggunaan Microsoft Excel:</strong> Tekan <code>Alt + F11</code> di Excel &gt; File &gt; Import File &gt; masukkan <code>Module1.bas</code>. Jalankan makro <em>KirimKwitansiWA</em>.
                </li>
              </ol>
            </div>

            {/* Guide HP */}
            <div className="border border-slate-200 rounded-2xl p-5 bg-slate-50 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm pb-2 border-b border-slate-200">
                <Smartphone className="w-5 h-5 text-emerald-600" />
                <span>B. Penggunaan via Smartphone / HP (Aplikasi Mobile)</span>
              </div>

              <ol className="list-decimal list-inside space-y-2 text-slate-700 leading-relaxed">
                <li>
                  <strong>Responsive Mobile Web:</strong> Buka tautan web app ini langsung melalui browser HP (Chrome / Safari). Tampilan sudah dioptimalkan khusus untuk layar ponsel.
                </li>
                <li>
                  <strong>Aplikasi Google Sheets Mobile:</strong> Jika menggunakan Google Sheets, install aplikasi <em>Google Sheets</em> di Android/iOS.
                </li>
                <li>
                  <strong>Satu Tap Kirim WA:</strong> Di kolom rumus link WhatsApp (kolom I), cukup sentuh link <code>wa.me/...</code>. Aplikasi WhatsApp di HP akan langsung terbuka membawa pesan kwitansi otomatis.
                </li>
                <li>
                  <strong>Laporan dalam Format Word / PDF:</strong> Di tab <em>Laporan Keuangan</em>, Anda dapat menekan tombol <strong>Download Word</strong> atau <strong>Kirim via WA</strong> untuk mengirimkan file laporan langsung dari HP.
                </li>
              </ol>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
