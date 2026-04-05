-- Baby Cloud Database Schema for Supabase

-- Products Table
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Sales/Bills Table
CREATE TABLE IF NOT EXISTS sales (
  id SERIAL PRIMARY KEY,
  customer_name TEXT NOT NULL,
  customer_phone TEXT,
  items JSONB NOT NULL,
  courier_charge DECIMAL(10, 2) DEFAULT 0,
  total_amount DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample products
INSERT INTO products (name, category, price, stock) VALUES
('Baby Onesie Set', 'Clothing', 850.00, 50),
('Baby Bottle 250ml', 'Feeding', 450.00, 30),
('Soft Toy Bear', 'Toys', 650.00, 25),
('Baby Diapers Pack', 'Diapers', 1200.00, 100),
('Baby Shampoo', 'Care', 380.00, 40),
('Baby Blanket', 'Clothing', 1200.00, 20),
('Pacifier', 'Feeding', 250.00, 60),
('Baby Socks Set', 'Clothing', 450.00, 80);
