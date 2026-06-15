import React, { useState } from "react";
import { CartItem } from "../types";
import { Copy, Upload, ArrowLeft, ShieldCheck, CheckCircle2, Ticket } from "lucide-react";

interface CheckoutViewProps {
  cartItems: CartItem[];
  discount: number;
  promoCode: string;
  onBackToCart: () => void;
  onSubmitOrder: (formData: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    paymentMethod: string;
    paymentProofUrl: string;
  }) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  discount,
  promoCode,
  onBackToCart,
  onSubmitOrder,
}) => {
  // Recipient form states
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [postalCode, setPostalCode] = useState<string>("");
  
  // Payment States
  const [paymentMethod, setPaymentMethod] = useState<string>("Bank Transfer (BCA)");
  const [paymentProofUrl, setPaymentProofUrl] = useState<string>("");
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>("");
  const [uploadSuccess, setUploadSuccess] = useState<boolean>(false);

  const formatRupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  // Calculations
  const subtotalProducts = cartItems.reduce((acc, item) => {
    return acc + item.product.originalPrice * item.quantity;
  }, 0);

  const totalJastipFee = cartItems.reduce((acc, item) => {
    return acc + item.product.feeJastip * item.quantity;
  }, 0);

  const shippingFeeTotal = cartItems.length > 0 ? 150000 : 0;
  const totalSummary = Math.max(0, subtotalProducts + totalJastipFee + shippingFeeTotal - discount);

  // Bank Info mapping
  const bankDetails: { [key: string]: { number: string; owner: string } } = {
    "Bank Transfer (BCA)": {
      number: "8829-0012-9901",
      owner: "PT JASTIPGO GLOBAL INDONESIA"
    },
    "Bank Transfer (Mandiri)": {
      number: "167-00-12821-221",
      owner: "PT JASTIPGO GLOBAL INDONESIA"
    },
    "Bank Transfer (BRI)": {
      number: "0232-01-000889-30-2",
      owner: "PT JASTIPGO GLOBAL INDONESIA"
    }
  };

  const currentBank = bankDetails[paymentMethod] || bankDetails["Bank Transfer (BCA)"];

  const handleCopyNoRek = () => {
    navigator.clipboard.writeText(currentBank.number);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Simulation upload proof
  const handleSimulateUpload = () => {
    // We can hotlink our high fidelity mockup receipt image provided by the environment!
    const mockReceipt = "https://lh3.googleusercontent.com/aida-public/AB6AXuBmfTsrs8bGB2ZK7lQSspGktuVCPKr-gcsWgS9Y9q6zxMAR4-ZC0TJdVe7F_WU5ZSi669HB6gD7I4Bc70VN6Ey9TsaVghORr3IAZEkvHVUd4puK44cKY0M14lX6ez8g64PhkXUmrPLrpOM5xittjz9F1FIMjCJgWcstoatC7vmkXle5P8ztX66xaa8_X6nB80Wl8HgVfe_Aaf0nLeJjPlxWRQRydeIGNzAw8qH6tJRUM41WdJDAfLLB0IJZAIdXPiv73dXipkWjLrk";
    setPaymentProofUrl(mockReceipt);
    setUploadSuccess(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      // Just simulate upload
      handleSimulateUpload();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address || !city) {
      setValidationError("Mohon lengkapi Data Penerima sebelum memproses pesanan.");
      return;
    }
    if (!paymentProofUrl) {
      setValidationError("Mohon unggah / simulate bukti transfer pembayaran terlebih dahulu.");
      return;
    }

    setValidationError("");
    onSubmitOrder({
      name,
      email: email || `${name.toLowerCase().replace(/\s/g, "")}@example.com`,
      phone,
      address,
      city,
      postalCode: postalCode || "12140",
      paymentMethod,
      paymentProofUrl,
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="checkout-container">
      {/* Return back button */}
      <button
        onClick={onBackToCart}
        className="inline-flex items-center gap-2 text-slate-650 hover:text-slate-900 font-medium mb-6 transition-colors group cursor-pointer"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>Ubah Keranjang Belanja</span>
      </button>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Delivery Details and Payment instructions */}
        <div className="lg:col-span-8 space-y-6">
          {/* Recipient Form Card */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 space-y-6">
            <h2 className="text-lg font-display font-bold text-slate-900 border-b border-slate-100 pb-3">
              1. Lengkapi Data Penerima Paket
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 col-span-1">
                <label className="text-xs font-semibold text-slate-700">Nama Lengkap Sesuai KTP *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Setiawan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1.5 col-span-1">
                <label className="text-xs font-semibold text-slate-700">Nomor WhatsApp Aktif *</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: +62 812-3456-7890"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 text-slate-800 font-mono"
                />
              </div>

              <div className="space-y-1.5 col-span-1">
                <label className="text-xs font-semibold text-slate-700">Alamat Surat Elektronik (Opsional)</label>
                <input
                  type="email"
                  placeholder="budi.setiawan@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1.5 col-span-1">
                <label className="text-xs font-semibold text-slate-700">Kota / Kecamatan *</label>
                <input
                  type="text"
                  required
                  placeholder="Kebayoran Baru, Jakarta Selatan"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                />
              </div>

              <div className="space-y-1.5 col-span-2">
                <label className="text-xs font-semibold text-slate-700">Alamat Lengkap Pengiriman *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tulis nama jalan, nomor rumah, kompleks, gang, patokan, RT/RW secara terperinci."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 text-slate-800"
                ></textarea>
              </div>

              <div className="space-y-1.5 col-span-1">
                <label className="text-xs font-semibold text-slate-700">Kode Pos (Opsional)</label>
                <input
                  type="text"
                  placeholder="12130"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 text-slate-800 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Payment Details Form */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 space-y-6">
            <h2 className="text-lg font-display font-bold text-slate-900 border-b border-slate-100 pb-3">
              2. Transfer & Unggah Bukti Pembayaran
            </h2>

            {/* Select Method */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-slate-700 block">Pilih Bank Rekening Tujuan</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {["Bank Transfer (BCA)", "Bank Transfer (Mandiri)", "Bank Transfer (BRI)"].map((method) => {
                  const isSelected = paymentMethod === method;
                  const label = method.replace("Bank Transfer (", "").replace(")", "");
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                        isSelected
                          ? "bg-indigo-50/50 border-indigo-600 ring-2 ring-indigo-500/10"
                          : "bg-white border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <div className="text-xs text-slate-400 font-medium font-mono uppercase">BANK TARGET</div>
                      <div className="text-sm font-semibold text-slate-950 mt-1">{label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Rekening Details Section */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <div className="text-xs text-slate-400 font-medium">Nomor Rekening Tujuan</div>
                <div className="text-lg sm:text-xl font-bold text-slate-900 font-mono tracking-wider mt-1 flex items-center gap-2">
                  <span>{currentBank.number}</span>
                  <button
                    type="button"
                    onClick={handleCopyNoRek}
                    className="p-1 px-2.5 bg-white border border-slate-200 rounded-md text-[10px] hover:bg-indigo-50 text-indigo-700 cursor-pointer active:scale-95 transition-all inline-flex items-center gap-1.5 font-normal label-copy"
                    title="Salin No. Rekening"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{isCopied ? "Tersalin" : "Salin"}</span>
                  </button>
                </div>
                <div className="text-xs text-slate-550 mt-1.5">
                  Atas Nama: <strong className="text-slate-900 font-semibold">{currentBank.owner}</strong>
                </div>
              </div>

              <div className="bg-white border border-slate-150 rounded-xl p-4 text-center">
                <div className="text-xs text-slate-400 font-medium">Jumlah yang Harus Ditransfer</div>
                <div className="text-xl sm:text-2xl font-display font-extrabold text-indigo-700 tracking-tight mt-1 font-mono">
                  {formatRupiah(totalSummary)}
                </div>
                <div className="text-[10px] text-emerald-650 font-medium mt-1 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-650 animate-pulse text-emerald-500" />
                  <span>Sistem Otomatis Mendeteksi Mutasi</span>
                </div>
              </div>
            </div>

            {/* Proof Upload Area */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-700 block">Sertakan Bukti Transfer (Screenshot struk m-banking / ATM)</span>
              
              <div 
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
                  paymentProofUrl 
                    ? "bg-slate-50/70 border-emerald-400" 
                    : "bg-white border-slate-250 hover:border-slate-350"
                }`}
              >
                {!paymentProofUrl ? (
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-indigo-50 hover:bg-indigo-100 rounded-full flex items-center justify-center mx-auto text-indigo-650 cursor-pointer transition-all">
                      <Upload className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer">
                        <span className="text-indigo-600 hover:underline">Pilih file bukti transfer</span> atau seret kemari
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                      <p className="text-[10px] text-slate-400 mt-1">Mendukung format PNG, JPG, JPEG hingga ukuran 5 MB</p>
                    </div>

                    <div className="pt-2">
                      <div className="text-[10px] text-slate-350 uppercase tracking-widest font-bold mb-2">— ATAU —</div>
                      <button
                        type="button"
                        onClick={handleSimulateUpload}
                        className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all rounded-xl text-xs font-medium cursor-pointer shadow-xs inline-flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-200" />
                        <span>Gunakan Bukti Instan Simulator</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-2 text-emerald-650 font-semibold text-xs py-1 px-3 bg-emerald-50 rounded-full w-fit mx-auto border border-emerald-200 text-emerald-700 animate-bounce">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Bukti Pembayaran Berhasil Disematkan!</span>
                    </div>
                    
                    {/* Tiny thumbnail */}
                    <div className="max-w-[200px] mx-auto border border-slate-200 rounded-lg overflow-hidden relative">
                      <img
                        src={paymentProofUrl}
                        alt="Bukti Transfer Jastip"
                        referrerPolicy="no-referrer"
                        className="h-28 w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setPaymentProofUrl("")}
                        className="absolute bottom-2 right-2 px-2 py-1 bg-rose-650 text-white bg-rose-650 hover:bg-rose-700 rounded-md text-[9px] cursor-pointer"
                      >
                        Hapus bukti
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Simple Items detailed preview + checkout action button */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-150 p-6 space-y-5 shadow-2xs sticky top-6">
            <h3 className="font-semibold text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
              <span>Item di Keranjang</span>
              <span className="font-mono text-xs">{cartItems.length} barang</span>
            </h3>

            {/* List items minimal */}
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {cartItems.map((item, index) => (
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
              ))}
            </div>

            <hr className="border-slate-100" />

            {/* Billing breakdown */}
            <div className="space-y-2.5 text-xs text-slate-600 font-sans">
              <div className="flex justify-between">
                <span>Total Belanja</span>
                <span className="font-mono font-medium text-slate-800">{formatRupiah(subtotalProducts)}</span>
              </div>
              
              <div className="flex justify-between">
                <span>Fee Jastip</span>
                <span className="font-mono font-medium text-slate-800">+{formatRupiah(totalJastipFee)}</span>
              </div>

              <div className="flex justify-between">
                <span>Cargo Udara</span>
                <span className="font-mono font-medium text-slate-800">+{formatRupiah(shippingFeeTotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-650 items-center">
                  <span className="flex items-center gap-1 text-emerald-700">
                    <Ticket className="w-3.5 h-3.5 text-emerald-650" />
                    Promo {promoCode.toUpperCase()}
                  </span>
                  <span className="font-mono font-semibold text-emerald-650">-{formatRupiah(discount)}</span>
                </div>
              )}

              <div className="h-px bg-slate-100 my-2"></div>

              <div className="flex justify-between items-end text-sm">
                <span className="font-bold text-slate-900 text-sm">Total Transfer</span>
                <span className="text-lg font-display font-bold text-slate-950 font-mono">
                  {formatRupiah(totalSummary)}
                </span>
              </div>
            </div>

            {/* Validation errors warning */}
            {validationError && (
              <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-semibold leading-relaxed">
                {validationError}
              </div>
            )}

            {/* Checkout Button action */}
            <button
              type="submit"
              className="w-full bg-indigo-650 hover:bg-slate-900 bg-indigo-600 text-white font-medium py-3.5 rounded-xl cursor-pointer active:scale-98 transition-all flex items-center justify-center gap-2 shadow-md outline-hidden text-sm"
              id="btn-place-order-final"
            >
              <span>Kirim Pesanan Jastip</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
