// MegaMart / ShopVerse Catalog & Artwork Data
// Rich multi-category catalog with realistic pricing, specs, variants, offers, and crisp vector illustrations

const CURRENCY_CONFIG = {
  INR: { symbol: "₹", rate: 1, locale: "en-IN", freeShipThreshold: 499 },
  USD: { symbol: "$", rate: 0.012, locale: "en-US", freeShipThreshold: 35 }
};

const COUPONS = {
  SAVE10: { type: "percent", value: 10, maxDiscount: 3000, label: "10% off (up to ₹3,000)" },
  WELCOME500: { type: "flat", value: 500, minOrder: 1999, label: "₹500 off on orders above ₹1,999" },
  FESTIVE20: { type: "percent", value: 20, maxDiscount: 5000, label: "20% Festive Off (up to ₹5,000)" }
};

const CATEGORIES = [
  { id: "All", label: "All Categories", icon: "grid" },
  { id: "Mobiles", label: "Mobiles", icon: "phone" },
  { id: "Electronics", label: "Electronics", icon: "laptop" },
  { id: "Audio", label: "Audio", icon: "headphones" },
  { id: "Fashion", label: "Fashion", icon: "knit" },
  { id: "Home & Kitchen", label: "Home & Kitchen", icon: "lamp" },
  { id: "Appliances", label: "Appliances", icon: "coffee" },
  { id: "Footwear", label: "Footwear", icon: "shoe" },
  { id: "Books", label: "Books", icon: "book" }
];

const HERO_SLIDES = [
  {
    id: "slide-1",
    badge: "BIG SAVING DAYS · LIVE NOW",
    title: "Up to 65% Off Electronics & Flagship Audio",
    subtitle: "No-Cost EMI from ₹1,250/mo · Extra 10% instant bank discount on HDFC & SBI cards",
    cta: "Shop Electronics",
    filterCategory: "Electronics",
    gradient: "linear-gradient(125deg, #0f172a 0%, #1e3a5f 55%, #2874f0 100%)",
    accent: "#ffd814",
    artType: "hero-tech"
  },
  {
    id: "slide-2",
    badge: "NEW LAUNCHES · 5G READY",
    title: "Next-Gen Smartphones Starting ₹18,999",
    subtitle: "Exchange bonus up to ₹15,000 · Same-day Prime delivery in metro cities",
    cta: "Explore Mobiles",
    filterCategory: "Mobiles",
    gradient: "linear-gradient(125deg, #1b132a 0%, #4c1d95 55%, #7c3aed 100%)",
    accent: "#febd69",
    artType: "hero-mobile"
  },
  {
    id: "slide-3",
    badge: "HOME & KITCHEN UPGRADE",
    title: "Artisan Lighting, Espresso & Smart Living",
    subtitle: "Curated home essentials, cookware & appliances with 7-day easy replacement",
    cta: "Upgrade Home",
    filterCategory: "Home & Kitchen",
    gradient: "linear-gradient(125deg, #1c2419 0%, #2d4739 55%, #3d6b52 100%)",
    accent: "#fde68a",
    artType: "hero-home"
  },
  {
    id: "slide-4",
    badge: "END OF SEASON FASHION",
    title: "Min. 40% Off Everyday Carry, Sneakers & Apparel",
    subtitle: "Handpicked merino knits, vegetable-tanned leather totes & running gear",
    cta: "Shop Fashion",
    filterCategory: "Fashion",
    gradient: "linear-gradient(125deg, #3b1518 0%, #7f1d1d 55%, #c2410c 100%)",
    accent: "#fef08a",
    artType: "hero-fashion"
  }
];

const BENTO_CARDS = [
  {
    title: "Up to 60% off | Audio & Wearables",
    linkText: "See all audio deals",
    category: "Audio",
    items: [
      { label: "ANC Headphones", productId: "anc-headphones", bg: "#eef4ff" },
      { label: "AMOLED Smartwatches", productId: "smartwatch-pro", bg: "#fef3c7" },
      { label: "Studio Earbuds", productId: "studio-buds", bg: "#f3e8ff" },
      { label: "Portable Speakers", productId: "boom-speaker", bg: "#ecfdf5" }
    ]
  },
  {
    title: "Upgrade your workspace & laptops",
    linkText: "Explore Electronics",
    category: "Electronics",
    items: [
      { label: "Ultrabook Pro 14\"", productId: "ultrabook-pro", bg: "#f1f5f9" },
      { label: "Mechanical Keyboards", productId: "mech-keyboard", bg: "#fff1f2" },
      { label: "4K IPS Monitors", productId: "monitor-4k", bg: "#eff6ff" },
      { label: "Mirrorless Cameras", productId: "mirrorless-cam", bg: "#fefce8" }
    ]
  },
  {
    title: "Revamp your home & kitchen",
    linkText: "Shop Home & Kitchen",
    category: "Home & Kitchen",
    items: [
      { label: "Arc Paper Lamp", productId: "arc-lamp", bg: "#fdf4eb" },
      { label: "Espresso Barista", productId: "espresso-maker", bg: "#f5f5f4" },
      { label: "Digital Air Fryer", productId: "air-fryer", bg: "#ecfeff" },
      { label: "Speckled Bowls", productId: "pour-bowl", bg: "#fef9c3" }
    ]
  },
  {
    title: "Trending in Mobiles & Fashion",
    linkText: "Browse top sellers",
    category: "Mobiles",
    items: [
      { label: "Apex 5G Flagship", productId: "apex-5g", bg: "#f5f3ff" },
      { label: "Nova Pro 5G", productId: "nova-5g", bg: "#e0f2fe" },
      { label: "Day Leather Tote", productId: "day-tote", bg: "#fff7ed" },
      { label: "AeroRun Sneakers", productId: "aerorun-shoes", bg: "#f0fdf4" }
    ]
  }
];

const PRODUCTS = [
  {
    id: "apex-5g",
    name: "Apex X15 Pro 5G (256GB, Titanium Natural) — 120Hz LTPO AMOLED, 50MP Triple Pro Camera",
    shortName: "Apex X15 Pro 5G",
    brand: "Apex Mobile",
    category: "Mobiles",
    price: 64999,
    mrp: 79999,
    rating: 4.7,
    reviewsCount: 4821,
    badge: "Best Seller",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: true,
    dealClaimed: 82,
    boughtCount: "5K+ bought in past month",
    deliveryDays: 1,
    seller: "Appario Retail Private Ltd",
    warranty: "1 Year Manufacturer Warranty",
    icon: "phone",
    hue: "#eef2ff",
    colors: [
      { name: "Titanium Natural", hex: "#9ca3af" },
      { name: "Obsidian Black", hex: "#1f2937" },
      { name: "Desert Gold", hex: "#d97706" }
    ],
    variants: [
      { label: "128GB", priceDelta: -6000 },
      { label: "256GB", priceDelta: 0 },
      { label: "512GB", priceDelta: 12000 }
    ],
    highlights: [
      "6.7-inch 120Hz LTPO Super Retina XDR display with 2,500 nits peak brightness",
      "Flagship 4nm Octa-core processor with 12GB LPDDR5X RAM & vapor chamber cooling",
      "50MP Sony IMX OIS main + 48MP ultrawide + 5x optical periscope telephoto camera",
      "5000mAh silicon-carbon battery with 80W wired & 30W wireless fast charging"
    ],
    specs: {
      "Display": "6.7\" LTPO AMOLED, 120Hz",
      "Processor": "Snapdragon Elite 4nm",
      "Battery": "5000 mAh, 80W Fast Charge",
      "OS": "Android 16 (5 Years Updates)"
    },
    frequentlyBought: ["studio-buds", "smartwatch-pro"]
  },
  {
    id: "nova-5g",
    name: "Nova Pulse 5G (128GB, Midnight Teal) — 67W TurboCharge & OIS Night Camera",
    shortName: "Nova Pulse 5G",
    brand: "NovaTech",
    category: "Mobiles",
    price: 21999,
    mrp: 28999,
    rating: 4.4,
    reviewsCount: 3190,
    badge: "Deal of the Day",
    choice: "Assured",
    prime: true,
    cod: true,
    inStock: true,
    deal: true,
    dealClaimed: 74,
    boughtCount: "3K+ bought in past month",
    deliveryDays: 1,
    seller: "Darshita Etel",
    warranty: "1 Year Brand Warranty",
    icon: "phone2",
    hue: "#e0f2fe",
    colors: [
      { name: "Midnight Teal", hex: "#0f766e" },
      { name: "Frost White", hex: "#e2e8f0" },
      { name: "Graphite", hex: "#334155" }
    ],
    variants: [
      { label: "128GB / 8GB", priceDelta: 0 },
      { label: "256GB / 12GB", priceDelta: 3000 }
    ],
    highlights: [
      "6.67-inch FHD+ 120Hz AMOLED display with Corning Gorilla Glass Victus protection",
      "64MP OIS Night Portrait camera with 4K 60fps stabilized video recording",
      "Dual stereo speakers with Dolby Atmos & IP64 splash resistance",
      "67W TurboCharge included in box — 0 to 50% in 17 minutes"
    ],
    specs: {
      "Display": "6.67\" FHD+ 120Hz AMOLED",
      "RAM / Storage": "8GB / 128GB UFS 3.1",
      "Charging": "67W Adapter Included",
      "5G Bands": "13 Global 5G Bands"
    },
    frequentlyBought: ["studio-buds", "boom-speaker"]
  },
  {
    id: "ultrabook-pro",
    name: "ZenCore Ultrabook Pro 14 (16GB/512GB SSD, OLED 2.8K) — Aluminum Unibody Laptop",
    shortName: "ZenCore Ultrabook Pro 14",
    brand: "ZenCore",
    category: "Electronics",
    price: 74990,
    mrp: 98990,
    rating: 4.8,
    reviewsCount: 1642,
    badge: "Top Rated",
    choice: "Amazon's Choice",
    prime: true,
    cod: false,
    inStock: true,
    deal: true,
    dealClaimed: 65,
    boughtCount: "1K+ bought in past month",
    deliveryDays: 2,
    seller: "Clicktech Retail Pvt Ltd",
    warranty: "2 Years Onsite Warranty",
    icon: "laptop",
    hue: "#f1f5f9",
    colors: [
      { name: "Space Silver", hex: "#94a3b8" },
      { name: "Matte Slate", hex: "#1e293b" }
    ],
    variants: [
      { label: "16GB / 512GB", priceDelta: 0 },
      { label: "32GB / 1TB SSD", priceDelta: 16000 }
    ],
    highlights: [
      "14-inch 2.8K 120Hz OLED Pantone-validated display with 100% DCI-P3 coverage",
      "Ultra-light 1.24 kg CNC-milled aerospace aluminum chassis, 16-hour battery life",
      "Dual Thunderbolt 4 USB-C ports, HDMI 2.1, Wi-Fi 7 & backlit silent keyboard",
      "1080p IR Windows Hello webcam with physical privacy shutter"
    ],
    specs: {
      "Screen": "14\" 2.8K OLED 120Hz",
      "Memory": "16GB LPDDR5X",
      "Storage": "512GB PCIe Gen4 NVMe",
      "Weight": "1.24 kg"
    },
    frequentlyBought: ["mech-keyboard", "anc-headphones"]
  },
  {
    id: "anc-headphones",
    name: "SonicPulse Studio WH-900 Active Noise Cancelling Wireless Headphones (60H Battery)",
    shortName: "SonicPulse WH-900 ANC",
    brand: "SonicPulse",
    category: "Audio",
    price: 8999,
    mrp: 16999,
    rating: 4.6,
    reviewsCount: 8420,
    badge: "#1 Best Seller",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: true,
    dealClaimed: 89,
    boughtCount: "8K+ bought in past month",
    deliveryDays: 1,
    seller: "SonicPulse Official",
    warranty: "1 Year Replacement Warranty",
    icon: "headphones",
    hue: "#eef4ff",
    colors: [
      { name: "Matte Midnight", hex: "#111827" },
      { name: "Warm Sand", hex: "#d6c7b2" },
      { name: "Deep Navy", hex: "#1e3a8a" }
    ],
    variants: [
      { label: "Standard Edition", priceDelta: 0 },
      { label: "With Hard Travel Case", priceDelta: 799 }
    ],
    highlights: [
      "Hybrid 48dB Adaptive Active Noise Cancellation blocks flight & traffic noise",
      "40mm custom titanium-coated drivers with LDAC Hi-Res Wireless audio support",
      "Up to 60 hours playback (40 hrs with ANC on); 10 min charge gives 6 hours",
      "Dual-device Bluetooth 5.4 multipoint pairing & memory foam protein leather earcups"
    ],
    specs: {
      "ANC Depth": "Up to 48dB Hybrid",
      "Battery Life": "60 Hours (USB-C)",
      "Codecs": "LDAC, AAC, SBC",
      "Weight": "248g"
    },
    frequentlyBought: ["studio-buds", "ultrabook-pro"]
  },
  {
    id: "smartwatch-pro",
    name: "Chronos Fit Ultra Smartwatch — 1.96\" AMOLED, Bluetooth Calling, Built-in GPS & SpO2",
    shortName: "Chronos Fit Ultra",
    brand: "Chronos",
    category: "Electronics",
    price: 3999,
    mrp: 7999,
    rating: 4.3,
    reviewsCount: 6210,
    badge: "50% Off",
    choice: "Assured",
    prime: true,
    cod: true,
    inStock: true,
    deal: true,
    dealClaimed: 91,
    boughtCount: "6K+ bought in past month",
    deliveryDays: 1,
    seller: "Chronos Direct",
    warranty: "1 Year Manufacturer Warranty",
    icon: "watch",
    hue: "#fef3c7",
    colors: [
      { name: "Titanium Orange", hex: "#ea580c" },
      { name: "Stealth Black", hex: "#18181b" },
      { name: "Forest Olive", hex: "#3f6212" }
    ],
    variants: [
      { label: "44mm Strap", priceDelta: 0 },
      { label: "47mm Alpine Loop", priceDelta: 500 }
    ],
    highlights: [
      "Always-on 1.96\" AMOLED display with 60Hz refresh rate & 1,000 nits brightness",
      "Built-in dual-band GPS with 110+ sports modes & 5ATM swim waterproofing",
      "24/7 Heart Rate, SpO2, stress & REM sleep monitoring with 10-day battery",
      "Crystal-clear Bluetooth calling directly from your wrist"
    ],
    specs: {
      "Display": "1.96\" AMOLED Always-On",
      "Water Resistance": "5ATM + IP68",
      "Battery": "Up to 10 Days",
      "Sensors": "GPS, HR, SpO2, Barometer"
    },
    frequentlyBought: ["studio-buds", "aerorun-shoes"]
  },
  {
    id: "studio-buds",
    name: "SonicPulse AirBuds Pro 3 — Spatial Audio, 45dB ANC, Wireless Charging Case",
    shortName: "SonicPulse AirBuds Pro 3",
    brand: "SonicPulse",
    category: "Audio",
    price: 2499,
    mrp: 4999,
    rating: 4.5,
    reviewsCount: 11240,
    badge: "Best Seller",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: true,
    dealClaimed: 86,
    boughtCount: "10K+ bought in past month",
    deliveryDays: 1,
    seller: "SonicPulse Official",
    warranty: "1 Year Warranty",
    icon: "earbuds",
    hue: "#f3e8ff",
    colors: [
      { name: "Pearl White", hex: "#f8fafc" },
      { name: "Carbon Black", hex: "#1e293b" }
    ],
    variants: [
      { label: "Standard", priceDelta: 0 }
    ],
    highlights: [
      "45dB Smart Active Noise Cancellation with 3 transparency modes",
      "38 hours total playback with Qi wireless charging pocket case",
      "6-mic AI Environmental Noise Cancellation for crisp voice calls",
      "45ms ultra-low latency gaming mode & IPX5 sweat resistance"
    ],
    specs: {
      "Drivers": "11mm Dynamic Bio-Diaphragm",
      "Playback": "38 Hours Total",
      "Bluetooth": "v5.4 Dual Connect",
      "Rating": "IPX5 Water Resistant"
    },
    frequentlyBought: ["apex-5g", "smartwatch-pro"]
  },
  {
    id: "boom-speaker",
    name: "BassForge Mini 30W Waterproof Bluetooth Speaker with RGB Halo & 20H Playtime",
    shortName: "BassForge Mini 30W",
    brand: "BassForge",
    category: "Audio",
    price: 3299,
    mrp: 5499,
    rating: 4.4,
    reviewsCount: 2315,
    badge: "Limited Deal",
    choice: "",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "1.5K+ bought in past month",
    deliveryDays: 2,
    seller: "AudioHub India",
    warranty: "1 Year Warranty",
    icon: "speaker",
    hue: "#ecfdf5",
    colors: [
      { name: "Charcoal", hex: "#27272a" },
      { name: "Cobalt Blue", hex: "#1d4ed8" },
      { name: "Terracotta", hex: "#c2410c" }
    ],
    variants: [
      { label: "30W Single", priceDelta: 0 },
      { label: "Stereo Twin Pack", priceDelta: 2999 }
    ],
    highlights: [
      "30W RMS punchy bass radiators with 360-degree omnidirectional sound",
      "IP67 dustproof & waterproof — floats in pool, built for travel",
      "TWS party mode connects up to 2 speakers wirelessly",
      "Built-in USB-C power bank function to charge your phone outdoors"
    ],
    specs: {
      "Output": "30W RMS Stereo",
      "Waterproof": "IP67 Submersible",
      "Playtime": "20 Hours",
      "Weight": "540g"
    },
    frequentlyBought: ["studio-buds", "nova-5g"]
  },
  {
    id: "mech-keyboard",
    name: "KeyCraft K75 Wireless Hot-Swappable Mechanical Keyboard (Gasket Mount, PBT Keycaps)",
    shortName: "KeyCraft K75 Mechanical",
    brand: "KeyCraft",
    category: "Electronics",
    price: 5499,
    mrp: 7999,
    rating: 4.7,
    reviewsCount: 980,
    badge: "Top Rated",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "900+ bought in past month",
    deliveryDays: 2,
    seller: "KeyCraft Studio",
    warranty: "1 Year Warranty",
    icon: "keyboard",
    hue: "#fff1f2",
    colors: [
      { name: "Retro Cream", hex: "#e7e5e4" },
      { name: "Cyber Charcoal", hex: "#1f2937" }
    ],
    variants: [
      { label: "Linear Red Switch", priceDelta: 0 },
      { label: "Tactile Brown Switch", priceDelta: 300 }
    ],
    highlights: [
      "75% compact layout with CNC aluminum rotary volume knob",
      "Tri-mode connectivity: 2.4GHz wireless, Bluetooth 5.1 (3 devices) & USB-C",
      "Gasket-mounted Poron foam dampening for creamy, thocky acoustics",
      "Pre-lubed hot-swappable switches + dye-sub PBT double-shot keycaps"
    ],
    specs: {
      "Layout": "75% (82 Keys + Knob)",
      "Mounting": "Gasket + 5-Layer Foam",
      "Battery": "4000 mAh (180H)",
      "Compatibility": "macOS & Windows"
    },
    frequentlyBought: ["ultrabook-pro", "monitor-4k"]
  },
  {
    id: "monitor-4k",
    name: "ViewSharp 27-inch 4K UHD IPS USB-C Monitor (99% sRGB, 65W Power Delivery, Height Stand)",
    shortName: "ViewSharp 27\" 4K Monitor",
    brand: "ViewSharp",
    category: "Electronics",
    price: 26999,
    mrp: 38999,
    rating: 4.6,
    reviewsCount: 1410,
    badge: "31% Off",
    choice: "Assured",
    prime: true,
    cod: false,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "700+ bought in past month",
    deliveryDays: 2,
    seller: "Clicktech Retail Pvt Ltd",
    warranty: "3 Years Zero Dead Pixel",
    icon: "monitor",
    hue: "#eff6ff",
    colors: [
      { name: "Silver / Black", hex: "#475569" }
    ],
    variants: [
      { label: "27-inch 4K 60Hz", priceDelta: 0 },
      { label: "32-inch 4K 60Hz", priceDelta: 8500 }
    ],
    highlights: [
      "3840x2160 4K UHD IPS panel with 3-side virtually borderless bezel",
      "Single USB-C cable transmits video, data & 65W laptop charging",
      "Ergonomic pivot, tilt, swivel & height-adjustable stand included",
      "TÜV Rheinland certified Flicker-Free & Low Blue Light comfort"
    ],
    specs: {
      "Resolution": "3840 x 2160 (4K UHD)",
      "Color Gamut": "99% sRGB, HDR10",
      "Ports": "USB-C 65W, 2x HDMI, DP",
      "Stand": "Tilt, Swivel, Pivot, Height"
    },
    frequentlyBought: ["ultrabook-pro", "mech-keyboard"]
  },
  {
    id: "mirrorless-cam",
    name: "Lumina Z30 Mirrorless Vlog & Photo Camera with 16-50mm Kit Lens (4K 60fps, Eye-AF)",
    shortName: "Lumina Z30 Camera Kit",
    brand: "Lumina",
    category: "Electronics",
    price: 58990,
    mrp: 72990,
    rating: 4.8,
    reviewsCount: 640,
    badge: "Creator Pick",
    choice: "Amazon's Choice",
    prime: true,
    cod: false,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "400+ bought in past month",
    deliveryDays: 2,
    seller: "CamWorld Official",
    warranty: "2 Years Lumina Care",
    icon: "camera",
    hue: "#fefce8",
    colors: [
      { name: "Classic Black", hex: "#18181b" },
      { name: "Silver Heritage", hex: "#a1a1aa" }
    ],
    variants: [
      { label: "Body + 16-50mm Lens", priceDelta: 0 },
      { label: "Body Only", priceDelta: -9000 }
    ],
    highlights: [
      "24.2MP APS-C CMOS sensor with real-time Human & Animal Eye Autofocus",
      "Vari-angle flip touchscreen LCD + built-in directional 3-capsule mic",
      "Uncropped 4K UHD video recording with 5-axis electronic stabilization",
      "Direct USB-C live streaming without capture card"
    ],
    specs: {
      "Sensor": "24.2MP APS-C CMOS",
      "Video": "4K 60fps 10-bit",
      "ISO Range": "100 – 51,200",
      "Weight": "405g (Body)"
    },
    frequentlyBought: ["camera-strap", "ultrabook-pro"]
  },
  {
    id: "arc-lamp",
    name: "Sable Studio Arc Rice-Paper Table Lamp — Solid Oak Neck, Warm 2700K LED Bulb Included",
    shortName: "Sable Arc Paper Lamp",
    brand: "Sable Studio",
    category: "Home & Kitchen",
    price: 4499,
    mrp: 6999,
    rating: 4.8,
    reviewsCount: 518,
    badge: "Artisan Pick",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "600+ bought in past month",
    deliveryDays: 2,
    seller: "Sable Goods Atelier",
    warranty: "1 Year Studio Repair",
    icon: "lamp",
    hue: "#fdf4eb",
    colors: [
      { name: "Warm Cream", hex: "#f5ebd6" },
      { name: "Terracotta Rim", hex: "#c4532a" }
    ],
    variants: [
      { label: "Table Lamp (38cm)", priceDelta: 0 },
      { label: "Floor Lamp (145cm)", priceDelta: 3800 }
    ],
    highlights: [
      "Hand-pleated mulberry rice-paper shade diffuses glare-free ambient light",
      "Solid FSC-certified white oak neck with weighted brass-toned base",
      "Includes warm 2700K dimmable E27 LED bulb & braided linen cord",
      "Designed for bedside tables, reading nooks & minimalist desks"
    ],
    specs: {
      "Material": "Rice Paper & White Oak",
      "Height": "38 cm",
      "Bulb": "2700K Warm LED (Included)",
      "Cord": "2.0m Braided Linen Switch"
    },
    frequentlyBought: ["pour-bowl", "cedar-candle"]
  },
  {
    id: "espresso-maker",
    name: "BrewMaster Barista 20-Bar Stainless Steel Espresso & Cappuccino Maker with Steam Wand",
    shortName: "BrewMaster 20-Bar Espresso",
    brand: "BrewMaster",
    category: "Appliances",
    price: 12999,
    mrp: 19999,
    rating: 4.5,
    reviewsCount: 1875,
    badge: "Deal of the Day",
    choice: "Assured",
    prime: true,
    cod: true,
    inStock: true,
    deal: true,
    dealClaimed: 68,
    boughtCount: "1.2K+ bought in past month",
    deliveryDays: 2,
    seller: "KitchenCraft Direct",
    warranty: "2 Years Onsite Service",
    icon: "coffee",
    hue: "#f5f5f4",
    colors: [
      { name: "Brushed Steel", hex: "#9ca3af" },
      { name: "Matte Espresso", hex: "#292524" }
    ],
    variants: [
      { label: "Espresso Machine", priceDelta: 0 },
      { label: "With Burr Grinder Bundle", priceDelta: 4500 }
    ],
    highlights: [
      "20-Bar Italian ULKA pump with PID digital temperature control for rich crema",
      "Commercial-style 360° stainless steel steam wand for silky microfoam latte art",
      "1.5L removable transparent water tank + heated top cup-warming tray",
      "Includes 58mm portafilter, single & double shot baskets + stainless tamper"
    ],
    specs: {
      "Pump Pressure": "20 Bar Italian ULKA",
      "Power": "1350W Thermoblock",
      "Tank Capacity": "1.5 Liters",
      "Body": "Brushed 304 Stainless Steel"
    },
    frequentlyBought: ["two-tone-mug", "air-fryer"]
  },
  {
    id: "air-fryer",
    name: "CrispPro Digital Air Fryer 5.5L — 360° Rapid Air Circulation, 8 Presets, Non-Stick Basket",
    shortName: "CrispPro 5.5L Air Fryer",
    brand: "CrispPro",
    category: "Appliances",
    price: 4999,
    mrp: 8999,
    rating: 4.6,
    reviewsCount: 7540,
    badge: "Best Seller",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: true,
    dealClaimed: 79,
    boughtCount: "7K+ bought in past month",
    deliveryDays: 1,
    seller: "HomeAppliance Hub",
    warranty: "2 Years Warranty",
    icon: "airfryer",
    hue: "#ecfeff",
    colors: [
      { name: "Matte Black", hex: "#18181b" },
      { name: "Sage Green", hex: "#4d7c0f" }
    ],
    variants: [
      { label: "5.5 Liter Family Size", priceDelta: 0 },
      { label: "4.0 Liter Compact", priceDelta: -1000 }
    ],
    highlights: [
      "Uses up to 90% less oil than traditional deep frying with crispy results",
      "8 one-touch presets: Fries, Roast, Grill, Bake, Dehydrate & Reheat",
      "Dishwasher-safe PFOA-free ceramic non-stick crisper tray & basket",
      "See-through viewing window with interior light & auto shake reminder"
    ],
    specs: {
      "Capacity": "5.5 Liters",
      "Wattage": "1700 Watts",
      "Temp Range": "60°C – 200°C",
      "Control": "LED Touch + Viewing Glass"
    },
    frequentlyBought: ["espresso-maker", "pour-bowl"]
  },
  {
    id: "pour-bowl",
    name: "Sable Speckled Stoneware Pour Bowl (Set of 2, 1.2L) — Hand-Glazed Kiln Ceramic",
    shortName: "Speckled Pour Bowl Set",
    brand: "Sable Studio",
    category: "Home & Kitchen",
    price: 1699,
    mrp: 2499,
    rating: 4.7,
    reviewsCount: 392,
    badge: "Handmade",
    choice: "",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "500+ bought in past month",
    deliveryDays: 2,
    seller: "Sable Goods Atelier",
    warranty: "30-Day Breakage Replacement",
    icon: "bowl",
    hue: "#fef9c3",
    colors: [
      { name: "Oat Speckle", hex: "#e7dec8" },
      { name: "Moss Glaze", hex: "#4d6b53" }
    ],
    variants: [
      { label: "Set of 2 (1.2L)", priceDelta: 0 },
      { label: "Set of 4 Family Pack", priceDelta: 1300 }
    ],
    highlights: [
      "High-fired stoneware clay with reactive glaze that pools uniquely at the foot",
      "1.2L generous depth — ideal for ramen, pasta, salad & breakfast bowls",
      "Microwave, oven (up to 220°C) & dishwasher safe lead-free glaze"
    ],
    specs: {
      "Capacity": "1.2 Liters each",
      "Material": "High-fired Stoneware",
      "Care": "Dishwasher & Microwave Safe"
    },
    frequentlyBought: ["two-tone-mug", "arc-lamp"]
  },
  {
    id: "two-tone-mug",
    name: "Sable Two-Tone Ceramic Coffee Mug (320ml, Set of 2) — Raw Clay Base & Gloss Rim",
    shortName: "Two-Tone Ceramic Mug Set",
    brand: "Sable Studio",
    category: "Home & Kitchen",
    price: 1199,
    mrp: 1799,
    rating: 4.8,
    reviewsCount: 840,
    badge: "Top Rated",
    choice: "",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "900+ bought in past month",
    deliveryDays: 1,
    seller: "Sable Goods Atelier",
    warranty: "Free Replacement on Transit Damage",
    icon: "mug",
    hue: "#fdf2f8",
    colors: [
      { name: "Clay & Cream", hex: "#c4532a" },
      { name: "Slate & Sand", hex: "#475569" }
    ],
    variants: [
      { label: "Set of 2 (320ml)", priceDelta: 0 }
    ],
    highlights: [
      "Tactile unglazed satin stoneware exterior paired with food-safe glossy interior",
      "Ergonomic 3-finger handle stays cool out of the microwave",
      "Thick ceramic walls retain espresso & pour-over heat longer"
    ],
    specs: {
      "Volume": "320 ml per mug",
      "Finish": "Satin Exterior / Gloss Interior",
      "Weight": "310g each"
    },
    frequentlyBought: ["espresso-maker", "cedar-candle"]
  },
  {
    id: "cedar-candle",
    name: "Sable Cedarwood, Smoke & Orange Peel Soy Wax Candle (45-Hour Burn, Amber Glass)",
    shortName: "Cedar Wick Soy Candle",
    brand: "Sable Studio",
    category: "Home & Kitchen",
    price: 999,
    mrp: 1499,
    rating: 4.6,
    reviewsCount: 412,
    badge: "Gift Pick",
    choice: "",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "700+ bought in past month",
    deliveryDays: 1,
    seller: "Sable Goods Atelier",
    warranty: "Non-returnable Personal Care",
    icon: "candle",
    hue: "#fef3c7",
    colors: [
      { name: "Cedar & Orange", hex: "#b45309" },
      { name: "Sandalwood & Vetiver", hex: "#57534e" }
    ],
    variants: [
      { label: "220g Single Wick", priceDelta: 0 },
      { label: "420g Double Wick", priceDelta: 650 }
    ],
    highlights: [
      "100% natural soy & beeswax blend with crackling sustainable wooden wick",
      "Cold-pressed sweet orange peel, Atlas cedarwood & subtle birch smoke notes",
      "Clean soot-free 45-hour burn in reusable apothecary amber jar"
    ],
    specs: {
      "Burn Time": "Approx. 45 Hours",
      "Wax": "100% Soy & Beeswax",
      "Net Weight": "220g"
    },
    frequentlyBought: ["arc-lamp", "two-tone-mug"]
  },
  {
    id: "day-tote",
    name: "Sable Full-Grain Vegetable-Tanned Leather Day Tote — Fits 15\" Laptop, Brass Hardware",
    shortName: "Full-Grain Leather Tote",
    brand: "Sable Carry",
    category: "Fashion",
    price: 6499,
    mrp: 9999,
    rating: 4.7,
    reviewsCount: 615,
    badge: "35% Off",
    choice: "Assured",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "400+ bought in past month",
    deliveryDays: 2,
    seller: "Sable Goods Atelier",
    warranty: "2 Years Stitching & Hardware",
    icon: "tote",
    hue: "#fff7ed",
    colors: [
      { name: "Cognac Tan", hex: "#9a3412" },
      { name: "Espresso Brown", hex: "#451a03" },
      { name: "Jet Black", hex: "#171717" }
    ],
    variants: [
      { label: "Standard (15\" Laptop)", priceDelta: 0 },
      { label: "With Zippered Organizer", priceDelta: 700 }
    ],
    highlights: [
      "Cut from 2.2mm full-grain vegetable-tanned saddle leather that patinates richly",
      "Solid cast brass rivets & YKK Excella interior zip pocket for passport/keys",
      "Reinforced shoulder straps tested to carry up to 12 kg daily load"
    ],
    specs: {
      "Dimensions": "39 x 31 x 13 cm",
      "Laptop Fit": "Up to 15-inch",
      "Leather": "Full-Grain Veg-Tanned"
    },
    frequentlyBought: ["card-sleeve", "wool-knit"]
  },
  {
    id: "wool-knit",
    name: "NordicLoom 100% Australian Merino Crewneck Sweater — Midweight Ribbed Knit",
    shortName: "Merino Crewneck Sweater",
    brand: "NordicLoom",
    category: "Fashion",
    price: 3499,
    mrp: 5499,
    rating: 4.5,
    reviewsCount: 1290,
    badge: "Winter Edit",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "1K+ bought in past month",
    deliveryDays: 2,
    seller: "NordicLoom Apparel",
    warranty: "30 Days Easy Exchange",
    icon: "knit",
    hue: "#f5f5f4",
    colors: [
      { name: "Oatmeal Heather", hex: "#d6d3d1" },
      { name: "Forest Moss", hex: "#365314" },
      { name: "Charcoal Navy", hex: "#1e293b" }
    ],
    variants: [
      { label: "Size S", priceDelta: 0 },
      { label: "Size M", priceDelta: 0 },
      { label: "Size L", priceDelta: 0 },
      { label: "Size XL", priceDelta: 0 }
    ],
    highlights: [
      "19.5-micron extra-fine Merino wool — naturally breathable, itch-free & odor-resistant",
      "12-gauge midweight jersey knit with reinforced saddle shoulders",
      "Pre-washed to prevent shrinkage; machine washable on wool cycle"
    ],
    specs: {
      "Fabric": "100% Extra-Fine Merino",
      "Fit": "Regular Tailored",
      "Care": "Cold Wool Wash / Flat Dry"
    },
    frequentlyBought: ["field-coat", "aerorun-shoes"]
  },
  {
    id: "field-coat",
    name: "NordicLoom Melton Wool Overcoat — Tailored Raglan Sleeve & Horn Buttons",
    shortName: "Melton Wool Overcoat",
    brand: "NordicLoom",
    category: "Fashion",
    price: 8999,
    mrp: 14999,
    rating: 4.7,
    reviewsCount: 380,
    badge: "40% Off",
    choice: "",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "300+ bought in past month",
    deliveryDays: 3,
    seller: "NordicLoom Apparel",
    warranty: "30 Days Easy Returns",
    icon: "coat",
    hue: "#e2e8f0",
    colors: [
      { name: "Charcoal", hex: "#334155" },
      { name: "Camel", hex: "#b45309" }
    ],
    variants: [
      { label: "M", priceDelta: 0 },
      { label: "L", priceDelta: 0 },
      { label: "XL", priceDelta: 0 }
    ],
    highlights: [
      "520 GSM wind-resistant double-faced Melton wool blend for crisp winter layering",
      "Full breathable viscose sleeve lining for effortless slip-on over sweaters",
      "Two deep welt hand-warmer pockets + two secure internal chest pockets"
    ],
    specs: {
      "Composition": "80% Virgin Wool, 20% Nylon",
      "Weight": "520 GSM Melton",
      "Closure": "Genuine Horn Buttons"
    },
    frequentlyBought: ["wool-knit", "day-tote"]
  },
  {
    id: "card-sleeve",
    name: "Sable Minimalist RFID Leather Card Wallet (6 Cards + Cash Fold, Burnished Edges)",
    shortName: "RFID Leather Card Sleeve",
    brand: "Sable Carry",
    category: "Fashion",
    price: 1299,
    mrp: 1999,
    rating: 4.6,
    reviewsCount: 2140,
    badge: "Best Seller",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "2K+ bought in past month",
    deliveryDays: 1,
    seller: "Sable Goods Atelier",
    warranty: "1 Year Leather Guarantee",
    icon: "card",
    hue: "#fef3c7",
    colors: [
      { name: "Saddle Brown", hex: "#7c2d12" },
      { name: "Midnight", hex: "#18181b" }
    ],
    variants: [
      { label: "Slim 6-Card", priceDelta: 0 }
    ],
    highlights: [
      "Ultra-slim 7mm profile eliminates front-pocket bulk",
      "Integrated RFID-blocking copper-nickel mesh protects cards from skimming",
      "Waxed linen saddle-stitching & hand-burnished beeswax edges"
    ],
    specs: {
      "Capacity": "6 Cards + Folded Notes",
      "Dimensions": "10.2 x 7.5 x 0.7 cm",
      "Security": "RFID Shielded Lining"
    },
    frequentlyBought: ["day-tote", "camera-strap"]
  },
  {
    id: "camera-strap",
    name: "Sable Heritage Quick-Release Leather Camera Strap with Breathable Cotton Neck Pad",
    shortName: "Leather Camera Strap",
    brand: "Sable Carry",
    category: "Fashion",
    price: 1899,
    mrp: 2799,
    rating: 4.7,
    reviewsCount: 530,
    badge: "32% Off",
    choice: "",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "300+ bought in past month",
    deliveryDays: 2,
    seller: "Sable Goods Atelier",
    warranty: "2 Years Warranty",
    icon: "strap",
    hue: "#f5ebe0",
    colors: [
      { name: "Rust Tan", hex: "#9a3412" },
      { name: "Matte Black", hex: "#1f2937" }
    ],
    variants: [
      { label: "Standard (95–130cm)", priceDelta: 0 }
    ],
    highlights: [
      "Quick-release anchors compatible with Sony, Fujifilm, Canon, Nikon & Lumina cameras",
      "Soft anti-slip woven cotton shoulder pad distributes DSLR weight evenly",
      "Rated up to 25 kg tensile load with leather bumper guards to protect camera body"
    ],
    specs: {
      "Length": "Adjustable 95–130 cm",
      "Load Capacity": "25 kg Tested",
      "Mount": "Quick-Release Loops"
    },
    frequentlyBought: ["mirrorless-cam", "card-sleeve"]
  },
  {
    id: "aerorun-shoes",
    name: "StrideX AeroRun Carbon-Plated Men's & Women's Running Shoes — Ultra-Light Nitro Foam",
    shortName: "StrideX AeroRun Shoes",
    brand: "StrideX",
    category: "Footwear",
    price: 4299,
    mrp: 7999,
    rating: 4.5,
    reviewsCount: 3420,
    badge: "46% Off",
    choice: "Assured",
    prime: true,
    cod: true,
    inStock: true,
    deal: true,
    dealClaimed: 76,
    boughtCount: "4K+ bought in past month",
    deliveryDays: 1,
    seller: "StrideX Sports Official",
    warranty: "6 Months Sole Warranty",
    icon: "shoe",
    hue: "#f0fdf4",
    colors: [
      { name: "Volt Lime / Black", hex: "#65a30d" },
      { name: "Glacier White", hex: "#e2e8f0" },
      { name: "Crimson Blaze", hex: "#dc2626" }
    ],
    variants: [
      { label: "UK 7", priceDelta: 0 },
      { label: "UK 8", priceDelta: 0 },
      { label: "UK 9", priceDelta: 0 },
      { label: "UK 10", priceDelta: 0 }
    ],
    highlights: [
      "Nitrogen-infused supercritical EVA midsole returns 82% impact energy",
      "Engineered mono-mesh upper offers 360-degree airflow on long summer runs",
      "High-abrasion Continental-grade rubber outsole grips wet tarmac securely",
      "Featherweight 215g per shoe (UK 8) for 5K, 10K & half-marathon training"
    ],
    specs: {
      "Weight": "215g (UK 8)",
      "Heel Drop": "8 mm",
      "Upper": "Breathable Mono-Mesh",
      "Sole": "Nitro Foam + Carbon Shank"
    },
    frequentlyBought: ["smartwatch-pro", "wool-knit"]
  },
  {
    id: "book-design",
    name: "The Architecture of Everyday Systems (Hardcover Illustrated Edition) — Design & Craft",
    shortName: "Architecture of Everyday Systems",
    brand: "Atelier Press",
    category: "Books",
    price: 699,
    mrp: 1199,
    rating: 4.9,
    reviewsCount: 1850,
    badge: "#1 Best Seller",
    choice: "Amazon's Choice",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "2K+ bought in past month",
    deliveryDays: 1,
    seller: "uRead-Store",
    warranty: "7-Day Returnable",
    icon: "book",
    hue: "#fefce8",
    colors: [
      { name: "Hardcover", hex: "#1e3a8a" }
    ],
    variants: [
      { label: "Hardcover (340 Pages)", priceDelta: 0 },
      { label: "Paperback", priceDelta: -220 }
    ],
    highlights: [
      "National Bestseller exploring industrial design, software craft & tactile objects",
      "340 archival-grade pages with 120 full-color diagrams and studio case studies",
      "Includes foreword by leading product architects in Tokyo and Bengaluru"
    ],
    specs: {
      "Pages": "340 Pages",
      "Format": "Clothbound Hardcover",
      "Language": "English"
    },
    frequentlyBought: ["arc-lamp", "two-tone-mug"]
  },
  {
    id: "book-systems",
    name: "Deep Engineering: Building Resilient Distributed Apps at Scale (2026 Revised Edition)",
    shortName: "Deep Engineering (2026 Ed.)",
    brand: "TechPress",
    category: "Books",
    price: 899,
    mrp: 1499,
    rating: 4.8,
    reviewsCount: 1120,
    badge: "40% Off",
    choice: "",
    prime: true,
    cod: true,
    inStock: true,
    deal: false,
    dealClaimed: 0,
    boughtCount: "1.5K+ bought in past month",
    deliveryDays: 1,
    seller: "Cocoblu Retail",
    warranty: "7-Day Returnable",
    icon: "book2",
    hue: "#eff6ff",
    colors: [
      { name: "Paperback", hex: "#0f172a" }
    ],
    variants: [
      { label: "Paperback", priceDelta: 0 },
      { label: "Collector's Hardcover", priceDelta: 450 }
    ],
    highlights: [
      "Covers consensus protocols, edge caching, observability & AI-native pipelines",
      "Real-world production postmortems and capacity planning blueprints",
      "Includes QR access to companion architecture diagrams and benchmark repos"
    ],
    specs: {
      "Pages": "512 Pages",
      "Edition": "2026 Revised 3rd Ed.",
      "Publisher": "TechPress Global"
    },
    frequentlyBought: ["mech-keyboard", "ultrabook-pro"]
  }
];

const INITIAL_REVIEWS = {
  "apex-5g": [
    { user: "Aarav M.", rating: 5, title: "Camera & battery are genuinely flagship level", date: "14 Nov 2026", text: "Upgraded from a 3-year-old phone. The 5x periscope zoom is razor sharp even at dusk and the 80W charger takes it from 15% to full while I make coffee.", verified: true },
    { user: "Priya S.", rating: 5, title: "Smooth 120Hz display, zero heating", date: "28 Nov 2026", text: "Titanium Natural finish feels premium without a case. Delivery arrived the very next morning at 9 AM.", verified: true },
    { user: "Rohan K.", rating: 4, title: "Great phone, slightly heavy with case", date: "01 Dec 2026", text: "Performance is blazing fast. Only wish the ultrawide macro focused slightly closer, otherwise 10/10.", verified: true }
  ],
  "anc-headphones": [
    { user: "Sneha R.", rating: 5, title: "Silences metro and flight noise effortlessly", date: "19 Nov 2026", text: "Tested on a 3-hour flight — engine hum completely disappears. Multipoint switching between laptop and phone is seamless.", verified: true },
    { user: "Vikram D.", rating: 5, title: "Insane battery life at this price", date: "02 Dec 2026", text: "Been using these 4 hours daily for two weeks and still at 40% battery. Clamping force is super comfortable with glasses.", verified: true }
  ],
  "arc-lamp": [
    { user: "Meera T.", rating: 5, title: "Transforms the bedroom mood instantly", date: "22 Nov 2026", text: "The rice-paper shade gives such a warm, calm glow compared to harsh LED strips. Oak base feels solid.", verified: true }
  ]
};

const PRODUCT_IMAGES = {
  "apex-5g": "images/apex-5g.webp",
  "nova-5g": "images/nova-5g.webp",
  "ultrabook-pro": "images/ultrabook-pro.webp",
  "anc-headphones": "images/anc-headphones.webp",
  "smartwatch-pro": "images/smartwatch-pro.jpg",
  "studio-buds": "images/studio-buds.webp",
  "boom-speaker": "images/boom-speaker.jpg",
  "mech-keyboard": "images/mech-keyboard.jpg",
  "monitor-4k": "images/monitor-4k.png",
  "mirrorless-cam": "images/mirrorless-cam.jpg",
  "arc-lamp": "images/arc-lamp.webp",
  "espresso-maker": "images/espresso-maker.jpg",
  "air-fryer": "images/air-fryer.jpg",
  "pour-bowl": "images/pour-bowl.jpg",
  "two-tone-mug": "images/two-tone-mug.jpg",
  "cedar-candle": "images/cedar-candle.jpg",
  "day-tote": "images/day-tote.webp",
  "wool-knit": "images/wool-knit.png",
  "field-coat": "images/field-coat.png",
  "card-sleeve": "images/card-sleeve.jpg",
  "camera-strap": "images/camera-strap.jpg",
  "aerorun-shoes": "images/aerorun-shoes.webp",
  "book-design": "images/book-design.jpg",
  "book-systems": "images/book-systems.jpg"
};

function getProductImageHtml(product, className = "product-photo", style = "") {
  const src = PRODUCT_IMAGES[product.id];
  if (!src) return getProductSvg(product.icon, "#2874f0", 120);
  const alt = (product.shortName || product.name || "Product").replace(/"/g, "&quot;");
  return `<img src="${src}" alt="${alt}" class="${className}" style="${style}" loading="lazy" />`;
}

// Detailed multi-layered inline SVG product artwork used for category icons & fallbacks
function getProductSvg(icon, accent = "#2874f0", size = 140) {
  const wrap = (inner) => `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
  const map = {
    phone: wrap(`
      <defs><linearGradient id="ph1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient></defs>
      <rect x="34" y="14" width="52" height="92" rx="10" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <rect x="38" y="18" width="44" height="84" rx="7" fill="url(#ph1)"/>
      <rect x="52" y="21" width="16" height="4" rx="2" fill="#0f172a"/>
      <circle cx="52" cy="48" r="14" fill="rgba(255,255,255,0.18)"/>
      <circle cx="70" cy="68" r="18" fill="rgba(255,255,255,0.12)"/>
      <rect x="44" y="84" width="32" height="8" rx="4" fill="rgba(255,255,255,0.85)"/>
    `),
    phone2: wrap(`
      <defs><linearGradient id="ph2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d9488"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs>
      <rect x="30" y="16" width="50" height="88" rx="9" fill="#0f172a"/>
      <rect x="34" y="20" width="42" height="80" rx="6" fill="url(#ph2)"/>
      <rect x="64" y="22" width="26" height="66" rx="7" fill="#115e59" stroke="#0f172a" stroke-width="1.5"/>
      <circle cx="74" cy="34" r="5" fill="#0f172a" stroke="#99f6e4" stroke-width="1.5"/>
      <circle cx="74" cy="48" r="5" fill="#0f172a" stroke="#99f6e4" stroke-width="1.5"/>
    `),
    laptop: wrap(`
      <defs><linearGradient id="lap" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d4ed8"/><stop offset="50%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs>
      <rect x="18" y="24" width="84" height="54" rx="5" fill="#1e293b"/>
      <rect x="22" y="28" width="76" height="46" rx="2" fill="url(#lap)"/>
      <circle cx="60" cy="51" r="14" fill="rgba(255,255,255,0.2)"/>
      <path d="M10 80h100l-6 12H16z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
      <rect x="48" y="83" width="24" height="4" rx="2" fill="#94a3b8"/>
    `),
    headphones: wrap(`
      <path d="M26 62c0-22 15-38 34-38s34 16 34 38" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round"/>
      <path d="M30 62c0-19 13-34 30-34s30 15 30 34" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
      <rect x="18" y="56" width="16" height="32" rx="8" fill="#111827" stroke="#334155" stroke-width="2"/>
      <rect x="86" y="56" width="16" height="32" rx="8" fill="#111827" stroke="#334155" stroke-width="2"/>
      <rect x="29" y="60" width="6" height="24" rx="3" fill="${accent}"/>
      <rect x="85" y="60" width="6" height="24" rx="3" fill="${accent}"/>
    `),
    watch: wrap(`
      <rect x="46" y="12" width="28" height="22" rx="4" fill="#ea580c"/>
      <rect x="46" y="86" width="28" height="22" rx="4" fill="#ea580c"/>
      <rect x="34" y="28" width="52" height="64" rx="14" fill="#334155" stroke="#0f172a" stroke-width="2"/>
      <rect x="39" y="33" width="42" height="54" rx="10" fill="#09090b"/>
      <circle cx="60" cy="56" r="14" fill="none" stroke="#22c55e" stroke-width="3" stroke-dasharray="62 26"/>
      <circle cx="60" cy="56" r="9" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="40 20"/>
      <text x="60" y="60" text-anchor="middle" fill="#fff" font-size="9" font-weight="700" font-family="sans-serif">10:09</text>
      <rect x="86" y="46" width="4" height="12" rx="2" fill="#f97316"/>
    `),
    earbuds: wrap(`
      <rect x="28" y="36" width="64" height="52" rx="22" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M28 54h64" stroke="#e2e8f0" stroke-width="2"/>
      <circle cx="46" cy="48" r="9" fill="#1e293b"/>
      <circle cx="74" cy="48" r="9" fill="#1e293b"/>
      <rect x="43" y="54" width="6" height="14" rx="3" fill="#334155"/>
      <rect x="71" y="54" width="6" height="14" rx="3" fill="#334155"/>
      <circle cx="60" cy="70" r="2.5" fill="#22c55e"/>
    `),
    speaker: wrap(`
      <rect x="22" y="36" width="76" height="46" rx="16" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <circle cx="42" cy="59" r="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
      <circle cx="78" cy="59" r="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
      <circle cx="42" cy="59" r="6" fill="#334155"/>
      <circle cx="78" cy="59" r="6" fill="#334155"/>
      <rect x="52" y="33" width="16" height="4" rx="2" fill="#f97316"/>
    `),
    keyboard: wrap(`
      <rect x="12" y="34" width="96" height="52" rx="8" fill="#27272a" stroke="#09090b" stroke-width="2"/>
      <rect x="18" y="40" width="84" height="40" rx="4" fill="#3f3f46"/>
      <g fill="#f4f4f5">
        <rect x="21" y="43" width="8" height="7" rx="1.5"/><rect x="31" y="43" width="8" height="7" rx="1.5"/><rect x="41" y="43" width="8" height="7" rx="1.5"/><rect x="51" y="43" width="8" height="7" rx="1.5"/><rect x="61" y="43" width="8" height="7" rx="1.5"/><rect x="71" y="43" width="8" height="7" rx="1.5"/>
        <rect x="21" y="52" width="12" height="7" rx="1.5"/><rect x="35" y="52" width="8" height="7" rx="1.5"/><rect x="45" y="52" width="8" height="7" rx="1.5"/><rect x="55" y="52" width="8" height="7" rx="1.5"/><rect x="65" y="52" width="8" height="7" rx="1.5"/><rect x="75" y="52" width="14" height="7" rx="1.5"/>
        <rect x="21" y="61" width="15" height="7" rx="1.5"/><rect x="38" y="61" width="8" height="7" rx="1.5"/><rect x="48" y="61" width="8" height="7" rx="1.5"/><rect x="58" y="61" width="8" height="7" rx="1.5"/><rect x="68" y="61" width="21" height="7" rx="1.5"/>
        <rect x="21" y="70" width="10" height="7" rx="1.5"/><rect x="33" y="70" width="38" height="7" rx="1.5"/><rect x="73" y="70" width="16" height="7" rx="1.5"/>
      </g>
      <circle cx="92" cy="46" r="5" fill="#f97316"/>
    `),
    monitor: wrap(`
      <defs><linearGradient id="mon" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#1e40af"/></linearGradient></defs>
      <rect x="14" y="20" width="92" height="58" rx="4" fill="#0f172a"/>
      <rect x="18" y="24" width="84" height="50" rx="2" fill="url(#mon)"/>
      <path d="M18 62 Q45 40 72 58 T102 48 L102 74 L18 74 Z" fill="rgba(255,255,255,0.18)"/>
      <rect x="54" y="78" width="12" height="18" fill="#64748b"/>
      <rect x="38" y="94" width="44" height="5" rx="2.5" fill="#475569"/>
    `),
    camera: wrap(`
      <rect x="20" y="36" width="80" height="54" rx="8" fill="#18181b" stroke="#09090b" stroke-width="2"/>
      <path d="M40 36l6-12h28l6 12z" fill="#27272a"/>
      <circle cx="62" cy="63" r="21" fill="#27272a" stroke="#71717a" stroke-width="3"/>
      <circle cx="62" cy="63" r="14" fill="#09090b" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="57" cy="58" r="4" fill="rgba(255,255,255,0.45)"/>
      <rect x="26" y="42" width="10" height="6" rx="2" fill="#f97316"/>
    `),
    lamp: wrap(`
      <ellipse cx="60" cy="98" rx="28" ry="6" fill="rgba(0,0,0,0.1)"/>
      <path d="M36 40h48l12 46H24z" fill="#fffbeb" stroke="#78350f" stroke-width="2.5"/>
      <path d="M42 40h36M34 56h52M29 72h62" stroke="#e5d3b3" stroke-width="1.2"/>
      <path d="M46 40c4-14 24-14 28 0" fill="none" stroke="#78350f" stroke-width="2.5"/>
      <circle cx="60" cy="28" r="5" fill="#c4532a"/>
      <rect x="52" y="86" width="16" height="12" rx="3" fill="#92400e"/>
    `),
    coffee: wrap(`
      <rect x="26" y="22" width="68" height="76" rx="8" fill="#d4d4d8" stroke="#52525b" stroke-width="2"/>
      <rect x="34" y="28" width="52" height="16" rx="3" fill="#27272a"/>
      <circle cx="60" cy="36" r="5" fill="#f59e0b"/>
      <rect x="44" y="48" width="32" height="10" rx="2" fill="#3f3f46"/>
      <rect x="46" y="66" width="24" height="22" rx="4" fill="#fff" stroke="#78350f" stroke-width="2"/>
      <path d="M70 71h5a4 4 0 0 1 0 8h-5" fill="none" stroke="#78350f" stroke-width="2"/>
      <rect x="32" y="92" width="56" height="6" rx="2" fill="#52525b"/>
    `),
    airfryer: wrap(`
      <rect x="30" y="18" width="60" height="82" rx="16" fill="#18181b" stroke="#09090b" stroke-width="2"/>
      <rect x="42" y="26" width="36" height="14" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
      <text x="60" y="36" text-anchor="middle" fill="#38bdf8" font-size="8" font-family="monospace">200°C</text>
      <rect x="36" y="56" width="48" height="36" rx="8" fill="#27272a" stroke="#52525b" stroke-width="1.5"/>
      <rect x="52" y="66" width="16" height="18" rx="3" fill="#3f3f46"/>
    `),
    bowl: wrap(`
      <ellipse cx="60" cy="54" rx="40" ry="11" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
      <path d="M20 54c4 30 76 30 80 0" fill="#fffdf8" stroke="#78350f" stroke-width="2"/>
      <path d="M40 82h40v6H40z" fill="#c4532a"/>
      <circle cx="44" cy="64" r="1.5" fill="#78350f"/><circle cx="72" cy="66" r="1.5" fill="#78350f"/><circle cx="58" cy="70" r="1.5" fill="#78350f"/>
    `),
    mug: wrap(`
      <rect x="30" y="32" width="46" height="56" rx="8" fill="#fffdf8" stroke="#78350f" stroke-width="2.5"/>
      <rect x="30" y="64" width="46" height="24" rx="6" fill="#c4532a"/>
      <path d="M76 44h10a12 12 0 0 1 0 24H76" fill="none" stroke="#78350f" stroke-width="3"/>
      <ellipse cx="53" cy="34" rx="20" ry="4" fill="#451a03"/>
    `),
    candle: wrap(`
      <rect x="38" y="40" width="44" height="54" rx="6" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <rect x="46" y="54" width="28" height="22" rx="2" fill="#fffbeb"/>
      <line x1="60" y1="40" x2="60" y2="30" stroke="#1c1917" stroke-width="2"/>
      <path d="M60 18c5 6 5 12 0 14-5-2-5-8 0-14z" fill="#f59e0b"/>
    `),
    tote: wrap(`
      <path d="M42 40v-12a18 18 0 0 1 36 0v12" fill="none" stroke="#7c2d12" stroke-width="4"/>
      <path d="M24 40h72l-8 56H32z" fill="#b45309" stroke="#451a03" stroke-width="2"/>
      <rect x="46" y="54" width="28" height="22" rx="3" fill="#9a3412" stroke="#451a03" stroke-width="1.5"/>
      <circle cx="34" cy="46" r="2.5" fill="#fbbf24"/><circle cx="86" cy="46" r="2.5" fill="#fbbf24"/>
    `),
    knit: wrap(`
      <path d="M36 28l24 8 24-8 16 20-12 12-8-10v44H40V50l-8 10-12-12z" fill="#4d6b53" stroke="#1e293b" stroke-width="2"/>
      <path d="M46 28c6 10 22 10 28 0" fill="none" stroke="#1e293b" stroke-width="2"/>
      <rect x="40" y="88" width="40" height="6" fill="#365314"/>
    `),
    coat: wrap(`
      <path d="M38 22l22 14 22-14 18 68H20z" fill="#334155" stroke="#0f172a" stroke-width="2"/>
      <line x1="60" y1="36" x2="60" y2="90" stroke="#0f172a" stroke-width="2"/>
      <circle cx="54" cy="48" r="2.5" fill="#cbd5e1"/><circle cx="54" cy="64" r="2.5" fill="#cbd5e1"/><circle cx="54" cy="80" r="2.5" fill="#cbd5e1"/>
    `),
    card: wrap(`
      <rect x="20" y="34" width="80" height="52" rx="8" fill="#7c2d12" stroke="#451a03" stroke-width="2"/>
      <path d="M20 48h80" stroke="#fbbf24" stroke-width="2"/>
      <path d="M26 62h68" stroke="#451a03" stroke-width="1.5" stroke-dasharray="4 3"/>
      <rect x="70" y="68" width="20" height="10" rx="2" fill="#9a3412"/>
    `),
    strap: wrap(`
      <path d="M16 66c20-34 68-34 88 0" fill="none" stroke="#7c2d12" stroke-width="10" stroke-linecap="round"/>
      <rect x="46" y="36" width="28" height="16" rx="4" fill="#1e293b"/>
      <circle cx="20" cy="68" r="5" fill="#94a3b8"/><circle cx="100" cy="68" r="5" fill="#94a3b8"/>
    `),
    shoe: wrap(`
      <path d="M18 72c10-20 26-26 42-22l32 16c8 4 12 10 8 18H18z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <path d="M16 78h86c2 6-2 10-8 10H22c-6 0-8-4-6-10z" fill="#84cc16"/>
      <path d="M38 56l18 12M48 52l18 12" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    `),
    book: wrap(`
      <rect x="26" y="18" width="68" height="84" rx="4" fill="#1e3a8a" stroke="#0f172a" stroke-width="2"/>
      <rect x="26" y="18" width="12" height="84" rx="2" fill="#172554"/>
      <rect x="46" y="32" width="38" height="22" rx="2" fill="#fef08a"/>
      <line x1="46" y1="66" x2="82" y2="66" stroke="#93c5fd" stroke-width="3"/>
      <line x1="46" y1="76" x2="72" y2="76" stroke="#93c5fd" stroke-width="2"/>
    `),
    book2: wrap(`
      <rect x="26" y="18" width="68" height="84" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2"/>
      <rect x="26" y="18" width="10" height="84" fill="#38bdf8"/>
      <circle cx="66" cy="52" r="16" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
      <circle cx="66" cy="52" r="7" fill="#f97316"/>
      <line x1="46" y1="80" x2="84" y2="80" stroke="#e2e8f0" stroke-width="3"/>
    `)
  };
  return map[icon] || map.phone;
}
