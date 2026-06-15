import React, { useState } from "react";
import { Order, OrderStatus, Product, ProductStatus } from "../types";
import { 
  DollarSign, ShoppingBag, Database, Radio, 
  Search, Eye, Edit2, Plus, X, Globe, Save, Clock, ArrowRight, Camera, CheckSquare
} from "lucide-react";

interface AdminViewProps {
  orders: Order[];
  products: Product[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus, trackingId: string, courier: string, adminNotes: string, newLogTitle?: string) => void;
  onAddProduct: (newProduct: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onRestockProduct?: (productId: string, quantity: number) => void;
  hubStocks: { name: string; capacity: number; color: string }[];
}

export const AdminView: React.FC<AdminViewProps> = ({
  orders,
  products,
  onUpdateOrderStatus,
  onAddProduct,
  onDeleteProduct,
  onRestockProduct,
  hubStocks,
}) => {
  // Tabs within Admin Area: "orders" or "products"
  const [adminTab, setAdminTab] = useState<"orders" | "products">("orders");
  
  // Search & Filters
  const [orderQuery, setOrderQuery] = useState<string>("");
  const [orderFilterStatus, setOrderFilterStatus] = useState<string>("ALL");
  const [productQuery, setProductQuery] = useState<string>("");
  
  // Selected Order for detail & edit
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(orders[0] || null);
  
  // Editable fields for selected order
  const [editStatus, setEditStatus] = useState<OrderStatus>(selectedOrder?.status || OrderStatus.PENDING_PAYMENT);
  const [editTrackingId, setEditTrackingId] = useState<string>(selectedOrder?.trackingId || "");
  const [editCourier, setEditCourier] = useState<string>(selectedOrder?.courier || "JNE REG - Layanan Reguler");
  const [editAdminNotes, setEditAdminNotes] = useState<string>(selectedOrder?.adminNotes || "");
  const [customLogTitle, setCustomLogTitle] = useState<string>("");

  // Product addition Modal
  const [isAddProductOpen, setIsAddProductOpen] = useState<boolean>(false);
  const [newProdName, setNewProdName] = useState<string>("");
  const [newProdCategory, setNewProdCategory] = useState<string>("Fashion");
  const [newProdCountry, setNewProdCountry] = useState<string>("Japan");
  const [newProdPrice, setNewProdPrice] = useState<number>(500000);
  const [newProdFee, setNewProdFee] = useState<number>(50000);
  const [newProdImage, setNewProdImage] = useState<string>("https://lh3.googleusercontent.com/aida-public/AB6AXuBrrzyt_3qxmHeFvhSeyEbOycsqwI-40GEDtVTZg9v0v1x0c3f2ym97wBoPShWzr3KxOwb0otd6c07KuNldzfoHPMCFhyGEiEjwuIy3vdjOoZob70YK0gukFmNwe9pS5a0fwqZ5kfotLeUhsuiTZg-U-o3RSzS1ihFf0ObZsCxT5s1R9qdqBL7OVnvi_XlMZC4y68WKrB4yB9MIwO3NPDK7LP3NemzK-kiGKZSn8MT4NhLEDW7l-nd5g5b02M-2iqDgDKBopZjWEpQ");
  const [newProdDesc, setNewProdDesc] = useState<string>("");
  const [newProdStock, setNewProdStock] = useState<number>(10);
  const [newProdStatus, setNewProdStatus] = useState<ProductStatus>(ProductStatus.READY);

  const formatRupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  const handleSelectOrder = (order: Order) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
    setEditTrackingId(order.trackingId || "");
    setEditCourier(order.courier || "JNE REG - Layanan Reguler");
    setEditAdminNotes(order.adminNotes || "");
    setCustomLogTitle("");
    setErrorMsg("");
  };

  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSaveOrderChanges = () => {
    if (!selectedOrder) return;
    onUpdateOrderStatus(
      selectedOrder.id,
      editStatus,
      editTrackingId,
      editCourier,
      editAdminNotes,
      customLogTitle.trim() || undefined
    );
    
    // Find updated version in orders array of parent component context to refresh local selected
    const updated = orders.find((o) => o.id === selectedOrder.id);
    if (updated) {
      setSelectedOrder(updated);
    }
    setCustomLogTitle("");
    alert("Perubahan Order berhasil disimpan & status live tracking diupdate!");
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdDesc) {
      alert("Mohon lengkapi seluruh kolom produk!");
      return;
    }

    const created: Product = {
      id: "PROD-" + Math.floor(1000 + Math.random() * 9000),
      name: newProdName,
      category: newProdCategory,
      country: newProdCountry,
      originalPrice: Number(newProdPrice),
      feeJastip: Number(newProdFee),
      stock: Number(newProdStock),
      status: newProdStatus,
      image: newProdImage,
      description: newProdDesc,
      rating: 4.8,
      soldCount: 0,
      colors: ["Default"],
      sizes: ["Standard"]
    };

    onAddProduct(created);
    setIsAddProductOpen(false);
    
    // Reset fields
    setNewProdName("");
    setNewProdDesc("");
    alert("Produk Baru berhasil ditambahkan ke katalog JastipGO!");
  };

  // Stats calculation
  const totalIncome = orders.reduce((acc, o) => acc + (o.status !== OrderStatus.CANCELLED ? o.total : 0), 0);
  const activeOrdersCount = orders.filter((o) => o.status !== OrderStatus.DELIVERED && o.status !== OrderStatus.CANCELLED).length;

  // Filters logic
  const filteredOrders = orders.filter((o) => {
    const matchesSearch = o.id.toLowerCase().includes(orderQuery.toLowerCase()) || 
                          o.customerName.toLowerCase().includes(orderQuery.toLowerCase()) ||
                          o.phone.includes(orderQuery);
    const matchesStatus = orderFilterStatus === "ALL" || o.status === orderFilterStatus;
    return matchesSearch && matchesStatus;
  });

  const filteredProducts = products.filter((p) => {
    return p.name.toLowerCase().includes(productQuery.toLowerCase()) || 
           p.country.toLowerCase().includes(productQuery.toLowerCase()) ||
           p.category.toLowerCase().includes(productQuery.toLowerCase());
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="admin-view-layout">
      {/* Top Banner and Greeting */}
      <div className="bg-slate-900 border border-slate-950 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 shadow-lg">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-widest">
            <Radio className="w-4 h-4 animate-ping text-emerald-400" />
            <span>Sistem Monitoring Jastip Global</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-medium mt-1 leading-snug">
            Dashboard Operator JastipGO
          </h1>
          <p className="text-xs text-slate-450 mt-1 max-w-xl">
            Selamat datang kembali, <strong>Admin Anita</strong>. Di sini Anda dapat memverifikasi struk bank, mengubah status logistik, dan mengelola database dropshipper / jastipers.
          </p>
        </div>

        {/* View togglers client-wide */}
        <div className="flex bg-slate-800 border border-slate-700 p-1 rounded-xl">
          <button
            onClick={() => setAdminTab("orders")}
            className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-all ${
              adminTab === "orders" ? "bg-white text-slate-950 shadow-sm" : "text-slate-300 hover:text-white"
            }`}
          >
            Lacak & Verifikasi Pesanan ({orders.length})
          </button>
          <button
            onClick={() => setAdminTab("products")}
            className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-all ${
              adminTab === "products" ? "bg-white text-slate-950 shadow-sm" : "text-slate-300 hover:text-white"
            }`}
          >
            Manajemen Produk ({products.length})
          </button>
        </div>
      </div>

      {/* Stats Bento Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-700 rounded-full flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium uppercase font-mono">Pemasukan Kotor</div>
            <div className="text-sm sm:text-base font-bold text-slate-950 font-mono mt-0.5">{formatRupiah(totalIncome)}</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-700 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium uppercase font-mono">Antrean Aktif</div>
            <div className="text-sm sm:text-base font-bold text-slate-950 font-mono mt-0.5">{activeOrdersCount} pesanan</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-700 rounded-full flex items-center justify-center">
            <Database className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium uppercase font-mono">Variasi Barang</div>
            <div className="text-sm sm:text-base font-bold text-slate-950 font-mono mt-0.5">{products.length} SKU</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-4 sm:p-5 flex flex-col justify-center space-y-1.5">
          <div className="text-[11px] text-slate-400 font-medium uppercase font-mono">Regional Hub Capacity</div>
          <div className="flex gap-2.5 items-center">
            {hubStocks.map((h, i) => (
              <div key={i} className="flex-1 space-y-0.5">
                <div className="flex justify-between text-[8px] text-slate-500 font-bold">
                  <span>{h.name.replace(" Hub", "")}</span>
                  <span>{h.capacity}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${h.color}`} style={{ width: `${h.capacity}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Panel Content */}
      {adminTab === "orders" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Orders log catalog table */}
          <div className="lg:col-span-6 bg-white border border-slate-100 rounded-3xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <h2 className="text-base font-bold text-slate-900">Daftar Order Pelanggan</h2>
              
              {/* Quick status selective switcher */}
              <select
                value={orderFilterStatus}
                onChange={(e) => setOrderFilterStatus(e.target.value)}
                className="px-3 py-1.5 border border-slate-200 text-xs font-semibold rounded-lg focus:outline-hidden text-slate-700"
              >
                <option value="ALL">Semua Pembayaran</option>
                <option value="PENDING_PAYMENT">Menunggu Bayar</option>
                <option value="PROCESSING">Sedang Diproses</option>
                <option value="PURCHASED">Telah Dibeli</option>
                <option value="SHIPPING">Lokal Pengiriman</option>
                <option value="DELIVERED">Diterima</option>
                <option value="CANCELLED">Dibatalkan</option>
              </select>
            </div>

            {/* Live Search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-450" />
              <input
                type="text"
                placeholder="Cari ID Pesanan, Nama, atau Telepon..."
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/10 text-slate-800"
              />
            </div>

            {/* List items mini scroll area */}
            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((o) => {
                  const isSelected = selectedOrder?.id === o.id;
                  return (
                    <div
                      key={o.id}
                      onClick={() => handleSelectOrder(o)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                        isSelected
                          ? "bg-indigo-50/50 border-indigo-400 shadow-2xs"
                          : "bg-white border-slate-150 hover:bg-slate-50/60"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-mono text-xs font-bold text-slate-900">#{o.id}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono tracking-wide ${
                          o.status === OrderStatus.PENDING_PAYMENT 
                            ? "bg-amber-100 text-amber-800" 
                            : o.status === OrderStatus.PROCESSING 
                            ? "bg-indigo-100 text-indigo-800" 
                            : o.status === OrderStatus.PURCHASED 
                            ? "bg-teal-100 text-teal-800" 
                            : o.status === OrderStatus.SHIPPING 
                            ? "bg-blue-100 text-blue-800" 
                            : o.status === OrderStatus.DELIVERED 
                            ? "bg-emerald-100 text-emerald-850" 
                            : "bg-slate-100 text-slate-600"
                        }`}>
                          {o.status}
                        </span>
                      </div>

                      <div className="text-xs font-semibold text-slate-800">{o.customerName}</div>
                      <div className="text-[11px] text-slate-450 mt-1 font-mono">{o.phone} • {o.date}</div>

                      <div className="flex justify-between items-end border-t border-slate-100/60 pt-2 mt-2.5">
                        <span className="text-[10px] text-slate-400">Total Tagihan</span>
                        <span className="font-mono font-bold text-slate-900 text-xs sm:text-sm">{formatRupiah(o.total)}</span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center text-slate-400 text-xs italic">
                  Tidak ada order pelanggan yang cocok dengan pencarian Anda.
                </div>
              )}
            </div>
          </div>

          {/* Editor control panel side */}
          <div className="lg:col-span-6 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6">
            {selectedOrder ? (
              <div className="space-y-6">
                <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                  <div>
                    <h3 className="text-xs text-slate-400 font-bold font-mono">EDIT PESANAN JASTIP</h3>
                    <h2 className="text-lg font-bold text-slate-900 font-mono leading-none mt-1">
                      ID: #{selectedOrder.id}
                    </h2>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400 font-mono">{selectedOrder.date}</div>
                    <div className="text-xs text-slate-500 font-semibold mt-0.5">{selectedOrder.customerName}</div>
                  </div>
                </div>

                {/* Proof Screenshot view */}
                {selectedOrder.paymentProofUrl && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                    <span className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Bukti Struk Bank Transaksi</span>
                    </span>
                    <div className="relative aspect-video rounded-lg overflow-hidden border border-slate-300">
                      <img
                        src={selectedOrder.paymentProofUrl}
                        alt="Bank Mutation Proof Screen"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <a
                        href={selectedOrder.paymentProofUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="absolute bottom-2 right-2 px-2.5 py-1.5 bg-slate-900/85 hover:bg-slate-950 text-white rounded-md text-[10px] font-medium backdrop-blur-xs transition-colors"
                      >
                        Buka Gambar Fullsize
                      </a>
                    </div>
                  </div>
                )}

                {/* Edit forms */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="col-span-1 space-y-1.5 animate-pulse-once">
                    <label className="text-xs font-semibold text-slate-700">Ubah Status Order *</label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
                      className="w-full px-3 py-2 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/10 text-slate-800"
                    >
                      <option value="PENDING_PAYMENT">PENDING_PAYMENT (Menunggu Struk)</option>
                      <option value="PROCESSING">PROCESSING (Struk Oke / Diproses)</option>
                      <option value="PURCHASED">PURCHASED (Barang Dibeli di Store)</option>
                      <option value="SHIPPING">SHIPPING (Sesi Cargo Udara)</option>
                      <option value="DELIVERED">DELIVERED (Barang Sampai Kupelanggan)</option>
                      <option value="CANCELLED">CANCELLED (Pesanan Dibatalkan)</option>
                    </select>
                  </div>

                  <div className="col-span-1 space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Nomor Resi Cargo / JNE</label>
                    <input
                      type="text"
                      placeholder="Contoh: JX882200119"
                      value={editTrackingId}
                      onChange={(e) => setEditTrackingId(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/10 text-slate-800 font-mono"
                    />
                  </div>

                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Jalur Kurir / Logistik Lokal</label>
                    <input
                      type="text"
                      placeholder="Contoh: JNE REG - Layanan Reguler"
                      value={editCourier}
                      onChange={(e) => setEditCourier(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/10 text-slate-800"
                    />
                  </div>

                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Internal Memo Admin (Terlihat di Web Pelanggan)</label>
                    <textarea
                      rows={2}
                      placeholder="Contoh: Belanjaan sedang dititip di Tokyo Hub bandara Narita."
                      value={editAdminNotes}
                      onChange={(e) => setEditAdminNotes(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-250 text-xs sm:text-sm rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/10 text-slate-800"
                    ></textarea>
                  </div>

                  {/* Add tracking timeline point */}
                  <div className="col-span-2 p-3.5 bg-slate-50 border border-slate-150 rounded-xl space-y-2">
                    <div className="text-xs font-semibold text-slate-800 leading-none">Sisipkan Milestones Log Baru (Timeline Tambahan)</div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Contoh: Lolos custom bandara Soekarno Hatta"
                        value={customLogTitle}
                        onChange={(e) => setCustomLogTitle(e.target.value)}
                        className="flex-1 px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/10 text-slate-850"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!customLogTitle.trim()) {
                            alert("Tulis pesan status log terlebih dahulu");
                            return;
                          }
                          // trigger update to notify timeline creation
                          handleSaveOrderChanges();
                        }}
                        className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs rounded-xl cursor-pointer"
                      >
                        Sisipkan Log
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400">Pesan ini dimasukkan langsung ke lembar timeline pelanggan.</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSaveOrderChanges}
                  className="w-full bg-slate-900 hover:bg-black text-white font-semibold py-3 rounded-xl cursor-pointer transition-colors text-xs flex items-center justify-center gap-2 shadow-xs"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Perubahan & Update Live Tracking</span>
                </button>
              </div>
            ) : (
              <div className="text-center p-12 text-slate-400 text-xs italic">
                Pilih salah satu order pelanggan di sebelah kiri untuk dikonfigurasi.
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 space-y-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Database Produk Jastip</h2>
              <p className="text-xs text-slate-400">Total terdaftar {products.length} catalog SKU items</p>
            </div>
            
            <button
              onClick={() => setIsAddProductOpen(true)}
              className="px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Produk Jastip</span>
            </button>
          </div>

          {/* Product Search log */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-450" />
            <input
              type="text"
              placeholder="Cari database produk berdasarkan nama, asal negara, atau kategori..."
              value={productQuery}
              onChange={(e) => setProductQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/10 text-slate-800"
            />
          </div>

          {/* Simple scroll table of products */}
          <div className="overflow-x-auto border border-slate-100 rounded-2xl">
            <table className="w-full text-left border-collapse" id="admin-products-table">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Nama Produk / Asal</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Harga Asli</th>
                  <th className="py-3 px-4">Fee Jastip</th>
                  <th className="py-3 px-4">Status & Stok</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="text-xs divide-y divide-slate-100 text-slate-700 font-sans">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 object-contain rounded bg-slate-50 border border-slate-100 p-0.5"
                      />
                      <div>
                        <div className="font-semibold text-slate-900">{p.name}</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5 font-mono">
                          {p.country} ({p.id})
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 bg-slate-100 border border-slate-150 rounded text-[10px] text-slate-650 font-medium">
                        {p.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono font-medium">{formatRupiah(p.originalPrice)}</td>
                    <td className="py-3 px-4 font-mono text-indigo-600 font-medium font-bold">+{formatRupiah(p.feeJastip)}</td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-1">
                        <span className={`font-semibold font-mono text-[10px] ${p.stock > 0 ? "text-emerald-600" : "text-amber-600"}`}>
                          {p.stock > 0 ? "READY STOCK" : "PRE-ORDER"}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] text-slate-450">Stok: {p.stock} pcs</span>
                          <button
                            onClick={() => onRestockProduct && onRestockProduct(p.id, 5)}
                            className="px-1.5 py-0.5 bg-indigo-50 hover:bg-indigo-100 text-[9px] text-indigo-700 font-bold rounded cursor-pointer transition-all border border-indigo-150 whitespace-nowrap active:scale-95"
                            title="Restock +5 Item"
                          >
                            +5 Stok
                          </button>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => {
                          if (confirm(`Apakah Anda yakin ingin menghapus produk "${p.name}"?`)) {
                            onDeleteProduct(p.id);
                          }
                        }}
                        className="p-1.5 text-slate-400 hover:text-rose-650 bg-slate-50 hover:bg-rose-50 rounded-lg cursor-pointer transition-all"
                        title="Hapus Produk"
                      >
                        <X className="w-4 h-4 text-rose-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE PRODUCT MODAL OVERLAY */}
      {isAddProductOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="add-product-modal">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative">
            
            <button
              onClick={() => setIsAddProductOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-900 rounded-full cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-display font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-1.5">
              <Globe className="w-5 h-5 text-indigo-600" />
              <span>Tambah Produk Jastip Baru</span>
            </h2>

            <form onSubmit={handleCreateProduct} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="col-span-2 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Nama Barang Jastip *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Premium Saffron Super Negin 10g"
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800"
                />
              </div>

              <div className="col-span-1 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Kategori *</label>
                <select
                  value={newProdCategory}
                  onChange={(e) => setNewProdCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800"
                >
                  <option value="Fashion">Fashion</option>
                  <option value="Skincare">Skincare</option>
                  <option value="Makanan">Makanan</option>
                  <option value="Elektronik">Elektronik</option>
                  <option value="Accessories">Aksesoris</option>
                </select>
              </div>

              <div className="col-span-1 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Asal Negara Jastip *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Tokyo, JP atau Singapore"
                  value={newProdCountry}
                  onChange={(e) => setNewProdCountry(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800"
                />
              </div>

              <div className="col-span-1 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Harga Asli di Store Terkait *</label>
                <input
                  type="number"
                  required
                  placeholder="Rupiah"
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800 font-mono"
                />
              </div>

              <div className="col-span-1 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Fee Layanan Jastip *</label>
                <input
                  type="number"
                  required
                  placeholder="Rupiah"
                  value={newProdFee}
                  onChange={(e) => setNewProdFee(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800 font-mono"
                />
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Link Foto Hotlink URL *</label>
                <input
                  type="text"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800 font-mono"
                />
              </div>

              <div className="col-span-1 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Stok Awal *</label>
                <input
                  type="number"
                  required
                  value={newProdStock}
                  onChange={(e) => setNewProdStock(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800 font-mono"
                />
              </div>

              <div className="col-span-1 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Status Stok *</label>
                <select
                  value={newProdStatus}
                  onChange={(e) => setNewProdStatus(e.target.value as ProductStatus)}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800"
                >
                  <option value="READY">READY BLOCK</option>
                  <option value="PO">PRE-ORDER</option>
                </select>
              </div>

              <div className="col-span-2 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700">Deskripsi Barang Jastip *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Suhu atau keunggulan produk."
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-250 text-xs rounded-xl focus:outline-hidden text-slate-800"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full col-span-2 bg-indigo-650 hover:bg-black bg-indigo-650 text-white font-semibold py-3.5 rounded-xl cursor-pointer transition-colors text-xs mt-3 flex items-center justify-center gap-2"
              >
                <span>Tambahkan Produk Terdaftar</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
