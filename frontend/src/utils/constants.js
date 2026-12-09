export const APP_NAME = "SIAD Mess";
export const TAGLINE = "Fuel Your Creativity • Daily Gourmet Eats & Studio Essentials";

export const COUPONS = {
  "WELCOME10": { discountPercent: 10, minOrder: 150, description: "10% off on your first order" },
  "SIADSTUDENT": { discountFlat: 50, minOrder: 300, description: "₹50 flat student discount" },
  "FREEMESS": { freeShipping: true, minOrder: 200, description: "Free campus delivery" }
};

export const GST_TAX_RATE = 0.05; // 5% GST on prepared food & student essentials
export const FREE_DELIVERY_THRESHOLD = 299; // Free delivery above ₹299
export const STANDARD_DELIVERY_FEE = 35; // Standard campus delivery fee

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Catalog", path: "/catalog" },
  { label: "Meal Plans", path: "/catalog?category=meal-plans-and-bowls" },
  { label: "Café & Bakery", path: "/catalog?category=artisan-cafe-and-bakery" },
  { label: "Snacks", path: "/catalog?category=campus-snacks-and-munchies" },
  { label: "Bags", path: "/catalog?category=bags" }
];
