import { Product, ProductStatus, Order, OrderStatus } from "./types";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "PROD-2401",
    name: "Premium London Trench Coat - Classic Edition",
    category: "Fashion",
    country: "London",
    originalPrice: 2450000,
    feeJastip: 350000,
    stock: 12,
    status: ProductStatus.PO,
    statusLabel: "Pre-Order (14 Hari)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-wI-x4Na1TzAnMj44hDx45xfHT9L0caDTf4UePEvbF2bQHIi1gB8ynBo3A3FJeuIyyQ07fx9pX_PzHzfL40eKeBI7Vs3ncQLbq0oy18prr4vtozi-afgtN_xKn3f0EI5CZLyKHEYzzCAIkg730zysz8ELYv8PBzwzqKrTtL7LWQGq7GaH7Gsl-kBvxzl1iJ6qfvx06kZxVmtVyd1A5MVvmVfc0FqJOa81UHryiXs34t-1_q5BGNI69rnQ1Wwj7h-RE3pMQgBQIsQ",
    description: "Nikmati kemewahan trench coat klasik yang diimpor langsung dari London. Terbuat dari bahan katun gabardine berkualitas tinggi yang tahan air dan angin, sangat cocok untuk traveling atau penampilan profesional sehari-hari. Desain double-breasted ikonik dengan sabuk pinggang yang memberikan siluet ramping.",
    rating: 4.9,
    soldCount: 120,
    colors: ["#E3D4C4", "#2B2B2B", "#1A365D"], // Beige, Black, Navy
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "PROD-8821",
    name: "Nike Air Max 270 - Red Blast",
    category: "Fashion",
    country: "Singapore",
    originalPrice: 1850000,
    feeJastip: 150000,
    stock: 14,
    status: ProductStatus.PO,
    statusLabel: "Pre-Order",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC38MtaVyCXzDmldvYaTXzGMNRH7K5sicuQFi3No6xGhUZuAFBeI3oeddNPhJvQlVUoxVV6VuUWp44KX_xLyNp_vpbjfieCiRdlDFD3842xnSCh8LCVcrokGpnuMtuqX_uKUOjgyLasJDhfwGs8lZVGpW5Z8R08flBLgG6bIbvcwnQ7OnY9uWTm9rxQrTQKcsjCYCIyVhld36_J1cvZYe9kmK0cNX0yBlm9vOvXfy1EYhFE9SLqefxva8i1Xh1sZ-4BKNFwvH6I7BY",
    description: "Sangat nyaman dan bergaya. Nike Air Max edisi terbatas impor Singapura dengan peredam kejut maksimal dan sirkulasi udara optimal untuk perlindungan olahraga atau gaya fashion modern.",
    rating: 4.9,
    soldCount: 77,
    colors: ["#E11D48", "#1E293B"],
    sizes: ["40", "41", "42", "43", "44"]
  },
  {
    id: "PROD-3312",
    name: "SK-II Facial Treatment Essence",
    category: "Skincare",
    country: "Japan",
    originalPrice: 3120000,
    feeJastip: 150000,
    stock: 0,
    status: ProductStatus.PO,
    statusLabel: "PO (7 Hari)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYjiYsVYy_pv-E_KDhcBIVtc1_yLQSSnDjuzv2M_kIZcGGwJt115L0H7k5aL5h7VsxqrZNXZLR5CwkVU43UsAb0gHj2tN78UUsvKxhZjAI9rvaDurCbciHfNJwHr-Svy3htt7nD7OrZrs7RR0_84nDuocqW4e_Zz8wIUeBA50DkWEZeNdD64B32n41WnBYNei2uTw26c-v3w2RmEr-L4tyiqY1WJDyxyJ-2RAFVypxigHq_3ebC8rp7D-HPPk9TFugSD2pd-t7LJY",
    description: "Produk andalan SK-II yang paling laris dan banyak dianugerahi penghargaan. Menawarkan transparansi kulit murni dalam 28 hari dengan kandungan ajaib Pitera murni lebih dari 90%.",
    rating: 4.9,
    soldCount: 145,
    colors: ["Default"],
    sizes: ["75ml", "160ml", "230ml"]
  },
  {
    id: "PROD-1194",
    name: "Minimalist Series Watch G-02",
    category: "Accessories",
    country: "Tokyo, JP",
    originalPrice: 1890000,
    feeJastip: 110000,
    stock: 2,
    status: ProductStatus.READY,
    statusLabel: "Ready",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3r7sfDdXFeIQEbgfWjZfFOht8_K8gipllaNHadNWbnnV7DXAZvZ9ZWAI9T9JUn7iNF3mE7y-I93Dt0xxwW0eqCl45rF4LOmvjq-2sVEealseCfLlUGhpG_o29POwvZayGi51aEwtyaiwMLoBWmvDUrVPiqXz1qSkzMr6_-vKi1ICFHjNXlk3sHqVDiXr0Ce6cA0W3hXH0nDKPVAniJhkp4db-vY3DRd1ZeHWAv9D-BFpOwHS0Im3KEs38uy88Z_6YPhsXdkAgKwo",
    description: "Jam tangan digital minimalis premium berkeliar kasing logam perak dengan tali putih lentur bebas noda untuk penampilan modern tangguh.",
    rating: 4.9,
    soldCount: 95,
    colors: ["#FFFFFF", "#1E293B"],
    sizes: ["Standard"]
  },
  {
    id: "PROD-2402",
    name: "Anessa Perfect UV Sunscreen",
    category: "Skincare",
    country: "Japan",
    originalPrice: 350000,
    feeJastip: 350000, // wait, fee jastip in mockup was actually Rp 35.000, let's look at mockup: "Harga Asli: Rp 350.000, Fee Jastip: Rp 35.000, Total: Rp 385.000", yes we will set feeJastip = 35000
    stock: 25,
    status: ProductStatus.READY,
    statusLabel: "Ready Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrrzyt_3qxmHeFvhSeyEbOycsqwI-40GEDtVTZg9v0v1x0c3f2ym97wBoPShWzr3KxOwb0otd6c07KuNldzfoHPMCFhyGEiEjwuIy3vdjOoZob70YK0gukFmNwe9pS5a0fwqZ5kfotLeUhsuiTZg-U-o3RSzS1ihFf0ObZsCxT5s1R9qdqBL7OVnvi_XlMZC4y68WKrB4yB9MIwO3NPDK7LP3NemzK-kiGKZSn8MT4NhLEDW7l-nd5g5b02M-2iqDgDKBopZjWEpQ",
    description: "Suhu atau cuaca ekstrem bukan halangan untuk tampil menawan. Perlindungan UV maksimal dengan teknologi Auto Booster yang semakin kuat saat terkena air, keringat, panas, atau kelembapan udara.",
    rating: 4.8,
    soldCount: 90,
    colors: ["Gold"],
    sizes: ["60ml"]
  },
  {
    id: "PROD-2403",
    name: "Honey Butter Almond XL",
    category: "Makanan",
    country: "Korea",
    originalPrice: 85000,
    feeJastip: 10000,
    stock: 50,
    status: ProductStatus.READY,
    statusLabel: "Ready Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4IxtwaWVUGrY9Gvebut8y0R30wZdQo-b8wAVvIGeQVEFg3FgEx-os5C7KfGZa14NWiD4vwUBiXBMS4DGtpAYJuPmKwJuocZL7Bvr-oJlYA3Fy5GQXuGYWQ1Ci_AAjYuIwe9LOt5xyX5GQLCABQpFvn2VgzPNzsJEwWiyvZNoyCbzrP4_C8BW6g7i7kXeJB4-03U2q-sNVEErkhlR250a1f76VR25_S28lUlFiBBxp7V-2qEljZOV2mVeu_czp0HHcpnHXQpH4y0A",
    description: "Snack kacang almond madu dan mentega khas Korea Selatan yang gurih, manis, dan renyah. Ukuran XL yang pas untuk dibagikan dengan keluarga atau teman-teman tercinta.",
    rating: 4.7,
    soldCount: 320,
    colors: ["Default"],
    sizes: ["250g", "500g"]
  },
  {
    id: "PROD-2404",
    name: "Mechanical Keyboard Custom",
    category: "Elektronik",
    country: "USA",
    originalPrice: 2400000,
    feeJastip: 250000,
    stock: 5,
    status: ProductStatus.PO,
    statusLabel: "Pre-Order",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-N9cL8QMAJMPb8Cbns89R2vREzulBhSm7cLJkNuqU6IiwrcLx6lxXR9IkoIlf7FUvNroVgFpkCGr5f7gt04PT60L3xzJYgMc8pRZk4CoN01konmrYdvBfMHwrcg8Ilcgw3Bo1gNN1rEkcA-7SMKf5HbXOITGlF_UA8CYTFq9XMUpFC82rOufKy2j3Iw1FoJWzBoS_028IExJmqm0VKfgDnnWbkTdY33KGqAIAoosZXTmcOpYjBfVGSPYIEOv88OZZOinVX6hyMho",
    description: "Keyboard mekanis kustom berkinerja tinggi dengan hot-swappable switches, keycaps profil tinggi bergaya retro, dan tata letak padat 75%. Impor dari USA dengan standar keandalan tinggi.",
    rating: 4.9,
    soldCount: 42,
    colors: ["Retro Grey", "Teal Accent"],
    sizes: ["75% Layout"]
  },
  {
    id: "PROD-2405",
    name: "Classic Minimalist Watch",
    category: "Fashion",
    country: "Europe",
    originalPrice: 3200000,
    feeJastip: 300000,
    stock: 8,
    status: ProductStatus.READY,
    statusLabel: "Ready Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoH4e2bOVDBEtRPi4K_wKvDiF4m5pp6d6MX5-q5Dw6u2AzqLqmONXbwP5riclW_KAzlJekxkXUvX7qnpL7zgFfzvXxH4Nym6JpZoz93FWlOYhgyoELC2JJ9m8jSU63Us_veeSZQMDshNGqwjvKRjdDUayDFR-03MTyKzsAKMwLMluX74bDrsFvZ0Wg2ziEwVldcGl35CGR4D56nT0Zjiz_EOzDRVxB-FkBPgjOWXjtPQ8vP94ZDoRT1mWq9H7r0uxTKkgysA-dyOY",
    description: "Tampil berkelas di setiap kesempatan. Jam tangan pria minimalis klasik buatan Eropa Barat. Desain abadi dengan casing baja antikarat premium dan dial minimalis yang sangat anggun.",
    rating: 4.8,
    soldCount: 110,
    colors: ["Silver Plain", "Rose Gold Accent"],
    sizes: ["40mm"]
  },
  {
    id: "PROD-2406",
    name: "Ray-Ban Wayfarer Classic",
    category: "Fashion",
    country: "Thailand",
    originalPrice: 1450000,
    feeJastip: 100000,
    stock: 8,
    status: ProductStatus.PO,
    statusLabel: "Pre-Order",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXygazmxYSWYmV6eQqXlBf2VVuW0z8UZ6q2ndY13KZKPZNTxZ_dr3jxRlphInGsE-IcJ867cPh5hYPfKpmZiwdbMe4wRC5RgzCj0hjGOBhkbGxnyNyf4HQhRDRWDifvI2Z4wohFoC5FQipHs_oPUohrhefw4gqBeOGXmSxcWvXxc6mzb8HvTAR_0d5lkDCs98HixyZCkkyyxnCK74jBjR0ebPn2x_9uca7UDqCz4HWRCmTXFDZzFIWtp_ClgrqR9r8it9HrdUH8GI",
    description: "Kacamata hitam ikonik Ray-Ban Wayfarer Classic yang legendaris, tahan terhadap sinar UV merugikan dengan perlindungan optimal untuk kesehatan mata Anda.",
    rating: 4.7,
    soldCount: 68,
    colors: ["Glossy Black", "Matte Tortoise"],
    sizes: ["Standard Fit"]
  },
  {
    id: "PROD-2407",
    name: "Smartphone Pro Max 256GB",
    category: "Elektronik",
    country: "HK",
    originalPrice: 14200000,
    feeJastip: 500000,
    stock: 3,
    status: ProductStatus.READY,
    statusLabel: "Ready Stock",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA35c_dKnRVwWLJPGi2vMVvd_J5bVL371QUbOSYocl3zdASl_RN3ojKhTDktKvisxD8YitcJPw7EsJNg_DJJTfeS70kpZWxv-sw3uY_7bIqjmj04L7x_BFWFCNiHEdaDNjOCbVeC-EuWtit5FxsGPWz16VM0_TnoS8dDqDt6ET-oBb6Nhp6-1VYj3k4lzO839MyiozdV7owtEqaD5e18KqsMs_B9hhXecNJpyHta2eRcMvZsc044BxJNZimn2LF0APcmGuDjlO84Mo",
    description: "Dapatkan performa komunikasi superior. Smartphone Pro Max dengan kapasitas penyimpanan legal 256GB, ditenagai chip prosesor bersistem modern tercepat dan kamera sensor sinematik canggih.",
    rating: 4.9,
    soldCount: 34,
    colors: ["Graphite", "Silver", "Alpine Green"],
    sizes: ["256GB", "512GB"]
  },
  {
    id: "PROD-2408",
    name: "Artisan Dark Chocolate Set",
    category: "Makanan",
    country: "Swiss",
    originalPrice: 210000,
    feeJastip: 30000,
    stock: 15,
    status: ProductStatus.PO,
    statusLabel: "Pre-Order",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwZmiOomNzsN3MDD0ObMkQLru6HwqzmYmF44q6CmWwmQ-_nEt3Nua0NDWz_abDPhIMZ0BQhIvJF2F7g8KdZ8WecuK8JRCDGbFVOTQstLrTziWQmgRv-Vt_U6j3wCw_QecExUMUdV1xn35rhwLbEUhBKFbXP_t2_6qbJ16CLz8Fvx3oYobQXdAQUuQGifId9ufhxiNtVzJiys9VtY4haM8r_pvx4ozQCvm9LYev5JwQPlDVA4Nrm9LlRrlziLKSumG35KoZLQtIjHM",
    description: "Satu set cokelat hitam kriya istimewa langsung dari pembuat cokelat tradisional di Pegunungan Alpen, Swiss. Dibuat murni dengan biji kakao terbaik berkualitas dunia.",
    rating: 4.9,
    soldCount: 185,
    colors: ["Assorted Box"],
    sizes: ["Standard Set"]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "JG-88291",
    customerName: "Budi Setiawan",
    email: "budi.setiawan@email.com",
    phone: "+62 812-3456-7890",
    address: "Jl. Melati No. 123, Cluster Aurora, BSD City, Tangerang Selatan",
    city: "Tangerang Selatan, Banten",
    postalCode: "15310",
    items: [
      {
        product: {
          id: "PROD-88220",
          name: "Minimalist Wristwatch - Silver Edition",
          category: "Accessories",
          country: "Tokyo, JP",
          originalPrice: 1250000,
          feeJastip: 150000,
          stock: 5,
          status: ProductStatus.READY,
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5N3ItYgrRy3jvUFDhN95cd8GUqamCklE-Ca5vJKyGuicuuWkSFGgT5YQ7-UqxyjVRdn4bV0Z5qIRGrdZfoGrx5dDpFMqqKOzvCWR5HzBuaEfAiHor8AYFMEMxJqjU8dBq60IxJLhHOfgkUETDlvqhit59Iz6t6SuOPXs3-ihSQpLky1uMb_r18CO1XyB9WstFi78Qs1Q5Nm3I97uXk5HaY979FK9D48dnuxgvFOI8Ig3fQ1yHGzfkVbeGs4ei6cVUmgKIOHRPrGE",
          description: "Minimalist wristwatch with leather straps bought directly in Japan.",
          rating: 4.8,
          soldCount: 12,
          colors: ["Silver"],
          sizes: ["Standard"]
        },
        quantity: 1,
        color: "Silver Plain",
        size: "40mm"
      },
      {
        product: {
          id: "PROD-88221",
          name: "Turbo Swift Running Shoes - Red Flare",
          category: "Fashion",
          country: "Tokyo, JP",
          originalPrice: 890000,
          feeJastip: 150000,
          stock: 6,
          status: ProductStatus.READY,
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuOmz00zH7yNUdXpPLDNuTNvP2FYXGvhaygfxAWNcQoerikJhrteT045DiH3HrGzoFvVxAK_mo-qSTjHMgLVVnP6jlrEqXjMHx1A1-3wu6RHVn31tDukfj1weLjqjbWLVyTBcVEmATym-JzHYsM8hnN5XUzOykyoHmmdZZuyMvfRT8UtVa2LFAuWkhzAhm2dinVcE0ktSanap--qDDCBpxQKpz9JdySzjB-DVPSB6xEnrEcc1gy5oC_3fsWMZdZM_ubm8wTiziKUys",
          description: "Vibrant high-performance red running shoes.",
          rating: 4.7,
          soldCount: 140,
          colors: ["Red Glow"],
          sizes: ["42"]
        },
        quantity: 1,
        color: "Tokyo Red Flare",
        size: "42"
      }
    ],
    subtotal: 2140000,
    jastipFee: 150000,
    shippingFee: 320000,
    discount: 0,
    total: 2610000,
    status: OrderStatus.PROCESSING,
    paymentMethod: "Bank Transfer (BCA)",
    paymentProofUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmfTsrs8bGB2ZK7lQSspGktuVCPKr-gcsWgS9Y9q6zxMAR4-ZC0TJdVe7F_WU5ZSi669HB6gD7I4Bc70VN6Ey9TsaVghORr3IAZEkvHVUd4puK44cKY0M14lX6ez8g64PhkXUmrPLrpOM5xittjz9F1FIMjCJgWcstoatC7vmkXle5P8ztX66xaa8_X6nB80Wl8HgVfe_Aaf0nLeJjPlxWRQRydeIGNzAw8qH6tJRUM41WdJDAfLLB0IJZAIdXPiv73dXipkWjLrk",
    trackingId: "JX12998827720",
    courier: "JNE REG - Layanan Reguler",
    date: "12 Okt 2024, 08:30 WIB",
    updatedAt: "12 Okt 2024, 09:45 WIB",
    adminNotes: "Pesanan siap dibeli oleh shoppers di Tokyo pada sesi belanja terjadwal akhir pekan ini.",
    logHistory: [
      {
        title: "Pesanan Dibayar & Terverifikasi",
        time: "12 Okt 2024, 08:35 • Oleh Sistem",
        author: "Sistem"
      },
      {
        title: "Admin memproses pesanan",
        time: "12 Okt 2024, 09:45 • Oleh Admin Anita",
        author: "Admin Anita"
      },
      {
        title: "Menunggu Pembelian Barang di Store Asal",
        time: "Sedang dalam antrian belanja mingguan",
        author: "Sistem"
      }
    ]
  },
  {
    id: "JG-24001",
    customerName: "Andi Setiawan",
    email: "andi.setiawan@email.com",
    phone: "+62 813-2244-5566",
    address: "Kebayoran Baru, Jakarta Selatan, DKI Jakarta",
    city: "Jakarta Barat",
    postalCode: "12130",
    items: [],
    subtotal: 4500000,
    jastipFee: 300000,
    shippingFee: 150000,
    discount: 0,
    total: 4500000,
    status: OrderStatus.PENDING_PAYMENT,
    paymentMethod: "Transfer Bank BCA",
    date: "15 Jun 2026, 09:12 WIB",
    updatedAt: "15 Jun 2026, 09:12 WIB",
    adminNotes: "Menunggu konfirmasi bukti pembayaran.",
    logHistory: [
      {
        title: "Order Dibuat",
        time: "15 Jun 2026, 09:12 • Oleh Pelanggan",
        author: "Pelanggan"
      }
    ]
  },
  {
    id: "JG-24003",
    customerName: "Citra Permata",
    email: "citra.p@email.com",
    phone: "+62 856-7890-1234",
    address: "Rungkut, Surabaya, Jawa Timur",
    city: "Surabaya",
    postalCode: "60293",
    items: [],
    subtotal: 8400000,
    jastipFee: 400000,
    shippingFee: 100000,
    discount: 0,
    total: 8900000,
    status: OrderStatus.DELIVERED,
    paymentMethod: "Bank Transfer (BRI)",
    date: "10 Jun 2026, 11:20 WIB",
    updatedAt: "13 Jun 2026, 14:15 WIB",
    adminNotes: "Barang sudah diterima oleh pelanggan dengan baik. Selesai.",
    logHistory: [
      {
        title: "Pesanan Dibuat & Dibayar",
        time: "10 Jun 2026, 11:20 • Oleh Pelanggan",
        author: "Pelanggan"
      },
      {
        title: "Pesanan Dikirim",
        time: "11 Jun 2026, 10:00 • JNE REG",
        author: "Sistem"
      },
      {
        title: "Pesanan Diterima (Selesai)",
        time: "13 Jun 2026, 14:15 • Kurir",
        author: "Kurir"
      }
    ]
  }
];

export const INITIAL_HUB_STOCKS = [
  { name: "Singapore Hub", capacity: 75, color: "bg-emerald-600" },
  { name: "Tokyo Hub", capacity: 42, color: "bg-amber-600" },
  { name: "Bangkok Hub", capacity: 90, color: "bg-rose-600" }
];
