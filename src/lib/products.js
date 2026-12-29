export const AUDIENCES = ["All", "Men", "Women", "Unisex", "Child"];
export const SHAPES = ["All", "Cat Eye", "Round", "Rectangle", "Aviator"];
export const MATERIALS = ["All", "Metal", "Plastic", "Rimless"];

// Kept for backward-compatible category queries
export const CATEGORIES = ["All", "Men", "Women", "Unisex", "Child"];

const UNISEX_METAL_FRAMES = [
  {
    id: "prod_03",
    slug: "unisex-metal-u002",
    name: "Aadinath Unisex Metal U002",
    shape: "Aviator",
    price: 1899,
    compareAtPrice: 2499,
    badge: "Top Rated",
    featured: true,
    images: [
      "/frames/Unisex/Unisex/metal/u002.jpeg",
      "/frames/Unisex/Unisex/metal/u002b.jpeg",
    ],
  },
  {
    id: "prod_umt001",
    slug: "unisex-metal-umt001",
    name: "Aadinath Unisex Metal UMT001",
    shape: "Round",
    price: 1599,
    compareAtPrice: 1999,
    badge: "Unisex",
    featured: true,
    images: [
      "/frames/Unisex/Unisex/metal/umt001.jpeg",
      "/frames/Unisex/Unisex/metal/umt001b.jpeg",
    ],
  },
  {
    id: "prod_umt003",
    slug: "unisex-metal-umt003",
    name: "Aadinath Unisex Metal UMT003",
    shape: "Rectangle",
    price: 1649,
    compareAtPrice: 2099,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/metal/umt003.jpeg",
      "/frames/Unisex/Unisex/metal/umt003b.jpeg",
    ],
  },
  {
    id: "prod_umt004",
    slug: "unisex-metal-umt004",
    name: "Aadinath Unisex Metal UMT004",
    shape: "Round",
    price: 1699,
    compareAtPrice: 2199,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/metal/umt004.jpg",
      "/frames/Unisex/Unisex/metal/umt004s.jpg",
    ],
  },
  {
    id: "prod_umt005",
    slug: "unisex-metal-umt005",
    name: "Aadinath Unisex Metal UMT005",
    shape: "Rectangle",
    price: 1749,
    compareAtPrice: 2249,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/metal/umt005.jpeg",
      "/frames/Unisex/Unisex/metal/umt005b.jpeg",
    ],
  },
  {
    id: "prod_umt006",
    slug: "unisex-metal-umt006",
    name: "Aadinath Unisex Metal UMT006",
    shape: "Round",
    price: 1799,
    compareAtPrice: 2299,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/metal/umt006.jpeg",
      "/frames/Unisex/Unisex/metal/umt006b.jpeg",
    ],
  },
  {
    id: "prod_umt007",
    slug: "unisex-metal-umt007",
    name: "Aadinath Unisex Metal UMT007",
    shape: "Rectangle",
    price: 1849,
    compareAtPrice: 2399,
    badge: "Bestseller",
    featured: true,
    images: [
      "/frames/Unisex/Unisex/metal/umt007.jpeg",
      "/frames/Unisex/Unisex/metal/umt007b.jpeg",
      "/frames/Unisex/Unisex/metal/umt007f.jpeg",
      "/frames/Unisex/Unisex/metal/umt007fb.jpeg",
    ],
  },
  {
    id: "prod_umt008",
    slug: "unisex-metal-umt008",
    name: "Aadinath Unisex Metal UMT008",
    shape: "Aviator",
    price: 1799,
    compareAtPrice: 2299,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/metal/umt008.jpeg",
      "/frames/Unisex/Unisex/metal/umt008b.jpeg",
    ],
  },
  {
    id: "prod_umt009",
    slug: "unisex-metal-umt009",
    name: "Aadinath Unisex Metal UMT009",
    shape: "Round",
    price: 1699,
    compareAtPrice: 2149,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/metal/umt009.jpeg",
      "/frames/Unisex/Unisex/metal/umt009b.jpeg",
    ],
  },
  {
    id: "prod_umt010",
    slug: "unisex-metal-umt010",
    name: "Aadinath Unisex Metal UMT010",
    shape: "Rectangle",
    price: 1599,
    compareAtPrice: 1999,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/metal/umt010.jpg"],
  },
  {
    id: "prod_umt011",
    slug: "unisex-metal-umt011",
    name: "Aadinath Unisex Metal UMT011",
    shape: "Round",
    price: 1649,
    compareAtPrice: 2049,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/metal/umt011.jpg"],
  },
  {
    id: "prod_umt012",
    slug: "unisex-metal-umt012",
    name: "Aadinath Unisex Metal UMT012",
    shape: "Rectangle",
    price: 1699,
    compareAtPrice: 2199,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/metal/umt012.jpeg"],
  },
  {
    id: "prod_umt013",
    slug: "unisex-metal-umt013",
    name: "Aadinath Unisex Metal UMT013",
    shape: "Aviator",
    price: 1799,
    compareAtPrice: 2299,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/metal/umt013.jpeg"],
  },
  {
    id: "prod_umt014",
    slug: "unisex-metal-umt014",
    name: "Aadinath Unisex Metal UMT014",
    shape: "Round",
    price: 1849,
    compareAtPrice: 2349,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/metal/umt014.jpeg"],
  },
].map((item) => ({
  ...item,
  audience: "Unisex",
  audiences: ["Unisex", "Men", "Women"],
  material: "Metal",
  category: "Unisex",
  rating: 4.8,
  reviewCount: 48,
  inStock: true,
  shortDescription:
    "Lightweight stainless-alloy unisex metal frame ready for blue-cut or prescription power lenses.",
  description:
    "Precision-crafted unisex metal eyewear available at Aadinath Opticians (1-N-22, Vigyan Nagar, Kota). Fitted with adjustable silicone nose pads for balanced all-day comfort.",
  optionsLabel: "Lens Option",
  options: ["Frame Only", "Blue-Cut Zero Power", "Anti-Glare Power Lens"],
  specs: [
    { label: "For", value: "Unisex (Men & Women)" },
    { label: "Frame Shape", value: item.shape },
    { label: "Material", value: "Alloy Metal" },
    { label: "Fit", value: "Medium Universal Fit" },
  ],
  reviews: [],
}));

const UNISEX_PLASTIC_FRAMES = [
  {
    id: "prod_upl001",
    slug: "unisex-plastic-upl001",
    name: "Aadinath Unisex Plastic UPL001",
    shape: "Rectangle",
    price: 1199,
    compareAtPrice: 1599,
    badge: "Student Favorite",
    featured: true,
    images: ["/frames/Unisex/Unisex/plastic/upl001.jpg"],
  },
  {
    id: "prod_upl002",
    slug: "unisex-plastic-upl002",
    name: "Aadinath Unisex Plastic UPL002",
    shape: "Round",
    price: 1249,
    compareAtPrice: 1649,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl002.jpg"],
  },
  {
    id: "prod_upl003",
    slug: "unisex-plastic-upl003",
    name: "Aadinath Unisex Plastic UPL003",
    shape: "Rectangle",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: true,
    images: [
      "/frames/Unisex/Unisex/plastic/upl003.jpg",
      "/frames/Unisex/Unisex/plastic/upl003b.jpeg",
      "/frames/Unisex/Unisex/plastic/upl003f.jpeg",
    ],
  },
  {
    id: "prod_upl004",
    slug: "unisex-plastic-upl004",
    name: "Aadinath Unisex Plastic UPL004",
    shape: "Round",
    price: 1199,
    compareAtPrice: 1599,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl004.jpg"],
  },
  {
    id: "prod_upl005",
    slug: "unisex-plastic-upl005",
    name: "Aadinath Unisex Plastic UPL005",
    shape: "Rectangle",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl005.jpg",
      "/frames/Unisex/Unisex/plastic/upl005b.jpg",
    ],
  },
  {
    id: "prod_upl006",
    slug: "unisex-plastic-upl006",
    name: "Aadinath Unisex Plastic UPL006",
    shape: "Cat Eye",
    price: 1399,
    compareAtPrice: 1849,
    badge: "Popular",
    featured: true,
    images: [
      "/frames/Unisex/Unisex/plastic/upl006.jpeg",
      "/frames/Unisex/Unisex/plastic/upl006b.jpeg",
      "/frames/Unisex/Unisex/plastic/upl006f.jpeg",
      "/frames/Unisex/Unisex/plastic/upl006ff.jpeg",
    ],
  },
  {
    id: "prod_upl007",
    slug: "unisex-plastic-upl007",
    name: "Aadinath Unisex Plastic UPL007",
    shape: "Rectangle",
    price: 1249,
    compareAtPrice: 1649,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl007.jpg",
      "/frames/Unisex/Unisex/plastic/upl007b.jpg",
    ],
  },
  {
    id: "prod_upl008",
    slug: "unisex-plastic-upl008",
    name: "Aadinath Unisex Plastic UPL008",
    shape: "Round",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl008.jpg"],
  },
  {
    id: "prod_upl009",
    slug: "unisex-plastic-upl009",
    name: "Aadinath Unisex Plastic UPL009",
    shape: "Rectangle",
    price: 1249,
    compareAtPrice: 1649,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl009.jpg"],
  },
  {
    id: "prod_upl010",
    slug: "unisex-plastic-upl010",
    name: "Aadinath Unisex Plastic UPL010",
    shape: "Rectangle",
    price: 1349,
    compareAtPrice: 1749,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl10.jpg",
      "/frames/Unisex/Unisex/plastic/upl10s.jpg",
    ],
  },
  {
    id: "prod_upl011",
    slug: "unisex-plastic-upl011",
    name: "Aadinath Unisex Plastic UPL011",
    shape: "Round",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl011.jpeg",
      "/frames/Unisex/Unisex/plastic/upl011b.jpeg",
    ],
  },
  {
    id: "prod_upl012",
    slug: "unisex-plastic-upl012",
    name: "Aadinath Unisex Plastic UPL012",
    shape: "Rectangle",
    price: 1349,
    compareAtPrice: 1749,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl012.jpeg",
      "/frames/Unisex/Unisex/plastic/upl012b.jpeg",
    ],
  },
  {
    id: "prod_upl013",
    slug: "unisex-plastic-upl013",
    name: "Aadinath Unisex Plastic UPL013",
    shape: "Round",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl013.jpeg",
      "/frames/Unisex/Unisex/plastic/upl013b.jpeg",
    ],
  },
  {
    id: "prod_upl014",
    slug: "unisex-plastic-upl014",
    name: "Aadinath Unisex Plastic UPL014",
    shape: "Rectangle",
    price: 1349,
    compareAtPrice: 1749,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl014.jpeg",
      "/frames/Unisex/Unisex/plastic/upl014b.jpeg",
    ],
  },
  {
    id: "prod_upl015",
    slug: "unisex-plastic-upl015",
    name: "Aadinath Unisex Plastic UPL015",
    shape: "Cat Eye",
    price: 1399,
    compareAtPrice: 1799,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl015.jpeg",
      "/frames/Unisex/Unisex/plastic/upl015b.jpeg",
    ],
  },
  {
    id: "prod_upl016",
    slug: "unisex-plastic-upl016",
    name: "Aadinath Unisex Plastic UPL016",
    shape: "Round",
    price: 1349,
    compareAtPrice: 1749,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl016.jpeg",
      "/frames/Unisex/Unisex/plastic/upl016b.jpeg",
    ],
  },
  {
    id: "prod_upl017",
    slug: "unisex-plastic-upl017",
    name: "Aadinath Unisex Plastic UPL017",
    shape: "Rectangle",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl017.jpg",
      "/frames/Unisex/Unisex/plastic/upl017b.jpg",
    ],
  },
  {
    id: "prod_upl018",
    slug: "unisex-plastic-upl018",
    name: "Aadinath Unisex Plastic UPL018",
    shape: "Rectangle",
    price: 1199,
    compareAtPrice: 1599,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl018.jpg"],
  },
  {
    id: "prod_upl019",
    slug: "unisex-plastic-upl019",
    name: "Aadinath Unisex Plastic UPL019",
    shape: "Round",
    price: 1249,
    compareAtPrice: 1649,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl019.jpg"],
  },
  {
    id: "prod_upl020",
    slug: "unisex-plastic-upl020",
    name: "Aadinath Unisex Plastic UPL020",
    shape: "Rectangle",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: false,
    images: [
      "/frames/Unisex/Unisex/plastic/upl020.jpg",
      "/frames/Unisex/Unisex/plastic/upl20b.jpg",
    ],
  },
  {
    id: "prod_upl021",
    slug: "unisex-plastic-upl021",
    name: "Aadinath Unisex Plastic UPL021",
    shape: "Round",
    price: 1249,
    compareAtPrice: 1649,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl021.jpg"],
  },
  {
    id: "prod_upl022",
    slug: "unisex-plastic-upl022",
    name: "Aadinath Unisex Plastic UPL022",
    shape: "Rectangle",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl022.jpg"],
  },
  {
    id: "prod_upl023",
    slug: "unisex-plastic-upl023",
    name: "Aadinath Unisex Plastic UPL023",
    shape: "Round",
    price: 1299,
    compareAtPrice: 1699,
    badge: "Unisex",
    featured: false,
    images: ["/frames/Unisex/Unisex/plastic/upl023.jpg"],
  },
].map((item) => ({
  ...item,
  audience: "Unisex",
  audiences: ["Unisex", "Men", "Women"],
  material: "Plastic",
  category: "Unisex",
  rating: 4.8,
  reviewCount: 52,
  inStock: true,
  shortDescription:
    "Featherlight acetate & TR-90 plastic unisex frame built for daily wear and blue-cut lenses.",
  description:
    "Comfortable unisex plastic frame available at Aadinath Opticians (1-N-22, Vigyan Nagar, Kota). Supports single-vision, progressive, and zero-power blue-cut lenses.",
  optionsLabel: "Lens Option",
  options: ["Frame Only", "Blue-Cut Zero Power", "Anti-Glare Power Lens"],
  specs: [
    { label: "For", value: "Unisex (Men & Women)" },
    { label: "Frame Shape", value: item.shape },
    { label: "Material", value: "TR-90 / Acetate Plastic" },
    { label: "Fit", value: "Medium Universal Fit" },
  ],
  reviews: [],
}));

const UNISEX_RIMLESS_FRAMES = [
  {
    id: "prod_url001",
    slug: "unisex-rimless-url001",
    name: "Aadinath Unisex Rimless URL001",
    audience: "Unisex",
    audiences: ["Unisex", "Men", "Women"],
    shape: "Rectangle",
    material: "Rimless",
    category: "Unisex",
    price: 2199,
    compareAtPrice: 2799,
    rating: 4.9,
    reviewCount: 61,
    inStock: true,
    badge: "Featherlight",
    featured: true,
    shortDescription:
      "Minimalist rimless unisex frame for an ultra-clean, barely-there look.",
    description:
      "Engineered for weightless all-day wear with high-strength rimless mounts. Ideal for formal office wear and clean prescription styling.",
    optionsLabel: "Lens Option",
    options: ["Frame Only", "Blue-Cut Polycarbonate", "Anti-Glare Power Lens"],
    images: ["/frames/Unisex/Unisex/rimless/url001.jpeg"],
    specs: [
      { label: "For", value: "Unisex (Men & Women)" },
      { label: "Frame Shape", value: "Rectangle" },
      { label: "Material", value: "Rimless Titanium-Alloy" },
      { label: "Fit", value: "Medium Universal Fit" },
    ],
    reviews: [],
  },
];

export const PRODUCTS = [
  {
    id: "prod_01",
    slug: "jaipur-rose-cateye-plastic",
    name: "Aadinath Rose Cat-Eye Frame",
    audience: "Women",
    audiences: ["Women"],
    shape: "Cat Eye",
    material: "Plastic",
    category: "Women",
    price: 1499,
    compareAtPrice: 1999,
    rating: 4.9,
    reviewCount: 164,
    inStock: true,
    badge: "Bestseller",
    featured: true,
    shortDescription:
      "Lightweight Italian-acetate cat-eye eyeglasses tailored for all-day comfort and crisp styling.",
    description:
      "Hand-finished at Aadinath Opticians, this signature cat-eye plastic frame lifts facial contours gently while keeping bridge pressure near zero. Suitable for single-vision, progressive, and blue-cut computer lenses.",
    optionsLabel: "Lens Option",
    options: ["Frame Only", "Blue-Cut Zero Power", "Anti-Glare Power Lens"],
    images: ["/products/cateye-plastic.svg", "/products/cateye-metal.svg"],
    specs: [
      { label: "For", value: "Women" },
      { label: "Frame Shape", value: "Cat Eye" },
      { label: "Material", value: "Premium Acetate Plastic" },
      { label: "Size (mm)", value: "52-17-140 (Medium)" },
    ],
    reviews: [
      {
        id: "rev_101",
        author: "Priya Sharma",
        rating: 5,
        date: "2026-11-12",
        comment:
          "Picked this up from Vigyan Nagar store—super light on the nose and looks classy.",
      },
      {
        id: "rev_102",
        author: "Neha Rathore",
        rating: 5,
        date: "2026-11-28",
        comment: "Got blue-cut lenses fitted for office work. Zero eye strain now.",
      },
    ],
  },
  ...UNISEX_METAL_FRAMES,
  ...UNISEX_PLASTIC_FRAMES,
  ...UNISEX_RIMLESS_FRAMES,
  {
    id: "prod_05",
    slug: "kiddo-flex-round-plastic",
    name: "Kiddo Flex Round Eyeglasses",
    audience: "Child",
    audiences: ["Child"],
    shape: "Round",
    material: "Plastic",
    category: "Child",
    price: 899,
    compareAtPrice: 1199,
    rating: 4.9,
    reviewCount: 94,
    inStock: true,
    badge: "Kids Safe",
    featured: true,
    shortDescription:
      "180-degree bendable BPA-free plastic round frame with soft temple tips for kids (5–12 yrs).",
    description:
      "Built for active children! Memory-flex plastic springs back after twists and tumbles, and polycarbonate scratch-resistant lenses keep young eyes safe at school and play.",
    optionsLabel: "Lens Option",
    options: ["Frame Only", "Blue-Cut Kids Polycarbonate", "Power Anti-Glare Kids"],
    images: ["/products/kids-round-plastic.svg"],
    specs: [
      { label: "For", value: "Child (Ages 5–12)" },
      { label: "Frame Shape", value: "Round" },
      { label: "Material", value: "Bendable TR-90 Plastic" },
      { label: "Size (mm)", value: "44-16-128 (Kids)" },
    ],
    reviews: [
      {
        id: "rev_501",
        author: "Anjali Verma",
        rating: 5,
        date: "2026-11-20",
        comment: "My 8-year-old hasn't broken a single pair since switching to Kiddo Flex!",
      },
    ],
  },
  {
    id: "prod_06",
    slug: "aurelia-gold-cateye-metal",
    name: "Aurelia Gold Cat-Eye Metal",
    audience: "Women",
    audiences: ["Women"],
    shape: "Cat Eye",
    material: "Metal",
    category: "Women",
    price: 1999,
    compareAtPrice: 2599,
    rating: 4.8,
    reviewCount: 112,
    inStock: true,
    badge: "New Arrival",
    featured: false,
    shortDescription:
      "Sculpted gold-finish metal cat-eye frame with subtle brow lift and pearl nose pads.",
    description:
      "Blends crisp metal minimalism with feminine cat-eye angles. Available with clear optical lenses or gradient UV400 sun tint.",
    optionsLabel: "Lens Option",
    options: ["Frame Only", "Blue-Cut Zero Power", "UV400 Sun Tint"],
    images: ["/products/cateye-metal.svg", "/products/cateye-plastic.svg"],
    specs: [
      { label: "For", value: "Women" },
      { label: "Frame Shape", value: "Cat Eye" },
      { label: "Material", value: "Brushed Alloy Metal" },
      { label: "Size (mm)", value: "53-18-140 (Medium)" },
    ],
    reviews: [],
  },
  {
    id: "prod_09",
    slug: "junior-champ-rectangle-plastic",
    name: "Junior Champ Rectangle Frame",
    audience: "Child",
    audiences: ["Child"],
    shape: "Rectangle",
    material: "Plastic",
    category: "Child",
    price: 799,
    compareAtPrice: 1099,
    rating: 4.8,
    reviewCount: 64,
    inStock: true,
    badge: "Value Pick",
    featured: false,
    shortDescription:
      "Durable rectangular kids frame with anti-slip ear grips for school & sports.",
    description:
      "Designed for growing kids aged 7–14. Soft elastomer temple grips keep glasses securely in place during outdoor play and classroom activities.",
    optionsLabel: "Lens Option",
    options: ["Frame Only", "Blue-Cut Kids Lens", "Anti-Glare Power Kids"],
    images: ["/products/rectangle-plastic.svg"],
    specs: [
      { label: "For", value: "Child (Ages 7–14)" },
      { label: "Frame Shape", value: "Rectangle" },
      { label: "Material", value: "Impact-Resistant Plastic" },
      { label: "Size (mm)", value: "46-16-132 (Kids)" },
    ],
    reviews: [],
  },
  {
    id: "prod_10",
    slug: "little-star-cateye-plastic",
    name: "Little Star Kids Cat-Eye",
    audience: "Child",
    audiences: ["Child"],
    shape: "Cat Eye",
    material: "Plastic",
    category: "Child",
    price: 949,
    compareAtPrice: 1249,
    rating: 4.8,
    reviewCount: 51,
    inStock: true,
    badge: "Kids Favorite",
    featured: false,
    shortDescription:
      "Playful lightweight plastic cat-eye frame sized comfortably for young girls.",
    description:
      "Gentle curves and flexible spring hinges ensure all-day comfort for school, reading, and tablet time without slipping down the nose.",
    optionsLabel: "Lens Option",
    options: ["Frame Only", "Blue-Cut Kids Lens", "Anti-Glare Power Kids"],
    images: ["/products/cateye-plastic.svg"],
    specs: [
      { label: "For", value: "Child (Ages 6–13)" },
      { label: "Frame Shape", value: "Cat Eye" },
      { label: "Material", value: "Lightweight Plastic" },
      { label: "Size (mm)", value: "45-15-130 (Kids)" },
    ],
    reviews: [],
  },
  {
    id: "prod_11",
    slug: "junior-wire-round-metal",
    name: "Junior Wire Round Metal",
    audience: "Child",
    audiences: ["Child"],
    shape: "Round",
    material: "Metal",
    category: "Child",
    price: 1099,
    compareAtPrice: 1399,
    rating: 4.6,
    reviewCount: 38,
    inStock: true,
    badge: null,
    featured: false,
    shortDescription:
      "Slim stainless-steel round frame for teens and older kids with cushioned nose pads.",
    description:
      "A neat, classic metal frame tailored for pre-teens and teenagers who want a grown-up look in a smaller, lighter fit.",
    optionsLabel: "Lens Option",
    options: ["Frame Only", "Blue-Cut Kids Lens", "Anti-Glare Power Kids"],
    images: ["/products/round-metal.svg"],
    specs: [
      { label: "For", value: "Child / Teens (Ages 9–15)" },
      { label: "Frame Shape", value: "Round" },
      { label: "Material", value: "Stainless Steel Metal" },
      { label: "Size (mm)", value: "46-18-135 (Youth)" },
    ],
    reviews: [],
  },
];

export function getAllProducts() {
  return PRODUCTS;
}

export function getFeaturedProducts() {
  return PRODUCTS.filter((p) => p.featured);
}

export function getProductByIdOrSlug(idOrSlug) {
  return PRODUCTS.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null;
}

export function filterAndSortProducts({
  query = "",
  audience = "All",
  category = "All",
  shape = "All",
  material = "All",
  minPrice = 0,
  maxPrice = Infinity,
  sort = "featured",
  inStockOnly = false,
} = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const targetAudience =
    audience && audience !== "All"
      ? audience
      : category && category !== "All"
        ? category
        : "All";

  let list = PRODUCTS.filter((product) => {
    if (targetAudience !== "All") {
      const matchesAudience =
        product.audience === targetAudience ||
        (Array.isArray(product.audiences) &&
          product.audiences.includes(targetAudience));
      if (!matchesAudience) return false;
    }
    if (shape && shape !== "All" && product.shape !== shape) {
      return false;
    }
    if (material && material !== "All" && product.material !== material) {
      return false;
    }
    if (product.price < minPrice || product.price > maxPrice) {
      return false;
    }
    if (inStockOnly && !product.inStock) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = `${product.name} ${product.audience} ${product.shape} ${product.material} ${product.shortDescription} ${product.description}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  switch (sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list = [...list].sort((a, b) => b.rating - a.rating);
      break;
    case "featured":
    default:
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return list;
}
