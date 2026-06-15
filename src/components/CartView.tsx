import React, { useState } from "react";
import { CartItem } from "../types";
import { Trash2, Tag, ShieldCheck, HelpCircle, ArrowRight, ShoppingBag } from "lucide-react";

interface CartViewProps {
  cartItems: CartItem[];
  onUpdateQty: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: (appliedPromoDiscount: number, promoVoucherCode: string) => void;
  onBackToCatalog: () => void;
}

export const CartView: React.FC<CartViewProps> = ({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  onBackToCatalog,
}) => {
  const [promoCode, setPromoCode] = useState<string>("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [promoMessage, setPromoMessage] = useState<string>("");
  const [promoError, setPromoError] = useState<string>("");

  const formatRupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "JASTIPHEBAT") {
      setAppliedDiscount(100000); // 100k off!
      setPromoMessage("Kode promo 'JASTIPHEBAT' berhasil digunakan! Potongan Rp 100.000");
      setPromoError("");
    } else if (promoCode.trim() === "") {
      setPromoError("Mohon masukkan kode kupon");
      setPromoMessage("");
    } else {
      setPromoError("Kode kupon tidak valid");
      setPromoMessage("");
      setAppliedDiscount(0);
    }
  };

  // Calculations
  const subtotalProducts = cartItems.reduce((acc, item) => {
    return acc + item.product.originalPrice * item.quantity;
  }, 0);

  const totalJastipFee = cartItems.reduce((acc, item) => {
    return acc + item.product.feeJastip * item.quantity;
  }, 0);

  // International Air cargo is set to Rp 150.000 per unique item type or flat Rp 150.000
  const shippingFeeTotal = cartItems.length > 0 ? 150000 : 0;

  const totalSummary = Math.max(0, subtotalProducts + totalJastipFee + shippingFeeTotal - appliedDiscount);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6" id="empty-cart-view">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-display font-medium text-slate-900">Keranjang Belanja Kosong</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Anda belum menambahkan produk jastip dari katalog internasional kami ke dalam keranjang.
          </p>
        </div>
        <button
          onClick={onBackToCatalog}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-xs transition-all cursor-pointer inline-flex items-center gap-2 text-sm"
        >
          <span>Belanja Sekarang</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="cart-container-layout">
      <h1 className="text-2xl font-display font-bold text-slate-900 mb-8 flex items-center gap-3">
        <span>Keranjang Belanja</span>
        <span className="text-sm font-sans font-normal px-2.5 py-1 bg-slate-100 rounded-lg text-slate-600 font-mono">
          {cartItems.length} tipe item
        </span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Item list */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 text-xs font-semibold tracking-wider uppercase text-slate-400">
              <span>Detail Barang Jastip</span>
              <span>Subtotal Satuan + Fee</span>
            </div>

            {cartItems.map((item, index) => {
              const itemTotalUnit = item.product.originalPrice + item.product.feeJastip;
              return (
                <div
                  key={`${item.product.id}-${index}-${item.color}-${item.size}`}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl hover:bg-slate-50/70 border border-transparent hover:border-slate-100 transition-all duration-300"
                  id={`cart-item-${index}`}
                >
                  {/* Photo & Specs */}
                  <div className="flex items-start gap-4 flex-1">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-contain bg-slate-50 border border-slate-100 p-1 flex-shrink-0"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-700 font-mono text-[10px] font-medium rounded-sm">
                          {item.product.country}
                        </span>
                        {item.product.stock === 0 && (
                          <span className="px-2 py-0.5 bg-amber-50 border border-amber-100 text-amber-700 font-mono text-[10px] font-semibold rounded-sm">
                            PO
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-slate-900 text-sm sm:text-base leading-tight">
                        {item.product.name}
                      </h3>
                      
                      {/* Selected Attributes labels */}
                      <div className="flex flex-wrap gap-x-3 text-xs text-slate-500">
                        {item.color && (
                          <span>Warna: <strong className="text-slate-800 font-mono font-medium">{item.color}</strong></span>
                        )}
                        {item.size && (
                          <span>Ukuran: <strong className="text-slate-800 font-mono font-medium">{item.size}</strong></span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Quantity and Prices */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 sm:gap-2">
                    {/* Price labels */}
                    <div className="sm:text-right font-mono">
                      <div className="text-base font-semibold text-slate-900">
                        {formatRupiah(itemTotalUnit * item.quantity)}
                      </div>
                      <div className="text-xs text-slate-400">
                        ({formatRupiah(item.product.originalPrice)} + {formatRupiah(item.product.feeJastip)} fee)
                      </div>
                    </div>

                    {/* Quantity controls + delete */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-slate-250 bg-white rounded-lg p-0.5 px-1.5 ring-offset bg-slate-50">
                        <button
                          onClick={() => onUpdateQty(index, Math.max(1, item.quantity - 1))}
                          className="w-6 h-6 flex items-center justify-center font-bold text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-xs font-mono font-bold text-slate-950">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(index, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center font-bold text-slate-500 hover:text-slate-900 transition-all cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      {/* Trash action */}
                      <button
                        onClick={() => onRemoveItem(index)}
                        className="p-2 text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 rounded-lg cursor-pointer transition-all"
                        title="Hapus dari keranjang"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Section: Totals, custom Promo Vouchers */}
        <div className="lg:col-span-4 space-y-4">
          {/* Promo code card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <Tag className="w-4 h-4 text-indigo-600" />
              <span>Gunakan Kode Promo</span>
            </h2>
            
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Contoh: JASTIPHEBAT"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 font-mono text-slate-800 uppercase"
              />
              <button
                onClick={handleApplyPromo}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs rounded-xl cursor-pointer transition-colors"
              >
                Pakai
              </button>
            </div>

            {/* Hint Badge promo code */}
            <div className="bg-indigo-50/50 rounded-lg p-2.5 text-[11px] text-indigo-700 leading-relaxed border border-indigo-150/20">
              Gunakan kode promo <strong className="font-mono bg-white px-1.5 py-0.5 rounded border border-indigo-200">JASTIPHEBAT</strong> untuk klaim potongan langsung sebesar <strong>Rp 100.000</strong>!
            </div>

            {promoMessage && (
              <div className="p-2.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-medium">
                {promoMessage}
              </div>
            )}
            {promoError && (
              <div className="p-2.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-medium">
                {promoError}
              </div>
            )}
          </div>

          {/* Pricing summary details card */}
          <div className="bg-white rounded-2xl border border-slate-150 p-6 space-y-4 sticky top-6 shadow-2xs">
            <h2 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">Ringkasan Pembayaran</h2>
            
            <div className="space-y-3 font-sans text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal Harga Barang</span>
                <span className="font-semibold text-slate-800 font-mono">{formatRupiah(subtotalProducts)}</span>
              </div>
              
              <div className="flex justify-between text-slate-600">
                <span>Layanan Jastip (Admin fee)</span>
                <span className="font-semibold text-indigo-650 font-mono text-indigo-600">+{formatRupiah(totalJastipFee)}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Cargo Udara Internasional (Flat)</span>
                <span className="font-semibold text-slate-800 font-mono">{formatRupiah(shippingFeeTotal)}</span>
              </div>

              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-650 font-semibold">
                  <span>Diskon Promo JASTIPHEBAT</span>
                  <span className="font-mono text-emerald-650 border border-emerald-250 bg-emerald-50 px-1.5 py-0.5 rounded text-emerald-600 text-xs">
                    -{formatRupiah(appliedDiscount)}
                  </span>
                </div>
              )}

              <hr className="border-slate-100" />

              <div className="flex justify-between items-end">
                <span className="text-base font-bold text-slate-900">Total Tagihan</span>
                <span className="text-xl font-display font-bold text-slate-950 font-mono">
                  {formatRupiah(totalSummary)}
                </span>
              </div>
            </div>

            {/* Trust check */}
            <div className="flex items-start gap-2 bg-slate-50/80 rounded-xl p-3 text-[11px] text-slate-500 leading-normal border border-slate-100/50">
              <ShieldCheck className="w-4 h-4 text-emerald-650 flex-shrink-0 mt-0.5 text-emerald-500" />
              <span>
                Dengan melanjutkan, Anda setuju dengan Syarat & Ketentuan JastipGO. Pesanan akan dimonitor oleh Admin secara real-time.
              </span>
            </div>

            <button
              onClick={() => onProceedToCheckout(appliedDiscount, promoCode)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3.5 rounded-xl cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2 shadow-md outline-hidden text-sm"
              id="btn-confirm-to-checkout"
            >
              <span>Lanjut ke Form Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
