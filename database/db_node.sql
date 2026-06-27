DROP DATABASE IF EXISTS db_node;

CREATE SCHEMA db_node DEFAULT CHARACTER SET utf8;
USE db_node;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    lastname VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    image VARCHAR(255),
    role VARCHAR(20),
    seller_id VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    `NAME` VARCHAR(100) NOT NULL,
    description TEXT,
    price DOUBLE NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    image VARCHAR(255),
    status TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_user INT NOT NULL,
    subtotal DOUBLE NOT NULL,
    iva DOUBLE NOT NULL,
    total DOUBLE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_user) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE order_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_order INT NOT NULL,
    id_product INT NOT NULL,
    quantity INT NOT NULL,
    price DOUBLE NOT NULL,
    subtotal DOUBLE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_order) REFERENCES orders(id),
    FOREIGN KEY (id_product) REFERENCES products(id)
) ENGINE=InnoDB;

CREATE TABLE invoices (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client VARCHAR(100) NOT NULL,
    total DOUBLE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE quotations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client VARCHAR(100) NOT NULL,
    total DOUBLE NOT NULL,
    expiration_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

INSERT INTO users (
    name,
    lastname,
    email,
    password,
    phone,
    image,
    role,
    seller_id
) VALUES (
    'jamoncillo',
    'garcia',
    'apetitoso@gmail.com',
    '$2b$10$kM3Aa7mtNRhL13o2zLDb4e0dYLS1MgbtN8Lm7VGVIHGzPXAt97RyK',
    '0180000',
    'profile',
    'admin',
    'VEN-001'
);

INSERT INTO products (`NAME`, description, price, stock, image) VALUES
('Harina Trigo 50kg', 'Harina de trigo para panaderia', 125000, 50, NULL),
('Levadura 1kg', 'Levadura activa seca', 18500, 80, NULL),
('Azucar 50kg', 'Azucar refinada por bulto', 95000, 45, NULL),
('Aceite 20L', 'Aceite vegetal de cocina', 120000, 12, NULL),
('Sal Marina 25kg', 'Sal marina para alimentos', 85000, 0, NULL);

INSERT INTO invoices (client, total) VALUES
('Panaderia Central', 450000),
('El Mana', 380000);

INSERT INTO quotations (client, total, expiration_date) VALUES
('Gourmet', 1200000, '2026-06-30'),
('Mercacentro', 850000, '2026-07-02');

INSERT INTO notes (description) VALUES
('Cliente no compra por falta de presupuesto'),
('Visita programada para el viernes');
