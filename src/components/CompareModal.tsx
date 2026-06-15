import React from "react";
import { Product } from "../types";
import { X, Star, Check, ArrowRight } from "lucide-react";

interface CompareModalProps {
  products: Product[];
  selectedProductIds: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  products,
  selectedProductIds,
  onClose,
  onRemove,
  onSelectProduct,
}) => {
  const formatRupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  const compareList = products.filter((p) => selectedProductIds.includes(p.id));

  return (
    <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="product-compare-modal-overlay">
      <div className="bg-white rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col max-h-[90vh]">
        
        {/* Header bar */}
        <div className="bg-slate-950 text-white px-6 py-5 flex items-center justify-between border-b border-slate-800">
          <div>
            <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-indigo-400">Komparasi Jastip</div>
            <h3 className="text-lg font-display font-medium text-white mt-0.5">Perbandingan Transparan Produk Jastip</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white flex items-center justify-center cursor-pointer transition-all text-xs"
          >
            ✕
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-x-auto flex-1">
          {compareList.length === 0 ? (
            <div className="text-center py-16 text-slate-450 space-y-3">
              <span className="text-3xl">🧩</span>
              <p className="text-xs font-semibold">Tidak ada produk terpilih untuk dibandingkan.</p>
              <button 
                onClick={onClose}
                className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-200"
              >
                Pilih Produk
              </button>
            </div>
          ) : (
            <table className="w-full border-collapse text-left min-w-[650px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-4 pr-4 text-xs font-bold text-slate-400 uppercase tracking-widest w-48">Spesifikasi</th>
                  {compareList.map((p) => (
                    <th key={p.id} className="py-4 px-4 align-top group relative w-64">
                      {/* Close button to remove from comparison */}
                      <button
                        onClick={() => onRemove(p.id)}
                        className="absolute top-1.5 right-1.5 p-1 bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg text-[9px] font-bold cursor-pointer transition-all border border-slate-200"
                        title="Hapus"
                      >
                        ✕ Hapus
                      </button>

                      <div className="space-y-3 pt-4">
                        <div className="aspect-square w-24 h-24 mx-auto p-1.5 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center">
                          <img
                            src={p.image}
                            alt={p.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="text-center">
                          <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 font-bold font-mono text-[8px] tracking-wide rounded uppercase">
                            {p.country}
                          </span>
                          <h4 className="font-semibold text-slate-900 text-xs sm:text-sm line-clamp-2 h-10 mt-1.5 leading-snug">
                            {p.name}
                          </h4>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-xs divide-y divide-slate-100 font-sans text-slate-700">
                
                {/* Category Row */}
                <tr>
                  <td className="py-3.5 pr-4 font-bold text-slate-550">Kategori</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] text-slate-600 font-semibold font-mono">
                        {p.category}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Rating Row */}
                <tr>
                  <td className="py-3.5 pr-4 font-bold text-slate-550">Penilaian Pembeli</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3.5 px-4 font-medium">
                      <span className="flex items-center text-amber-500 font-bold gap-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {p.rating} <span className="text-slate-400 font-normal">({p.soldCount}+ Terjual)</span>
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Original Store Price Row */}
                <tr className="bg-slate-50/40">
                  <td className="py-3.5 pr-4 font-bold text-slate-550">Harga Asli Gerai Resmi</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3.5 px-4 font-mono font-medium text-slate-900">
                      {formatRupiah(p.originalPrice)}
                    </td>
                  ))}
                </tr>

                {/* Service Jastip Fee Row */}
                <tr className="bg-indigo-50/10">
                  <td className="py-3.5 pr-4 font-bold text-indigo-950 font-semibold">Biaya Layanan Jastip</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3.5 px-4 font-mono text-indigo-600 font-bold">
                      +{formatRupiah(p.feeJastip)}
                    </td>
                  ))}
                </tr>

                {/* Total Cost Row */}
                <tr className="bg-indigo-50/30 border-t-2 border-indigo-100/50">
                  <td className="py-4 pr-4 font-bold text-slate-900 text-xs sm:text-sm">Total Nett Cargo</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-4 px-4 font-mono font-extrabold text-slate-950 text-sm sm:text-base">
                      {formatRupiah(p.originalPrice + p.feeJastip)}
                    </td>
                  ))}
                </tr>

                {/* Availability Row */}
                <tr>
                  <td className="py-3.5 pr-4 font-bold text-slate-550">Ketersediaan Stok</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3.5 px-4">
                      {p.stock > 0 ? (
                        <div className="space-y-0.5">
                          <span className="text-emerald-700 font-bold font-mono text-[10px] flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" /> READY STOCK
                          </span>
                          <span className="text-[10px] text-slate-450 block">Tersisa {p.stock} pcs</span>
                        </div>
                      ) : (
                        <span className="text-amber-700 font-bold font-mono text-[10px]">
                          PRE-ORDER (7 HARI PO)
                        </span>
                      )}
                    </td>
                  ))}
                </tr>

                {/* Description snippet Row */}
                <tr>
                  <td className="py-3.5 pr-4 font-bold text-slate-550">Ulasan Deskripsi</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3.5 px-4 text-[11px] text-slate-500 leading-relaxed align-top">
                      <p className="line-clamp-3">{p.description}</p>
                    </td>
                  ))}
                </tr>

                {/* Direct Order Actions */}
                <tr className="border-t border-slate-200">
                  <td className="py-4 pr-4 font-bold text-slate-550">Aksi</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-4 px-4">
                      <button
                        onClick={() => {
                          onSelectProduct(p);
                          onClose();
                        }}
                        className="w-full py-2.5 bg-slate-950 hover:bg-indigo-600 text-white font-bold text-[11px] rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1 hover:shadow-md"
                      >
                        <span>Lihat Detail</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>

        {/* Footer info banner */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-450 font-medium">
          <span>* Rincian harga transparan 100% dipisah berdasarkan struk asli ritel setempat.</span>
          <button
            onClick={onClose}
            className="px-4.5 py-2 bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 font-bold rounded-xl cursor-pointer"
          >
            Tutup Lembar
          </button>
        </div>
      </div>
    </div>
  );
};
