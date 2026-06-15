import React, { useState } from "react";
import { Order, OrderStatus } from "../types";
import { Search, MapPin, Truck, Calendar, ShieldCheck, User, Info, Check, Copy, HelpCircle, Star, MessageSquare } from "lucide-react";

interface TrackingViewProps {
  orders: Order[];
  defaultSearchId?: string;
  onAddFeedback?: (orderId: string, rating: number, comment: string) => void;
}

export const TrackingView: React.FC<TrackingViewProps> = ({ orders, defaultSearchId = "", onAddFeedback }) => {
  const [searchId, setSearchId] = useState<string>(defaultSearchId || "");
  const [activeOrder, setActiveOrder] = useState<Order | null>(
    orders.find((o) => o.id === defaultSearchId) || orders[0] || null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Feedback states
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const formatRupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchId.trim()) {
      setErrorMsg("Mohon masukkan ID Pesanan Jastip.");
      return;
    }

    const trimmed = searchId.trim().toUpperCase();
    const found = orders.find((o) => o.id === trimmed || o.phone.includes(trimmed));
    if (found) {
      setActiveOrder(found);
      setErrorMsg("");
    } else {
      setErrorMsg(`ID Pesanan atau nomor telepon "${trimmed}" tidak dapat ditemukan.`);
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(key);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Maps order status to progress indicator numbers
  const getStatusStep = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING_PAYMENT:
        return 1;
      case OrderStatus.PROCESSING:
        return 2;
      case OrderStatus.PURCHASED:
        return 3;
      case OrderStatus.SHIPPING:
        return 4;
      case OrderStatus.DELIVERED:
        return 5;
      case OrderStatus.CANCELLED:
        return 0;
      default:
        return 1;
    }
  };

  const currentStep = activeOrder ? getStatusStep(activeOrder.status) : 0;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="tracking-container">
      {/* Search Header panel */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 space-y-4 mb-8">
        <h1 className="text-xl sm:text-2xl font-display font-medium text-slate-900">
          Lacak & Cek Status Pesanan Jastip
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Masukkan ID Pesanan unik Anda (misalnya: <strong className="font-mono text-slate-800">JG-88291</strong>) yang didapat setelah mengirim struk pembayaran untuk melihat riwayat aktivitas kurir & pembelanja secara live.
        </p>

        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Masukkan ID Pesanan (Contoh: JG-88291) atau No WhatsApp"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 border border-slate-250 text-xs sm:text-sm rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 text-slate-800 font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3.5 bg-slate-950 hover:bg-slate-850 text-white font-semibold text-xs sm:text-sm rounded-2xl cursor-pointer transition-colors whitespace-nowrap active:scale-98 shadow-xs"
          >
            Lacak Pesanan
          </button>
        </form>

        {errorMsg && (
          <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-semibold leading-relaxed">
            {errorMsg}
          </div>
        )}

        {/* Demo Fast clicks */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <span className="text-[11px] text-slate-450 font-medium">Klik cepat ID Demo:</span>
          {orders.map((o) => (
            <button
              key={o.id}
              onClick={() => {
                setSearchId(o.id);
                setActiveOrder(o);
                setErrorMsg("");
              }}
              className={`px-3 py-1 font-mono text-xs rounded-full border cursor-pointer transition-all ${
                activeOrder?.id === o.id
                  ? "bg-indigo-50 border-indigo-250 font-bold text-indigo-700"
                  : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              }`}
            >
              #{o.id}
            </button>
          ))}
        </div>
      </div>

      {activeOrder ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in" id="tracking-results-card">
          {/* Main order timeline */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 space-y-8">
              {/* Card Title & Header status */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <div className="text-xs text-slate-400 font-medium font-mono uppercase tracking-widest">KARTU TRACKING RESMI</div>
                  <h2 className="text-xl font-bold text-slate-900 mt-1 flex items-center gap-2 font-mono">
                    <span>ID: #{activeOrder.id}</span>
                    <button
                      onClick={() => handleCopy(activeOrder.id, "orderId")}
                      className="p-1 hover:bg-slate-100 text-slate-400 hover:text-slate-700 rounded-md transition-all cursor-pointer"
                      title="Salin ID Pesanan"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </h2>
                </div>

                <div className="text-right">
                  <span className={`px-4 py-2 rounded-full text-xs font-bold font-mono tracking-wide ${
                    activeOrder.status === OrderStatus.PENDING_PAYMENT 
                      ? "bg-amber-100 text-amber-800" 
                      : activeOrder.status === OrderStatus.PROCESSING 
                      ? "bg-indigo-100 text-indigo-800" 
                      : activeOrder.status === OrderStatus.PURCHASED 
                      ? "bg-teal-100 text-teal-800" 
                      : activeOrder.status === OrderStatus.SHIPPING 
                      ? "bg-blue-100 text-blue-800" 
                      : activeOrder.status === OrderStatus.DELIVERED 
                      ? "bg-emerald-100 text-emerald-850" 
                      : "bg-slate-100 text-slate-650"
                  }`}>
                    {activeOrder.status === OrderStatus.PENDING_PAYMENT && "MENUNGGU PEMBAYARAN"}
                    {activeOrder.status === OrderStatus.PROCESSING && "SEDANG DIPROSES"}
                    {activeOrder.status === OrderStatus.PURCHASED && "BARANG TELAH DIBELI"}
                    {activeOrder.status === OrderStatus.SHIPPING && "DALAM PENGIRIMAN"}
                    {activeOrder.status === OrderStatus.DELIVERED && "SELESAI / DITERIMA"}
                    {activeOrder.status === OrderStatus.CANCELLED && "DIBATALKAN"}
                  </span>
                  <div className="text-xs text-slate-450 mt-2 font-mono mt-2">{activeOrder.date}</div>
                </div>
              </div>

              {/* Status Visual progress line */}
              {activeOrder.status !== OrderStatus.CANCELLED && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-450 font-semibold uppercase tracking-wider">
                    <span>PENGIRIMAN JASTIP</span>
                    <span>{currentStep * 20}%</span>
                  </div>
                  
                  {/* Step progress bars */}
                  <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                    {[1, 2, 3, 4, 5].map((step) => {
                      const isCompleted = step <= currentStep;
                      const stepLabels = [
                        "Dibuat",
                        "Diproses",
                        "Dibeli",
                        "Dikirim",
                        "Diterima"
                      ];
                      return (
                        <div key={step} className="space-y-2">
                          <div
                            className={`h-2.5 rounded-full transition-all ${
                              isCompleted ? "bg-indigo-600" : "bg-slate-100"
                            }`}
                          />
                          <div className="text-[10px] sm:text-xs text-center font-medium truncate text-slate-800">
                            {stepLabels[step - 1]}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Courier tracking summary details */}
              {(activeOrder.trackingId || activeOrder.courier) && (
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-700 rounded-full flex items-center justify-center">
                      <Truck className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-450 font-medium">Logistik / Kurir Pengirim local</div>
                      <div className="text-sm font-semibold text-slate-900 mt-0.5">{activeOrder.courier || "Menunggu pengiriman lokal"}</div>
                    </div>
                  </div>

                  {activeOrder.trackingId && (
                    <div className="sm:text-right w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200">
                      <div className="text-xs text-slate-400">Nomor Resi Pelacakan</div>
                      <div className="text-sm font-mono font-bold text-slate-950 mt-0.5 flex sm:justify-end items-center gap-2">
                        <span>{activeOrder.trackingId}</span>
                        <button
                          onClick={() => handleCopy(activeOrder.trackingId || "", "trackingID")}
                          className="p-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-md text-[10px] cursor-pointer"
                          title="Salin Resi"
                        >
                          {copiedId === "trackingID" ? "Tersalin" : "Salin"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* FEEDBACK & PENILAIAN JASTIP */}
              {activeOrder.status === OrderStatus.DELIVERED && (
                <div className="p-5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-3xl space-y-4 shadow-sm" id="jastip-delivered-feedback-panel">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 bg-emerald-100 text-emerald-800 rounded-2xl flex items-center justify-center shrink-0">
                      <Star className="w-5.5 h-5.5 fill-emerald-600 text-emerald-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900">
                        🎉 Hore! Pesanan Jastip Anda Selesai Diterima!
                      </h4>
                      <p className="text-xs text-slate-605 mt-1 leading-relaxed text-slate-600">
                        Bagaimana kualitas pelayanan jastip dan komunikasi operator kami? Bagikan pengalaman Anda dalam 1 menit untuk perbaikan layanan.
                      </p>
                    </div>
                  </div>

                  {activeOrder.feedback ? (
                    <div className="bg-white border border-emerald-200/60 rounded-2xl p-4 mt-2 space-y-2">
                      <div className="flex items-center gap-1.5 justify-between">
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-semibold text-slate-500">Nilai Anda:</span>
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < (activeOrder.feedback?.rating || 0)
                                    ? "fill-amber-500 text-amber-500"
                                    : "text-slate-250"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono font-medium">
                          {activeOrder.feedback.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-800 font-medium italic mt-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        "{activeOrder.feedback.comment || "Tidak ada ulasan tertulis."}"
                      </p>
                      <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 pt-1">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Terima kasih atas ulasan pengalaman jastip Anda!</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                      <button
                        onClick={() => {
                          setRating(5);
                          setComment("");
                          setIsFeedbackModalOpen(true);
                        }}
                        className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 shadow-xs"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Berikan Ulasan & Penilaian</span>
                      </button>
                      <span className="text-[10.5px] text-slate-450 italic">
                        Ulasan Anda membantu meningkatkan layanan agen & cargo kami.
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Interactive Timeline history list */}
              <div className="space-y-5">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest text-slate-400">Catatan Aktivitas Belanja</h3>
                
                <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100 pl-8">
                  {activeOrder.logHistory.map((log, index) => {
                    const isLatest = index === activeOrder.logHistory.length - 1;
                    return (
                      <div key={index} className="relative group">
                        {/* Circle Indicator */}
                        <div
                          className={`absolute -left-8 top-1 w-6 h-6 rounded-full border-4 flex items-center justify-center transition-all ${
                            isLatest
                              ? "bg-indigo-600 border-indigo-150 ring-4 ring-indigo-500/10"
                              : "bg-white border-slate-200"
                          }`}
                        >
                          {isLatest ? (
                            <div className="w-1.5 h-1.5 bg-white rounded-full" />
                          ) : (
                            <Check className="w-2.5 h-2.5 text-slate-400" />
                          )}
                        </div>

                        {/* Title & metadata */}
                        <div className="space-y-1">
                          <h4 className={`text-sm font-semibold leading-none ${isLatest ? "text-indigo-600 font-bold" : "text-slate-800"}`}>
                            {log.title}
                          </h4>
                          <p className="text-xs text-slate-400 font-mono">{log.time}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Order contents, Admin Notes, and specs */}
          <div className="lg:col-span-4 space-y-6">
            {/* Admin Notes element */}
            <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 space-y-4 border border-slate-950 shadow-md">
              <h3 className="text-xs font-bold text-indigo-400 tracking-wider uppercase font-mono flex items-center gap-1.5">
                <Info className="w-4 h-4 text-indigo-400" />
                <span>Kotak Memo Admin Jastip</span>
              </h3>
              <p className="text-xs leading-relaxed text-slate-300 italic font-medium">
                "{activeOrder.adminNotes || "Tidak ada catatan internal dari admin."}"
              </p>
              <div className="h-px bg-slate-800 my-2"></div>
              <div className="flex items-center gap-2 text-[10px] text-slate-450">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Terverifikasi oleh Tim JastipGO Global Hub</span>
              </div>
            </div>

            {/* Address summary panel */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <span>Informasi Pengiriman</span>
              </h3>

              <div className="space-y-3 font-sans text-xs">
                <div>
                  <div className="text-slate-400 font-medium">Nama Penerima Paket</div>
                  <div className="text-slate-950 font-semibold mt-0.5">{activeOrder.customerName}</div>
                </div>
                <div>
                  <div className="text-slate-400 font-medium">Nomor Hubungi (WA)</div>
                  <div className="text-slate-950 font-semibold mt-0.5 font-mono">{activeOrder.phone}</div>
                </div>
                <div>
                  <div className="text-slate-400 font-medium">Alamat Surat Elektronik</div>
                  <div className="text-slate-950 font-semibold mt-0.5 select-all">{activeOrder.email}</div>
                </div>
                <div>
                  <div className="text-slate-400 font-medium font-mono uppercase tracking-widest text-[9px]">ALAMAT LENGKAP</div>
                  <div className="text-slate-650 leading-relaxed mt-0.5">{activeOrder.address}, {activeOrder.city} - {activeOrder.postalCode}</div>
                </div>
              </div>
            </div>

            {/* List items ordered inside tracking card */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">
                Item Pembelian Jastip
              </h3>

              <div className="space-y-3">
                {activeOrder.items && activeOrder.items.length > 0 ? (
                  activeOrder.items.map((item, index) => (
                    <div key={`${item.product.id}-${index}`} className="flex gap-3 text-xs border-b border-slate-50 pb-2.5 last:border-0 last:pb-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-contain rounded-md bg-slate-50 border border-slate-100 p-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{item.product.name}</p>
                        <p className="text-slate-450 mt-0.5">
                          {item.quantity}x • {item.color} - {item.size}
                        </p>
                      </div>
                      <div className="text-right font-mono font-medium text-slate-700">
                        {formatRupiah((item.product.originalPrice + item.product.feeJastip) * item.quantity)}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-slate-450 leading-relaxed text-center py-4 italic">
                    Daftar produk tidak dilampirkan atau dimigrasi ke backend.
                  </div>
                )}

                <div className="h-px bg-slate-100"></div>

                <div className="flex justify-between items-end text-xs pt-1">
                  <span className="font-semibold text-slate-900">Total Transaksi</span>
                  <span className="font-mono font-bold text-indigo-700 text-sm">
                    {formatRupiah(activeOrder.total)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-50 rounded-3xl border border-slate-100 p-12 text-center" id="no-tracking-found">
          <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h2 className="text-lg font-bold text-slate-900">Tidak Ada Pesanan Terpilih</h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            Gunakan kotak pencarian atau ketuk salah satu ID Demo di atas untuk melihat simulasi alur tracking.
          </p>
        </div>
      )}

      {/* DIALOG MODAL FEEDBACK / RATING */}
      {isFeedbackModalOpen && activeOrder && (
        <div className="fixed inset-0 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="feedback-rating-dialog-modal">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100/50">
            {/* Modal Header */}
            <div className="bg-emerald-600 text-white px-6 py-5 relative">
              <h3 className="font-display font-bold text-base sm:text-lg">
                Ulasan JastipGO Anda
              </h3>
              <p className="text-[11px] text-emerald-100 font-mono font-medium mt-0.5">
                ID Pesanan: #{activeOrder.id}
              </p>
              <button 
                onClick={() => setIsFeedbackModalOpen(false)}
                className="absolute top-5 right-5 text-white/80 hover:text-white hover:bg-white/10 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-all text-xs font-semibold"
              >
                ✕
              </button>
            </div>

            {/* Modal Form Content */}
            <div className="p-6 space-y-5">
              {/* Stars selection row */}
              <div className="space-y-2 text-center">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                  Nilai Pengalaman Jastip
                </label>
                <div className="flex justify-center gap-1.5 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="p-1 hover:scale-110 active:scale-95 transition-all text-amber-400 cursor-pointer"
                    >
                      <Star 
                        className={`w-9 h-9 ${
                          star <= rating ? "fill-amber-400 text-amber-400" : "text-slate-200 fill-transparent"
                        }`} 
                      />
                    </button>
                  ))}
                </div>
                <p className="text-[11px] font-semibold text-emerald-600 mt-1 uppercase tracking-wider">
                  {rating === 5 && "⭐ Sempurna & Spektakuler!"}
                  {rating === 4 && "⭐ Sangat Memuaskan & Bagus"}
                  {rating === 3 && "⭐ Cukup Sesuai & Oke"}
                  {rating === 2 && "⭐ Kurang Memuaskan"}
                  {rating === 1 && "⭐ Sangat Mengecewakan"}
                </p>
              </div>

              {/* Text Area for Review */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
                  Ulasan Tertulis Anda (Opsional)
                </label>
                <textarea
                  rows={4}
                  placeholder="Contoh: Barang luar negeri 100% original, dikemas super aman pakai bubble wrap tebal, kurirnya ramah dan jasanya cepat! Highly recommended!"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full text-xs sm:text-sm border border-slate-250 rounded-2xl p-3 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 text-slate-800"
                />
              </div>

              {/* Action buttons */}
              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFeedbackModalOpen(false)}
                  className="flex-1 py-3 text-slate-500 hover:bg-slate-50 border border-slate-200 text-xs font-bold rounded-xl cursor-pointer transition-all"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onAddFeedback) {
                      onAddFeedback(activeOrder.id, rating, comment);
                    }
                    setIsFeedbackModalOpen(false);
                  }}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-all shadow-md shadow-emerald-600/10"
                >
                  Kirim Ulasan Resmi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
