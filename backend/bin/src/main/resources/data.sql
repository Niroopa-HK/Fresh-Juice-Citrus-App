-- ==========================================================
-- Initial Seed Data for Fresh Juice & Cafe Shop
-- ==========================================================

-- 1. Insert Users (Admin and Demo Customer)
INSERT INTO users (id, name, email, phone, password, role) VALUES
(1, 'Shop Admin', 'admin@freshjuice.com', '9876543210', 'admin123', 'ROLE_ADMIN'),
(2, 'Alex Morgan', 'alex@example.com', '9123456789', 'user123', 'ROLE_CUSTOMER');

-- 2. Insert Categories
INSERT INTO categories (id, name, description, image_url, display_order, is_active) VALUES
(1, 'Fresh Juices', '100% pure cold-pressed natural fruit juices with no added preservatives', 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=80', 1, TRUE),
(2, 'Milkshakes', 'Thick, creamy and decadent shakes made with real dairy and fresh ingredients', 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80', 2, TRUE),
(3, 'Smoothies', 'Power-packed nutrient-dense yogurt and plant-based smoothies', 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&auto=format&fit=crop&q=80', 3, TRUE),
(4, 'Fruit Bowls', 'Vibrant fresh seasonal fruit bowls topped with honey, chia and nuts', 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop&q=80', 4, TRUE),
(5, 'Mocktails', 'Sparkling, refreshing iced fruit coolers and artisan mocktails', 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80', 5, TRUE),
(6, 'Coffee', 'Freshly brewed artisan espresso, cold brews, and cafe specials', 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', 6, TRUE),
(7, 'Snacks', 'Crispy sandwiches, toasts, and cafe bites to pair with your drink', 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80', 7, TRUE);

-- 3. Insert Products
-- Fresh Juices
INSERT INTO products (id, category_id, name, description, price, image_url, is_available, is_customizable, is_popular, is_best_seller) VALUES
(1, 1, 'Pure Valencia Orange Juice', 'Cold-pressed freshly squeezed sweet citrus oranges packed with natural Vitamin C.', 120.00, 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, TRUE),
(2, 1, 'Watermelon Mint Cooler', 'Refreshing hydrator crushed from crisp ruby watermelons and fresh garden spearmint.', 99.00, 'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, FALSE),
(3, 1, 'Golden Pineapple Punch', 'Tropical sweet and tangy fresh pineapple juice pressed right at order time.', 110.00, 'https://images.unsplash.com/photo-1546173159-315724a31696?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, FALSE, FALSE),
(4, 1, 'Ruby Pomegranate Elixir', 'Antioxidant-rich 100% natural pure pomegranate juice with a vibrant crisp finish.', 160.00, 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, TRUE),
(5, 1, 'Green Detox Glow', 'Nutritious blend of crisp green apple, cucumber, celery, spinach, and a touch of lemon ginger.', 140.00, 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, FALSE);

-- Milkshakes
INSERT INTO products (id, category_id, name, description, price, image_url, is_available, is_customizable, is_popular, is_best_seller) VALUES
(6, 2, 'Belgian Chocolate Fudge Shake', 'Rich molten chocolate, premium vanilla bean ice cream, chocolate curls and whipped topping.', 180.00, 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, TRUE),
(7, 2, 'Alphonso Mango Cream Shake', 'Real Alphonso mango pulp blended with whole milk and creamy artisanal ice cream.', 170.00, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, FALSE),
(8, 2, 'Fresh Strawberry Bliss Shake', 'Hand-picked organic strawberries blended with thick milk and sweet berry swirls.', 160.00, 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, FALSE, FALSE),
(9, 2, 'Nutty Oreo Overload Shake', 'Crunchy Oreo cookie chunks whipped into creamy milk and roasted hazelnut fudge.', 190.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, FALSE);

-- Smoothies
INSERT INTO products (id, category_id, name, description, price, image_url, is_available, is_customizable, is_popular, is_best_seller) VALUES
(10, 3, 'Wild Blueberry Acai Smoothie', 'Wild blue berries, organic acai, Greek yogurt, chia seeds and clover honey.', 199.00, 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, TRUE),
(11, 3, 'Tropical Mango Coconut Smoothie', 'Ripe sweet mangoes, creamy coconut milk, banana and crushed golden flax seeds.', 175.00, 'https://images.unsplash.com/photo-1638176066666-ffb2f5d0b431?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, FALSE, FALSE),
(12, 3, 'Protein Peanut Butter Banana', 'Creamy peanut butter, ripe bananas, Greek yogurt, oats, and plant protein boost.', 185.00, 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, TRUE);

-- Fruit Bowls
INSERT INTO products (id, category_id, name, description, price, image_url, is_available, is_customizable, is_popular, is_best_seller) VALUES
(13, 4, 'Signature Rainbow Fruit Bowl', 'Crisp apples, sweet pomegranate, kiwi, dragon fruit, blueberries and organic honey drizzle.', 180.00, 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop&q=80', TRUE, FALSE, TRUE, TRUE),
(14, 4, 'Tropical Sunrise Crunch Bowl', 'Juicy pineapple, papaya, melon, roasted almonds, pumpkin seeds and toasted coconut flakes.', 160.00, 'https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?w=600&auto=format&fit=crop&q=80', TRUE, FALSE, FALSE, FALSE);

-- Mocktails
INSERT INTO products (id, category_id, name, description, price, image_url, is_available, is_customizable, is_popular, is_best_seller) VALUES
(15, 5, 'Classic Mint Virgin Mojito', 'Fresh muddled lime wedges, fresh mint leaves, cane sugar and bubbling sparkling soda.', 130.00, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, TRUE),
(16, 5, 'Blue Ocean Breeze', 'Vibrant blue curacao cordial, fresh lime juice, crushed ice and sparkling club soda.', 140.00, 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, FALSE, FALSE),
(17, 5, 'Spicy Guava Mary', 'Ripe pink guava nectar seasoned with black salt, red chili rim and sparkling splash.', 135.00, 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, FALSE);

-- Coffee
INSERT INTO products (id, category_id, name, description, price, image_url, is_available, is_customizable, is_popular, is_best_seller) VALUES
(18, 6, 'Iced Caramel Macchiato', 'Cold espresso layered over whole milk and sweet vanilla, drizzled with caramel sauce.', 160.00, 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, TRUE, TRUE),
(19, 6, 'Cold Brew Nitro Classic', '16-hour slow steeped specialty Arabica beans served chilled over crystal ice.', 150.00, 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, FALSE, FALSE),
(20, 6, 'Hot Hazelnut Cafe Latte', 'Steamed velvety textured micro-foam milk poured over double shot espresso and roasted hazelnut.', 145.00, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', TRUE, TRUE, FALSE, FALSE);

-- Snacks
INSERT INTO products (id, category_id, name, description, price, image_url, is_available, is_customizable, is_popular, is_best_seller) VALUES
(21, 7, 'Grilled Paneer & Herb Sandwich', 'Fresh marinated cottage cheese, crunchy bell peppers, mint chutney toasted in multigrain bread.', 149.00, 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&auto=format&fit=crop&q=80', TRUE, FALSE, TRUE, TRUE),
(22, 7, 'Avocado & Tomato Sourdough Toast', 'Creamy seasoned avocado mash, ripe cherry tomatoes, feta crumbles on toasted artisan sourdough.', 189.00, 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=80', TRUE, FALSE, TRUE, FALSE),
(23, 7, 'Cheese Garlic Baguette Toast', 'Crisp French baguette baked with herb garlic butter and bubbling mozzarella cheese.', 139.00, 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80', TRUE, FALSE, FALSE, FALSE);

-- 4. Sample Address
INSERT INTO addresses (id, user_id, customer_name, phone, street_address, city, postal_code, notes) VALUES
(1, 2, 'Alex Morgan', '9123456789', '42 Palm Avenue, Greenfield', 'Metro City', '560001', 'Near City Central Park Gate 2');

-- 5. Sample Initial Orders
INSERT INTO orders (id, order_number, user_id, customer_name, customer_phone, order_type, address_id, delivery_address_text, total_amount, delivery_fee, status, payment_method, special_instructions) VALUES
(1, 'ORD-1001', 2, 'Alex Morgan', '9123456789', 'DELIVERY', 1, '42 Palm Avenue, Greenfield, Metro City - 560001', 300.00, 20.00, 'CONFIRMED', 'CASH_ON_DELIVERY', 'Please ring the bell twice');

INSERT INTO order_items (id, order_id, product_id, product_name, price, quantity, size, sugar, ice, subtotal) VALUES
(1, 1, 1, 'Pure Valencia Orange Juice', 120.00, 1, 'Medium', 'Normal', 'Less', 120.00),
(2, 1, 6, 'Belgian Chocolate Fudge Shake', 180.00, 1, 'Large', 'Normal', 'Normal', 180.00);
