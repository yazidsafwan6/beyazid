import { useState, useEffect } from "react";
import { Product, CartItem, Order, OrderStatus, ProductStatus } from "./types";
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_HUB_STOCKS } from "./data";
import { DetailProductView } from "./components/DetailProductView";
import { CartView } from "./components/CartView";
import { CheckoutView } from "./components/CheckoutView";
import { TrackingView } from "./components/TrackingView";
import { AdminView } from "./components/AdminView";
import { 
  ShoppingBag, Search, Globe, Filter, Star, Check, ArrowRight, Sparkles, 
  ShieldCheck, HelpCircle, Activity, User, Settings2, Trash2, Database,
  Heart, Bell, Plus, Minus, X, MessageSquare, Eye
} from "lucide-react";
import { CompareModal } from "./components/CompareModal";

export default function App() {
  // Sync States using client Storage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("jastipgo_products");
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("jastipgo_orders");
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("jastipgo_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [hubStocks, setHubStocks] = useState(() => {
    return INITIAL_HUB_STOCKS;
  });

  // Navigation state managers
  // "catalog" | "detail" | "cart" | "checkout" | "tracking" | "admin" | "wishlist"
  const [activeView, setActiveView] = useState<string>("catalog");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter Catalog States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [priceSortOrder, setPriceSortOrder] = useState<string>("DEFAULT"); // "LOW_HIGH" | "HIGH_LOW"

  // Checkout promotion voucher
  const [checkoutDiscount, setCheckoutDiscount] = useState<number>(0);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState<string>("");

  // Last submitted order identification to focus on Tracking
  const [lastSubmittedOrderId, setLastSubmittedOrderId] = useState<string>("");

  // Wishlist state persistence
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem("jastipgo_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Notifications state persistence
  const [notifications, setNotifications] = useState<any[]>(() => {
    const saved = localStorage.getItem("jastipgo_notifications");
    return saved ? JSON.parse(saved) : [
      {
        id: "notif-1",
        title: "Pesanan Dikirim ✈️",
        message: "Pesanan jastip #JG-88291 Anda sedang transit oleh Cargo Ekspedisi Udara Bandara Narita, Tokyo.",
        time: "10 menit yang lalu",
        isRead: false,
        type: "status_change",
        orderId: "JG-88291"
      },
      {
        id: "notif-2",
        title: "Item Impian Terpenuhi! 🎉",
        message: "Kabar gembira! Produk favorit jastip Anda 'Kahi Wrinkle Bounce Multi Balm' kini Ready Stock di Hub!",
        time: "2 jam yang lalu",
        isRead: false,
        type: "restock",
        productId: "prod-2"
      }
    ];
  });

  // Product Comparison state (transient)
  const [compareProductIds, setCompareProductIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);

  // Skeleton elements and notification drawer controllers
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isNotifOpen, setIsNotifOpen] = useState<boolean>(false);

  // Auto save notifications and wishlist to lock persistence
  useEffect(() => {
    localStorage.setItem("jastipgo_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("jastipgo_notifications", JSON.stringify(notifications));
  }, [notifications]);

  // Loading skeleton simulation on category selection or filter sorting
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, [selectedCategory, priceSortOrder]);

  // Push notification helper function
  const addNotification = (
    title: string,
    message: string,
    type: "status_change" | "restock" | "info" | "system",
    orderId?: string,
    productId?: string
  ) => {
    const newNotif = {
      id: "notif-" + Date.now(),
      title,
      message,
      time: "Baru saja",
      isRead: false,
      type,
      orderId,
      productId
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Toggle wishlist state
  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  // Toggle comparison selections
  const handleToggleCompare = (productId: string) => {
    setCompareProductIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        if (prev.length >= 3) {
          alert("Maksimal produk yang dibandingkan adalah 3 SKU.");
          return prev;
        }
        return [...prev, productId];
      }
    });
  };

  // Restocking action (manually triggered from Operator Dashboard products tab)
  const handleRestockProduct = (prodId: string, quantity: number) => {
    setProducts((prev) => {
      return prev.map((p) => {
        if (p.id === prodId) {
          const oldStock = p.stock;
          const newStock = oldStock + quantity;

          // Trigger restock favorite notification automatically
          if (oldStock === 0 && newStock > 0 && wishlist.includes(prodId)) {
            addNotification(
              "Favorite Restock! 🎉",
              `Barang wishlist favorit Anda '${p.name}' sekarang tersedia kembali Ready Stock dengan sisa ${newStock} pcs!`,
              "restock",
              undefined,
              prodId
            );
          }

          return {
            ...p,
            stock: newStock,
            status: ProductStatus.READY
          };
        }
        return p;
      });
    });
  };

  // Auto save to local storage on changes
  useEffect(() => {
    localStorage.setItem("jastipgo_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("jastipgo_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("jastipgo_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const formatRupiah = (num: number) => {
    return "Rp " + num.toLocaleString("id-ID");
  };

  // State actions
  const handleAddToCart = (product: Product, quantity: number, color: string, size: string) => {
    setCartItems((prev) => {
      // check if matching exists
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.color === color && item.size === size
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      } else {
        return [...prev, { product, quantity, color, size }];
      }
    });
  };

  const handleUpdateCartQty = (idx: number, newQty: number) => {
    setCartItems((prev) => {
      const next = [...prev];
      next[idx].quantity = newQty;
      return next;
    });
  };

  const handleRemoveCartItem = (idx: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleProceedToCheckout = (promoDiscount: number, promoVCode: string) => {
    setCheckoutDiscount(promoDiscount);
    setCheckoutPromoCode(promoVCode);
    setActiveView("checkout");
  };

  const handleSubmitOrderFinal = (formData: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    paymentMethod: string;
    paymentProofUrl: string;
  }) => {
    // Math logic calculation
    const subtotal = cartItems.reduce((acc, item) => acc + item.product.originalPrice * item.quantity, 0);
    const jastipFee = cartItems.reduce((acc, item) => acc + item.product.feeJastip * item.quantity, 0);
    const shippingFee = cartItems.length > 0 ? 150000 : 0;
    const totalAmount = Math.max(0, subtotal + jastipFee + shippingFee - checkoutDiscount);

    // Random order ID generator
    const newOrderId = "JG-" + Math.floor(10000 + Math.random() * 90000);

    const newOrder: Order = {
      id: newOrderId,
      customerName: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      postalCode: formData.postalCode,
      items: [...cartItems],
      subtotal,
      jastipFee,
      shippingFee,
      discount: checkoutDiscount,
      total: totalAmount,
      status: OrderStatus.PROCESSING, // auto processing once pay verification receipt attached
      paymentMethod: formData.paymentMethod,
      paymentProofUrl: formData.paymentProofUrl,
      date: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }) + `, ${new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} WIB`,
      updatedAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
      }) + `, ${new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} WIB`,
      adminNotes: "Bukti transfer telah diterima. Admin sedang me-verifikasi pembayaran Anda.",
      logHistory: [
        {
          title: "Order Sukses Dibuat",
          time: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) + " • Oleh Pelanggan",
          author: "Pelanggan"
        },
        {
          title: "Bukti Pembayaran Terkirim",
          time: "Menunggu approval admin JastipGO",
          author: "Sistem"
        }
      ]
    };

    // Save to State
    setOrders((prev) => [newOrder, ...prev]);
    // Clear shopping cart
    setCartItems([]);
    setLastSubmittedOrderId(newOrderId);
    setCheckoutPromoCode("");
    setCheckoutDiscount(0);
    // Direct user to live Tracking view
    setActiveView("tracking");
  };

  // ADMIN STATE HANDLERS
  const handleUpdateOrderStatus = (
    orderId: string,
    status: OrderStatus,
    trackingId: string,
    courier: string,
    adminNotes: string,
    newLogTitle?: string
  ) => {
    setOrders((prev) => {
      return prev.map((order) => {
        if (order.id === orderId) {
          const nextHistory = [...order.logHistory];
          if (newLogTitle) {
            nextHistory.push({
              title: newLogTitle,
              time: new Date().toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                year: "numeric"
              }) + `, ${new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} • Oleh Admin`,
              author: "Admin"
            });
          }

          // If transition states has some default milestones text to help
          if (status !== order.status) {
            let desc = "";
            let notifTitle = "Status Pesanan Diperbarui 📦";
            let notifDesc = `Status pesanan #${orderId} Anda diperbarui menjadi [${status}].`;

            if (status === OrderStatus.PURCHASED) {
              desc = "Barang selesai dibeli oleh shoppers di gerai resmi.";
              notifTitle = "Barang Telah Dibeli 🛍️";
              notifDesc = `Kabar baik! Belanjaan untuk pesanan #${orderId} Anda selesai dibeli di gerai resmi luar negeri oleh jastipers kami.`;
            } else if (status === OrderStatus.SHIPPING) {
              desc = "Paket sedang dalam sesi pengiriman cargo udara internasional.";
              notifTitle = "Pesanan Sedang Dikirim ✈️";
              notifDesc = `Paket pesanan #${orderId} Anda telah dimuat ke cargo pengiriman udara internasional dalam rute menuju Indonesia.`;
            } else if (status === OrderStatus.DELIVERED) {
              desc = "Paket tiba di alamat pelanggan.";
              notifTitle = "Pesanan Selesai Diterima! 🎉";
              notifDesc = `Paket pesanan #${orderId} Anda telah sampai di alamat tujuan dengan selamat. Berikan rating & ulasan Anda sekarang!`;
            } else if (status === OrderStatus.CANCELLED) {
              desc = "Pesanan dibatalkan.";
              notifTitle = "Pesanan Dibatalkan ❌";
              notifDesc = `Pesanan #${orderId} Anda dibatalkan oleh operator JastipGO.`;
            }

            if (desc) {
              nextHistory.push({
                title: desc,
                time: new Date().toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                }),
                author: "Sistem"
              });
            }

            addNotification(notifTitle, notifDesc, "status_change", orderId);
          }

          return {
            ...order,
            status,
            trackingId,
            courier,
            adminNotes,
            updatedAt: new Date().toLocaleDateString("id-ID") + `, ${new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} WIB`,
            logHistory: nextHistory
          };
        }
        return order;
      });
    });
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  const handleDeleteProduct = (prodId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== prodId));
  };

  // FILTERING CATALOG LOGIC
  const categoriesList = ["Semua", "Skincare", "Fashion", "Makanan", "Elektronik", "Accessories"];

  const filteredCatalogProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "Semua" || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (priceSortOrder === "LOW_HIGH") {
      return (a.originalPrice + a.feeJastip) - (b.originalPrice + b.feeJastip);
    } else if (priceSortOrder === "HIGH_LOW") {
      return (b.originalPrice + b.feeJastip) - (a.originalPrice + a.feeJastip);
    }
    return 0; // Default
  });

  const cartCountSum = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50/70 font-sans text-slate-800 antialiased selection:bg-indigo-500/10" id="main-application-frame">
      
      {/* Header & Sticky Top Bar Navigation */}
      <header className="sticky top-0 bg-white border-b border-slate-100/80 z-40 backdrop-blur-md bg-white/95 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo & Slogan layout */}
          <div 
            onClick={() => { setActiveView("catalog"); setSelectedProduct(null); }}
            className="flex items-center gap-2.5 cursor-pointer group"
            id="brand-logo-panel"
          >
            <div className="w-10 h-10 bg-indigo-650 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-550/20 bg-indigo-600 transition-all group-hover:scale-105 active:scale-95">
              <Globe className="w-5.5 h-5.5 animate-spin-slow rotate-12" />
            </div>
            <div>
              <div className="text-xl font-display font-extrabold tracking-tight text-slate-950 flex items-center gap-1.5 leading-none">
                <span>Jastip</span><span className="text-indigo-600">GO</span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium tracking-wide">Internasional Jasa Titip Tepercaya</span>
            </div>
          </div>

          {/* Nav links Desktop */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-100">
            <button
              onClick={() => { setActiveView("catalog"); setSelectedProduct(null); }}
              className={`px-4.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeView === "catalog" || activeView === "detail"
                  ? "bg-white text-slate-950 shadow-xs" 
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Katalog Jastip
            </button>
            <button
              onClick={() => setActiveView("wishlist")}
              className={`px-4.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                activeView === "wishlist"
                  ? "bg-white text-slate-950 shadow-xs" 
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${wishlist.length > 0 ? "fill-rose-500 text-rose-500" : "text-slate-400"}`} />
              <span>Wishlist ({wishlist.length})</span>
            </button>
            <button
              id="tab-trigger-cart"
              onClick={() => setActiveView("cart")}
              className={`px-4.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                activeView === "cart" || activeView === "checkout"
                  ? "bg-white text-slate-950 shadow-xs" 
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span>Keranjang ({cartCountSum})</span>
            </button>
            <button
              onClick={() => setActiveView("tracking")}
              className={`px-4.5 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeView === "tracking" ? "bg-white text-slate-950 shadow-xs" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Cek Pesanan
            </button>
          </nav>

          {/* Admin Panel Entry Trigger */}
          <div className="flex items-center gap-2.5">
            {/* Notification Bell Button */}
            <button
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200/60 rounded-xl cursor-pointer text-slate-705 text-slate-700 transition-all active:scale-95 flex items-center justify-center"
              title="Notifikasi JastipGO"
            >
              <Bell className="w-4.5 h-4.5 text-slate-700" />
              {notifications.some((n) => !n.isRead) && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
              )}
            </button>

            <button
              onClick={() => setActiveView("admin")}
              className={`px-3.5 py-2 text-xs font-semibold rounded-xl cursor-pointer transition-all border flex items-center gap-1.5 ${
                activeView === "admin"
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/10"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
              id="admin-panel-indicator-btn"
            >
              <Settings2 className="w-4 h-4" />
              <span className="hidden sm:inline">Operator Hub</span>
            </button>
          </div>

        </div>
      </header>

      {/* Nav links Mobile overlay strip */}
      <div className="md:hidden sticky top-18 bg-white border-b border-indigo-50/50 p-2.5 h-14 flex items-center justify-around z-35 text-[11px] font-semibold text-slate-650 shadow-2xs gap-1">
        <button
          onClick={() => { setActiveView("catalog"); setSelectedProduct(null); }}
          className={`flex-1 text-center py-1.5 rounded-lg cursor-pointer ${activeView === "catalog" || activeView === "detail" ? "text-indigo-600 bg-indigo-50/50 font-bold" : "text-slate-500"}`}
        >
          Katalog
        </button>
        <button
          onClick={() => setActiveView("wishlist")}
          className={`flex-1 text-center py-1.5 rounded-lg cursor-pointer flex justify-center items-center gap-1 ${activeView === "wishlist" ? "text-rose-600 bg-rose-50/50 font-bold" : "text-slate-500"}`}
        >
          Fav ({wishlist.length})
        </button>
        <button
          onClick={() => setActiveView("cart")}
          className={`flex-1 text-center py-1.5 rounded-lg cursor-pointer ${activeView === "cart" || activeView === "checkout" ? "text-indigo-600 bg-indigo-50/50 font-bold" : "text-slate-500"}`}
        >
          Keranjang ({cartCountSum})
        </button>
        <button
          onClick={() => setActiveView("tracking")}
          className={`flex-1 text-center py-1.5 rounded-lg cursor-pointer ${activeView === "tracking" ? "text-indigo-600 bg-indigo-50/50 font-bold" : "text-slate-500"}`}
        >
          Lacak
        </button>
        <button
          onClick={() => setIsNotifOpen(true)}
          className="p-2 relative text-slate-500 flex items-center justify-center rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          {notifications.some(n => !n.isRead) && (
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
          )}
        </button>
      </div>

      {/* Primary Container dynamic view selector */}
      <main className="pb-24">
        
        {/* VIEW 1: CATALOGUE LIST */}
        {activeView === "catalog" && (
          <div className="w-full" id="catalog-section">
            
            {/* Elegant Hero Carousel Section */}
            <section className="bg-gradient-to-br from-indigo-900 to-slate-950 py-12 md:py-20 text-white relative overflow-hidden" id="hero-banner">
              {/* Pattern designs inside */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)]" />
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Hero left details text and search */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/15 text-[10px] uppercase font-mono tracking-widest text-indigo-200">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Jasa Titip Luar Negeri No. 1</span>
                  </div>
                  
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight tracking-tight">
                    Belanja Barang Jastip Lebih <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-indigo-100">Mudah & Transparan</span>
                  </h1>

                  <p className="text-slate-350 text-xs sm:text-sm md:text-base max-w-xl leading-relaxed">
                    Sistem transparan JastipGO membagi <strong>Harga Asli gerai resmi</strong> dengan <strong>Fee Jastip operator</strong> secara terbuka. Dilengkapi pelacakan status rute cargo terintegrasi!
                  </p>

                  {/* Interactive fast search input inside hero card */}
                  <div className="flex bg-white text-slate-800 p-2 rounded-2xl w-full max-w-lg shadow-xl border border-white/10 items-center justify-between">
                    <div className="flex items-center gap-2.5 flex-1 pl-2">
                      <Search className="w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Contoh: Trench Coat, Sunscreen, Jam tangan..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full text-xs sm:text-sm bg-transparent border-0 focus:ring-0 focus:outline-hidden text-slate-900"
                        id="hero-input-search"
                      />
                    </div>
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="p-1 text-xs hover:bg-slate-100 text-slate-500 rounded-lg mr-2 uppercase"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>

                {/* Hero right: Trust badges / core details */}
                <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                  <div className="p-5 bg-white/5 backdrop-blur-xs rounded-2xl border border-white/10 space-y-2">
                    <div className="text-xs font-mono font-bold text-indigo-300">ESTIMASI ARRIVAL (ETA)</div>
                    <div className="text-lg font-bold leading-none">10-14 Hari Kerja</div>
                    <div className="text-[10px] text-slate-400">Pasti & tervalidasi real-time cargo.</div>
                  </div>

                  <div className="p-5 bg-white/5 backdrop-blur-xs rounded-2xl border border-white/10 space-y-2">
                    <div className="text-xs font-mono font-bold text-indigo-300">COMMITTED TRANSPARENCY</div>
                    <div className="text-lg font-bold leading-none">Formula Pemisahan Harga</div>
                    <div className="text-[10px] text-slate-400">Tidak ada penggelembungan biaya rahasia.</div>
                  </div>

                  <div className="col-span-2 p-5 bg-gradient-to-br from-indigo-650/40 to-slate-900/60 backdrop-blur-xs rounded-2xl border border-indigo-500/15 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-yellow-300 font-semibold flex items-center gap-1 font-mono uppercase">
                        <span>SPESIAL PROMO AKHIR TAHUN</span>
                      </div>
                      <div className="text-base font-bold mt-1">Diskon Voucher Kupang</div>
                      <div className="text-[11px] text-slate-350">Gunakan kupon JASTIPHEBAT sewaktu checkout!</div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-indigo-300 shrink-0" />
                  </div>
                </div>

              </div>
            </section>

            {/* Catalog list with filters and country indicators */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8">
              
              {/* Category selectors Filter panel */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-6">
                
                {/* Horizontal dynamic categories navigation tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none tracking-tight">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 flex items-center gap-1 block">
                    <Filter className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Filter:</span>
                  </span>
                  {categoriesList.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`h-9 px-4.5 text-xs font-medium rounded-full cursor-pointer transition-all ${
                          isSelected
                            ? "bg-slate-950 text-white shadow-xs font-semibold"
                            : "bg-white text-slate-650 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Sorters select */}
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">Urutkan:</span>
                  <select
                    value={priceSortOrder}
                    onChange={(e) => setPriceSortOrder(e.target.value)}
                    className="h-9 px-3 bg-white border border-slate-200 text-xs rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/15 text-slate-700 font-medium"
                  >
                    <option value="DEFAULT">Rekomendasi Terbaik</option>
                    <option value="LOW_HIGH">Harga Terendah → Tertinggi</option>
                    <option value="HIGH_LOW">Harga Tertinggi → Terendah</option>
                  </select>
                </div>
              </div>

              {/* Products Cards Responsive Grid */}
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse" id="skeleton-grid-view">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
                    <div key={idx} className="bg-white rounded-2xl border border-slate-150 p-4 space-y-4">
                      <div className="aspect-square bg-slate-100 rounded-xl w-full" />
                      <div className="space-y-2.5">
                        <div className="h-3 bg-slate-200 rounded-md w-1/4" />
                        <div className="h-4.5 bg-slate-205 bg-slate-200 rounded-md w-5/6" />
                        <div className="h-3 bg-slate-100/80 rounded-md w-1/2" />
                      </div>
                      <div className="bg-slate-50 border border-slate-100 rounded-xl p-3.5 space-y-2">
                        <div className="h-3 bg-slate-200/50 rounded-md w-full" />
                        <div className="h-3 bg-slate-200/50 rounded-md w-full" />
                        <div className="h-px bg-slate-150/40" />
                        <div className="h-4.5 bg-slate-250 bg-slate-200/80 rounded-md w-2/3" />
                      </div>
                      <div className="h-9.5 bg-slate-50 rounded-xl w-full" />
                    </div>
                  ))}
                </div>
              ) : filteredCatalogProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="products-catalog-grid">
                  {filteredCatalogProducts.map((product) => {
                    const totalCost = product.originalPrice + product.feeJastip;
                    const isWishlisted = wishlist.includes(product.id);
                    const isComparingAvailable = compareProductIds.includes(product.id);
                    return (
                      <div
                        key={product.id}
                        onClick={() => {
                          setSelectedProduct(product);
                          setActiveView("detail");
                        }}
                        className="bg-white rounded-2xl border border-slate-150 overflow-hidden hover:shadow-lg hover:border-indigo-100 transition-all duration-300 cursor-pointer flex flex-col group relative"
                        id={`product-card-${product.id}`}
                      >
                        {/* Image wrapper with origin badge */}
                        <div className="aspect-square bg-slate-50/70 p-4 relative flex items-center justify-center overflow-hidden border-b border-slate-100">
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain rounded-xl hover:scale-[1.03] transition-transform duration-300 group-hover:scale-105"
                          />
                          
                          {/* Origin tag */}
                          <span className="absolute top-3 left-3 px-2.5 py-1 bg-slate-900 text-white font-mono text-[9px] font-bold tracking-widest rounded-md shadow-xs opacity-90 uppercase">
                            {product.country}
                          </span>

                          {/* Wishlist trigger heart */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleWishlist(product.id);
                            }}
                            className="absolute top-3 right-3 p-2 bg-white/95 hover:bg-white text-rose-500 rounded-full shadow-md hover:scale-105 active:scale-90 transition-all cursor-pointer z-10"
                            title="Simpan Favorit"
                          >
                            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : "text-slate-400"}`} />
                          </button>

                          {/* Compare checkbox overlay */}
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleCompare(product.id);
                            }}
                            className="absolute bottom-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-xs rounded-lg border border-slate-200 flex items-center gap-1.5 text-[10px] font-bold text-slate-700 shadow-2xs hover:bg-white transition-all cursor-pointer z-10"
                            title="Bandingkan harga transparan"
                          >
                            <input
                              type="checkbox"
                              checked={isComparingAvailable}
                              onChange={() => {}} // custom click wrapper
                              className="w-3 h-3 text-indigo-600 rounded-sm focus:ring-0 cursor-pointer pointer-events-none"
                            />
                            <span>Bandingkan</span>
                          </div>

                          {/* Preorder alert bar */}
                          {product.stock === 0 && (
                            <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-amber-500 text-white font-mono text-[8px] font-bold tracking-widest rounded-sm shadow-xs uppercase">
                              PRE-ORDER
                            </span>
                          )}
                        </div>

                        {/* Text and formulation details */}
                        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-indigo-605 uppercase tracking-widest text-indigo-600">{product.category}</span>
                            <h3 className="font-semibold text-slate-900 text-sm sm:text-base leading-snug line-clamp-2 h-10 sm:h-12 flex-grow">
                              {product.name}
                            </h3>
                            
                            {/* Stars ratings */}
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                              <span className="flex items-center text-amber-500 font-semibold gap-0.5">
                                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                                {product.rating}
                              </span>
                              <span>•</span>
                              <span>Terjual {product.soldCount}+</span>
                            </div>
                          </div>

                          {/* Split Price Formulation block */}
                          <div className="bg-slate-50/70 border border-slate-100 rounded-xl p-3 space-y-1 text-xs">
                            <div className="flex justify-between text-slate-550">
                              <span>Harga Asli:</span>
                              <span className="font-mono">{formatRupiah(product.originalPrice)}</span>
                            </div>
                            <div className="flex justify-between text-slate-550 items-center">
                              <span>Fee Jastip:</span>
                              <span className="font-mono text-indigo-650 font-semibold text-indigo-600">+{formatRupiah(product.feeJastip)}</span>
                            </div>
                            <div className="h-px bg-slate-200/50 my-1" />
                            <div className="flex justify-between items-end">
                              <span className="text-[10.5px] font-semibold text-slate-800">Total Nett:</span>
                              <span className="font-mono font-bold text-slate-950 text-[13px] sm:text-sm">
                                {formatRupiah(totalCost)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive touch action button */}
                        <div className="p-4 border-t border-slate-50 flex items-center justify-between text-xs text-indigo-600 font-semibold group-hover:text-indigo-700 transition-colors bg-slate-50/20">
                          <span>Lihat Detail & Beli</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white border rounded-2xl p-16 text-center space-y-3">
                  <Database className="w-12 h-12 text-slate-350 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-800">Tidak ada produk ditemukan</h3>
                  <p className="text-xs text-slate-450 max-w-sm mx-auto">
                    Kami tidak dapat menemukan barang jastip dengan query pencarian "{searchQuery}" pada filter "{selectedCategory}".
                  </p>
                  <button
                    onClick={() => { setSearchQuery(""); setSelectedCategory("Semua"); }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-medium cursor-pointer"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {/* VIEW 2: PRODUCT DETAIL PAGE */}
        {activeView === "detail" && selectedProduct && (
          <DetailProductView
            product={selectedProduct}
            onClose={() => {
              setActiveView("catalog");
              setSelectedProduct(null);
            }}
            onAddToCart={handleAddToCart}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {/* VIEW: DAFTAR WISHLIST / FAVORIT */}
        {activeView === "wishlist" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-in">
            <div className="border-b border-slate-200 pb-4">
              <h1 className="text-2xl sm:text-3xl font-display font-medium text-slate-950 flex items-center gap-2">
                <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
                <span>Daftar Favorit Jastip Anda</span>
              </h1>
              <p className="text-xs text-slate-450 mt-1">
                Semua produk jastip mancanegara yang Anda incar tersimpan dengan aman di peramban browser Anda.
              </p>
            </div>

            {products.filter((p) => wishlist.includes(p.id)).length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.filter((p) => wishlist.includes(p.id)).map((product) => {
                  const totalCost = product.originalPrice + product.feeJastip;
                  return (
                     <div
                       key={product.id}
                       onClick={() => {
                         setSelectedProduct(product);
                         setActiveView("detail");
                       }}
                       className="bg-white rounded-2xl border border-slate-150 overflow-hidden hover:shadow-lg hover:border-indigo-150 transition-all duration-300 cursor-pointer flex flex-col group relative"
                     >
                       {/* Image wrapper */}
                       <div className="aspect-square bg-slate-50/70 p-4 relative flex items-center justify-center overflow-hidden border-b border-slate-100">
                         <img
                           src={product.image}
                           alt={product.name}
                           referrerPolicy="no-referrer"
                           className="w-full h-full object-contain rounded-xl"
                         />
                         
                         {/* Origin tag */}
                         <span className="absolute top-3 left-3 px-2 py-0.5 bg-slate-900 text-white font-mono text-[9px] font-bold tracking-widest rounded-md shadow-xs opacity-90 uppercase">
                           {product.country}
                         </span>

                         {/* Wishlist button */}
                         <button
                           onClick={(e) => {
                             e.stopPropagation();
                             handleToggleWishlist(product.id);
                           }}
                           className="absolute top-3 right-3 p-2 bg-white/95 hover:bg-white text-rose-500 rounded-full shadow-md hover:scale-105 active:scale-90 transition-all cursor-pointer z-10"
                         >
                           <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                         </button>
                       </div>

                       {/* Contents */}
                       <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                         <div className="space-y-1">
                           <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{product.category}</span>
                           <h3 className="font-semibold text-slate-900 text-sm leading-snug line-clamp-2 h-10 leading-snug">
                             {product.name}
                           </h3>
                         </div>

                         <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-1 text-xs">
                           <div className="flex justify-between text-slate-550">
                             <span>Harga Asli:</span>
                             <span className="font-mono">{formatRupiah(product.originalPrice)}</span>
                           </div>
                           <div className="flex justify-between text-slate-550">
                             <span>Fee Jastip:</span>
                             <span className="font-mono text-indigo-600">+{formatRupiah(product.feeJastip)}</span>
                           </div>
                           <div className="h-px bg-slate-200/50 my-1" />
                           <div className="flex justify-between items-end">
                             <span className="text-[10.5px] font-semibold text-slate-800">Total Nett:</span>
                             <span className="font-mono font-bold text-slate-950 text-xs sm:text-sm">
                               {formatRupiah(totalCost)}
                             </span>
                           </div>
                         </div>
                       </div>

                       <div className="p-3 border-t border-slate-50 text-center text-xs text-indigo-600 font-bold bg-slate-50/20 group-hover:text-indigo-700">
                         Lihat Detail Jastip
                       </div>
                     </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center space-y-4 max-w-lg mx-auto">
                <Heart className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-base font-semibold text-slate-900">Belum ada barang favorit</h3>
                <p className="text-xs text-slate-450 leading-relaxed">
                  Temukan barang jastip idaman Anda di Katalog dan klik ikon Heart (hati) untuk menyimpannya di sini agar lebih mudah dipantau ketersediaannya!
                </p>
                <button
                  onClick={() => setActiveView("catalog")}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-505 text-white rounded-xl text-xs font-semibold cursor-pointer shadow-lg shadow-indigo-600/10 transition-all font-sans"
                >
                  Mulai Eksplorasi Katalog
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: SHOPPING CART */}
        {activeView === "cart" && (
          <CartView
            cartItems={cartItems}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onProceedToCheckout={handleProceedToCheckout}
            onBackToCatalog={() => setActiveView("catalog")}
          />
        )}

        {/* VIEW 4: DOUBLE CHECKOUT PAGE FORM */}
         {activeView === "checkout" && (
          <CheckoutView
            cartItems={cartItems}
            discount={checkoutDiscount}
            promoCode={checkoutPromoCode}
            onBackToCart={() => setActiveView("cart")}
            onSubmitOrder={handleSubmitOrderFinal}
          />
        )}

        {/* VIEW 5: LIVE COURIER TRACKING TIMELINE */}
        {activeView === "tracking" && (
          <TrackingView 
            orders={orders} 
            defaultSearchId={lastSubmittedOrderId}
            onAddFeedback={(orderId, rating, comment) => {
              setOrders((prev) => 
                prev.map((order) => {
                  if (order.id === orderId) {
                    return {
                      ...order,
                      feedback: {
                        rating,
                        comment,
                        createdAt: new Date().toLocaleDateString("id-ID")
                      }
                    };
                  }
                  return order;
                })
              );
              alert("Terima kasih atas penilaian Anda! Saran Anda sangat berharga bagi JastipGO.");
            }}
          />
        )}

        {/* VIEW 6: OPERATOR / ADMIN MONITOR PANEL */}
        {activeView === "admin" && (
          <AdminView
            orders={orders}
            products={products}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onRestockProduct={handleRestockProduct}
            hubStocks={hubStocks}
          />
        )}

      </main>

      {/* Modern footer for corporate presence */}
      <footer className="bg-slate-900 text-slate-350/90 py-12 border-t border-slate-950 font-sans" id="corporate-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="text-lg font-display font-extrabold text-white">Jastip<span className="text-indigo-400">GO</span></div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Platform Jasa Titip (Jastip) internasional tepercaya, mudah, dan transparan. Menghubungkan pembeli Indonesia dengan shoppers terbaik sedunia secara langsung.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Negara Terlayani</h4>
            <ul className="text-[11px] space-y-2 text-slate-400">
              <li>Singapura (Asia Tenggara Cargo)</li>
              <li>Jepang (Tokyo Hub & Airport Narita)</li>
              <li>Korea Selatan (Seoul Myeongdong)</li>
              <li>United Kingdom & London Store</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Metode Transparan</h4>
            <ul className="text-[11px] space-y-2 text-slate-400">
              <li>Pemisahan Harga Asli & Jasa</li>
              <li>Sertifikasi Keaslian Barang</li>
              <li>WA Status Live Broadcast</li>
              <li>Asuransi Cargo Udara Terpadu</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Dukungan Darurat</h4>
            <div className="p-3 bg-white/5 rounded-xl border border-white/10 space-y-1.5 text-[11px]">
              <div className="text-indigo-300 font-semibold">Hub Operator Anita / Rudi</div>
              <p className="text-slate-400">WhatsApp: +62 821-6543-9872</p>
              <p className="text-slate-500 font-mono text-[9px]">Server: Cloud RUN Container-3000</p>
            </div>
          </div>

        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© 2026 PT Jastipgo Global Indonesia. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-indigo-400">Syarat Ketentuan</a>
            <a href="#" className="hover:text-indigo-400">Kebijakan Privasi</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
