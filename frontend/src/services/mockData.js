export const MOCK_CATEGORIES = [
  {
    id: 1,
    name: "Meal Plans & Bowls",
    slug: "meal-plans-and-bowls",
    description: "Freshly curated wholesome meals, bento boxes & weekly campus subscription plans.",
    icon: "Utensils",
    imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    name: "Artisan Café & Bakery",
    slug: "artisan-cafe-and-bakery",
    description: "Cold brews, fresh sourdough toasts, artisanal matcha & buttery pastries baked daily.",
    icon: "Coffee",
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    name: "Campus Snacks & Munchies",
    slug: "campus-snacks-and-munchies",
    description: "Late-night study munchies, roasted gourmet trail nuts, artisanal chips & dark choco bites.",
    icon: "Cookie",
    imageUrl: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    name: "Bags",
    slug: "bags",
    alternateSlug: "studio-merch-and-essentials",
    description: "Insulated lunch carriers, SIAD designer canvas tote bags, commuter backpacks & sleeves.",
    icon: "ShoppingBag",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80"
  }
];

export const MOCK_PRODUCTS = [
  {
    id: 1,
    categoryId: 1,
    categoryName: "Meal Plans & Bowls",
    categorySlug: "meal-plans-and-bowls",
    title: "SIAD Royal Thali Meal Box",
    slug: "siad-royal-thali-meal-box",
    brand: "SIAD Gourmet Kitchen",
    description: "A comforting multi-course platter featuring slow-cooked paneer butter masala, fragrant cumin jeera rice, homestyle yellow dal tadka, whole wheat parathas, cooling mint raita, and gulab jamun.",
    price: 220,
    compareAtPrice: 260,
    rating: 4.8,
    reviewCount: 38,
    stockQuantity: 45,
    inStock: true,
    featured: true,
    trending: true,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 101, name: "Portion", optionValue: "Standard Thali", priceDelta: 0, stock: 30 },
      { id: 102, name: "Portion", optionValue: "Deluxe + Sweet & Drink", priceDelta: 45, stock: 15 }
    ],
    reviews: [
      { id: 1, authorName: "Karan M.", rating: 5, comment: "Authentic comfort food during hectic studio weeks. Perfectly spiced!", date: "2 days ago" },
      { id: 2, authorName: "Sneha R.", rating: 4, comment: "Hot and packed neatly. Delivered right to hostel block B.", date: "1 week ago" }
    ]
  },
  {
    id: 2,
    categoryId: 1,
    categoryName: "Meal Plans & Bowls",
    categorySlug: "meal-plans-and-bowls",
    title: "Smoked Tofu & Quinoa Power Bowl",
    slug: "smoked-tofu-quinoa-power-bowl",
    brand: "Green Studio Kitchen",
    description: "High-protein grain bowl packed with organic tricolor quinoa, grilled smoked tofu, charred edamame, roasted sweet potatoes, and creamy sesame ginger tahini dressing.",
    price: 240,
    compareAtPrice: 280,
    rating: 4.9,
    reviewCount: 52,
    stockQuantity: 28,
    inStock: true,
    featured: true,
    trending: false,
    newArrival: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 103, name: "Base", optionValue: "Warm Quinoa", priceDelta: 0, stock: 20 },
      { id: 104, name: "Base", optionValue: "Brown Rice & Greens", priceDelta: 0, stock: 8 }
    ],
    reviews: [
      { id: 3, authorName: "Tanvi P.", rating: 5, comment: "Clean, nutritious and doesn't make you feel sluggish before critique!", date: "3 days ago" }
    ]
  },
  {
    id: 3,
    categoryId: 1,
    categoryName: "Meal Plans & Bowls",
    categorySlug: "meal-plans-and-bowls",
    title: "Korean Gochujang Crispy Bento",
    slug: "korean-gochujang-crispy-bento",
    brand: "Seoul Campus Eats",
    description: "Sticky sweet & spicy crispy paneer or chicken cutlet glazed in authentic gochujang, served over steamed jasmine rice with sesame cucumber kimchi and nori strips.",
    price: 260,
    compareAtPrice: 310,
    rating: 4.7,
    reviewCount: 24,
    stockQuantity: 30,
    inStock: true,
    featured: true,
    trending: true,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 105, name: "Option", optionValue: "Crispy Paneer Bento", priceDelta: 0, stock: 18 },
      { id: 106, name: "Option", optionValue: "Crispy Chicken Bento", priceDelta: 30, stock: 12 }
    ],
    reviews: [
      { id: 4, authorName: "Rahul D.", rating: 5, comment: "The glaze is top notch. Just the right kick of spice.", date: "5 days ago" }
    ]
  },
  {
    id: 4,
    categoryId: 1,
    categoryName: "Meal Plans & Bowls",
    categorySlug: "meal-plans-and-bowls",
    title: "Weekly Lunch Mess Pass (5 Days)",
    slug: "weekly-lunch-mess-pass-5-days",
    brand: "SIAD Mess Official",
    description: "Prepaid 5-day hot lunch pass with guaranteed reserved meal pick-up, priority counter checkout, and complimentary dessert every Friday.",
    price: 899,
    compareAtPrice: 1100,
    rating: 4.9,
    reviewCount: 114,
    stockQuantity: 100,
    inStock: true,
    featured: false,
    trending: true,
    newArrival: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1576867757603-05b134ebc379?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 107, name: "Plan", optionValue: "Mon to Fri Standard Lunch", priceDelta: 0, stock: 60 },
      { id: 108, name: "Plan", optionValue: "Mon to Fri Lunch + Cold Brew Pass", priceDelta: 250, stock: 40 }
    ],
    reviews: [
      { id: 5, authorName: "Devansh S.", rating: 5, comment: "Saves so much money and no waiting in the lunch rush line!", date: "2 weeks ago" }
    ]
  },
  {
    id: 5,
    categoryId: 2,
    categoryName: "Artisan Café & Bakery",
    categorySlug: "artisan-cafe-and-bakery",
    title: "Nitro Cold Brew with Vanilla Sweet Cream",
    slug: "nitro-cold-brew-vanilla-sweet-cream",
    brand: "Roast & Draft Labs",
    description: "Steeped for 20 hours with single-origin Chikmagalur arabica beans, infused with nitrogen for an ultra-velvety cascade topped with Madagascar vanilla sweet foam.",
    price: 170,
    compareAtPrice: 200,
    rating: 4.8,
    reviewCount: 64,
    stockQuantity: 40,
    inStock: true,
    featured: true,
    trending: true,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 109, name: "Size", optionValue: "Regular (350ml)", priceDelta: 0, stock: 25 },
      { id: 110, name: "Size", optionValue: "Grande (500ml)", priceDelta: 40, stock: 15 }
    ],
    reviews: [
      { id: 6, authorName: "Ishita B.", rating: 5, comment: "Literally powers my 3D rendering sleepless nights. Best cold brew on campus.", date: "Yesterday" }
    ]
  },
  {
    id: 6,
    categoryId: 2,
    categoryName: "Artisan Café & Bakery",
    categorySlug: "artisan-cafe-and-bakery",
    title: "Avocado & Chili Flake Sourdough Toast",
    slug: "avocado-chili-flake-sourdough-toast",
    brand: "Artisan Oven",
    description: "Thick cut naturally fermented 36-hour sourdough toasted to golden perfection, crowned with crushed Hass avocado, microgreens, extra virgin olive oil, and Aleppo chili flakes.",
    price: 195,
    compareAtPrice: 230,
    rating: 4.6,
    reviewCount: 41,
    stockQuantity: 20,
    inStock: true,
    featured: false,
    trending: false,
    newArrival: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 111, name: "Topping", optionValue: "Original Vegan", priceDelta: 0, stock: 10 },
      { id: 112, name: "Topping", optionValue: "With Poached Egg", priceDelta: 35, stock: 10 }
    ],
    reviews: [
      { id: 7, authorName: "Meera K.", rating: 5, comment: "The sourdough crust is insanely crisp and avocado is super fresh.", date: "4 days ago" }
    ]
  },
  {
    id: 7,
    categoryId: 2,
    categoryName: "Artisan Café & Bakery",
    categorySlug: "artisan-cafe-and-bakery",
    title: "Ceremonial Grade Matcha Latte",
    slug: "ceremonial-grade-matcha-latte",
    brand: "Kyoto Botanicals",
    description: "Uji-sourced stone-ground first harvest green tea whisked with creamy oat milk and a touch of wild honey. Energizing and calm focus for studio design marathons.",
    price: 185,
    compareAtPrice: 220,
    rating: 4.9,
    reviewCount: 39,
    stockQuantity: 35,
    inStock: true,
    featured: true,
    trending: false,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 113, name: "Milk", optionValue: "Oat Milk", priceDelta: 0, stock: 20 },
      { id: 114, name: "Milk", optionValue: "Almond Milk", priceDelta: 20, stock: 15 }
    ],
    reviews: [
      { id: 8, authorName: "Zoya H.", rating: 5, comment: "Smooth, zero bitterness. So aesthetically pleasing too!", date: "6 days ago" }
    ]
  },
  {
    id: 8,
    categoryId: 2,
    categoryName: "Artisan Café & Bakery",
    categorySlug: "artisan-cafe-and-bakery",
    title: "Almond Frangipane Flaky Croissant",
    slug: "almond-frangipane-flaky-croissant",
    brand: "Artisan Oven",
    description: "Twice-baked French butter croissant layered with rich almond frangipane cream and toasted sliced almonds, dusted with powdered sugar.",
    price: 140,
    compareAtPrice: 165,
    rating: 4.7,
    reviewCount: 29,
    stockQuantity: 25,
    inStock: true,
    featured: false,
    trending: true,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 115, name: "Portion", optionValue: "Single Pastry", priceDelta: 0, stock: 20 },
      { id: 116, name: "Portion", optionValue: "Pair (2 Pastries)", priceDelta: 120, stock: 5 }
    ],
    reviews: [
      { id: 9, authorName: "Arjun V.", rating: 5, comment: "Buttery layers that melt in your mouth.", date: "1 week ago" }
    ]
  },
  {
    id: 9,
    categoryId: 3,
    categoryName: "Campus Snacks & Munchies",
    categorySlug: "campus-snacks-and-munchies",
    title: "Truffle & Rosemary Roasted Makhanas",
    slug: "truffle-rosemary-roasted-makhanas",
    brand: "Crunch & Munch",
    description: "Popped organic water lily fox nuts slow-roasted in pure cold-pressed coconut oil, seasoned with Italian black truffle dust and garden rosemary.",
    price: 120,
    compareAtPrice: 140,
    rating: 4.8,
    reviewCount: 47,
    stockQuantity: 50,
    inStock: true,
    featured: true,
    trending: true,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 117, name: "Pack", optionValue: "100g Snack Pouch", priceDelta: 0, stock: 50 }
    ],
    reviews: [
      { id: 10, authorName: "Pooja N.", rating: 5, comment: "Addictive snack without guilt while reading in the library.", date: "3 days ago" }
    ]
  },
  {
    id: 10,
    categoryId: 3,
    categoryName: "Campus Snacks & Munchies",
    categorySlug: "campus-snacks-and-munchies",
    title: "Dark Chocolate Sea Salt Energy Clusters",
    slug: "dark-chocolate-sea-salt-energy-clusters",
    brand: "Pure Fuel Co.",
    description: "Crunchy granola clusters enrobed in 70% single-estate dark chocolate, pumpkin seeds, rolled oats, and flakes of Maldon sea salt.",
    price: 150,
    compareAtPrice: 180,
    rating: 4.9,
    reviewCount: 33,
    stockQuantity: 40,
    inStock: true,
    featured: false,
    trending: false,
    newArrival: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 118, name: "Pack", optionValue: "150g Jar", priceDelta: 0, stock: 40 }
    ],
    reviews: [
      { id: 11, authorName: "Kavya S.", rating: 5, comment: "Rich and wholesome. One handful gives an instant afternoon lift.", date: "5 days ago" }
    ]
  },
  {
    id: 11,
    categoryId: 3,
    categoryName: "Campus Snacks & Munchies",
    categorySlug: "campus-snacks-and-munchies",
    title: "Spiced Peri-Peri Sweet Potato Crisps",
    slug: "spiced-peri-peri-sweet-potato-crisps",
    brand: "Crunch & Munch",
    description: "Kettle-cooked wafer-thin purple and orange sweet potato chips dusted with zesty African bird’s eye chili seasoning.",
    price: 95,
    compareAtPrice: 115,
    rating: 4.5,
    reviewCount: 22,
    stockQuantity: 60,
    inStock: true,
    featured: false,
    trending: true,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 119, name: "Pack", optionValue: "80g Bag", priceDelta: 0, stock: 60 }
    ],
    reviews: [
      { id: 12, authorName: "Sameer T.", rating: 4, comment: "Great crunch and spicy kick. Goes well with iced tea.", date: "2 weeks ago" }
    ]
  },
  {
    id: 12,
    categoryId: 3,
    categoryName: "Campus Snacks & Munchies",
    categorySlug: "campus-snacks-and-munchies",
    title: "Cold Pressed Valencia Orange & Ginger Detox",
    slug: "cold-pressed-valencia-orange-ginger",
    brand: "Juice Apothecary",
    description: "Freshly pressed 100% pure Valencia oranges blended with spicy ginger root and turmeric. No added sugar or preservatives.",
    price: 130,
    compareAtPrice: 150,
    rating: 4.7,
    reviewCount: 19,
    stockQuantity: 30,
    inStock: true,
    featured: false,
    trending: false,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 120, name: "Bottle", optionValue: "300ml Glass Bottle", priceDelta: 0, stock: 30 }
    ],
    reviews: [
      { id: 13, authorName: "Nisha J.", rating: 5, comment: "Super zesty and refreshing on hot Bengaluru afternoons.", date: "1 week ago" }
    ]
  },
  {
    id: 13,
    categoryId: 4,
    categoryName: "Bags",
    categorySlug: "bags",
    title: "SIAD Studio Double-Walled Thermal Tumbler (500ml)",
    slug: "siad-studio-double-walled-thermal-tumbler",
    brand: "SIAD Bags & Carry",
    description: "Food-grade 18/8 stainless steel vacuum tumbler with leakproof flip lid. Keeps drinks piping hot for 8 hours or frosty cold for 16 hours. Features laser-engraved SIAD monogram.",
    price: 599,
    compareAtPrice: 799,
    rating: 4.9,
    reviewCount: 87,
    stockQuantity: 30,
    inStock: true,
    featured: true,
    trending: false,
    newArrival: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 121, name: "Color", optionValue: "Matte Charcoal Black", priceDelta: 0, stock: 15 },
      { id: 122, name: "Color", optionValue: "Terracotta Coral", priceDelta: 0, stock: 15 }
    ],
    reviews: [
      { id: 14, authorName: "Rohan C.", rating: 5, comment: "Keeps coffee hot through entire 6-hour foundation design studios. Built like a tank.", date: "4 days ago" }
    ]
  },
  {
    id: 14,
    categoryId: 4,
    categoryName: "Bags",
    categorySlug: "bags",
    title: "Heavyweight Canvas Architect Tote Bag",
    slug: "heavyweight-canvas-architect-tote-bag",
    brand: "SIAD Bags",
    description: "Reinforced 16oz natural unbleached cotton canvas bag with dedicated internal sleeve for 16-inch laptops, sketchbook loop, and reinforced brass rivets.",
    price: 450,
    compareAtPrice: 599,
    rating: 4.8,
    reviewCount: 63,
    stockQuantity: 25,
    inStock: true,
    featured: true,
    trending: true,
    newArrival: false,
    imageUrls: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 123, name: "Color", optionValue: "Natural Oatmeal", priceDelta: 0, stock: 15 },
      { id: 124, name: "Color", optionValue: "Slate Navy", priceDelta: 0, stock: 10 }
    ],
    reviews: [
      { id: 15, authorName: "Priyanka M.", rating: 5, comment: "Fits my A3 portfolio, laptop, chargers, and water bottle comfortably.", date: "2 weeks ago" }
    ]
  },
  {
    id: 15,
    categoryId: 4,
    categoryName: "Bags",
    categorySlug: "bags",
    title: "Stackable Bento Lunch Tiffin Carrier Bag",
    slug: "stackable-bento-lunch-tiffin-with-cutlery",
    brand: "SIAD Bags & Carry",
    description: "Eco-friendly insulated canvas thermal carrier bag with wheat straw fiber 3-tier meal container and reusable bamboo cutlery.",
    price: 420,
    compareAtPrice: 520,
    rating: 4.7,
    reviewCount: 45,
    stockQuantity: 35,
    inStock: true,
    featured: false,
    trending: false,
    newArrival: true,
    imageUrls: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900&auto=format&fit=crop&q=80"
    ],
    variants: [
      { id: 125, name: "Color", optionValue: "Sage Green", priceDelta: 0, stock: 20 },
      { id: 126, name: "Color", optionValue: "Nordic Blue", priceDelta: 0, stock: 15 }
    ],
    reviews: [
      { id: 16, authorName: "Ananya B.", rating: 5, comment: "Microwave safe, zero spillages, and looks super stylish.", date: "1 week ago" }
    ]
  }
];

export const MOCK_USER = {
  id: 2,
  fullName: "Aditi Sharma",
  email: "student@siadmess.com",
  phone: "+91 91234 56789",
  role: "ROLE_USER"
};

export const MOCK_ADMIN_USER = {
  id: 1,
  username: "ad14h",
  fullName: "ad14h (System Administrator)",
  email: "ad14h@siadmess.com",
  phone: "+91 98765 00001",
  role: "ROLE_ADMIN",
  isMasterAdmin: true
};

export const MOCK_DEFAULT_ADDRESS = {
  id: 1,
  fullName: "Aditi Sharma",
  phone: "+91 91234 56789",
  hostelBlockOrRoom: "Block C, Room 304",
  street: "Srishti / SIAD Campus Road, Yelahanka New Town",
  city: "Bengaluru",
  state: "Karnataka",
  postalCode: "560064",
  isDefault: true
};
