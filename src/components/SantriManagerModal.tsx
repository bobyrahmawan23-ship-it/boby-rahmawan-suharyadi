import React, { useState } from 'react';
import { Santri } from '../types';
import {
  Users,
  Plus,
  Trash2,
  Edit2,
  X,
  Check,
  Search,
  Phone,
  BookOpen,
} from 'lucide-react';

interface SantriManagerModalProps {
  santriList: Santri[];
  onAddSantri: (santri: Omit<Santri, 'id'>) => void;
  onUpdateSantri: (santri: Santri) => void;
  onDeleteSantri: (id: string) => void;
  onClose: () => void;
}

export const SantriManagerModal: React.FC<SantriManagerModalProps> = ({
  santriList,
  onAddSantri,
  onUpdateSantri,
  onDeleteSantri,
  onClose,
}) => {
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Form state
  const [nis, setNis] = useState<string>('');
  const [nama, setNama] = useState<string>('');
  const [kelas, setKelas] = useState<string>('Tahfidz Ula A');
  const [pembina, setPembina] = useState<string>('Ustadz Ahmad');
  const [namaOrtu, setNamaOrtu] = useState<string>('');
  const [noHpOrtu, setNoHpOrtu] = useState<string>('081234567890');
  const [nominalSpp, setNominalSpp] = useState<string>('350000');

  const handleStartAdd = () => {
    setNis(`20260${santriList.length + 10}`);
    setNama('');
    setNamaOrtu('');
    setNoHpOrtu('081234567890');
    setNominalSpp('350000');
    setIsAdding(true);
    setEditingId(null);
  };

  const handleStartEdit = (santri: Santri) => {
    setEditingId(santri.id);
    setNis(santri.nis);
    setNama(santri.nama);
    setKelas(santri.kelas);
    setPembina(santri.pembina);
    setNamaOrtu(santri.namaOrtu);
    setNoHpOrtu(santri.noHpOrtu);
    setNominalSpp(santri.nominalSpp.toString());
    setIsAdding(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !nis.trim()) {
      alert('Mohon isi NIS dan Nama Santri!');
      return;
    }

    const numSpp = parseFloat(nominalSpp) || 350000;

    if (editingId) {
      onUpdateSantri({
        id: editingId,
        nis,
        nama,
        kelas,
        pembina,
        namaOrtu,
        noHpOrtu,
        nominalSpp: numSpp,
        status: 'Aktif',
      });
      setEditingId(null);
    } else {
      onAddSantri({
        nis,
        nama,
        kelas,
        pembina,
        namaOrtu,
        noHpOrtu,
        nominalSpp: numSpp,
        status: 'Aktif',
      });
      setIsAdding(false);
    }
  };

  const filteredSantri = santriList.filter(
    (s) =>
      s.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nis.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.kelas.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl space-y-5 my-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Kelola Database Santri MTQ Darul Abidin
              </h3>
              <p className="text-xs text-slate-500">
                Total {santriList.length} santri terdaftar dalam sistem
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Add / Edit Form Box */}
        {(isAdding || editingId) && (
          <form
            onSubmit={handleSubmit}
            className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl text-xs space-y-3"
          >
            <h4 className="font-extrabold text-emerald-900 text-xs uppercase">
              {editingId ? 'Edit Data Santri' : 'Tambah Santri Baru'}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">NIS Santri</label>
                <input
                  type="text"
                  value={nis}
                  onChange={(e) => setNis(e.target.value)}
                  required
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap Santri</label>
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  required
                  placeholder="Nama Santri"
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Kelas / Halaqah</label>
                <select
                  value={kelas}
                  onChange={(e) => setKelas(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 font-semibold outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Tahfidz Ula A">Tahfidz Ula A</option>
                  <option value="Tahfidz Ula B">Tahfidz Ula B</option>
                  <option value="Tahfidz Wustho">Tahfidz Wustho</option>
                  <option value="Tahfidz Ulya">Tahfidz Ulya</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pembina</label>
                <input
                  type="text"
                  value={pembina}
                  onChange={(e) => setPembina(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 font-medium outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Nama Orang Tua / Wali</label>
                <input
                  type="text"
                  value={namaOrtu}
                  onChange={(e) => setNamaOrtu(e.target.value)}
                  placeholder="Bpk/Ibu Wali"
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 font-medium outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">No. HP / WA Wali</label>
                <input
                  type="text"
                  value={noHpOrtu}
                  onChange={(e) => setNoHpOrtu(e.target.value)}
                  placeholder="081234567890"
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 font-medium outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Tarif SPP Bulanan (Rp)</label>
                <input
                  type="number"
                  value={nominalSpp}
                  onChange={(e) => setNominalSpp(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 font-extrabold outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setIsAdding(false);
                  setEditingId(null);
                }}
                className="px-3 py-1.5 bg-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-300 transition"
              >
                Batal
              </button>

              <button
                type="submit"
                className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-lg transition flex items-center gap-1 shadow-xs"
              >
                <Check className="w-4 h-4" />
                <span>Simpan Santri</span>
              </button>
            </div>
          </form>
        )}

        {/* Toolbar Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari santri atau NIS..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {!isAdding && !editingId && (
            <button
              onClick={handleStartAdd}
              className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-3.5 py-2 rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Santri Baru</span>
            </button>
          )}
        </div>

        {/* Santri Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-80 overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-800 text-white font-semibold uppercase text-[10px] sticky top-0">
              <tr>
                <th className="py-2.5 px-3">NIS</th>
                <th className="py-2.5 px-3">Nama Santri</th>
                <th className="py-2.5 px-3">Kelas & Pembina</th>
                <th className="py-2.5 px-3">Wali & No HP</th>
                <th className="py-2.5 px-3 text-right">Tarif SPP</th>
                <th className="py-2.5 px-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredSantri.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="py-2 px-3 font-mono font-bold text-slate-900">{s.nis}</td>
                  <td className="py-2 px-3 font-bold text-emerald-900">{s.nama}</td>
                  <td className="py-2 px-3 text-slate-700">
                    <div>{s.kelas}</div>
                    <div className="text-[10px] text-slate-400">{s.pembina}</div>
                  </td>
                  <td className="py-2 px-3 text-slate-700">
                    <div>{s.namaOrtu}</div>
                    <div className="text-[10px] text-emerald-700 font-mono">{s.noHpOrtu}</div>
                  </td>
                  <td className="py-2 px-3 text-right font-extrabold text-slate-900">
                    Rp {s.nominalSpp.toLocaleString('id-ID')}
                  </td>
                  <td className="py-2 px-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        onClick={() => handleStartEdit(s)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-1 rounded-md transition"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Hapus santri ${s.nama}?`)) {
                            onDeleteSantri(s.id);
                          }
                        }}
                        className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-1 rounded-md transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};
