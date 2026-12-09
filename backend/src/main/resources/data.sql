-- Seed Categories
INSERT INTO categories (id, name, slug, description, icon, imageUrl) VALUES
(1, 'Meal Plans & Bowls', 'meal-plans-and-bowls', 'Freshly curated wholesome meals, bento boxes & weekly campus subscription plans.', 'Utensils', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80')
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (id, name, slug, description, icon, imageUrl) VALUES
(2, 'Artisan Café & Bakery', 'artisan-cafe-and-bakery', 'Cold brews, fresh sourdough toasts, artisanal matcha & buttery pastries baked daily.', 'Coffee', 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80')
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (id, name, slug, description, icon, imageUrl) VALUES
(3, 'Campus Snacks & Munchies', 'campus-snacks-and-munchies', 'Late-night study munchies, roasted gourmet trail nuts, artisanal chips & dark choco bites.', 'Cookie', 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&auto=format&fit=crop&q=80')
ON CONFLICT (id) DO NOTHING;

INSERT INTO categories (id, name, slug, description, icon, imageUrl) VALUES
(4, 'Bags', 'bags', 'Artisan canvas totes, waterproof commuter backpacks, messenger bags & studio sleeves.', 'ShoppingBag', 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80')
ON CONFLICT (id) DO NOTHING;

-- Seed Admin, ad14h System Admin, and Student Users
INSERT INTO users (id, full_name, email, password, phone, role) VALUES
(1, 'SIAD Mess Administrator', 'admin@siadmess.com', '$2a$10$w8.1t34d7U0w85d34s.eDuE.W5f7y94r8gT9GkYVb1n2m3l4k5j6H', '+91 98765 43210', 'ROLE_ADMIN')
ON CONFLICT (id) DO NOTHING;

INSERT INTO users (id, full_name, email, password, phone, role) VALUES
(2, 'Aditi Sharma', 'student@siadmess.com', '$2a$10$w8.1t34d7U0w85d34s.eDuE.W5f7y94r8gT9GkYVb1n2m3l4k5j6H', '+91 91234 56789', 'ROLE_USER')
ON CONFLICT (id) DO NOTHING;

INSERT INTO users (id, full_name, email, password, phone, role) VALUES
(3, 'ad14h (Primary Administrator)', 'ad14h@siadmess.com', '$2a$10$w8.1t34d7U0w85d34s.eDuE.W5f7y94r8gT9GkYVb1n2m3l4k5j6H', '+91 98765 00001', 'ROLE_ADMIN')
ON CONFLICT (id) DO NOTHING;

-- Seed Sample Products
INSERT INTO products (id, category_id, title, slug, brand, description, price, compare_at_price, rating, review_count, stock_quantity, in_stock, featured, trending, new_arrival) VALUES
(1, 1, 'SIAD Royal Thali Meal Box', 'siad-royal-thali-meal-box', 'SIAD Gourmet Kitchen', 'A comforting multi-course platter featuring slow-cooked paneer butter masala, fragrant cumin jeera rice, homestyle yellow dal tadka, whole wheat parathas, cooling mint raita, and gulab jamun.', 220.00, 260.00, 4.8, 38, 45, true, true, true, false),
(2, 1, 'Smoked Tofu & Quinoa Power Bowl', 'smoked-tofu-quinoa-power-bowl', 'Green Studio Kitchen', 'High-protein grain bowl packed with organic tricolor quinoa, grilled smoked tofu, charred edamame, roasted sweet potatoes, and creamy sesame ginger tahini dressing.', 240.00, 280.00, 4.9, 52, 28, true, true, false, true),
(3, 1, 'Korean Gochujang Crispy Bento', 'korean-gochujang-crispy-bento', 'Seoul Campus Eats', 'Sticky sweet & spicy crispy paneer or chicken cutlet glazed in authentic gochujang, served over steamed jasmine rice with sesame cucumber kimchi and nori strips.', 260.00, 310.00, 4.7, 24, 30, true, true, true, false),
(4, 1, 'Weekly Lunch Mess Pass (5 Days)', 'weekly-lunch-mess-pass-5-days', 'SIAD Mess Official', 'Prepaid 5-day hot lunch pass with guaranteed reserved meal pick-up, priority counter checkout, and complimentary dessert every Friday.', 899.00, 1100.00, 4.9, 114, 100, true, false, true, true),
(5, 2, 'Nitro Cold Brew with Vanilla Sweet Cream', 'nitro-cold-brew-vanilla-sweet-cream', 'Roast & Draft Labs', 'Steeped for 20 hours with single-origin Chikmagalur arabica beans, infused with nitrogen for an ultra-velvety cascade topped with Madagascar vanilla sweet foam.', 170.00, 200.00, 4.8, 64, 40, true, true, true, false),
(6, 2, 'Avocado & Chili Flake Sourdough Toast', 'avocado-chili-flake-sourdough-toast', 'Artisan Oven', 'Thick cut naturally fermented 36-hour sourdough toasted to golden perfection, crowned with crushed Hass avocado, microgreens, extra virgin olive oil, and Aleppo chili flakes.', 195.00, 230.00, 4.6, 41, 20, true, false, false, true),
(7, 2, 'Ceremonial Grade Matcha Latte', 'ceremonial-grade-matcha-latte', 'Kyoto Botanicals', 'Uji-sourced stone-ground first harvest green tea whisked with creamy oat milk and a touch of wild honey. Energizing and calm focus for studio design marathons.', 185.00, 220.00, 4.9, 39, 35, true, true, false, false),
(8, 2, 'Almond Frangipane Flaky Croissant', 'almond-frangipane-flaky-croissant', 'Artisan Oven', 'Twice-baked French butter croissant layered with rich almond frangipane cream and toasted sliced almonds, dusted with powdered sugar.', 140.00, 165.00, 4.7, 29, 25, true, false, true, false),
(9, 3, 'Truffle & Rosemary Roasted Makhanas', 'truffle-rosemary-roasted-makhanas', 'Crunch & Munch', 'Popped organic water lily fox nuts slow-roasted in pure cold-pressed coconut oil, seasoned with Italian black truffle dust and garden rosemary.', 120.00, 140.00, 4.8, 47, 50, true, true, true, false),
(10, 3, 'Dark Chocolate Sea Salt Energy Clusters', 'dark-chocolate-sea-salt-energy-clusters', 'Pure Fuel Co.', 'Crunchy granola clusters enrobed in 70% single-estate dark chocolate, pumpkin seeds, rolled oats, and flakes of Maldon sea salt.', 150.00, 180.00, 4.9, 33, 40, true, false, false, true),
(11, 3, 'Spiced Peri-Peri Sweet Potato Crisps', 'spiced-peri-peri-sweet-potato-crisps', 'Crunch & Munch', 'Kettle-cooked wafer-thin purple and orange sweet potato chips dusted with zesty African bird’s eye chili seasoning.', 95.00, 115.00, 4.5, 22, 60, true, false, true, false),
(12, 3, 'Cold Pressed Valencia Orange & Ginger Detox', 'cold-pressed-valencia-orange-ginger', 'Juice Apothecary', 'Freshly pressed 100% pure Valencia oranges blended with spicy ginger root and turmeric. No added sugar or preservatives.', 130.00, 150.00, 4.7, 19, 30, true, false, false, false),
(13, 4, 'SIAD Studio Double-Walled Thermal Tumbler (500ml)', 'siad-studio-double-walled-thermal-tumbler', 'SIAD Gear', 'Food-grade 18/8 stainless steel vacuum tumbler with leakproof flip lid. Keeps drinks piping hot for 8 hours or frosty cold for 16 hours. Features laser-engraved SIAD monogram.', 599.00, 799.00, 4.9, 87, 30, true, true, false, true),
(14, 4, 'Heavyweight Canvas Architect Tote Bag', 'heavyweight-canvas-architect-tote-bag', 'SIAD Gear', 'Reinforced 16oz natural unbleached cotton canvas bag with dedicated internal sleeve for 16-inch laptops, sketchbook loop, and reinforced brass rivets.', 450.00, 599.00, 4.8, 63, 25, true, true, true, false),
(15, 4, 'Stackable Bento Lunch Tiffin with Cutlery', 'stackable-bento-lunch-tiffin-with-cutlery', 'SIAD Essentials', 'Eco-friendly wheat straw fiber 3-tier leakproof meal container with divider trays and reusable bamboo spoon and fork.', 420.00, 520.00, 4.7, 45, 35, true, false, false, true)
ON CONFLICT (id) DO NOTHING;
