-- ============================================================
-- EVLocator — Seed Data
-- Run this AFTER schema.sql in Supabase SQL Editor
-- ============================================================

-- ============================================================
-- OPERATORS
-- ============================================================
INSERT INTO operators (name, slug, description, website) VALUES
('Tata Power', 'tata-power', 'Tata Power is one of India''s largest integrated power companies and a leading EV charging network operator with over 100,000 charging points across India.', 'https://www.tatapowerev.com'),
('ChargeZone', 'chargezone', 'ChargeZone is India''s fastest growing EV charging network providing reliable DC fast and AC charging solutions across major cities and highways.', 'https://www.chargezone.com'),
('Statiq', 'statiq', 'Statiq operates a wide network of smart EV charging stations across India with easy-to-use mobile app and RFID based access.', 'https://www.statiq.in'),
('Ather Grid', 'ather-grid', 'Ather Grid is the public charging network by Ather Energy, focused on fast charging for electric two-wheelers and four-wheelers.', 'https://www.atherenergy.com'),
('bp Pulse', 'bp-pulse', 'bp pulse is a global EV charging network by BP, offering ultra-fast charging solutions for electric vehicles across India.', 'https://www.bp.com/en_in/india/home/who-we-are/bp-pulse.html'),
('Jio-bp', 'jio-bp', 'Jio-bp is a joint venture between Reliance Industries and BP, providing EV charging infrastructure at fuel stations across India.', 'https://www.jiobp.com');

-- ============================================================
-- CITIES
-- ============================================================
INSERT INTO cities (name, slug, state, state_slug, lat, lng, description) VALUES
('Surat', 'surat', 'Gujarat', 'gujarat', 21.1702, 72.8311, 'Surat, the Diamond City of India, is rapidly adopting electric vehicles. Find all EV charging stations in Surat including fast chargers, CCS2 stations, and Type 2 charging points across Vesu, Adajan, Katargam, and other areas.'),
('Ahmedabad', 'ahmedabad', 'Gujarat', 'gujarat', 23.0225, 72.5714, 'Ahmedabad is Gujarat''s largest city and a major EV hub. Discover EV charging stations in Ahmedabad including Tata Power, ChargeZone, and Statiq chargers across SG Highway, Satellite, Navrangpura, and more.'),
('Vadodara', 'vadodara', 'Gujarat', 'gujarat', 22.3072, 73.1812, 'Vadodara (Baroda) has a growing network of EV charging stations. Find public chargers, fast charging points, and electric vehicle charging stations across Alkapuri, Fatehgunj, and other areas.'),
('Rajkot', 'rajkot', 'Gujarat', 'gujarat', 22.3039, 70.8022, 'Rajkot is emerging as an EV-friendly city in Saurashtra region. Locate EV charging stations in Rajkot including DC fast chargers and AC charging points across major areas.'),
('Gandhinagar', 'gandhinagar', 'Gujarat', 'gujarat', 23.2156, 72.6369, 'Gandhinagar, the capital of Gujarat, is leading EV adoption with government initiatives. Find charging stations across GIFT City, Sector roads, and major government buildings.'),
('Bhavnagar', 'bhavnagar', 'Gujarat', 'gujarat', 21.7645, 72.1519, 'Bhavnagar is building its EV infrastructure steadily. Discover available EV charging stations and points across the city for your electric vehicle.'),
('Jamnagar', 'jamnagar', 'Gujarat', 'gujarat', 22.4707, 70.0577, 'Jamnagar, home to the world''s largest oil refinery, is embracing clean energy with growing EV charging infrastructure.');

-- ============================================================
-- STATIONS — Surat (10 stations)
-- ============================================================
INSERT INTO stations (name, slug, address, city_slug, state, lat, lng, phone, website, operator_slug, charger_types, power_kw, price_per_kwh, opening_hours, amenities, total_connectors, status, is_verified, is_featured) VALUES
('Tata Power EV Charging - Vesu', 'tata-power-vesu-surat', 'Near Jolly Residency, Vesu Main Road, Vesu, Surat, Gujarat 395007', 'surat', 'Gujarat', 21.1459, 72.7925, '+91 98765 43210', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2'], 60, 18.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'WiFi'], 4, 'open', true, true),
('ChargeZone - Adajan', 'chargezone-adajan-surat', 'Near Laldarwaja, Adajan Patiya, Adajan, Surat, Gujarat 395009', 'surat', 'Gujarat', 21.1965, 72.7957, '+91 98765 43211', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'CHAdeMO', 'Type 2'], 120, 16.50, '06:00 AM - 11:00 PM', ARRAY['Parking', 'Security', 'Restroom'], 6, 'open', true, true),
('Statiq - VIP Road', 'statiq-vip-road-surat', 'VIP Road, Near Dominos, Vesu, Surat, Gujarat 395007', 'surat', 'Gujarat', 21.1503, 72.7862, '+91 98765 43212', 'https://www.statiq.in', 'statiq', ARRAY['CCS2', 'Type 2', 'AC'], 60, 17.00, '24 Hours', ARRAY['Parking', 'WiFi'], 3, 'open', true, false),
('Ather Grid - City Light', 'ather-grid-city-light-surat', 'City Light Road, Near Athwa Gate, Surat, Gujarat 395007', 'surat', 'Gujarat', 21.1612, 72.7987, '+91 98765 43213', 'https://www.atherenergy.com', 'ather-grid', ARRAY['Type 2', 'AC'], 22, 12.00, '08:00 AM - 10:00 PM', ARRAY['Parking'], 2, 'open', true, false),
('bp Pulse - Dumas Road', 'bp-pulse-dumas-road-surat', 'Dumas Road, Near Dumas Beach, Surat, Gujarat 395007', 'surat', 'Gujarat', 21.0888, 72.8127, '+91 98765 43214', 'https://www.bp.com', 'bp-pulse', ARRAY['CCS2', 'DC Fast'], 150, 20.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'WiFi', 'Security'], 4, 'open', true, true),
('Tata Power - Katargam', 'tata-power-katargam-surat', 'Katargam Main Road, Katargam, Surat, Gujarat 395004', 'surat', 'Gujarat', 21.2173, 72.8447, '+91 98765 43215', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2'], 30, 16.00, '06:00 AM - 12:00 AM', ARRAY['Parking', 'Restroom'], 2, 'open', true, false),
('Jio-bp - Ring Road', 'jio-bp-ring-road-surat', 'Surat Ring Road, Near Kamrej, Surat, Gujarat 394185', 'surat', 'Gujarat', 21.2244, 72.8891, '+91 98765 43216', 'https://www.jiobp.com', 'jio-bp', ARRAY['CCS2', 'DC Fast'], 100, 19.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Convenience Store'], 3, 'open', true, false),
('Statiq - Pal', 'statiq-pal-surat', 'Pal Road, Near Pal Gam, Surat, Gujarat 395009', 'surat', 'Gujarat', 21.1782, 72.7651, '+91 98765 43217', 'https://www.statiq.in', 'statiq', ARRAY['Type 2', 'AC'], 22, 14.00, '07:00 AM - 11:00 PM', ARRAY['Parking'], 2, 'open', false, false),
('ChargeZone - Piplod', 'chargezone-piplod-surat', 'Piplod Road, Near Star Bazaar, Surat, Gujarat 395007', 'surat', 'Gujarat', 21.1547, 72.7733, '+91 98765 43218', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'Type 2'], 60, 17.50, '24 Hours', ARRAY['Parking', 'Cafe', 'WiFi'], 4, 'open', true, false),
('Tata Power - Varachha', 'tata-power-varachha-surat', 'Varachha Road, Near Gajera Circle, Surat, Gujarat 395006', 'surat', 'Gujarat', 21.2098, 72.8674, '+91 98765 43219', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2', 'AC'], 60, 18.00, '24 Hours', ARRAY['Parking', 'Restroom', 'WiFi'], 3, 'open', true, false);

-- ============================================================
-- STATIONS — Ahmedabad (12 stations)
-- ============================================================
INSERT INTO stations (name, slug, address, city_slug, state, lat, lng, phone, website, operator_slug, charger_types, power_kw, price_per_kwh, opening_hours, amenities, total_connectors, status, is_verified, is_featured) VALUES
('Tata Power - SG Highway', 'tata-power-sg-highway-ahmedabad', 'SG Highway, Near Iscon Cross Road, Ahmedabad, Gujarat 380015', 'ahmedabad', 'Gujarat', 23.0300, 72.5073, '+91 98765 43220', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2', 'DC Fast'], 120, 18.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'WiFi', 'Security'], 6, 'open', true, true),
('ChargeZone - Satellite', 'chargezone-satellite-ahmedabad', 'Satellite Road, Near Jodhpur Cross Road, Ahmedabad, Gujarat 380015', 'ahmedabad', 'Gujarat', 23.0226, 72.5101, '+91 98765 43221', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'CHAdeMO', 'Type 2'], 120, 17.00, '24 Hours', ARRAY['Parking', 'Restroom', 'WiFi'], 4, 'open', true, true),
('Statiq - Navrangpura', 'statiq-navrangpura-ahmedabad', 'Navrangpura, Near Gujarat University, Ahmedabad, Gujarat 380009', 'ahmedabad', 'Gujarat', 23.0395, 72.5573, '+91 98765 43222', 'https://www.statiq.in', 'statiq', ARRAY['CCS2', 'Type 2'], 60, 16.00, '06:00 AM - 11:00 PM', ARRAY['Parking', 'WiFi'], 3, 'open', true, false),
('Ather Grid - Prahlad Nagar', 'ather-grid-prahlad-nagar-ahmedabad', 'Prahlad Nagar, Near Auda Garden, Ahmedabad, Gujarat 380015', 'ahmedabad', 'Gujarat', 23.0130, 72.5126, '+91 98765 43223', 'https://www.atherenergy.com', 'ather-grid', ARRAY['Type 2', 'AC'], 22, 12.00, '08:00 AM - 10:00 PM', ARRAY['Parking'], 2, 'open', true, false),
('bp Pulse - Bopal', 'bp-pulse-bopal-ahmedabad', 'Bopal Road, Near South Bopal, Ahmedabad, Gujarat 380058', 'ahmedabad', 'Gujarat', 22.9889, 72.4751, '+91 98765 43224', 'https://www.bp.com', 'bp-pulse', ARRAY['CCS2', 'DC Fast'], 150, 20.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'WiFi', 'Security'], 4, 'open', true, true),
('Tata Power - Ashram Road', 'tata-power-ashram-road-ahmedabad', 'Ashram Road, Near Paldi, Ahmedabad, Gujarat 380006', 'ahmedabad', 'Gujarat', 23.0195, 72.5682, '+91 98765 43225', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2'], 60, 17.50, '24 Hours', ARRAY['Parking', 'Restroom'], 3, 'open', true, false),
('Jio-bp - SP Ring Road', 'jio-bp-sp-ring-road-ahmedabad', 'SP Ring Road, Near Tragad, Ahmedabad, Gujarat 382470', 'ahmedabad', 'Gujarat', 23.0882, 72.5371, '+91 98765 43226', 'https://www.jiobp.com', 'jio-bp', ARRAY['CCS2', 'DC Fast'], 100, 19.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Convenience Store'], 4, 'open', true, false),
('ChargeZone - Maninagar', 'chargezone-maninagar-ahmedabad', 'Maninagar, Near Swaminarayan Mandir, Ahmedabad, Gujarat 380008', 'ahmedabad', 'Gujarat', 22.9984, 72.6010, '+91 98765 43227', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'Type 2'], 60, 16.50, '06:00 AM - 11:00 PM', ARRAY['Parking', 'Security'], 3, 'open', true, false),
('Statiq - Vastrapur', 'statiq-vastrapur-ahmedabad', 'Vastrapur Lake Road, Near Ahmedabad One Mall, Ahmedabad, Gujarat 380054', 'ahmedabad', 'Gujarat', 23.0356, 72.5274, '+91 98765 43228', 'https://www.statiq.in', 'statiq', ARRAY['CCS2', 'Type 2', 'AC'], 60, 17.00, '24 Hours', ARRAY['Parking', 'Cafe', 'WiFi'], 4, 'open', true, false),
('Tata Power - Chandkheda', 'tata-power-chandkheda-ahmedabad', 'Chandkheda, Near Zundal Circle, Ahmedabad, Gujarat 382424', 'ahmedabad', 'Gujarat', 23.1074, 72.5869, '+91 98765 43229', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2'], 60, 18.00, '24 Hours', ARRAY['Parking', 'Restroom'], 3, 'open', true, false),
('Ather Grid - CG Road', 'ather-grid-cg-road-ahmedabad', 'CG Road, Near Swastik Cross Road, Ahmedabad, Gujarat 380009', 'ahmedabad', 'Gujarat', 23.0297, 72.5606, '+91 98765 43230', 'https://www.atherenergy.com', 'ather-grid', ARRAY['Type 2', 'AC'], 22, 12.00, '08:00 AM - 10:00 PM', ARRAY['Parking'], 2, 'open', true, false),
('bp Pulse - Thaltej', 'bp-pulse-thaltej-ahmedabad', 'Thaltej Cross Road, SG Highway, Ahmedabad, Gujarat 380054', 'ahmedabad', 'Gujarat', 23.0468, 72.4970, '+91 98765 43231', 'https://www.bp.com', 'bp-pulse', ARRAY['CCS2', 'DC Fast'], 150, 20.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'Security'], 4, 'open', true, false);

-- ============================================================
-- STATIONS — Vadodara (8 stations)
-- ============================================================
INSERT INTO stations (name, slug, address, city_slug, state, lat, lng, phone, website, operator_slug, charger_types, power_kw, price_per_kwh, opening_hours, amenities, total_connectors, status, is_verified, is_featured) VALUES
('Tata Power - Alkapuri', 'tata-power-alkapuri-vadodara', 'Alkapuri Road, Near Welcomhotel, Vadodara, Gujarat 390007', 'vadodara', 'Gujarat', 22.3100, 73.1720, '+91 98765 43232', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2'], 60, 18.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'WiFi'], 4, 'open', true, true),
('ChargeZone - Fatehgunj', 'chargezone-fatehgunj-vadodara', 'Fatehgunj Main Road, Vadodara, Gujarat 390002', 'vadodara', 'Gujarat', 22.3193, 73.1879, '+91 98765 43233', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'Type 2'], 60, 16.50, '06:00 AM - 11:00 PM', ARRAY['Parking', 'Security'], 3, 'open', true, false),
('Statiq - Race Course', 'statiq-race-course-vadodara', 'Race Course Road, Near Sayajibaug, Vadodara, Gujarat 390005', 'vadodara', 'Gujarat', 22.3132, 73.1924, '+91 98765 43234', 'https://www.statiq.in', 'statiq', ARRAY['CCS2', 'AC'], 30, 15.00, '24 Hours', ARRAY['Parking', 'WiFi'], 2, 'open', true, false),
('Ather Grid - Gotri', 'ather-grid-gotri-vadodara', 'Gotri Road, Near Gotri Circle, Vadodara, Gujarat 390021', 'vadodara', 'Gujarat', 22.3256, 73.1375, '+91 98765 43235', 'https://www.atherenergy.com', 'ather-grid', ARRAY['Type 2', 'AC'], 22, 12.00, '08:00 AM - 10:00 PM', ARRAY['Parking'], 2, 'open', true, false),
('Jio-bp - NH 48', 'jio-bp-nh48-vadodara', 'NH 48, Near Halol Highway, Vadodara, Gujarat 391510', 'vadodara', 'Gujarat', 22.3672, 73.2580, '+91 98765 43236', 'https://www.jiobp.com', 'jio-bp', ARRAY['CCS2', 'DC Fast'], 100, 19.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Convenience Store'], 4, 'open', true, true),
('Tata Power - Karelibaug', 'tata-power-karelibaug-vadodara', 'Karelibaug, Near Dandia Bazaar, Vadodara, Gujarat 390018', 'vadodara', 'Gujarat', 22.3045, 73.2107, '+91 98765 43237', 'https://www.tatapowerev.com', 'tata-power', ARRAY['Type 2', 'AC'], 22, 15.00, '06:00 AM - 11:00 PM', ARRAY['Parking'], 2, 'open', false, false),
('bp Pulse - Manjalpur', 'bp-pulse-manjalpur-vadodara', 'Manjalpur Road, Near GIDC, Vadodara, Gujarat 390011', 'vadodara', 'Gujarat', 22.2801, 73.1840, '+91 98765 43238', 'https://www.bp.com', 'bp-pulse', ARRAY['CCS2', 'DC Fast'], 150, 20.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Security'], 3, 'open', true, false),
('ChargeZone - Akota', 'chargezone-akota-vadodara', 'Akota Road, Near Akota Stadium, Vadodara, Gujarat 390020', 'vadodara', 'Gujarat', 22.2951, 73.1672, '+91 98765 43239', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'Type 2'], 60, 17.00, '24 Hours', ARRAY['Parking', 'WiFi'], 3, 'open', true, false);

-- ============================================================
-- STATIONS — Rajkot (7 stations)
-- ============================================================
INSERT INTO stations (name, slug, address, city_slug, state, lat, lng, phone, website, operator_slug, charger_types, power_kw, price_per_kwh, opening_hours, amenities, total_connectors, status, is_verified, is_featured) VALUES
('Tata Power - Kalawad Road', 'tata-power-kalawad-road-rajkot', 'Kalawad Road, Near Maruti Showroom, Rajkot, Gujarat 360005', 'rajkot', 'Gujarat', 22.3108, 70.7674, '+91 98765 43240', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2'], 60, 18.00, '24 Hours', ARRAY['Parking', 'Restroom', 'WiFi'], 3, 'open', true, true),
('Statiq - University Road', 'statiq-university-road-rajkot', 'University Road, Near Saurashtra University, Rajkot, Gujarat 360005', 'rajkot', 'Gujarat', 22.3040, 70.7814, '+91 98765 43241', 'https://www.statiq.in', 'statiq', ARRAY['CCS2', 'Type 2'], 60, 16.00, '06:00 AM - 11:00 PM', ARRAY['Parking', 'WiFi'], 3, 'open', true, false),
('ChargeZone - 150 Ft Ring Road', 'chargezone-ring-road-rajkot', '150 Ft Ring Road, Near Madhapar, Rajkot, Gujarat 360002', 'rajkot', 'Gujarat', 22.2898, 70.8213, '+91 98765 43242', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'DC Fast'], 120, 17.50, '24 Hours', ARRAY['Parking', 'Restroom', 'Security'], 4, 'open', true, true),
('Ather Grid - Yagnik Road', 'ather-grid-yagnik-road-rajkot', 'Yagnik Road, Near Race Course, Rajkot, Gujarat 360001', 'rajkot', 'Gujarat', 22.2964, 70.7923, '+91 98765 43243', 'https://www.atherenergy.com', 'ather-grid', ARRAY['Type 2', 'AC'], 22, 12.00, '08:00 AM - 10:00 PM', ARRAY['Parking'], 2, 'open', true, false),
('Jio-bp - Gondal Road', 'jio-bp-gondal-road-rajkot', 'Gondal Road, Near Aji Dam, Rajkot, Gujarat 360004', 'rajkot', 'Gujarat', 22.2709, 70.7680, '+91 98765 43244', 'https://www.jiobp.com', 'jio-bp', ARRAY['CCS2', 'DC Fast'], 100, 19.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Convenience Store'], 3, 'open', true, false),
('Tata Power - Raiya Road', 'tata-power-raiya-road-rajkot', 'Raiya Road, Near Crystal Mall, Rajkot, Gujarat 360007', 'rajkot', 'Gujarat', 22.3214, 70.7785, '+91 98765 43245', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2', 'AC'], 60, 17.50, '24 Hours', ARRAY['Parking', 'Cafe', 'WiFi'], 4, 'open', true, false),
('bp Pulse - Rajkot Highway', 'bp-pulse-highway-rajkot', 'Ahmedabad Highway, Near Shapar, Rajkot, Gujarat 360002', 'rajkot', 'Gujarat', 22.3456, 70.8543, '+91 98765 43246', 'https://www.bp.com', 'bp-pulse', ARRAY['CCS2', 'DC Fast'], 150, 20.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'WiFi', 'Security'], 4, 'open', true, true);

-- ============================================================
-- STATIONS — Gandhinagar (5 stations)
-- ============================================================
INSERT INTO stations (name, slug, address, city_slug, state, lat, lng, phone, website, operator_slug, charger_types, power_kw, price_per_kwh, opening_hours, amenities, total_connectors, status, is_verified, is_featured) VALUES
('Tata Power - GIFT City', 'tata-power-gift-city-gandhinagar', 'GIFT City, Block 1, Gandhinagar, Gujarat 382355', 'gandhinagar', 'Gujarat', 23.2314, 72.6401, '+91 98765 43247', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2', 'DC Fast'], 120, 18.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'WiFi', 'Security'], 6, 'open', true, true),
('Statiq - Sector 21', 'statiq-sector-21-gandhinagar', 'Sector 21, Near CH Road, Gandhinagar, Gujarat 382021', 'gandhinagar', 'Gujarat', 23.2220, 72.6513, '+91 98765 43248', 'https://www.statiq.in', 'statiq', ARRAY['CCS2', 'Type 2'], 60, 16.00, '06:00 AM - 11:00 PM', ARRAY['Parking', 'WiFi'], 3, 'open', true, false),
('ChargeZone - Infocity', 'chargezone-infocity-gandhinagar', 'Infocity, Near PDPU, Gandhinagar, Gujarat 382007', 'gandhinagar', 'Gujarat', 23.1890, 72.6281, '+91 98765 43249', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'DC Fast'], 120, 17.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Security'], 4, 'open', true, false),
('Ather Grid - Sector 7', 'ather-grid-sector-7-gandhinagar', 'Sector 7, Near Sarita Udyan, Gandhinagar, Gujarat 382007', 'gandhinagar', 'Gujarat', 23.2178, 72.6378, '+91 98765 43250', 'https://www.atherenergy.com', 'ather-grid', ARRAY['Type 2', 'AC'], 22, 12.00, '08:00 AM - 10:00 PM', ARRAY['Parking'], 2, 'open', true, false),
('Jio-bp - Kudasan', 'jio-bp-kudasan-gandhinagar', 'Kudasan, Near Sargasan Circle, Gandhinagar, Gujarat 382421', 'gandhinagar', 'Gujarat', 23.1940, 72.6025, '+91 98765 43251', 'https://www.jiobp.com', 'jio-bp', ARRAY['CCS2', 'DC Fast'], 100, 19.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Convenience Store'], 3, 'open', true, false);

-- ============================================================
-- STATIONS — Bhavnagar (4 stations)
-- ============================================================
INSERT INTO stations (name, slug, address, city_slug, state, lat, lng, phone, website, operator_slug, charger_types, power_kw, price_per_kwh, opening_hours, amenities, total_connectors, status, is_verified, is_featured) VALUES
('Tata Power - Waghawadi Road', 'tata-power-waghawadi-bhavnagar', 'Waghawadi Road, Near Nilambag Palace, Bhavnagar, Gujarat 364002', 'bhavnagar', 'Gujarat', 21.7657, 72.1488, '+91 98765 43252', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2'], 60, 18.00, '24 Hours', ARRAY['Parking', 'Restroom'], 3, 'open', true, true),
('Statiq - Kalanala', 'statiq-kalanala-bhavnagar', 'Kalanala Circle, Bhavnagar, Gujarat 364001', 'bhavnagar', 'Gujarat', 21.7590, 72.1520, '+91 98765 43253', 'https://www.statiq.in', 'statiq', ARRAY['Type 2', 'AC'], 22, 15.00, '06:00 AM - 10:00 PM', ARRAY['Parking'], 2, 'open', true, false),
('ChargeZone - Ghogha Circle', 'chargezone-ghogha-bhavnagar', 'Ghogha Circle, Near Victoria Park, Bhavnagar, Gujarat 364001', 'bhavnagar', 'Gujarat', 21.7712, 72.1395, '+91 98765 43254', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'Type 2'], 60, 16.50, '24 Hours', ARRAY['Parking', 'WiFi'], 3, 'open', true, false),
('Jio-bp - Ahmedabad Highway', 'jio-bp-highway-bhavnagar', 'Ahmedabad Highway, Near Chitra, Bhavnagar, Gujarat 364004', 'bhavnagar', 'Gujarat', 21.7890, 72.1234, '+91 98765 43255', 'https://www.jiobp.com', 'jio-bp', ARRAY['CCS2', 'DC Fast'], 100, 19.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Convenience Store'], 3, 'open', true, false);

-- ============================================================
-- STATIONS — Jamnagar (4 stations)
-- ============================================================
INSERT INTO stations (name, slug, address, city_slug, state, lat, lng, phone, website, operator_slug, charger_types, power_kw, price_per_kwh, opening_hours, amenities, total_connectors, status, is_verified, is_featured) VALUES
('Tata Power - Teen Batti', 'tata-power-teen-batti-jamnagar', 'Teen Batti Chowk, Jamnagar, Gujarat 361001', 'jamnagar', 'Gujarat', 22.4712, 70.0584, '+91 98765 43256', 'https://www.tatapowerev.com', 'tata-power', ARRAY['CCS2', 'Type 2'], 60, 18.00, '24 Hours', ARRAY['Parking', 'Restroom', 'WiFi'], 3, 'open', true, true),
('ChargeZone - Limda Lane', 'chargezone-limda-jamnagar', 'Limda Lane, Near KV Mandir, Jamnagar, Gujarat 361005', 'jamnagar', 'Gujarat', 22.4651, 70.0723, '+91 98765 43257', 'https://www.chargezone.com', 'chargezone', ARRAY['CCS2', 'Type 2'], 60, 16.50, '06:00 AM - 11:00 PM', ARRAY['Parking', 'Security'], 3, 'open', true, false),
('Statiq - Patel Colony', 'statiq-patel-colony-jamnagar', 'Patel Colony Road, Near Jubilee Garden, Jamnagar, Gujarat 361008', 'jamnagar', 'Gujarat', 22.4787, 70.0491, '+91 98765 43258', 'https://www.statiq.in', 'statiq', ARRAY['Type 2', 'AC'], 22, 15.00, '07:00 AM - 10:00 PM', ARRAY['Parking'], 2, 'open', true, false),
('bp Pulse - Rajkot Highway', 'bp-pulse-highway-jamnagar', 'Rajkot Highway, Near Hapa, Jamnagar, Gujarat 361120', 'jamnagar', 'Gujarat', 22.4956, 70.1234, '+91 98765 43259', 'https://www.bp.com', 'bp-pulse', ARRAY['CCS2', 'DC Fast'], 150, 20.00, '24 Hours', ARRAY['Parking', 'Restroom', 'Cafe', 'WiFi', 'Security'], 4, 'open', true, true);

-- ============================================================
-- SAMPLE REVIEWS
-- ============================================================
INSERT INTO reviews (station_id, user_name, rating, comment) VALUES
((SELECT id FROM stations WHERE slug = 'tata-power-vesu-surat'), 'Rahul Patel', 5, 'Excellent charging station! Fast CCS2 charger, my Nexon EV charged from 20% to 80% in just 45 minutes. Clean facility with good parking.'),
((SELECT id FROM stations WHERE slug = 'tata-power-vesu-surat'), 'Priya Shah', 4, 'Good station but sometimes busy during evenings. WiFi connectivity is a plus. Charging speed is reliable.'),
((SELECT id FROM stations WHERE slug = 'tata-power-vesu-surat'), 'Amit Kumar', 5, 'Best charging station in Vesu area. Staff is helpful and the cafe nearby is convenient while waiting.'),
((SELECT id FROM stations WHERE slug = 'chargezone-adajan-surat'), 'Deepak Sharma', 4, 'Fast charging with 120kW CCS2. A bit expensive but reliable. Good for highway trips.'),
((SELECT id FROM stations WHERE slug = 'chargezone-adajan-surat'), 'Sneha Desai', 5, 'Great charging experience! Multiple connector options. The CHAdeMO charger works perfectly with my car.'),
((SELECT id FROM stations WHERE slug = 'bp-pulse-dumas-road-surat'), 'Vikram Singh', 5, '150kW ultra-fast charging! My MG ZS EV went from 10% to 80% in about 30 minutes. Premium experience.'),
((SELECT id FROM stations WHERE slug = 'bp-pulse-dumas-road-surat'), 'Anita Joshi', 4, 'High quality chargers but pricing is on the higher side at ₹20/kWh. Location near Dumas beach is nice though.'),
((SELECT id FROM stations WHERE slug = 'tata-power-sg-highway-ahmedabad'), 'Rajesh Mehta', 5, 'Massive charging hub on SG Highway. 6 connectors means rarely any waiting. Excellent for long drives.'),
((SELECT id FROM stations WHERE slug = 'tata-power-sg-highway-ahmedabad'), 'Kavita Patel', 4, 'Reliable Tata Power station. The cafe facility is a great addition. Charging my Tata Nexon here regularly.'),
((SELECT id FROM stations WHERE slug = 'chargezone-satellite-ahmedabad'), 'Nikhil Jain', 5, 'Top-notch ChargeZone station in the heart of Ahmedabad. 120kW fast charging is amazing. Highly recommended!'),
((SELECT id FROM stations WHERE slug = 'tata-power-alkapuri-vadodara'), 'Manish Trivedi', 4, 'Good location near Welcomhotel. CCS2 charger works great. Decent amenities available nearby.'),
((SELECT id FROM stations WHERE slug = 'tata-power-kalawad-road-rajkot'), 'Suresh Bhai', 5, 'Only reliable fast charging option on Kalawad Road. Very well maintained. Staff is always helpful.'),
((SELECT id FROM stations WHERE slug = 'tata-power-gift-city-gandhinagar'), 'Kiran Dave', 5, 'World-class charging station at GIFT City. 6 connectors, 120kW speed, and excellent facilities. Best in Gujarat!');

-- ============================================================
-- SAMPLE BLOG POSTS
-- ============================================================
INSERT INTO blog_posts (title, slug, excerpt, content, category, author, is_published, published_at) VALUES
('EV Charging Cost in India 2024 - Complete Guide', 'ev-charging-cost-india-2024', 'A comprehensive guide to EV charging costs across India. Learn about per-unit rates, fast charging vs slow charging costs, and how to save money on EV charging.', 'EV charging costs in India vary significantly depending on the charger type, network operator, and location. Here is a comprehensive breakdown of what you can expect to pay in 2024.

## Average Charging Costs

| Charger Type | Cost per kWh | Charging Time (0-80%) |
|---|---|---|
| AC Slow (3.3 kW) | ₹8-12 | 8-10 hours |
| AC Fast (7.4 kW) | ₹10-15 | 4-5 hours |
| DC Fast (30-60 kW) | ₹15-18 | 45-90 minutes |
| DC Ultra-Fast (120-150 kW) | ₹18-25 | 20-40 minutes |

## Cost by Operator

### Tata Power EV
Tata Power charges between ₹15-18 per kWh for DC fast charging. They offer some of the most competitive rates in the market with their extensive network.

### ChargeZone
ChargeZone typically charges ₹16-18 per kWh for DC fast charging. They frequently offer promotions and discounts through their app.

### Statiq
Statiq charges ₹15-17 per kWh. Their app-based system makes it easy to find stations and track charging sessions.

## Tips to Save Money
1. Use home charging during off-peak hours (₹5-8 per kWh)
2. Look for free charging stations at malls and hotels
3. Use operator apps for promotional discounts
4. Plan your route to use slower chargers when time permits', 'Guides', 'EVLocator Team', true, '2024-05-10 10:00:00+05:30'),

('Top 10 Longest EV Road Trips in India', 'top-10-ev-road-trips-india', 'Discover the best EV-friendly road trip routes across India with charging station locations, distances, and tips for a smooth electric journey.', 'Electric vehicles are now capable of long-distance travel thanks to India''s growing charging infrastructure. Here are the top 10 EV road trips you can take today.

## 1. Mumbai to Goa (590 km)
**Charging Stops**: 4-5 stops recommended
**Key Stations**: Pune (Tata Power), Kolhapur (ChargeZone), Belgaum (Statiq)
**Best For**: Weekend getaway

## 2. Delhi to Jaipur (280 km)
**Charging Stops**: 2-3 stops
**Key Stations**: Manesar (Tata Power), Neemrana (ChargeZone)
**Best For**: Quick weekend trip

## 3. Ahmedabad to Udaipur (260 km)
**Charging Stops**: 2 stops
**Key Stations**: Himmatnagar (Tata Power), Dungarpur (Jio-bp)
**Best For**: Heritage tour

## Tips for Long EV Road Trips
- Always start with 100% charge
- Use fast chargers on highways
- Keep buffer of 20% battery
- Download multiple charging apps
- Plan charging stops in advance using EVLocator', 'Routes', 'EVLocator Team', true, '2024-05-15 10:00:00+05:30'),

('Best Home EV Charging Solutions for Indian Homes', 'best-home-ev-charging-solutions-india', 'Compare the best home EV chargers available in India. Learn about installation costs, charging speeds, and which charger is right for your electric vehicle.', 'Home charging is the most convenient and cost-effective way to charge your EV. Here is everything you need to know about setting up a home charger in India.

## Types of Home Chargers

### Level 1 (Standard Socket - 3 Pin)
- **Power**: 2.5-3 kW
- **Cost**: ₹0 (comes with car)
- **Charging Time**: 12-16 hours (0-100%)
- **Best For**: Overnight charging, low daily usage

### Level 2 (Dedicated Wall Box)
- **Power**: 7.4-22 kW
- **Cost**: ₹15,000-50,000
- **Charging Time**: 3-6 hours (0-100%)
- **Best For**: Most EV owners

## Top Home Chargers in India
1. **Tata Power Wall Box** - ₹25,000-35,000
2. **Ather Home Charger** - ₹15,000-20,000
3. **ABB Terra AC** - ₹40,000-60,000
4. **Delta AC Max** - ₹30,000-45,000

## Installation Requirements
- Dedicated 32A MCB circuit
- Earth leakage protection
- Professional electrician installation
- Approval from housing society (for apartments)', 'Guides', 'EVLocator Team', true, '2024-04-28 10:00:00+05:30');
