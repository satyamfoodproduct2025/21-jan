-- Default Settings
INSERT OR REPLACE INTO settings (key, value) VALUES 
  ('site_name', 'Drishti Digital Library'),
  ('tagline', 'Self Study Center'),
  ('logo_url', ''),
  ('phone', '+91 98765 43210'),
  ('email', 'info@drishtilibrary.com'),
  ('address', 'Main Road, Jamshedpur, Jharkhand - 831001'),
  ('map_embed', '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1d58842.16434850721!2d86.1558223405761!3d22.815918731175654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e31989f0e2b3%3A0x4560124953c80051!2sSakchi%2C%20Jamshedpur%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>'),
  ('whatsapp_number', '919876543210'),
  ('footer_text', '© 2026 Drishti Digital Library. All Rights Reserved.'),
  ('meta_description', 'Drishti Digital Library - Best Self Study Center in Jamshedpur with AC, WiFi, CCTV and quiet environment for competitive exam preparation.');

-- Default Hero Slides
INSERT OR IGNORE INTO hero_slides (image_url, title, subtitle, sort_order) VALUES 
  ('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1350&q=80', 'शान्त वातावरण, बेहतर पढ़ाई', 'Jamshedpur की No.1 लाइब्रेरी में आपका स्वागत है।', 1),
  ('https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1350&q=80', 'Focus on Your Success', 'आधुनिक सुविधाओं के साथ अपनी मंज़िल को पाएं।', 2),
  ('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1350&q=80', 'Your Dreams, Our Support', 'UPSC, SSC, Banking - सभी परीक्षाओं की तैयारी के लिए।', 3);

-- Default Gallery Images
INSERT OR IGNORE INTO gallery_images (image_url, title, sort_order) VALUES 
  ('https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&w=600&q=80', 'Reading Area', 1),
  ('https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80', 'Study Desks', 2),
  ('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80', 'Library Interior', 3),
  ('https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=600&q=80', 'Book Shelves', 4);

-- Default Social Links
INSERT OR IGNORE INTO social_links (platform, url, icon_class, sort_order) VALUES 
  ('whatsapp', 'https://wa.me/919876543210', 'fab fa-whatsapp', 1),
  ('instagram', 'https://instagram.com/drishtilibrary', 'fab fa-instagram', 2),
  ('facebook', 'https://facebook.com/drishtilibrary', 'fab fa-facebook-f', 3),
  ('youtube', 'https://youtube.com/@drishtilibrary', 'fab fa-youtube', 4);

-- Default Shifts
INSERT OR IGNORE INTO shifts (time_range, title, icon_class, sort_order) VALUES 
  ('06:00 AM - 10:00 AM', 'सुबह की ताज़गी', 'fa fa-coffee', 1),
  ('10:00 AM - 02:00 PM', 'दिन का जोश', 'fa fa-sun', 2),
  ('02:00 PM - 06:00 PM', 'शाम की एकाग्रता', 'fa fa-cloud-sun', 3),
  ('06:00 PM - 10:00 PM', 'रात का सुकून', 'fa fa-moon', 4);

-- Default Facilities
INSERT OR IGNORE INTO facilities (title, icon_class, sort_order) VALUES 
  ('Daily Newspapers', 'fa fa-newspaper', 1),
  ('CCTV Surveillance', 'fa fa-video', 2),
  ('Fully AC', 'fa fa-snowflake', 3),
  ('High Speed WiFi', 'fa fa-wifi', 4),
  ('Power Backup', 'fa fa-bolt', 5),
  ('Drinking Water', 'fa fa-tint', 6),
  ('Locker Facility', 'fa fa-lock', 7),
  ('Clean Washrooms', 'fa fa-restroom', 8);
