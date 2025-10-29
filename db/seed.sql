DELETE FROM purchases;
DELETE FROM stock;
DELETE FROM products;

INSERT INTO products (name, description, price) VALUES ('Notebook A5', 'Buku catatan A5', 15000);
INSERT INTO products (name, description, price) VALUES ('Pulpen Hitam', 'Pulpen 0.5mm', 5000);
INSERT INTO products (name, description, price) VALUES ('Pensil 2B', 'Pensil kayu', 3000);
INSERT INTO products (name, description, price) VALUES ('Penghapus', 'Penghapus karet', 2000);
INSERT INTO products (name, description, price) VALUES ('Penggaris 30cm', 'Penggaris plastik', 8000);
INSERT INTO products (name, description, price) VALUES ('Stapler', 'Stapler kecil', 25000);
INSERT INTO products (name, description, price) VALUES ('Kertas HVS A4', 'Pack 100 lembar', 40000);
INSERT INTO products (name, description, price) VALUES ('Spidol', 'Spidol permanent', 12000);
INSERT INTO products (name, description, price) VALUES ('Highlighter', 'Penanda teks', 10000);
INSERT INTO products (name, description, price) VALUES ('Map File', 'Map plastik A4', 7000);

INSERT INTO stock (product_id, quantity) VALUES (1, 50);
INSERT INTO stock (product_id, quantity) VALUES (2, 100);
INSERT INTO stock (product_id, quantity) VALUES (3, 80);
INSERT INTO stock (product_id, quantity) VALUES (4, 60);
INSERT INTO stock (product_id, quantity) VALUES (5, 40);
INSERT INTO stock (product_id, quantity) VALUES (6, 30);
INSERT INTO stock (product_id, quantity) VALUES (7, 20);
INSERT INTO stock (product_id, quantity) VALUES (8, 70);
INSERT INTO stock (product_id, quantity) VALUES (9, 90);
INSERT INTO stock (product_id, quantity) VALUES (10, 25);