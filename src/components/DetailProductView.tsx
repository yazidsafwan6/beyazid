import React, { useState } from "react";
import { Product } from "../types";
import { ArrowLeft, Star, Heart, ShieldCheck, Truck, Clock, Sparkles } from "lucide-react";

interface DetailProductViewProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color: string, size: string) => void;
  wishlist?: string[];
  onToggleWishlist?: (productId: string) => void;
}

export const DetailProductView: React.FC<DetailProductViewProps> = ({
  product,
  onClose,
  onAddToCart,
  wishlist = [],
  onToggleWishlist,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0] || "Default");
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "Standard");
  const isLiked = wishlist.includes(product.id);
  const [successMsg, setSuccessMsg] = useState<string>("");

  const formatRupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedColor, selectedSize);
    setSuccessMsg(`Berhasil menambahkan ${quantity} item ke keranjang`);
    setTimeout(() => {
      setSuccessMsg("");
    }, 3000);
  };

  const totalItemCost = (product.originalPrice + product.feeJastip) * quantity;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="product-detail-container">
      {/* Back & Breadcrumbs */}
      <button
        onClick={onClose}
        className="inline-flex items-center gap-2 text-slate-650 hover:text-slate-900 font-medium mb-6 transition-colors group cursor-pointer"
        id="btn-back-to-catalog"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>Kembali ke Katalog Jastip</span>
      </button>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white rounded-3xl border border-slate-100 shadow-xs overflow-hidden p-6 sm:p-8" id="product-detail-card">
        
        {/* Left Column: Image & Badges */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center p-4">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-xl hover:scale-105 transition-transform duration-350"
              id="product-detail-image"
            />
            
            {/* Status & Country Badge */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="px-3 bg-slate-900 text-white font-mono text-xs font-semibold uppercase tracking-wider py-1.5 rounded-full shadow-md">
                {product.country.toUpperCase()}
              </span>
              <span className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-md tracking-wide ${
                product.stock > 0 
                  ? "bg-emerald-500 text-white" 
                  : "bg-amber-550 text-white bg-amber-600"
              }`}>
                {product.stock > 0 ? "READY STOCK" : "PRE-ORDER"}
              </span>
            </div>

            {/* Favorite Trigger */}
            <button
              onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
              className="absolute top-4 right-4 p-3 bg-white hover:bg-slate-50 rounded-full shadow-lg border border-slate-55 text-rose-500 hover:scale-110 active:scale-95 transition-all cursor-pointer"
              id="btn-favorite"
            >
              <Heart className={`w-5 h-5 ${isLiked ? "fill-rose-500 text-rose-500" : ""}`} />
            </button>
          </div>

          {/* Secure & Safe banner */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <ShieldCheck className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
              <div className="text-[11px] font-medium text-slate-800">100% Original</div>
              <div className="text-[9px] text-slate-400">Garansi Toko Asal</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <Truck className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
              <div className="text-[11px] font-medium text-slate-800">Air Cargo</div>
              <div className="text-[9px] text-slate-400">Cepat & Aman</div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <Clock className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
              <div className="text-[11px] font-medium text-slate-800">ETA Terjaga</div>
              <div className="text-[9px] text-slate-400">{product.stock > 0 ? "3-5 Hari" : "10-14 Hari"}</div>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed pricing, parameters selection */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Category / Title */}
            <div>
              <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">{product.category}</span>
              <h1 className="text-2xl sm:text-3xl font-display font-medium text-slate-950 mt-1 leading-snug" id="product-detail-name">
                {product.name}
              </h1>
            </div>

            {/* Ratings & Sold */}
            <div className="flex items-center gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg font-medium">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>{product.rating}</span>
              </div>
              <span className="text-slate-300">|</span>
              <span>Terjual <strong className="text-slate-900 font-medium">{product.soldCount}+</strong> item</span>
            </div>

            <hr className="border-slate-100" />

            {/* Price Calculations */}
            <div className="bg-gradient-to-br from-indigo-50/50 to-slate-50/70 rounded-2xl p-5 border border-indigo-100/30 space-y-3">
              <div className="text-xs font-mono tracking-wider text-slate-400 uppercase">Perumusan Harga JastipGO</div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Harga Asli di Store Terkait</span>
                <span className="text-sm font-semibold text-slate-800 font-mono">{formatRupiah(product.originalPrice)}</span>
              </div>
              
              <div className="flex justify-between items-center group">
                <span className="text-sm text-slate-600 flex items-center gap-1.5">
                  Fee Layanan Jastip
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                </span>
                <span className="text-sm font-semibold text-indigo-600 font-mono">+{formatRupiah(product.feeJastip)}</span>
              </div>

              <div className="h-px bg-slate-200/60 my-2"></div>

              <div className="flex justify-between items-end">
                <span className="text-base font-semibold text-slate-900">Total Harga Satuan</span>
                <span className="text-2xl font-display font-bold text-slate-950 font-mono">
                  {formatRupiah(product.originalPrice + product.feeJastip)}
                </span>
              </div>
            </div>

            {/* Color selection */}
            {product.colors && product.colors.length > 0 && product.colors[0] !== "Default" && (
              <div className="space-y-2">
                <span className="text-sm font-semibold text-slate-800">Pilih Warna / Varian</span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const isHex = color.startsWith("#");
                    const isSelected = selectedColor === color;
                    return (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 text-xs font-medium rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slate-350 hover:bg-slate-50"
                        }`}
                        style={isHex ? { borderLeft: `4px solid ${color}` } : undefined}
                      >
                        {isHex ? (color === "#E3D4C4" ? "Beige" : color === "#2B2B2B" ? "Charcoal" : color === "#1A365D" ? "Navy" : color) : color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size selection */}
            {product.sizes && product.sizes.length > 0 && product.sizes[0] !== "Standard" && (
              <div className="space-y-2">
                <span className="text-sm font-semibold text-slate-800">Pilih Ukuran / Dimensi</span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`h-10 px-4 text-xs font-medium rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                          isSelected
                            ? "bg-indigo-600 text-white border-indigo-650 shadow-sm ring-2 ring-indigo-500/25"
                            : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Product description */}
            <div className="space-y-2">
              <span className="text-sm font-semibold text-slate-800">Deskripsi Barang</span>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-6 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between gap-4">
              {/* Quantity Changer */}
              <div className="flex items-center border border-slate-200 rounded-xl px-2.5 py-1.5 bg-slate-50 shadow-2xs">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-900 active:scale-90 font-bold transition-all text-lg cursor-pointer"
                >
                  −
                </button>
                <span className="w-10 text-center font-mono font-bold text-slate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-900 active:scale-90 font-bold transition-all text-lg cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Total display */}
              <div className="text-right">
                <div className="text-xs text-slate-400">Harga Terhitung ({quantity} item)</div>
                <div className="text-xl sm:text-2xl font-display font-bold text-indigo-700 font-mono">
                  {formatRupiah(totalItemCost)}
                </div>
              </div>
            </div>

            {/* Success message popup inside component */}
            {successMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-medium text-center animate-pulse">
                {successMsg}
              </div>
            )}

            {/* Master CTA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 1000000} // placeholder
                className="w-full bg-slate-950 text-white hover:bg-slate-850 font-medium py-3.5 rounded-xl cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2 shadow-md outline-hidden text-sm"
                id="btn-add-to-cart-action"
              >
                <span>Keranjang Belanja</span>
              </button>

              <button
                onClick={() => {
                  onAddToCart(product, quantity, selectedColor, selectedSize);
                  onClose();
                  // Trigger redirecting to cart tab by signaling parent
                  const cartBtn = document.getElementById("tab-trigger-cart");
                  if (cartBtn) cartBtn.click();
                }}
                className="w-full bg-indigo-600 text-white hover:bg-indigo-700 font-medium py-3.5 rounded-xl cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2 shadow-md outline-hidden text-sm"
                id="btn-buy-now-direct"
              >
                <span>Beli Langsung</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
