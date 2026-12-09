package com.siadmess.bootstrap;

import com.siadmess.model.*;
import com.siadmess.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           CategoryRepository categoryRepository,
                           ProductRepository productRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (userRepository.count() > 0) {
            logger.info("Database already initialized with seed data. Skipping.");
            return;
        }

        logger.info("Seeding initial data for SIAD Mess application...");

        // 1. Users
        User admin = new User("SIAD Mess Administrator", "admin@siadmess.com", passwordEncoder.encode("Admin@123"), "+91 98765 43210", Role.ROLE_ADMIN);
        User student = new User("Aditi Sharma", "student@siadmess.com", passwordEncoder.encode("Student@123"), "+91 91234 56789", Role.ROLE_USER);
        userRepository.saveAll(List.of(admin, student));

        // 2. Categories
        Category catMeals = new Category(null, "Meal Plans & Bowls", "meal-plans-and-bowls", "Freshly curated wholesome meals, bento boxes & weekly campus subscription plans.", "Utensils", "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80");
        Category catBakery = new Category(null, "Artisan Café & Bakery", "artisan-cafe-and-bakery", "Cold brews, fresh sourdough toasts, artisanal matcha & buttery pastries baked daily.", "Coffee", "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80");
        Category catSnacks = new Category(null, "Campus Snacks & Munchies", "campus-snacks-and-munchies", "Late-night study munchies, roasted gourmet trail nuts, artisanal chips & dark choco bites.", "Cookie", "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&auto=format&fit=crop&q=80");
        Category catMerch = new Category(null, "Studio Merch & Essentials", "studio-merch-and-essentials", "Insulated steel tiffins, SIAD designer tote bags, ceramic tumblers & student accessories.", "ShoppingBag", "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80");

        categoryRepository.saveAll(List.of(catMeals, catBakery, catSnacks, catMerch));

        // 3. Products
        createProduct("SIAD Royal Thali Meal Box", "siad-royal-thali-meal-box", "SIAD Gourmet Kitchen",
                "A comforting multi-course platter featuring slow-cooked paneer butter masala, fragrant cumin jeera rice, homestyle yellow dal tadka, whole wheat parathas, cooling mint raita, and gulab jamun.",
                new BigDecimal("220.00"), new BigDecimal("260.00"), catMeals, 4.8, 38, 45, true, true, false,
                List.of(
                        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80",
                        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=900&auto=format&fit=crop&q=80"
                ),
                List.of(
                        new ProductVariant("Portion", "Standard Meal", BigDecimal.ZERO, 30),
                        new ProductVariant("Portion", "Large Meal + Sweet", new BigDecimal("45.00"), 15)
                )
        );

        createProduct("Smoked Tofu & Quinoa Power Bowl", "smoked-tofu-quinoa-power-bowl", "Green Studio Kitchen",
                "High-protein grain bowl packed with organic tricolor quinoa, grilled smoked tofu, charred edamame, roasted sweet potatoes, and creamy sesame ginger tahini dressing.",
                new BigDecimal("240.00"), new BigDecimal("280.00"), catMeals, 4.9, 52, 28, true, false, true,
                List.of(
                        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80",
                        "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&auto=format&fit=crop&q=80"
                ),
                List.of(
                        new ProductVariant("Base", "Warm Quinoa", BigDecimal.ZERO, 20),
                        new ProductVariant("Base", "Brown Rice & Greens", BigDecimal.ZERO, 8)
                )
        );

        createProduct("Korean Gochujang Crispy Bento", "korean-gochujang-crispy-bento", "Seoul Campus Eats",
                "Sticky sweet & spicy crispy paneer or chicken cutlet glazed in authentic gochujang, served over steamed jasmine rice with sesame cucumber kimchi and nori strips.",
                new BigDecimal("260.00"), new BigDecimal("310.00"), catMeals, 4.7, 24, 30, true, true, false,
                List.of("https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&auto=format&fit=crop&q=80"),
                List.of(
                        new ProductVariant("Choice", "Crispy Paneer Bento", BigDecimal.ZERO, 18),
                        new ProductVariant("Choice", "Crispy Tender Chicken Bento", new BigDecimal("30.00"), 12)
                )
        );

        createProduct("Weekly Lunch Mess Pass (5 Days)", "weekly-lunch-mess-pass-5-days", "SIAD Mess Official",
                "Prepaid 5-day hot lunch pass with guaranteed reserved meal pick-up, priority counter checkout, and complimentary dessert every Friday.",
                new BigDecimal("899.00"), new BigDecimal("1100.00"), catMeals, 4.9, 114, 100, false, true, true,
                List.of("https://images.unsplash.com/photo-1576867757603-05b134ebc379?w=900&auto=format&fit=crop&q=80"),
                List.of(
                        new ProductVariant("Plan", "Mon to Fri Standard Lunch", BigDecimal.ZERO, 60),
                        new ProductVariant("Plan", "Mon to Fri Lunch + Evening Beverage", new BigDecimal("250.00"), 40)
                )
        );

        createProduct("Nitro Cold Brew with Vanilla Sweet Cream", "nitro-cold-brew-vanilla-sweet-cream", "Roast & Draft Labs",
                "Steeped for 20 hours with single-origin Chikmagalur arabica beans, infused with nitrogen for an ultra-velvety cascade topped with Madagascar vanilla sweet foam.",
                new BigDecimal("170.00"), new BigDecimal("200.00"), catBakery, 4.8, 64, 40, true, true, false,
                List.of("https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900&auto=format&fit=crop&q=80"),
                List.of(
                        new ProductVariant("Size", "Regular (350ml)", BigDecimal.ZERO, 25),
                        new ProductVariant("Size", "Grande (500ml)", new BigDecimal("40.00"), 15)
                )
        );

        createProduct("Avocado & Chili Flake Sourdough Toast", "avocado-chili-flake-sourdough-toast", "Artisan Oven",
                "Thick cut naturally fermented 36-hour sourdough toasted to golden perfection, crowned with crushed Hass avocado, microgreens, extra virgin olive oil, and Aleppo chili flakes.",
                new BigDecimal("195.00"), new BigDecimal("230.00"), catBakery, 4.6, 41, 20, false, false, true,
                List.of("https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&auto=format&fit=crop&q=80"),
                List.of(
                        new ProductVariant("Topping", "Original Vegan", BigDecimal.ZERO, 10),
                        new ProductVariant("Topping", "With Poached Egg", new BigDecimal("35.00"), 10)
                )
        );

        createProduct("Ceremonial Grade Matcha Latte", "ceremonial-grade-matcha-latte", "Kyoto Botanicals",
                "Uji-sourced stone-ground first harvest green tea whisked with creamy oat milk and a touch of wild honey. Energizing and calm focus for studio design marathons.",
                new BigDecimal("185.00"), new BigDecimal("220.00"), catBakery, 4.9, 39, 35, true, false, false,
                List.of("https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=900&auto=format&fit=crop&q=80"),
                List.of(
                        new ProductVariant("Milk", "Oat Milk", BigDecimal.ZERO, 20),
                        new ProductVariant("Milk", "Almond Milk", new BigDecimal("20.00"), 15)
                )
        );

        createProduct("Almond Frangipane Flaky Croissant", "almond-frangipane-flaky-croissant", "Artisan Oven",
                "Twice-baked French butter croissant layered with rich almond frangipane cream and toasted sliced almonds, dusted with powdered sugar.",
                new BigDecimal("140.00"), new BigDecimal("165.00"), catBakery, 4.7, 29, 25, false, true, false,
                List.of("https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&auto=format&fit=crop&q=80"),
                List.of(
                        new ProductVariant("Quantity", "Single Pastry", BigDecimal.ZERO, 20),
                        new ProductVariant("Quantity", "Box of 2", new BigDecimal("120.00"), 5)
                )
        );

        createProduct("Truffle & Rosemary Roasted Makhanas", "truffle-rosemary-roasted-makhanas", "Crunch & Munch",
                "Popped organic water lily fox nuts slow-roasted in pure cold-pressed coconut oil, seasoned with Italian black truffle dust and garden rosemary.",
                new BigDecimal("120.00"), new BigDecimal("140.00"), catSnacks, 4.8, 47, 50, true, true, false,
                List.of("https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=900&auto=format&fit=crop&q=80"),
                List.of(new ProductVariant("Pack", "100g Snack Pouch", BigDecimal.ZERO, 50))
        );

        createProduct("Dark Chocolate Sea Salt Energy Clusters", "dark-chocolate-sea-salt-energy-clusters", "Pure Fuel Co.",
                "Crunchy granola clusters enrobed in 70% single-estate dark chocolate, pumpkin seeds, rolled oats, and flakes of Maldon sea salt.",
                new BigDecimal("150.00"), new BigDecimal("180.00"), catSnacks, 4.9, 33, 40, false, false, true,
                List.of("https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=900&auto=format&fit=crop&q=80"),
                List.of(new ProductVariant("Pack", "150g Jar", BigDecimal.ZERO, 40))
        );

        createProduct("Spiced Peri-Peri Sweet Potato Crisps", "spiced-peri-peri-sweet-potato-crisps", "Crunch & Munch",
                "Kettle-cooked wafer-thin purple and orange sweet potato chips dusted with zesty African bird’s eye chili seasoning.",
                new BigDecimal("95.00"), new BigDecimal("115.00"), catSnacks, 4.5, 22, 60, false, true, false,
                List.of("https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=900&auto=format&fit=crop&q=80"),
                List.of(new ProductVariant("Pack", "80g Bag", BigDecimal.ZERO, 60))
        );

        createProduct("Cold Pressed Valencia Orange & Ginger Detox", "cold-pressed-valencia-orange-ginger", "Juice Apothecary",
                "Freshly pressed 100% pure Valencia oranges blended with spicy ginger root and turmeric. No added sugar or preservatives.",
                new BigDecimal("130.00"), new BigDecimal("150.00"), catSnacks, 4.7, 19, 30, false, false, false,
                List.of("https://images.unsplash.com/photo-1613478223719-2ab802602423?w=900&auto=format&fit=crop&q=80"),
                List.of(new ProductVariant("Size", "300ml Bottle", BigDecimal.ZERO, 30))
        );

        createProduct("SIAD Studio Double-Walled Thermal Tumbler (500ml)", "siad-studio-double-walled-thermal-tumbler", "SIAD Gear",
                "Food-grade 18/8 stainless steel vacuum tumbler with leakproof flip lid. Keeps drinks piping hot for 8 hours or frosty cold for 16 hours. Features laser-engraved SIAD monogram.",
                new BigDecimal("599.00"), new BigDecimal("799.00"), catMerch, 4.9, 87, 30, true, false, true,
                List.of(
                        "https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&auto=format&fit=crop&q=80",
                        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&auto=format&fit=crop&q=80"
                ),
                List.of(
                        new ProductVariant("Color", "Matte Charcoal Black", BigDecimal.ZERO, 15),
                        new ProductVariant("Color", "Terracotta Coral", BigDecimal.ZERO, 15)
                )
        );

        createProduct("Heavyweight Canvas Architect Tote Bag", "heavyweight-canvas-architect-tote-bag", "SIAD Gear",
                "Reinforced 16oz natural unbleached cotton canvas bag with dedicated internal sleeve for 16-inch laptops, sketchbook loop, and reinforced brass rivets.",
                new BigDecimal("450.00"), new BigDecimal("599.00"), catMerch, 4.8, 63, 25, true, true, false,
                List.of("https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&auto=format&fit=crop&q=80"),
                List.of(
                        new ProductVariant("Color", "Natural Oatmeal", BigDecimal.ZERO, 15),
                        new ProductVariant("Color", "Slate Navy", BigDecimal.ZERO, 10)
                )
        );

        createProduct("Stackable Bento Lunch Tiffin with Cutlery", "stackable-bento-lunch-tiffin-with-cutlery", "SIAD Essentials",
                "Eco-friendly wheat straw fiber 3-tier leakproof meal container with divider trays and reusable bamboo spoon and fork.",
                new BigDecimal("420.00"), new BigDecimal("520.00"), catMerch, 4.7, 45, 35, false, false, true,
                List.of("https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900&auto=format&fit=crop&q=80"),
                List.of(
                        new ProductVariant("Color", "Sage Green", BigDecimal.ZERO, 20),
                        new ProductVariant("Color", "Nordic Blue", BigDecimal.ZERO, 15)
                )
        );

        logger.info("Successfully seeded 15 SIAD Mess products across 4 categories!");
    }

    private void createProduct(String title, String slug, String brand, String description,
                               BigDecimal price, BigDecimal compareAtPrice, Category category,
                               Double rating, Integer reviews, Integer stock,
                               boolean featured, boolean trending, boolean newArrival,
                               List<String> images, List<ProductVariant> variants) {
        Product p = new Product(title, slug, brand, description, price, compareAtPrice, category, stock);
        p.setRating(rating);
        p.setReviewCount(reviews);
        p.setFeatured(featured);
        p.setTrending(trending);
        p.setNewArrival(newArrival);
        p.setImageUrls(images);

        for (ProductVariant v : variants) {
            v.setProduct(p);
        }
        p.setVariants(variants);

        // Add 2 realistic reviews for each product
        Review r1 = new Review("Karan M.", 5, "Unbelievable quality! Exactly what I needed during long studio nights.");
        r1.setProduct(p);
        Review r2 = new Review("Sneha R.", 4, "Fresh and delivered super fast to our campus block. Highly recommend.");
        r2.setProduct(p);
        p.setReviews(List.of(r1, r2));

        productRepository.save(p);
    }
}
