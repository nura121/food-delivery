CREATE TABLE IF NOT EXISTS Users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    image TEXT,
    category TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    total_price REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES Users(id)
);

CREATE TABLE IF NOT EXISTS Order_Items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER,
    product_id INTEGER,
    quantity INTEGER NOT NULL,
    FOREIGN KEY(order_id) REFERENCES Orders(id),
    FOREIGN KEY(product_id) REFERENCES Products(id)
);

-- Insert dummy admin user if not exists (password: admin123)
-- bcrypt hash for admin123 is roughly $2b$10$C8.k9U9hHqB.3kF46Vd00umT78Ea.YJ8wQkP2T.QyU.Z9m.S.W/8i
INSERT OR IGNORE INTO Users (id, name, email, password, role) VALUES 
(1, 'Admin User', 'admin@example.com', '$2b$10$C8.k9U9hHqB.3kF46Vd00umT78Ea.YJ8wQkP2T.QyU.Z9m.S.W/8i', 'admin');

-- Insert initial products
INSERT OR IGNORE INTO Products (id, name, description, price, image, category) VALUES 
(1, 'Margherita Pizza', 'Classic italian pizza with tomatoes and fresh basil.', 12.99, 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80', 'Pizza'),
(2, 'Spicy Pepperoni', 'Pepperoni pizza with jalapenos.', 14.99, 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80', 'Pizza'),
(3, 'Cheeseburger', 'Juicy beef patty with cheddar cheese.', 9.99, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80', 'Burger'),
(4, 'Caesar Salad', 'Fresh romaine lettuce with caesar dressing.', 8.99, 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&q=80', 'Salad');
